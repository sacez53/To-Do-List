# Directives du projet To-Do List

## 1. Périmètre

Le projet contient une application web et une application Windows supplémentaire basée sur Tauri et Rust. L’interface commune reste à la racine, dans `pages/` et `assets/`. Le code natif est dans `src-tauri/` et l’adaptation Windows dans `desktop/`.

Ne pas recréer l’ancien paquet Electron ni `win_app`. Les anciennes obligations d’archivage Windows restent supprimées. Préparer les fichiers Windows avec `npm run desktop:prepare` ; ne pas modifier `desktop/dist/`, qui est généré depuis le site.

## 2. Numéro de version et cache

À chaque mise à jour, incrémenter le numéro de version web selon le versionnage sémantique : patch pour un correctif, mineure pour une évolution fonctionnelle, majeure pour une refonte structurante.

Aligner la version dans `assets/json/version.json`, `package.json`, `package-lock.json`, le titre du `README.md` et les valeurs affichées par défaut dans les pages HTML.

Incrémenter aussi `CACHE_NAME = 'todo-list-cache-v...'` dans `sw.js`. Aligner les suffixes `?v=...` du précache et des pages HTML sur ce nouveau numéro de cache.

## 3. Vérification

Exécuter `npm test` pour les tests de logique. Après une modification d'un parcours ou d'une page, exécuter aussi `npm run test:ui`. Cette recette utilise un navigateur isolé et un serveur Firebase fictif.

Le site est statique et sa publication reste indépendante de l’application Windows. Pour les changements Tauri, exécuter aussi `npm run test:desktop`, `cargo test --manifest-path src-tauri/Cargo.toml` et, lorsque les outils sont disponibles, `npm run desktop:build`. Aligner la version Windows dans `src-tauri/Cargo.toml` et `src-tauri/tauri.conf.json`.

## 4. Comportement des tâches et modales

- Un clic sur le nom ou le texte d'une tâche ouvre uniquement le résumé en lecture seule, avec le titre, les badges, l'échéance et les notes.
- Le bouton « Modifier » ouvre le formulaire éditable avec Enregistrer, Annuler et Supprimer.
- Le bouton « Modifier » du résumé ouvre ce même formulaire d'édition.
