// Model health-check proxy controller
export async function getModelHealth(req, res) {
  const base = (process.env.AI_SERVICE_URL || "").trim().replace(/\/+$/, "");
  if (!base) {
    return res.status(500).json({ success: false, error: "AI_SERVICE_URL not set in server/.env" });
  }
  const url = `${base}/api/health`;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const r = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);
    const data = await r.json();
    res.json({ success: true, model: data.model || "unknown", device: data.device || "unknown" });
  } catch (e) {
    console.error("[ModelHealth] cannot reach AI service:", e.message);
    res.status(502).json({ success: false, error: "Unable to reach AI inference server" });
  }
}
