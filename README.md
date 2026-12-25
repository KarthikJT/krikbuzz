# Krikbuzz (starter)
Run: `npm start`, then open http://localhost:3000 (Node 18+, nothing to install).

All teams, players, scores and news are fictional demo data. The live match is simulated.

Files: server.js (API + live stream), data.js (data and simulator), public/ (web app).

Included: home, match center (scorecard, commentary, worm chart, info), matches, series and points table,
team squads, player profiles and comparison, news, search, favourites, bookmarks, dark mode.
Favourites and bookmarks are saved in the browser only.

Not yet built: licensed cricket data API, accounts/login, database, push notifications, admin dashboard,
ICC rankings, offline mode, native mobile app, server-rendered SEO pages.

To connect real data: replace the exports and `tick()` in data.js with calls to your provider, keeping the same shapes.
Keep the API key on the server.

## Player photos
Put photos you have the right to use in public/img as p0.jpg, p1.jpg, p2.jpg (same order as `players` in data.js). Without a photo, the cartoon avatar shows. Edit the names in data.js to match.
