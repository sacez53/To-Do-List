# Application Windows Tauri

L’interface commune est à la racine du projet, dans `pages/` et `assets/`. Le programme Rust est dans `src-tauri/`. Le fichier `desktop/bridge.js` adapte les téléchargements et les liens externes, et demande confirmation avant de fermer une session avec des changements en attente.

## Développement

Installez Node.js, Rust avec la chaîne `stable-x86_64-pc-windows-msvc`, les outils Visual Studio C++ et Microsoft Edge WebView2. La compilation du paquet Windows se fait sur Windows.

Depuis la racine du projet :

```powershell
npm ci
npm run desktop:dev
```

`desktop:dev` prépare les fichiers publics puis démarre Tauri. Pour une version installable :

```powershell
npm run desktop:build
```

L’installateur NSIS est créé dans `src-tauri/target/release/bundle/nsis/`. L’exécutable est dans `src-tauri/target/release/ma-todo-list.exe`. L’installateur s’installe pour l’utilisateur courant et ajoute les raccourcis Windows. Il télécharge le composant WebView2 si celui-ci manque. Une installation entièrement hors ligne demande que WebView2 soit déjà présent.

Les versions sont alignées dans `package.json`, `src-tauri/Cargo.toml` et `src-tauri/tauri.conf.json`, ainsi que dans les fichiers de version du site. Conservez `src-tauri/Cargo.lock` et `package-lock.json` dans Git. Les fichiers générés et les exécutables ne sont pas versionnés.

## Interface partagée

`npm run desktop:prepare` copie uniquement les pages et les ressources publiques dans `desktop/dist/`. Ce répertoire est reconstruit et ne doit pas être modifié à la main. Les service workers sont désactivés dans cette copie : les fichiers embarqués changent avec la version installée. Le site conserve son service worker et son cache.

Le Worker IA retiré du projet ne fait pas partie de l’application. Aucun paquet Electron n’est utilisé.

La fenêtre charge des pages locales sous l’origine HTTPS Tauri. La politique de contenu autorise les appels Firebase utilisés par le site et le chargement des polices Google. Une police système de repli reste disponible sans réseau. Si l’adresse Firebase change, mettez aussi à jour `connect-src` dans `src-tauri/tauri.conf.json`.

Le navigateur et l’application ont des stockages locaux séparés. Les comptes, le format des données et les algorithmes de chiffrement sont communs. Aucune migration de base de données n’est nécessaire. Les clés de session ne sont pas transmises au code natif par les commandes d’export ou d’ouverture de liens.

Les commandes natives sont limitées à l’ouverture d’un lien HTTPS dans le navigateur, à l’enregistrement d’un export texte après choix du chemin dans une boîte Windows et à la fermeture de la fenêtre. Les pages externes ne sont pas autorisées à remplacer les pages locales de la fenêtre.

## Vérification

```powershell
npm test
npm run test:desktop
npm run test:ui
cargo test --manifest-path src-tauri/Cargo.toml --release
```

Les tests web utilisent Firebase simulé. Les tests de l’adaptation Windows couvrent la préparation des ressources, les exports et la fermeture avec des changements en attente. Les tests Rust vérifient les noms de fichiers et les adresses externes autorisées. Un lancement de l’exécutable reste nécessaire pour vérifier WebView2 sur la machine cible.

Documentation officielle : [prérequis Windows](https://v2.tauri.app/start/prerequisites/), [configuration Tauri](https://v2.tauri.app/reference/config/), [installateurs Windows](https://v2.tauri.app/distribute/windows-installer/).
