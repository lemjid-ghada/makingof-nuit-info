const { execSync } = require("child_process");

const entree = "makingof-scripts/card.png";
const sortie = "makingof-scripts/reel.mp4";

// Carte au centre d'un fond vertical 1080x1920, avec fondu entrée/sortie
const filtres = [
  "scale=1080:1080",
  "pad=1080:1920:0:420:color=0x1a1a2e",
  "fade=t=in:st=0:d=0.6",
  "fade=t=out:st=5.4:d=0.6",
  "format=yuv420p",
].join(",");

execSync(
  `ffmpeg -y -loop 1 -i ${entree} -vf "${filtres}" -t 6 -r 30 ${sortie}`,
  { stdio: "ignore" }
);

console.log("Reel créé : " + sortie);