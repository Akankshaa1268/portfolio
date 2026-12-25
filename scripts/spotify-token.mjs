// run once on your own computer:  node scripts/spotify-token.mjs
// it asks for your client id and secret, opens the Spotify login, and prints the refresh token
import http from 'node:http'
import { randomBytes } from 'node:crypto'
import { createInterface } from 'node:readline/promises'

const REDIRECT = 'http://127.0.0.1:8888/callback'
const rl = createInterface({ input: process.stdin, output: process.stdout })
const id = (await rl.question('Client ID: ')).trim()
const secret = (await rl.question('Client secret: ')).trim()
rl.close()

const state = randomBytes(12).toString('hex')
const login = 'https://accounts.spotify.com/authorize?' + new URLSearchParams({
  client_id: id, response_type: 'code', redirect_uri: REDIRECT, state,
  scope: 'user-read-currently-playing user-read-recently-played',
})

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, REDIRECT)
  if (url.pathname !== '/callback') return res.writeHead(404).end()
  const done = (msg) => { res.end(msg); server.close() }
  if (url.searchParams.get('state') !== state || !url.searchParams.get('code')) {
    console.log('\nLogin was cancelled or did not match. Run the script again.')
    return done('Something went wrong, check the terminal.')
  }
  const r = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: { authorization: 'Basic ' + Buffer.from(`${id}:${secret}`).toString('base64'), 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'authorization_code', code: url.searchParams.get('code'), redirect_uri: REDIRECT }),
  })
  const d = await r.json()
  console.log(d.refresh_token ? `\nSPOTIFY_REFRESH_TOKEN:\n${d.refresh_token}\n` : `\nSpotify refused: ${d.error_description || d.error}`)
  done('Done, go back to the terminal.')
}).listen(8888, '127.0.0.1', () => console.log(`\nOpen this link and log in:\n\n${login}\n`))
