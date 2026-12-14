import { readFile, rename, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const uploadsPlaylistId = 'UU1qFfHXbdgzy188ILJFw68Q';
const channelId = 'UC1qFfHXbdgzy188ILJFw68Q';
const snapshotPath = resolve('data/latest-youtube.json');
const safeApiErrorCodes = new Set([
  'API_KEY_HTTP_REFERRER_BLOCKED', 'API_KEY_INVALID', 'API_KEY_SERVICE_BLOCKED',
  'SERVICE_DISABLED', 'quotaExceeded', 'dailyLimitExceeded', 'rateLimitExceeded',
  'ipRefererBlocked', 'refererNotAllowed',
]);

function decodeXml(value) {
  const entities = {amp: '&', lt: '<', gt: '>', quot: '"', apos: "'"};
  return value.replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (match, entity) => {
    if (entity[0] !== '#') return entities[entity.toLowerCase()] ?? match;
    const codePoint = entity[1].toLowerCase() === 'x'
      ? Number.parseInt(entity.slice(2), 16)
      : Number.parseInt(entity.slice(1), 10);
    return Number.isInteger(codePoint) && codePoint >= 0 && codePoint <= 0x10ffff ? String.fromCodePoint(codePoint) : match;
  });
}

function readXmlTag(xml, tag) {
  const escapedTag = tag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return xml.match(new RegExp(`<${escapedTag}>([\\s\\S]*?)</${escapedTag}>`))?.[1]?.trim() || '';
}

async function getSafeApiErrorCode(response) {
  try {
    const error = (await response.json())?.error;
    const codes = [error?.status, ...(Array.isArray(error?.errors) ? error.errors.map(item => item?.reason) : [])];
    return codes.find(code => safeApiErrorCodes.has(code)) || '';
  } catch {
    return '';
  }
}

export async function fetchLatestVideo(apiKey, fetcher = fetch, previousSnapshot = null) {
  if (apiKey) {
    try {
      return await fetchLatestVideoFromApi(apiKey, fetcher, previousSnapshot);
    } catch (error) {
      // Fall back to the public channel feed when GitHub-hosted runners are blocked by key referrer restrictions.
      console.warn(`YouTube API unavailable; using the public channel feed. ${error.message}`);
      return {...await fetchLatestVideoFromFeed(fetcher), live: null, upcoming: null, broadcastLookupUnavailable: true};
    }
  }

  return {...await fetchLatestVideoFromFeed(fetcher), live: null, upcoming: null, broadcastLookupUnavailable: true};
}

async function fetchLatestVideoFromApi(apiKey, fetcher, previousSnapshot) {
  const cachedBroadcast = previousSnapshot?.upcoming || (previousSnapshot?.isUpcoming ? previousSnapshot : null) || previousSnapshot?.live;
  const [upcoming, live] = await Promise.all([
    fetchUpcomingBroadcast(apiKey, fetcher),
    fetchCurrentBroadcast(apiKey, fetcher, cachedBroadcast),
  ]);

  const url = new URL('https://www.googleapis.com/youtube/v3/playlistItems');
  url.search = new URLSearchParams({
    part: 'snippet',
    playlistId: uploadsPlaylistId,
    maxResults: '5',
  });

  const payload = await requestYouTube(url, apiKey, fetcher);

  const item = (Array.isArray(payload.items) ? payload.items : []).find(candidate => {
    const title = candidate?.snippet?.title;
    const videoId = candidate?.snippet?.resourceId?.videoId;
    return typeof title === 'string' && !title.toLowerCase().includes('#shorts') &&
      typeof videoId === 'string' && /^[A-Za-z0-9_-]{11}$/.test(videoId);
  });
  if (!item) throw new Error('YouTube API returned no valid recent video; the previous snapshot is unchanged.');

  const {videoId} = item.snippet.resourceId;
  const {title, publishedAt} = item.snippet;
  if (!title.trim() || !Number.isFinite(Date.parse(publishedAt || ''))) {
    throw new Error('YouTube API returned incomplete video details; the previous snapshot is unchanged.');
  }
  const latest = {videoId, title: title.trim(), publishedAt, isUpcoming: false, scheduledStartTime: null};
  return {
    ...latest,
    live: live?.videoId === latest.videoId ? null : live,
    upcoming: [live?.videoId, latest.videoId].includes(upcoming?.videoId) ? null : upcoming,
  };
}

async function fetchUpcomingBroadcast(apiKey, fetcher) {
  const eventType = 'upcoming';
  const searchUrl = new URL('https://www.googleapis.com/youtube/v3/search');
  searchUrl.search = new URLSearchParams({part: 'snippet', channelId, eventType, type: 'video', maxResults: '5', order: 'date'});
  const search = await requestYouTube(searchUrl, apiKey, fetcher);
  const ids = (Array.isArray(search.items) ? search.items : [])
    .map(item => item?.id?.videoId)
    .filter(videoId => typeof videoId === 'string' && /^[A-Za-z0-9_-]{11}$/.test(videoId));
  if (!ids.length) return null;

  const detailsUrl = new URL('https://www.googleapis.com/youtube/v3/videos');
  detailsUrl.search = new URLSearchParams({part: 'snippet,liveStreamingDetails', id: ids.join(',')});
  const details = await requestYouTube(detailsUrl, apiKey, fetcher);
  const now = Date.now();
  const broadcasts = (Array.isArray(details.items) ? details.items : []).map(item => {
    const stream = item?.liveStreamingDetails || {};
    const start = Date.parse(eventType === 'live' ? stream.actualStartTime || '' : stream.scheduledStartTime || '');
    const end = Date.parse(stream.actualEndTime || '');
    return {item, start, end};
  }).filter(({item, start, end}) => Number.isFinite(start) &&
    typeof item?.id === 'string' && typeof item?.snippet?.title === 'string' && item.snippet.title.trim() &&
    start > now)
    .sort((left, right) => left.start - right.start);
  const broadcast = broadcasts[0];
  if (!broadcast) return null;

  return {
    videoId: broadcast.item.id,
    title: broadcast.item.snippet.title.trim(),
    publishedAt: null,
    isUpcoming: eventType === 'upcoming',
    scheduledStartTime: eventType === 'upcoming' ? new Date(broadcast.start).toISOString() : null,
    actualStartTime: null,
    actualEndTime: null,
  };
}

async function fetchCurrentBroadcast(apiKey, fetcher, cachedBroadcast) {
  const videoId = cachedBroadcast?.videoId;
  if (typeof videoId !== 'string' || !/^[A-Za-z0-9_-]{11}$/.test(videoId)) return null;
  const detailsUrl = new URL('https://www.googleapis.com/youtube/v3/videos');
  detailsUrl.search = new URLSearchParams({part: 'snippet,liveStreamingDetails', id: videoId});
  const details = await requestYouTube(detailsUrl, apiKey, fetcher);
  const item = Array.isArray(details.items) ? details.items[0] : null;
  const stream = item?.liveStreamingDetails || {};
  const start = Date.parse(stream.actualStartTime || '');
  const end = Date.parse(stream.actualEndTime || '');
  if (!Number.isFinite(start) || start > Date.now() || (Number.isFinite(end) && end <= Date.now()) ||
    typeof item?.snippet?.title !== 'string' || !item.snippet.title.trim()) return null;
  return {
    videoId: item.id,
    title: item.snippet.title.trim(),
    publishedAt: null,
    isUpcoming: false,
    scheduledStartTime: null,
    actualStartTime: new Date(start).toISOString(),
    actualEndTime: Number.isFinite(end) ? new Date(end).toISOString() : null,
  };
}

async function fetchLatestVideoFromFeed(fetcher) {
  const url = new URL('https://www.youtube.com/feeds/videos.xml');
  url.searchParams.set('channel_id', channelId);

  let response;
  let lastError;
  for (let attempt = 0; attempt < 4; attempt += 1) {
    try {
      response = await fetcher(url, {headers: {Accept: 'application/atom+xml'}, signal: AbortSignal.timeout(15000)});
      if (response.ok) break;
      lastError = new Error(`HTTP ${response.status}`);
      if (response.status < 500 && response.status !== 429) break;
    } catch (error) {
      lastError = error;
    }
    if (attempt < 3) await new Promise(resolve => setTimeout(resolve, 500 * (2 ** attempt)));
  }
  if (!response?.ok) throw new Error(`The public YouTube channel feed failed after retries (${lastError?.message || 'network error'}); the previous snapshot is unchanged.`);

  let xml;
  try {
    xml = await response.text();
  } catch {
    throw new Error('The public YouTube channel feed could not be read; the previous snapshot is unchanged.');
  }

  const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(match => match[1]);
  const entry = entries.map(item => ({
    videoId: readXmlTag(item, 'yt:videoId'),
    title: decodeXml(readXmlTag(item, 'title')),
    publishedAt: readXmlTag(item, 'published'),
  })).find(item => /^[A-Za-z0-9_-]{11}$/.test(item.videoId) &&
    item.title && !item.title.toLowerCase().includes('#shorts') && Number.isFinite(Date.parse(item.publishedAt)));

  if (!entry) throw new Error('The public YouTube channel feed had no valid recent video; the previous snapshot is unchanged.');
  return {...entry, isUpcoming: false, scheduledStartTime: null};
}

async function requestYouTube(url, apiKey, fetcher) {
  let response;
  try {
    response = await fetcher(url, {
      headers: {'X-Goog-Api-Key': apiKey},
      signal: AbortSignal.timeout(15000),
    });
  } catch {
    throw new Error('YouTube API request failed before a response; the previous snapshot is unchanged.');
  }
  if (!response.ok) {
    const code = await getSafeApiErrorCode(response);
    throw new Error(`YouTube API returned HTTP ${response.status}${code ? ` (${code})` : ''}; the previous snapshot is unchanged.`);
  }
  try {
    return await response.json();
  } catch {
    throw new Error('YouTube API returned invalid JSON; the previous snapshot is unchanged.');
  }
}

export async function writeSnapshot(path, video) {
  let existing = '';
  try {
    existing = await readFile(path, 'utf8');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }

  const next = `${JSON.stringify(video, null, 2)}\n`;
  if (existing === next) return false;

  const temporaryPath = `${path}.tmp`;
  await writeFile(temporaryPath, next, {encoding: 'utf8', mode: 0o644});
  await rename(temporaryPath, path);
  return true;
}

async function main() {
  let previousSnapshot = null;
  try {
    previousSnapshot = JSON.parse(await readFile(snapshotPath, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') console.warn('Could not read the previous video snapshot.');
  }
  const video = await fetchLatestVideo(process.env.YOUTUBE_API_KEY, fetch, previousSnapshot);
  const {broadcastLookupUnavailable, ...snapshot} = video;
  if (broadcastLookupUnavailable) {
    const now = Date.now();
    const previousLive = previousSnapshot?.live;
    const previousUpcoming = previousSnapshot?.upcoming || (previousSnapshot?.isUpcoming ? previousSnapshot : null);
    snapshot.live = previousLive && Date.parse(previousLive.actualStartTime || '') > now - 24 * 60 * 60 * 1000 &&
      (!Number.isFinite(Date.parse(previousLive.actualEndTime || '')) || Date.parse(previousLive.actualEndTime) > now)
      ? previousLive : null;
    snapshot.upcoming = previousUpcoming && Date.parse(previousUpcoming.scheduledStartTime || '') > now
      ? previousUpcoming : null;
  }
  const changed = await writeSnapshot(snapshotPath, snapshot);
  if (process.env.GITHUB_OUTPUT) {
    await writeFile(process.env.GITHUB_OUTPUT, `changed=${changed}\n`, {flag: 'a'});
  }
  console.info(changed ? 'Latest video snapshot updated.' : 'Latest video snapshot is unchanged.');
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
