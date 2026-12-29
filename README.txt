MON PETIT BUDGET
Projet PICC 2 - LPGI 2 - CFPP / UGB - 2026-2027
Sujet 5 : Mon petit budget
Groupe 2


==================================================
1. LES MEMBRES DU GROUPE
==================================================

- Ndeye Gnagna Niang
- Papa Ibrahima Seck
- Mamadou Var


==================================================
2. NOTRE PROJET
==================================================

Pour ce projet, nous avons choisi le sujet 5 « Mon petit budget ». L'idée
est de faire une petite application web qui aide un étudiant à suivre ses
dépenses du mois et à voir combien il lui reste.

On a fait le choix de ne pas utiliser de serveur ni de base de données.
L'application s'ouvre directement dans le navigateur et marche même sans
connexion Internet. Il n'y a rien à installer.

Le projet est composé de deux pages :

- index.html : c'est la version principale de l'application, celle qui
  contient toutes les fonctionnalités demandées dans le sujet.
- vue.html : c'est une deuxième version qu'on a faite en plus, avec
  Vue.js 3, pour le bonus.


==================================================
3. CE QUE CONTIENT LE DOSSIER
==================================================

Voici les fichiers du projet :

- index.html
- vue.html
- README.txt

Le dossier css contient :
- bootstrap.min.css
- style.css

Le dossier js contient :
- script.js
- vue.global.prod.js
- vue-app.js

Le dossier img contient :
- logo.svg


==================================================
4. COMMENT OUVRIR LE PROJET
==================================================

1. Décompresser l'archive du projet.
2. Ouvrir index.html avec un navigateur récent (Chrome, Edge ou Firefox).
3. Pour voir la version bonus, ouvrir vue.html ou cliquer sur « Démo Vue ».

Il n'y a aucune installation à faire.


==================================================
5. LES DONNÉES DE DÉPART
==================================================

Au départ, l'application contient déjà des dépenses pour qu'on puisse
tester tout de suite les différentes fonctionnalités.

- 10 dépenses dans 6 catégories différentes.
- 3 moyens de paiement : Espèces, Wave et Orange Money.
- Budget de départ : 60 000 FCFA.
- Total des dépenses : 23 200 FCFA.
- Solde restant : 36 800 FCFA.
- Plus grosse dépense : 5 000 FCFA.

La catégorie « Autres » est vide au départ. On l'a fait exprès pour
pouvoir tester le message qui s'affiche quand le filtre ne trouve aucune
dépense.


==================================================
6. CE QUE FAIT L'APPLICATION
==================================================

6.1. La version principale (index.html)

Dans cette page, l'utilisateur peut :

- voir la liste de ses dépenses ;
- voir le total dépensé, le solde restant et la plus grosse dépense, qui
  sont recalculés à chaque fois ;
- filtrer les dépenses par catégorie, avec le choix « Toutes » pour tout
  afficher ;
- ajouter une nouvelle dépense en remplissant le formulaire ;
- voir un message quand un champ est mal rempli ou quand la dépense est
  bien ajoutée ;
- changer son budget mensuel ;
- garder ses données même après avoir fermé ou actualisé la page ;
- revenir aux données de départ avec le bouton « Réinitialiser les données » ;
- voir le solde passer en rouge avec la mention « Solde négatif » quand il
  devient négatif.

L'affichage s'adapte aussi aux téléphones et aux ordinateurs.

6.2. La version bonus (vue.html)

On a refait la même application avec Vue.js 3. On y retrouve la liste des
dépenses, le filtre, l'ajout, la modification du budget, les messages de
validation, le solde négatif et la réinitialisation.

Les deux pages sont indépendantes. Les données enregistrées dans l'une ne
sont pas visibles dans l'autre.


==================================================
7. OÙ SONT ENREGISTRÉES LES DONNÉES
==================================================

L'application utilise le localStorage du navigateur pour sauvegarder les
informations.

Pour index.html :
- picc2_budget_depenses : la liste des dépenses.
- picc2_budget_mensuel : le budget mensuel.

Pour vue.html :
- picc2_vue_depenses : la liste des dépenses.
- picc2_vue_budget : le budget mensuel.

Les données restent sur l'ordinateur ou le téléphone utilisé. Elles ne sont
pas chiffrées, donc il vaut mieux ne pas mettre de vraies informations
bancaires.


==================================================
8. LES TESTS QU'ON A FAITS
==================================================

On a testé l'application plusieurs fois pour vérifier que tout marche.

- Au départ, on a bien 10 dépenses, un budget de 60 000 FCFA, un total de
  23 200 FCFA, un solde de 36 800 FCFA et une plus grosse dépense de
  5 000 FCFA.
- Avec le filtre « Nourriture », on voit 3 dépenses. Avec « Autres », le
  message s'affiche parce qu'il n'y a rien. Avec « Toutes », on retrouve les
  10 dépenses.
- Quand on ajoute une dépense, le total passe à 24 200 FCFA et le solde à
  35 800 FCFA.
- Un montant de 0 est refusé avec un message d'erreur.
- Un budget négatif est refusé. Avec 20 000 FCFA de budget, le solde passe
  à -3 200 FCFA et « Solde négatif » s'affiche en rouge.
- Après avoir actualisé la page avec F5, les dépenses ajoutées et le
  nouveau budget sont toujours là.
- Le bouton « Réinitialiser les données » remet bien les 10 dépenses et le
  budget de 60 000 FCFA.
- On a refait les mêmes tests sur la page vue.html.
- On a aussi regardé le rendu sur ordinateur et sur petit écran.

Pour l'instant, on n'a pas rencontré de problème après ces tests.


==================================================
9. COMMENT ON S'EST PARTAGÉ LE TRAVAIL
==================================================

- Papa Ibrahima Seck s'est occupé de la partie JavaScript : les données,
  l'affichage des dépenses, les statistiques, la validation des
  formulaires, la sauvegarde et la réinitialisation. C'est lui qui a fait
  les tests de cette partie.

- Mamadou Var s'est occupé du HTML, du design avec Bootstrap et CSS, du
  logo et de l'adaptation de l'application aux différents écrans. Il a
  aussi fait les tests d'affichage et vérifié l'accessibilité.

- Ndeye Gnagna Niang s'est occupée de la version bonus en Vue.js 3, donc
  les fichiers vue.html et js/vue-app.js. Elle a aussi écrit le README,
  testé la version bonus et vérifié l'archive du projet.

- Pour travailler ensemble, on a utilisé GitHub. Ça nous a permis de
  partager le code et de suivre les modifications de chacun.

- Au final, les trois membres ont relu et testé le projet en entier.


==================================================
10. SOURCES ET VERSIONS
==================================================

- Les données de départ, on les a créées nous-mêmes à partir d'exemples de
  dépenses courantes d'un étudiant. Il n'y a aucune vraie donnée
  personnelle. Les mêmes données sont dans js/script.js et js/vue-app.js.
- Bootstrap 5.3.3 : c'est la version locale fournie pendant le cours, dans
  css/bootstrap.min.css.
- Vue.js 3.5.44 : c'est la version de production utilisée pour la page
  bonus, dans js/vue.global.prod.js.
- Le logo a été fait par le groupe et enregistré dans img/logo.svg.

On n'a utilisé aucune autre bibliothèque, aucun CDN et aucune police
externe.


==================================================
11. QUELQUES REMARQUES
==================================================

- Pour revenir aux données de départ, il suffit de cliquer sur
  « Réinitialiser les données ».
- L'application marche sans Internet en ouvrant directement index.html ou
  vue.html.
- Les données enregistrées dépendent de la façon dont la page est ouverte.
  Par exemple, ce qui est enregistré depuis http://localhost ne sera pas
  visible si on ouvre ensuite le fichier directement en file://.
