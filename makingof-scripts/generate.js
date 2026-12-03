const fs = require("fs");

const lignes = fs
  .readFileSync("makingof-scripts/events.jsonl", "utf8")
  .trim()
  .split("\n")
  .slice(-10)
  .map((l) => JSON.parse(l));

const persona =
  "Tu es un commentateur sportif ultra enthousiaste qui commente en direct " +
  "une équipe d'étudiants qui code pendant la Nuit de l'info. " +
  "Écris UN post pour les réseaux sociaux : moins de 280 caractères, " +
  "une accroche percutante dès la première phrase, de l'humour, " +
  "un détail concret tiré des événements, et le hashtag #NuitDeLInfo.";

fetch("https://api.anthropic.com/v1/messages", {
  method: "POST",
  headers: {
    "content-type": "application/json",
    "x-api-key": process.env.ANTHROPIC_API_KEY,
    "anthropic-version": "2023-06-01",
  },
  body: JSON.stringify({
    model: "claude-sonnet-5-5",
    max_tokens: 300,
    system: persona,
    messages: [
      {
        role: "user",
        content: "Voici les derniers événements :\n" + JSON.stringify(lignes),
      },
    ],
  }),
})
  .then((r) => r.json())
  .then((d) => {
    if (!d.content) return console.log("Erreur :", d);
    const texte = d.content[0].text;
    console.log("\n--- POST GÉNÉRÉ ---\n" + texte);
    fs.appendFileSync("makingof-scripts/posts.txt", texte + "\n---\n");
  });