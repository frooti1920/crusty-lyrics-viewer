export async function onRequest({ request }) {
  const url = new URL(request.url);
  const query = (url.searchParams.get("q") || "").trim();
  if (!query) return Response.json({ error: "Missing q parameter" }, { status: 400 });
  if (query.length > 200) return Response.json({ error: "Query is too long" }, { status: 400 });

  const upstream = new URL("https://lrclib.net/api/search");
  upstream.searchParams.set("q", query);

  try {
    const response = await fetch(upstream.toString(), {
      headers: {
        "Accept": "application/json",
        "User-Agent": "CRUSTY-Lyrics-Viewer/1.0"
      }
    });
    const body = await response.text();
    return new Response(body, {
      status: response.status,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=60",
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch {
    return Response.json({ error: "LRCLIB is temporarily unavailable" }, { status: 502 });
  }
}