const functions = require("firebase-functions/v1");
const fetch = require("node-fetch");

// GANTI DENGAN TOKEN PRERENDER.IO ANDA
const PRERENDER_TOKEN = "ozizuTSmv6BpptN4ppW5";

const BOT_USER_AGENTS = [
  "googlebot", "bingbot", "facebookexternalhit", "twitterbot",
  "linkedinbot", "whatsapp", "telegrambot", "prerender", "discordbot",
];

exports.app = functions.https.onRequest(async (req, res) => {
  const userAgent = (req.headers["user-agent"] || "").toLowerCase();
  const isBot = BOT_USER_AGENTS.some((bot) => userAgent.includes(bot));
  
  const siteUrl = `https://${req.hostname}${req.originalUrl}`;

  // Jika pengunjung adalah BOT, teruskan ke Prerender.io
  if (isBot) {
    try {
      const prerenderUrl = `https://service.prerender.io/${siteUrl}`;
      const response = await fetch(prerenderUrl, {
        headers: { "X-Prerender-Token": PRERENDER_TOKEN },
      });
      const body = await response.text();
      return res.status(response.status).send(body);
    } catch (error) {
      console.error("Prerender error:", error);
      // Jika prerender gagal, sajikan halaman biasa sebagai fallback
    }
  }

  // Jika pengunjung adalah PENGGUNA BIASA atau Prerender gagal
  try {
    const response = await fetch(`https://${req.hostname}/index.html`);
    const body = await response.text();
    return res.send(body);
  } catch (error) {
    console.error("Error fetching index.html:", error);
    return res.status(500).send("Application failed to load.");
  }
});