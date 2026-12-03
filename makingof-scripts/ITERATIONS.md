# Journal des itérations - Making-of automatisé

## 🛑 Échec 1 : Le dossier hooks manquant et chmod sous Windows
**Problème :** La commande `chmod` n'existe pas sur Windows et le dossier `.git/hooks` n'était pas créé.
**Solution :** Nous avons contourné le problème en utilisant `mkdir .git\hooks -Force` et la commande `Set-Content` de PowerShell. Git gère l'exécution du hook automatiquement sous Windows.

## 🛑 Échec 2 : Crédits API Anthropic épuisés
**Problème :** Le script `generate.js` a bien contacté l'API Claude, mais le compte n'avait plus de crédits (`Your credit balance is too low`).
**Solution :** Nous avons pivoté vers une approche semi-automatique. Le script génère un prompt prêt à l'emploi, et nous le collons dans le chat pour obtenir le texte. C'est un compromis qui nous a permis de continuer à produire du contenu sans bloquer.

## ✅ Succès 1 : Capture automatique des commits
Le hook `post-commit` fonctionne parfaitement. À chaque `git commit`, une ligne est ajoutée dans `events.jsonl`, créant un journal de bord brut de notre avancée.

## ✅ Succès 2 : Génération média automatisée
Le script `card.js` génère une carte PNG à partir du texte, et `reel.js` (via ffmpeg) transforme cette image en une vidéo verticale de 6 secondes avec des fondus. Le pipeline de contenu est opérationnel.