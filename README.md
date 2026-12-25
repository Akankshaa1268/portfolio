# portfolio

Plain HTML, CSS and JS. No build step. Vercel serves the page and runs the two small functions in `api/`.

- `data.js` has the projects, links, skills and photos. Edit this to add a project.
- `api/leetcode.js` reads the public LeetCode calendar. No key needed.
- `api/spotify.js` reads what is playing and the recent plays. Needs three keys.

## Put it live

1. In your portfolio repo: `git checkout -b redesign`
2. Clear the old site from this branch: `git rm -r .` (it stays safe on main)
3. Copy everything from this folder in, including `.gitignore` and `.vercelignore`
4. `git add -A`, `git commit -m "new portfolio design"`, `git push -u origin redesign`
5. Open the preview link Vercel makes for the branch. When you are happy, merge to main.

## Connect Spotify

1. https://developer.spotify.com/dashboard, create an app, tick Web API
2. Redirect URI, exactly: `http://127.0.0.1:8888/callback`
3. On your computer: `node scripts/spotify-token.mjs`, paste the client id and secret, open the link, log in
4. Vercel > project > Settings > Environment Variables, for Production and Preview:
   `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, `SPOTIFY_REFRESH_TOKEN`
5. Redeploy. Check `/api/spotify` in the browser, it should show your songs.

The refresh token lasts 180 days. When the radio stops, do steps 3 to 5 again.
Never commit these keys.
