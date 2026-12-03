const fs = require("fs");
const { execSync } = require("child_process");

const message = execSync("git log -1 --pretty=%s").toString().trim();
const heure = new Date().toLocaleTimeString("fr-FR");

const ligne = JSON.stringify({ heure, message }) + "\n";
fs.appendFileSync("makingof-scripts/events.jsonl", ligne);

console.log("Commit noté pour le making-of !");