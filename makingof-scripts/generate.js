const fs = require("fs");

const lignes = fs
  .readFileSync("makingof-scripts/events.jsonl", "utf8")
  .trim()
  .split("\n")
  .slice(-10);

const prompt =
  "Tu es un commentateur sportif ultra enthousiaste qui commente en direct " +
  "une équipe d'étudiants qui code pendant la Nuit de l'info. " +
  "Écris UN post pour les réseaux sociaux : moins de 280 caractères, " +
  "une accroche percutante dès la première phrase, de l'humour, " +
  "un détail concret tiré des événements, et le hashtag #NuitDeLInfo.\n\n" +
  "Voici les derniers événements :\n" + lignes.join("\n");

fs.writeFileSync("makingof-scripts/prompt.txt", prompt);
console.log("\n--- COPIEZ CECI DANS CLAUDE ---\n\n" + prompt);