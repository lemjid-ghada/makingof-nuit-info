const fs = require("fs");

const dossier = "makingof-scripts/a-publier";
fs.mkdirSync(dossier, { recursive: true });

// Dernier post
const posts = fs
  .readFileSync("makingof-scripts/posts.txt", "utf8")
  .replace(/^\uFEFF/, "")
  .trim()
  .split("\n---\n");
const post = posts[posts.length - 1].trim();

// Copier la vidéo et écrire la légende
fs.copyFileSync("makingof-scripts/reel.mp4", dossier + "/reel.mp4");
fs.writeFileSync(dossier + "/legende.txt", post, "utf8");

console.log("Paquet prêt dans : " + dossier);