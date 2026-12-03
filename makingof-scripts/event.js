const fs = require("fs");

const type = process.argv[2];            // "fail" ou "win"
const message = process.argv.slice(3).join(" ");
const heure = new Date().toLocaleTimeString("fr-FR");

fs.appendFileSync(
  "makingof-scripts/events.jsonl",
  JSON.stringify({ heure, type, message }) + "\n"
);

console.log("Événement noté : " + type + " · " + message);