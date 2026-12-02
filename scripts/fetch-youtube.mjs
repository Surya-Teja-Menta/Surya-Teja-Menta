// Updates src/data/youtube.json with the Adyora channel's videos and shorts.
//
//  • With a YouTube Data API key (env YOUTUBE_API_KEY, free from Google Cloud) it lists EVERY upload
//    through the official API.
//  • Without a key it falls back to the channel's public RSS feed, which only lists the latest 15.
//
// New items are merged into what is already saved, so the list only ever grows.
import fs from 'node:fs';
import https from 'node:https';

const CHANNEL_ID = 'UCU0d0h0ofJZ8yFbwE623rpg';
const HANDLE = 'AdyoraAI';
const KEY = process.env.YOUTUBE_API_KEY || '';
const OUT = new URL('../src/data/youtube.json', import.meta.url);

const prev = fs.existsSync(OUT) ? JSON.parse(fs.readFileSync(OUT, 'utf8')) : { videos: [] };
const byId = new Map(prev.videos.map((v) => [v.id, v]));

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

function request(url, method = 'GET') {
  return new Promise((resolve, reject) => {
    const req = https.request(url, { method, headers: { 'user-agent': 'portfolio-sync', 'accept-language': 'en' }, maxHeaderSize: 262144 }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve({ status: res.statusCode, text: Buffer.concat(chunks).toString('utf8') }));
    });
    req.setTimeout(20000, () => req.destroy(new Error('timeout')));
    req.on('error', reject);
    req.end();
  });
}

const found = new Map(); // id -> { id, title, published }

if (KEY) {
  // Official API: the channel's "uploads" playlist holds every public video and short.
  const playlist = 'UU' + CHANNEL_ID.slice(2);
  let page = '';
  do {
    const url =
      `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,contentDetails&maxResults=50&playlistId=${playlist}` +
      `&key=${KEY}${page ? `&pageToken=${page}` : ''}`;
    const res = await request(url);
    const json = JSON.parse(res.text);
    if (json.error) throw new Error(`YouTube API: ${json.error.message}`);
    for (const it of json.items ?? []) {
      const id = it.contentDetails?.videoId;
      const title = it.snippet?.title ?? '';
      if (!id || title === 'Private video' || title === 'Deleted video') continue;
      found.set(id, { id, title, published: it.contentDetails?.videoPublishedAt ?? it.snippet?.publishedAt ?? '' });
    }
    page = json.nextPageToken ?? '';
  } while (page);
} else {
  try {
    const xml = (await request(`https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`)).text;
    for (const m of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
      const e = m[1];
      const id = /<yt:videoId>([^<]+)/.exec(e)?.[1];
      if (!id) continue;
      found.set(id, { id, title: decode(/<title>([^<]*)/.exec(e)?.[1] ?? ''), published: /<published>([^<]+)/.exec(e)?.[1] ?? '' });
    }
  } catch (e) {
    console.warn('RSS failed:', e.message);
  }
}

for (const v of found.values()) byId.set(v.id, { ...(byId.get(v.id) ?? {}), ...v });

// Short or long? /shorts/<id> answers 200 only for a short; a normal video redirects.
for (const v of byId.values()) {
  if (typeof v.short === 'boolean') continue;
  try {
    v.short = (await request(`https://www.youtube.com/shorts/${v.id}`, 'HEAD')).status === 200;
  } catch {
    v.short = false;
  }
}

const videos = [...byId.values()]
  .filter((v) => v.title)
  .sort((a, b) => (b.published || '').localeCompare(a.published || ''));

const same = JSON.stringify(prev.videos) === JSON.stringify(videos);
if (!same) {
  fs.writeFileSync(OUT, JSON.stringify({ channel: `https://www.youtube.com/@${HANDLE}`, videos, updated: new Date().toISOString() }, null, 2) + '\n');
}
console.log(`${videos.length} videos (${videos.filter((v) => v.short).length} shorts)${same ? ', no change' : ', saved'}${KEY ? ' [API]' : ' [RSS]'}`);
