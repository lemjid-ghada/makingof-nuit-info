const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");
const { pathToFileURL } = require("url");

// 1. Lire le dernier post (et enlever un éventuel caractère invisible au début)
const posts = fs
  .readFileSync("makingof-scripts/posts.txt", "utf8")
  .replace(/^\uFEFF/, "")
  .trim()
  .split("\n---\n");
const post = posts[posts.length - 1].trim();

// 2. Compter les commits et récupérer l'heure
const events = fs
  .readFileSync("makingof-scripts/events.jsonl", "utf8")
  .trim()
  .split("\n");
const nbCommits = events.length;
const heure = new Date().toLocaleTimeString("fr-FR", {
  hour: "2-digit",
  minute: "2-digit",
});

// 3. Fabriquer la page HTML
const echapper = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const html = `<!DOCTYPE html>
<html><head><meta charset="utf-8"><style>
  body { margin:0; width:1080px; height:1080px; box-sizing:border-box;
    padding:70px; display:flex; flex-direction:column; justify-content:space-between;
    background:linear-gradient(135deg,#1a1a2e,#16213e,#0f3460);
    color:white; font-family:'Segoe UI',Arial,sans-serif; }
  .titre { font-size:34px; color:#e94560; font-weight:bold; letter-spacing:3px; }
  .post { font-size:46px; line-height:1.4; }
  .stats { display:flex; gap:40px; font-size:30px; }
  .stat { background:rgba(255,255,255,0.1); padding:20px 30px; border-radius:16px; }
  .stat b { color:#e94560; font-size:44px; display:block; }
</style></head><body>
  <div class="titre">🔴 EN DIRECT · NUIT DE L'INFO</div>
  <div class="post">${echapper(post)}</div>
  <div class="stats">
    <div class="stat"><b>${nbCommits}</b>commits</div>
    <div class="stat"><b>${heure}</b>heure</div>
  </div>
</body></html>`;

fs.writeFileSync("makingof-scripts/card.html", html, "utf8");

// 4. Photographier la page avec un navigateur
const estWindows = process.platform === "win32";
const navigateur = estWindows
  ? "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
  : "google-chrome";
const options = estWindows ? "" : "--no-sandbox";
const url = pathToFileURL(path.resolve("makingof-scripts/card.html")).href;
const sortie = path.resolve("makingof-scripts/card.png");

execSync(
  `"${navigateur}" --headless --disable-gpu ${options} --screenshot="${sortie}" --window-size=1080,1080 "${url}"`,
  { stdio: "ignore" }
);

console.log("Image créée : makingof-scripts/card.png");