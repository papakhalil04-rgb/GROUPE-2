Projet PICC 2 — GROUPE-2
Sujet choisi : Sujet 5 — Mon petit budget

Membres :
- Ndeye Gnagna Niang
- Mamadou Var
- Papa Ibrahima Seck

Présentation :
Application web interactive de suivi des dépenses mensuelles d'un étudiant.
Deux pages, à ouvrir directement dans un navigateur récent, hors ligne :
- index.html : application principale (socle E1–E8 + spécifique Sujet 5) ;
- vue.html   : page bonus Vue.js 3 (même charte, mêmes données de départ).
Aucun serveur, aucune base de données, aucune installation.

Fichiers :
- index.html, vue.html
- css/bootstrap.min.css, css/style.css
- js/script.js, js/vue.global.prod.js, js/vue-app.js
- img/logo.svg
- README.txt

Pour ouvrir le projet :
1. Décompresser l'archive dans un dossier.
2. Ouvrir index.html dans un navigateur récent (Chrome, Edge ou Firefox).
3. Pour la page bonus, ouvrir vue.html (ou cliquer sur « Démo Vue »).

Données de départ :
- 10 dépenses réparties sur 6 catégories et 3 moyens de paiement.
- Budget initial : 60 000 FCFA.
- Total des dépenses : 23 200 FCFA.
- Solde initial : 36 800 FCFA.
- Plus grosse dépense : 5 000 FCFA.
- Catégorie « Autres » vide au départ pour tester l'état vide du filtre.

Exigences réalisées (index.html) :
- E1 : tableau de 10 dépenses, 5 propriétés par objet (libelle, categorie,
  montant, jour, moyen), dont un nombre et une catégorie.
- E2 : fonction afficher() avec boucle for, createElement, textContent, append
  et gabarits de chaîne ; au moins 3 propriétés affichées par carte.
- E3 : total dépensé, solde restant et plus grosse dépense, recalculés par boucles.
- E4 : filtre par catégorie avec <select> et événement change ; option Toutes.
- E5 : formulaire d'ajout (5 champs dont un nombre et un select), submit,
  preventDefault(), push.
- E6 : validation HTML (required, min, max, step, minlength) et validation
  JavaScript avec if, message clair, classList ; confirmation et reset().
- E7 : localStorage + JSON.stringify/JSON.parse pour les dépenses et le budget ;
  bouton Réinitialiser restaurant les données de départ.
- E8 : Bootstrap 5 local, navbar, container/row/col-md-*, cartes, boutons,
  affichage sur une colonne sur téléphone.
- Spécifique au sujet : budget mensuel persistant, solde négatif en rouge avec
  la mention textuelle « Solde négatif ».

Clés de stockage de index.html :
- picc2_budget_depenses : tableau JSON des dépenses ;
- picc2_budget_mensuel : budget mensuel.

Bonus Vue.js 3 (vue.html) :
- Vue.js 3 global local (js/vue.global.prod.js), Vue.createApp(...).mount("#app").
- data : depenses, budget, filtre, champs du formulaire, messages.
- v-for avec :key pour la liste ; v-model pour le filtre et le formulaire.
- @submit.prevent pour l'ajout et push dans depenses ; @click pour le budget
  et la réinitialisation.
- v-if / v-else pour l'état vide et les messages.
- :class pour le solde négatif.
- Filtre, statistiques, budget, validation, solde négatif et réinitialisation.
- Persistance dédiée : picc2_vue_depenses et picc2_vue_budget.
- Les deux pages sont indépendantes : les données de l'une n'apparaissent
  pas dans l'autre.

Clés de stockage de vue.html :
- picc2_vue_depenses : tableau JSON des dépenses de la page bonus ;
- picc2_vue_budget : budget mensuel de la page bonus.

Ce qui ne fonctionne pas :
- Aucun problème connu après les tests effectués.

Répartition du travail :
- [Membre 1] : données, affichage, statistiques, validation JavaScript,
  persistance, réinitialisation, logique de vue-app.js, tests de la logique.
- [Membre 2] : structure HTML, Bootstrap, CSS, logo, formulaire, messages,
  responsive, accessibilité, template vue.html, tests d'affichage et tests Vue.
- Les deux membres ont relu, testé et validé l'ensemble.

Sources et versions :
- Jeu de données initial : créé par le groupe, inspiré de dépenses étudiantes
  réalistes en FCFA ; aucune donnée personnelle réelle. Il est dupliqué à
  l'identique dans js/script.js et js/vue-app.js pour que les deux pages
  restent autonomes.
- Bootstrap 5.3.3 : fichier local css/bootstrap.min.css, copie non modifiée
  fournie en cours (licence MIT, https://getbootstrap.com/).
- Vue.js 3.5.44 : fichier local js/vue.global.prod.js, version globale de
  production, copie non modifiée fournie en cours / récupérée depuis la
  distribution officielle (licence MIT, https://vuejs.org/).
- Logo : img/logo.svg, créé par le groupe (SVG original, aucune image externe).
- Aucune autre bibliothèque, aucun CDN, aucune police distante.

Remarques :
- Les données sont stockées uniquement dans le localStorage du navigateur,
  non chiffré ; ne pas saisir de données bancaires réelles.
- Pour repartir des données de départ : bouton « Réinitialiser les données »
  sur chaque page.
- Pour tester hors ligne : ouvrir index.html puis vue.html sans connexion.
- Le stockage est lié à l'origine d'ouverture : les données saisies via un
  serveur local (http://localhost) ne sont pas visibles en file://.
