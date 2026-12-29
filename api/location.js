// Vercel derives these headers from the visitor's public IP. Never cache across visitors.
module.exports = function location(req, res) {
  res.setHeader("Cache-Control", "private, no-store");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).end();
  }

  const city = req.headers["x-vercel-ip-city"];
  const timeZone = req.headers["x-vercel-ip-timezone"];
  if (!city || !timeZone) return res.status(204).end();

  let name;
  try {
    name = decodeURIComponent(city).trim();
  } catch {
    return res.status(204).end();
  }
  return res.json({ city: name, timeZone });
};
