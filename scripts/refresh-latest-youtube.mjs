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

export async function fetchLatestVideo(apiKey, fetcher = fetch) {
  if (apiKey) {
    try {
      return await fetchLatestVideoFromApi(apiKey, fetcher);
    } catch (error) {
      // Fall back to the public channel feed when GitHub-hosted runners are blocked by key referrer restrictions.
      console.warn(`YouTube API unavailable; using the public channel feed. ${error.message}`);
    }
  }

  return fetchLatestVideoFromFeed(fetcher);
}

async function fetchLatestVideoFromApi(apiKey, fetcher) {
  const upcomingSearch = new URL('https://www.googleapis.com/youtube/v3/search');
  upcomingSearch.search = new URLSearchParams({
    part: 'snippet',
    channelId,
    eventType: 'upcoming',
    type: 'video',
    maxResults: '5',
    order: 'date',
  });

  const upcomingResponse = await requestYouTube(upcomingSearch, apiKey, fetcher);
  const upcomingItems = Array.isArray(upcomingResponse.items) ? upcomingResponse.items : [];
  const upcomingIds = upcomingItems
    .map(item => item?.id?.videoId)
    .filter(videoId => typeof videoId === 'string' && /^[A-Za-z0-9_-]{11}$/.test(videoId));

  if (upcomingIds.length) {
    const detailsUrl = new URL('https://www.googleapis.com/youtube/v3/videos');
    detailsUrl.search = new URLSearchParams({part: 'snippet,liveStreamingDetails', id: upcomingIds.join(',')});
    const details = await requestYouTube(detailsUrl, apiKey, fetcher);
    const now = Date.now();
    const upcoming = (Array.isArray(details.items) ? details.items : [])
      .map(item => ({item, start: Date.parse(item?.liveStreamingDetails?.scheduledStartTime || '')}))
      .filter(({item, start}) => Number.isFinite(start) && start > now &&
        typeof item?.id === 'string' && typeof item?.snippet?.title === 'string' && item.snippet.title.trim())
      .sort((left, right) => left.start - right.start)[0];

    if (upcoming) {
      return {
        videoId: upcoming.item.id,
        title: upcoming.item.snippet.title.trim(),
        publishedAt: null,
        isUpcoming: true,
        scheduledStartTime: new Date(upcoming.start).toISOString(),
      };
    }
  }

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
  return {videoId, title: title.trim(), publishedAt, isUpcoming: false, scheduledStartTime: null};
}

async function fetchLatestVideoFromFeed(fetcher) {
  const url = new URL('https://www.youtube.com/feeds/videos.xml');
  url.searchParams.set('channel_id', channelId);

  let response;
  try {
    response = await fetcher(url, {headers: {Accept: 'application/atom+xml'}, signal: AbortSignal.timeout(15000)});
  } catch {
    throw new Error('The public YouTube channel feed could not be reached; the previous snapshot is unchanged.');
  }
  if (!response.ok) throw new Error(`The public YouTube channel feed returned HTTP ${response.status}; the previous snapshot is unchanged.`);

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
  const video = await fetchLatestVideo(process.env.YOUTUBE_API_KEY);
  const changed = await writeSnapshot(snapshotPath, video);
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
