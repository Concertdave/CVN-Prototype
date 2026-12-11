export default async function handler(req, res) {
  res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=604800");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const term = String(req.query.term || "").trim().slice(0, 200);
  if (!term) return res.status(400).json({ error: "A search term is required" });
  const params = new URLSearchParams({
    term,
    entity: "album",
    limit: "50"
  });
  try {
    const upstream = await fetch("https://itunes.apple.com/search?" + params.toString(), {
      headers: { Accept: "application/json" }
    });
    if (!upstream.ok) {
      return res.status(502).json({ error: "Apple artwork search failed", upstreamStatus: upstream.status });
    }
    const data = await upstream.json();
    return res.status(200).json(data);
  } catch (error) {
    return res.status(502).json({ error: "Unable to retrieve artwork from Apple" });
  }
}
