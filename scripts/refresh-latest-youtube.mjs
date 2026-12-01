import { readFile, rename, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const uploadsPlaylistId = 'UU1qFfHXbdgzy188ILJFw68Q';
const snapshotPath = resolve('data/latest-youtube.json');
const safeApiErrorCodes = new Set([
  'API_KEY_HTTP_REFERRER_BLOCKED', 'API_KEY_INVALID', 'API_KEY_SERVICE_BLOCKED',
  'SERVICE_DISABLED', 'quotaExceeded', 'dailyLimitExceeded', 'rateLimitExceeded',
  'ipRefererBlocked', 'refererNotAllowed',
]);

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
  if (!apiKey) throw new Error('YOUTUBE_API_KEY repository secret is missing.');

  const url = new URL('https://www.googleapis.com/youtube/v3/playlistItems');
  url.search = new URLSearchParams({
    part: 'snippet',
    playlistId: uploadsPlaylistId,
    maxResults: '5',
  });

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

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error('YouTube API returned invalid JSON; the previous snapshot is unchanged.');
  }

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
  return {videoId, title: title.trim(), publishedAt};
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
