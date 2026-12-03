const fs = require("fs");
const message = process.argv.slice(2).join(" ");
const heure = new Date().toLocaleTimeString("fr-FR", { hour: '2-digit', minute: '2-digit' });

if (!message) {
  console.log("Erreur : Tu dois écrire un message.");
  process.exit(1);
}

const event = { heure: heure, type: "moment_reel", message: message };
fs.appendFileSync("makingof-scripts/events.jsonl", JSON.stringify(event) + "\n");
console.log(`✅ Moment ajouté à ${heure} : "${message}"`);