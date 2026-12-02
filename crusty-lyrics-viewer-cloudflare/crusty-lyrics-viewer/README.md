# CRUSTY Lyrics Viewer (Cloudflare Pages)

A static, responsive CRUSTY-themed lyrics search page with a Cloudflare Pages Function proxy to LRCLIB.

## Deploy

1. Create a GitHub repository, for example `crusty-lyrics-viewer`.
2. Upload the contents of this folder to the repository root (not the enclosing ZIP).
3. In Cloudflare Dashboard, open **Workers & Pages → Create → Pages → Connect to Git**.
4. Select the repository.
5. Build settings:
   - Framework preset: **None**
   - Build command: leave blank
   - Build output directory: `/` (if the dashboard requires a value, use `.`)
6. Deploy. Cloudflare Pages automatically detects the `functions/api/search.js` function.
7. Your site will be available at `https://YOUR-PROJECT.pages.dev`.

## Test

Open:
`https://YOUR-PROJECT.pages.dev/?q=Young%20%26%20Dumb%20Raquel%20Castro`

The search page calls the same-origin `/api/search` function, which fetches JSON from LRCLIB. The page formats the results as readable cards.

## Connect CRUSTY

After deployment, update the source URL in `panel.go` inside `playerLyricsContent()`:

```go
link := "https://YOUR-PROJECT.pages.dev/?q=" + url.QueryEscape(track.TrackName+" "+track.ArtistName)
```

Replace `YOUR-PROJECT` with your actual Cloudflare Pages project name. Keep the `/api/search` endpoint in the Pages Function; the bot's link should point to the human-friendly page, not the API.

No API key or secret is required. The site uses LRCLIB's public search API.
