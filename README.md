# Ma To-Do List — v6.7.0

Le mode clair ou sombre se choisit dans Paramètres → Affichage. La préférence est enregistrée dans Firebase avec le compte, puis récupérée à la connexion et à l’ouverture des pages connectées. Le mode sombre conserve les couleurs précédentes.

Gérez vos tâches depuis un navigateur, sur téléphone ou ordinateur. Une application Windows basée sur Tauri et Rust utilise la même interface et les mêmes comptes.

[Ouvrir le site](https://sacez53.github.io/To-Do-List/) · [Se connecter ou créer un compte](https://sacez53.github.io/To-Do-List/pages/login.html)

## Application Windows

La version Windows est une application supplémentaire. Le site continue de fonctionner indépendamment. Les pages sont intégrées à l’exécutable ; elles ne sont pas chargées depuis GitHub Pages au démarrage. Une connexion Internet reste nécessaire pour se connecter et synchroniser les tâches avec Firebase.

Installez l’application avec le fichier `Ma To-Do List_6.7.0_x64-setup.exe`, puis ouvrez **Ma To-Do List** depuis le menu Démarrer. Connectez-vous avec le même identifiant et le même mot de passe que sur le site. Attendez la fin de la synchronisation avant de passer d’un appareil à l’autre.

Les sessions et les copies locales sont distinctes entre le navigateur et Windows. Le format des tâches et le chiffrement sont communs. Pendant une session ouverte, les modifications hors ligne sont conservées sur l’appareil, puis synchronisées au retour du réseau. Fermer l’application demande confirmation si des changements ou un export sont encore en cours.

Les exports JSON, CSV et les fichiers de calendrier ouvrent la boîte Windows **Enregistrer sous**. Les liens Google Agenda, Outlook et les autres liens HTTPS externes s’ouvrent dans le navigateur par défaut.

L’application utilise Microsoft Edge WebView2. L’installateur propose son installation si le composant manque. Le paquet créé localement n’a pas de signature de publication Windows. Les mises à jour se font en installant une nouvelle version ; aucune mise à jour automatique n’est configurée.

Pour compiler ou modifier l’application Windows, voir [les instructions Tauri](desktop/README.md).

## Premiers pas

1. Ouvrez le site, puis la page de connexion.
2. Si vous découvrez l’application, choisissez **Créer un compte**. Renseignez un identifiant de 3 à 20 caractères : lettres, chiffres, tiret ou tiret bas. Choisissez votre mot de passe, confirmez-le et sélectionnez la langue.
3. Cliquez sur **Créer mon compte**. Si vous avez déjà un compte, utilisez votre identifiant et votre mot de passe dans l’onglet **Connexion**.
4. Dans **Ajouter une tâche**, saisissez un titre et appuyez sur Entrée ou cliquez sur **Ajouter**.

Votre première tâche apparaît dans **Toutes les tâches**. Elle a le statut **À faire**, une priorité normale et aucune échéance.

Aucune adresse e-mail n’est demandée. Conservez votre identifiant et votre mot de passe : en cas d’oubli du mot de passe, vos tâches ne peuvent pas être récupérées.

## Créer une tâche avec des détails

Cliquez sur **Nouvelle tâche** ou **Formulaire complet**. Si vous avez déjà commencé un titre dans la saisie rapide, il est repris dans le formulaire.

Seul le titre est obligatoire. Vous pouvez aussi renseigner :

| Champ | Choix disponibles |
| --- | --- |
| Statut | À faire, En cours, En attente, Terminé ou Annulé |
| Priorité | Basse, Normale ou Haute |
| Échéance | Une date, avec une heure facultative |
| Notes | Du texte pour garder les informations utiles |

Sur ordinateur, les champs sont affichés ensemble. Sur téléphone, **Continuer** fait avancer dans le formulaire et **Précédent** permet de revenir sans perdre la saisie. **Créer maintenant** enregistre la tâche sans remplir les détails restants. **Sans échéance** permet de passer la date.

Pour programmer « Appeler le garage demain à 14 h », renseignez la date et l’heure dans les champs prévus. Écrire « demain à 14 h » dans le titre ne programme pas l’échéance.

### Ajouter des sous-tâches manuellement

Dans le formulaire de création ou de modification, utilisez **Ajouter une sous-tâche** dans les détails. Chaque tâche peut contenir jusqu’à 30 étapes de 300 caractères. Cochez les étapes terminées, puis enregistrez. Une ligne vide est ignorée. Cocher toutes les étapes ne change pas le statut de la tâche principale. Les sous-tâches sont synchronisées avec la tâche principale et incluses dans les exports JSON et CSV.

Les vues Liste, Kanban et Tableau affichent le nombre d’étapes terminées. Le résumé affiche leur détail en lecture seule ; utilisez **Modifier** pour les changer.

## Valider une tâche

Cochez la case à côté d’une tâche pour la marquer « Terminée » dans les vues Liste, Kanban ou Tableau. Décochez-la pour la remettre « À faire ». La modification est enregistrée sans ouvrir de fenêtre. Au clavier, placez le focus sur la case avec Tab, puis appuyez sur Espace.

## Consulter et modifier une tâche

Cliquez sur le titre ou le texte d’une tâche pour ouvrir son résumé. Vous pouvez y consulter ses notes et son échéance.

Pour changer son contenu, cliquez sur **Modifier**, depuis la liste ou depuis le résumé. Modifiez les champs, puis cliquez sur **Enregistrer**. **Annuler** permet de quitter l’édition sans enregistrer vos changements.

Pour terminer une tâche, ouvrez **Modifier**, choisissez le statut **Terminé**, puis enregistrez. Les badges de statut affichés dans les vues sont informatifs.

Pour reporter une tâche active, ouvrez son résumé et utilisez **Reporter à demain** ou **Choisir une date**. Le report conserve les autres détails de la tâche.

## Retrouver ses tâches

L’application s’ouvre sur **Toutes les tâches**. Utilisez les périodes pour choisir ce que vous souhaitez voir :

| Période | Contenu |
| --- | --- |
| Toutes les tâches | Les tâches non archivées, y compris celles sans date, terminées ou annulées |
| Aujourd’hui | Les tâches actives en retard et celles prévues aujourd’hui |
| À venir | Les tâches actives dont l’échéance est après aujourd’hui |
| Corbeille | Les tâches supprimées encore récupérables |

Les dates suivent le fuseau horaire de votre appareil. Une tâche sans heure passe en retard le lendemain de son échéance ; avec une heure, elle passe en retard à l’heure indiquée.

### Choisir un affichage

| Vue | Utilisation |
| --- | --- |
| Liste | Parcourir les tâches et consulter leurs détails |
| Kanban | Voir les tâches regroupées par statut |
| Tableau | Comparer les informations des tâches en colonnes |

Sur téléphone, faites défiler le Kanban horizontalement pour voir les autres colonnes.

### Rechercher et filtrer

Saisissez du texte dans **Rechercher** pour réduire les résultats. Le menu de tri permet notamment de classer par priorité ou par échéance.

Ouvrez **Filtres avancés** pour sélectionner des statuts, des priorités ou une plage de dates. Vous pouvez aussi afficher les tâches avec notes ou sans date. La recherche et les filtres se combinent avec la période choisie.

Si une tâche semble manquer, revenez dans **Toutes les tâches**, effacez la recherche et cliquez sur **Réinitialiser** dans les filtres. Vérifiez aussi les archives et la corbeille.

## Utiliser le calendrier

Ouvrez **Calendrier** depuis votre espace. La vue **Mois** affiche les tâches actives à leur date d’échéance ; les flèches changent de mois. La vue **Planning** les présente sous forme de liste chronologique.

Une tâche sans échéance reste accessible dans **Toutes les tâches**.

## Ajouter une tâche à son agenda

Ouvrez le résumé d’une tâche, puis **Ajouter à l’agenda**. Vérifiez la date et l’heure, puis choisissez **Google Agenda**, **Outlook**, **Calendrier Apple** ou **Autre application (.ics)**. Avec **Calendrier Apple**, ouvrez le fichier .ics téléchargé dans Calendrier, puis confirmez l’ajout. Le fichier .ics peut aussi être ouvert dans une application de calendrier, selon les réglages de votre appareil.

Sans heure, l’événement occupe la journée entière. Avec une heure, sa durée proposée est d’une heure. Si la tâche n’a pas d’échéance, choisissez une date dans ce panneau : cela ne modifie pas la tâche.

Le titre et les notes sont repris dans l’événement. Pour Google Agenda et Outlook, confirmez l’ajout dans le service choisi. Il s’agit d’une copie ponctuelle : modifier ou supprimer la tâche ensuite ne change pas l’événement déjà ajouté. Répéter l’ajout peut créer des doublons.

## Archiver ou supprimer

### Ranger les tâches terminées

Dans **Paramètres → Archives**, cliquez sur **Archiver toutes les tâches terminées**. Elles quittent les vues habituelles et restent consultables dans cet onglet.

Cliquez sur **Désarchiver** pour remettre une tâche dans les vues habituelles.

### Récupérer une tâche supprimée

Le bouton **Supprimer** du formulaire d’édition place la tâche dans la corbeille après confirmation. La notification **Annuler** permet de revenir immédiatement sur cette suppression.

Vous pouvez aussi ouvrir **Corbeille**, puis choisir **Restaurer**. La tâche conserve ses notes et son échéance, ainsi que ses autres détails.

Une tâche est récupérable pendant **30 jours**. Au-delà, elle ne peut plus être restaurée ; son contenu est effacé au prochain accès ou à la prochaine synchronisation. **Supprimer définitivement** permet de l’effacer avant ce délai, après confirmation.

## Retrouver ses tâches sur un autre appareil

Ouvrez le même site et connectez-vous avec le même compte. L’indicateur en haut de l’espace affiche l’état de synchronisation. Vérifiez qu’elle est terminée avant de changer d’appareil.

Si la connexion est coupée, vous pouvez continuer avec les tâches déjà disponibles sur l’appareil tant que la session reste ouverte. La synchronisation reprend au retour du réseau. Une première connexion nécessite Internet.

En cas d’erreur de synchronisation, gardez la page ouverte et rétablissez la connexion. Si un conflit est signalé après des modifications sur plusieurs appareils, la copie locale est conservée. Vous pouvez l’exporter depuis **Gestion des données**.

## Exporter ses données

1. Connectez-vous à votre compte.
2. Ouvrez **Gestion des données**, dans le pied de page.
3. Choisissez **Export JSON** pour conserver les données structurées, ou **Export CSV** pour les ouvrir dans un tableur.

Les exports comprennent les tâches archivées et celles encore présentes dans la corbeille. Si la synchronisation échoue, le site propose d’exporter la copie locale disponible.

Les fichiers téléchargés contiennent les tâches en clair : conservez-les dans un emplacement privé. Le site ne propose pas de réimportation de ces fichiers.

## Régler son compte et son affichage

Dans **Paramètres → Affichage**, choisissez le français ou l’anglais et la vue par défaut du calendrier. Cliquez sur **Enregistrer les préférences** pour appliquer vos choix.

L’onglet **Compte** permet de changer l’identifiant ou le mot de passe avec confirmation du mot de passe actuel. Une session expirée demande une nouvelle connexion.

Pour quitter votre espace, utilisez **Déconnexion**. La suppression du compte se trouve dans **Paramètres → Zone de danger** ou **Gestion des données**. Elle est définitive : exportez vos données auparavant si vous souhaitez en garder une copie.

## Raccourcis clavier

| Touche | Action |
| --- | --- |
| N | Rejoindre la saisie rapide |
| Maj + N | Ouvrir le formulaire complet |
| ? | Afficher l’aide des raccourcis |
| Échap | Fermer un dialogue |

Les raccourcis de création sont ignorés pendant la saisie dans un champ ou lorsqu’un dialogue est ouvert. Le bouton **Raccourcis clavier** permet aussi de les désactiver sur l’appareil.

## Aide et informations

Après une mise à jour du site, fermez les anciens onglets, puis rouvrez le site si vous voyez encore l’ancienne interface.

Les pages [Confidentialité](https://sacez53.github.io/To-Do-List/pages/confidentialite.html) et [Gestion des données](https://sacez53.github.io/To-Do-List/pages/donnees.html) sont accessibles depuis le pied de page.

Pour la maintenance du dépôt : [règles du projet](AGENTS.md) et [corrections et limites connues](CORRECTIFS_AUDIT.md). Ce dernier document décrit notamment les points restant à vérifier concernant les accès au serveur.

Créé par Sacha G. — 2026.
