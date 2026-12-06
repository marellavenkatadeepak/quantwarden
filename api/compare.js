import { compareAgainstIndependentEngine } from "../web/src/compare.js";

export default async function handler(req, res) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
        res.status(204).end();
        return;
    }

    let body = req.body;
    if (typeof body === "string") {
        try { body = JSON.parse(body); } catch (_) {}
    }
    const domain = (body && (body.domain || body.target)) || (req.query && (req.query.domain || req.query.target));

    if (!domain) {
        res.status(400).json({ ok: false, error: "Missing required 'domain' parameter." });
        return;
    }

    try {
        const result = await compareAgainstIndependentEngine(domain, { ai: false });
        res.status(200).json({ ok: true, data: result });
    } catch (err) {
        res.status(500).json({ ok: false, error: err?.message || String(err) });
    }
}