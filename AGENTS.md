# AGENTS.md — Portfolio Youri Figuié

Répondre en français, brièvement.

Avant de modifier quoi que ce soit, lire dans cet ordre :
1. `CLAUDE.md` : règles du projet, identité, faits autorisés. **Elles s'appliquent à tout agent**, Codex compris.
2. `docs/portfolio-but2.md` : le travail en cours, demandé par l'IUT.
3. `DESIGN.md` : avant toute évolution visuelle (DA « Crimson », modes noir et blanc).

## À ne jamais oublier
- **Ne rien inventer** : mission, compétence, date, grade, résultat, autocritique. Une donnée manquante
  reste un champ vide, qui ne s'affiche pas, et se signale à Youri.
- Rien de sensible sur Collins Aerospace ni sur la réserve opérationnelle.
- Eddie Fisher est crédité sur chaque projet d'école, jamais sur les projets personnels.
- `client/src/content/competences.ts` est généré depuis le référentiel officiel : ne pas le modifier.
- **Un push sur `main` met le site en ligne.** Aucun push ni fusion sans l'accord de Youri.

## Commandes
- Lancer : `npm run dev:client` → http://localhost:5000
- Vérifier : `npm run check && npm run build:gh-pages`
- Prévisualiser le build : `npx vite preview --base /Portofolio-Youri/`
- Relire le rendu à 375 et 1440 px, en mode noir **et** en mode blanc.
