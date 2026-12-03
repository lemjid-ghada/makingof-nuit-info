# Making-of automatisé · Nuit de l'info

Chaque commit de l'équipe devient du contenu pour les réseaux sociaux, avec un maximum d'automatisation.

## Comment ça marche
1. **Capture** : un hook git (post-commit) note chaque commit dans events.jsonl.
2. **Texte** : un script prépare le prompt, l'IA écrit le post avec le persona « commentateur sportif ».
3. **Image** : une carte PNG est générée depuis une page HTML (Edge headless).
4. **Vidéo** : ffmpeg transforme la carte en reel vertical.
5. **Publication** : le paquet est prêt dans a-publier/.

## Lancer
- Installer le hook : copier makingof-scripts/hooks/post-commit vers .git/hooks/post-commit
- node makingof-scripts/generate.js (prompt)
- node makingof-scripts/card.js (image)
- node makingof-scripts/reel.js (vidéo)
- node makingof-scripts/pack.js (paquet)

## Liens
- Réseau social (Reel 1) : https://www.instagram.com/reel/Dgfz_26xz-m/
- Réseau social (Reel 2) : https://www.instagram.com/reel/Dgf5eephQq0/?utm_source=ig_web_copy_link&knvt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==
- Réseau social (Reel 3):https://www.instagram.com/reel/DggFrEZhqNQ/?utm_source=ig_web_copy_link&bqrl=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==
- Journal des itérations : voir ITERATIONS.md