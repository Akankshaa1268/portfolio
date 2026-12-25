// GET /api/spotify -> { now: song | null, recent: [song] } newest first
// needs SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET and SPOTIFY_REFRESH_TOKEN in the Vercel settings
let saved = { token: '', until: 0 }

async function token() {
  if (Date.now() < saved.until) return saved.token
  const { SPOTIFY_CLIENT_ID: id, SPOTIFY_CLIENT_SECRET: secret, SPOTIFY_REFRESH_TOKEN: refresh } = process.env
  if (!id || !secret || !refresh) throw new Error('spotify keys are not set in vercel')
  const r = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: { authorization: 'Basic ' + Buffer.from(`${id}:${secret}`).toString('base64'), 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refresh }),
  })
  if (!r.ok) throw new Error(`spotify login failed (${r.status}). if it worked before, make a new refresh token`)
  const d = await r.json()
  saved = { token: d.access_token, until: Date.now() + (d.expires_in - 60) * 1000 }
  return saved.token
}

const song = (t, at) => ({
  title: t.name,
  artist: (t.artists || []).map((a) => a.name).join(', '),
  cover: t.album?.images?.[1]?.url || t.album?.images?.[0]?.url || '',
  url: t.external_urls?.spotify || '',
  at,
})

export default async function handler(req, res) {
  try {
    const headers = { authorization: `Bearer ${await token()}` }
    const [n, r] = await Promise.all([
      fetch('https://api.spotify.com/v1/me/player/currently-playing', { headers }),
      fetch('https://api.spotify.com/v1/me/player/recently-played?limit=30', { headers }),
    ])
    if (!r.ok) throw new Error(`spotify said ${r.status}`)
    const playing = n.status === 200 ? await n.json() : null // 204 means nothing is playing
    const items = (await r.json()).items || []
    const recent = items
      .map((i) => song(i.track, Date.parse(i.played_at)))
      .filter((s, i, all) => i === 0 || s.url !== all[i - 1].url)
      .slice(0, 15)
    const now = playing?.is_playing && playing.item?.type === 'track' ? song(playing.item, Date.now()) : null
    res.setHeader('cache-control', 's-maxage=20, stale-while-revalidate=60')
    res.status(200).json({ now, recent })
  } catch (e) {
    res.setHeader('cache-control', 'no-store')
    res.status(502).json({ error: String(e.message || e) })
  }
}
