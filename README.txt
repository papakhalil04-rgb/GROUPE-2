MON PETIT BUDGET
Projet PICC 2 - LPGI 2 - CFPP / UGB - 2026-2027
Sujet 5 : Mon petit budget
Groupe-2


==================================================
1. MEMBRES DU GROUPE
==================================================

- Ndeye Gnagna Niang
- Papa Ibrahima Seck
- Mamadou Var


==================================================
2. PRESENTATION DU PROJET
==================================================

Mon petit budget est une application web qui permet aux etudiants de suivre leurs depenses chaque mois et de mieux gerer leur budget.

L'application fonctionne directement dans le navigateur, sans connexion Internet, sans serveur, sans base de donnees et sans installation.

Le projet comprend deux pages :

- index.html : l'application principale, qui repond aux exigences E1 a E8 ainsi qu'aux demandes specifiques du sujet 5.
- vue.html : une deuxieme version de l'application, realisee avec Vue.js 3 a titre de bonus.


==================================================
3. CONTENU DU DOSSIER
==================================================

Voici les differents fichiers et dossiers du projet :

- index.html
- vue.html
- README.txt

Dossier css/
- bootstrap.min.css
- style.css

Dossier js/
- script.js
- vue.global.prod.js
- vue-app.js

Dossier img/
- logo.svg


==================================================
4. COMMENT LANCER LE PROJET
==================================================

Pour utiliser l'application, il suffit de suivre ces etapes :

1. Decompresser le dossier du projet.
2. Ouvrir le fichier index.html avec un navigateur recent (Chrome, Edge ou Firefox).
3. Pour decouvrir la version bonus, ouvrir vue.html ou cliquer sur le bouton "Demo Vue".

Aucune installation supplementaire n'est necessaire.


==================================================
5. DONNEES DE DEPART
==================================================

L'application contient deja quelques depenses pour permettre de tester ses differentes fonctionnalites.

Voici les valeurs de depart :

- 10 depenses reparties dans 6 categories.
- 3 moyens de paiement differents.
- Budget initial : 60 000 FCFA.
- Total des depenses : 23 200 FCFA.
- Solde restant : 36 800 FCFA.
- Plus grosse depense : 5 000 FCFA.

La categorie "Autres" est volontairement laissee vide pour verifier le fonctionnement du filtre lorsqu'aucune depense ne correspond au choix effectue.


==================================================
6. FONCTIONNALITES REALISEES
==================================================

6.1. Application principale - index.html

L'application principale regroupe les fonctionnalites suivantes :

- E1 : creation d'un tableau contenant 10 depenses. Chaque depense possede 5 informations : libelle, categorie, montant, jour et moyen de paiement.

- E2 : affichage des depenses avec la fonction afficher(), une boucle for et les methodes createElement(), textContent et append(). Chaque depense affiche au moins 3 informations.

- E3 : calcul automatique du montant total depense, du solde restant et de la depense la plus elevee.

- E4 : possibilite de filtrer les depenses par categorie grace a une liste deroulante. Le choix "Toutes" permet d'afficher toutes les depenses.

- E5 : ajout de nouvelles depenses a l'aide d'un formulaire contenant 5 champs. Les nouvelles depenses sont ajoutees au tableau avec push().

- E6 : verification des informations saisies grace aux validations HTML et JavaScript. Un message indique si les informations sont correctes ou non. Apres un ajout reussi, un message de confirmation s'affiche et le formulaire est vide.

- E7 : sauvegarde des depenses et du budget dans le localStorage. Les donnees restent disponibles meme apres avoir ferme ou actualise la page. Le bouton "Reinitialiser les donnees" permet de retrouver les valeurs de depart.

- E8 : utilisation de Bootstrap 5 pour organiser les differentes parties de l'application et adapter son affichage aux telephones et aux ordinateurs.


6.2. Fonctionnalites specifiques au sujet 5

En plus des fonctionnalites precedentes, nous avons ajoute :

- La possibilite de modifier le budget mensuel et de conserver la nouvelle valeur apres actualisation de la page.
- L'affichage du solde en rouge lorsqu'il devient negatif, avec le message "Solde negatif".


6.3. Version bonus avec Vue.js 3 - vue.html

Nous avons egalement realise une deuxieme version de l'application avec Vue.js 3.

Elle reprend les principales fonctionnalites de la version classique, notamment :

- La creation de l'application avec Vue.createApp() et son affichage dans #app.
- L'utilisation de data pour gerer les depenses, le budget, les filtres, les champs du formulaire et les messages.
- L'affichage des depenses avec v-for et :key.
- La gestion des champs et du filtre avec v-model.
- L'ajout d'une depense avec @submit.prevent et push().
- La gestion des boutons avec @click.
- L'affichage conditionnel avec v-if et v-else.
- Le changement de couleur du solde grace a :class.

Le filtre, les statistiques, la modification du budget, la validation, le solde negatif et la reinitialisation fonctionnent egalement sur cette version.

Les deux pages sont independantes : les depenses et le budget enregistres sur l'une ne sont pas automatiquement partages avec l'autre.


==================================================
7. STOCKAGE DES DONNEES
==================================================

L'application utilise le localStorage du navigateur pour conserver les informations saisies.

Les donnees sont enregistrees sous les noms suivants :

Pour index.html :
- picc2_budget_depenses : contient la liste des depenses au format JSON.
- picc2_budget_mensuel : contient le budget mensuel.

Pour vue.html :
- picc2_vue_depenses : contient la liste des depenses au format JSON.
- picc2_vue_budget : contient le budget mensuel.

Les donnees restent enregistrees uniquement dans le navigateur utilise. Elles ne sont pas chiffrees. Il est donc preferable de ne pas saisir de veritables informations bancaires.


==================================================
8. TESTS EFFECTUES
==================================================

Plusieurs tests ont ete realises pour verifier que les fonctionnalites de l'application fonctionnent correctement.

Voici les resultats obtenus :

- Au demarrage : 10 depenses sont affichees, avec un budget de 60 000 FCFA, un total de 23 200 FCFA, un solde de 36 800 FCFA et une depense maximale de 5 000 FCFA.

- Filtrage : le choix "Nourriture" affiche 3 depenses. Le choix "Autres" affiche un message lorsqu'aucune depense n'est trouvee. Le choix "Toutes" permet de retrouver les 10 depenses.

- Ajout d'une depense : apres un ajout valide, le nombre de depenses passe a 11, le total a 24 200 FCFA et le solde a 35 800 FCFA.

- Validation : une depense avec un montant de 0 est refusee et un message d'erreur s'affiche.

- Modification du budget : les valeurs negatives sont refusees. Avec un budget de 20 000 FCFA, le solde passe a -3 200 FCFA et le message "Solde negatif" apparait en rouge.

- Sauvegarde : les depenses ajoutees et les modifications du budget sont conservees apres actualisation de la page avec F5.

- Reinitialisation : le bouton permet de retrouver les 10 depenses initiales et le budget de 60 000 FCFA.

- Version Vue.js : les memes tests ont ete effectues sur la page vue.html.

- Affichage : l'application a ete testee sur ordinateur et sur petit ecran pour verifier son adaptation.

Problemes rencontres :

Aucun probleme particulier n'a ete constate apres les tests effectues.


==================================================
9. REPARTITION DU TRAVAIL
==================================================

Chaque membre du groupe a participe a la realisation du projet en prenant en charge une partie du travail.

- Papa Ibrahima Seck : developpement de la partie JavaScript , notamment les donnees, l'affichage des depenses, les statistiques, la validation des formulaires, la sauvegarde et la reinitialisation. Il a egalement effectue les tests lies a cette partie.

- Mamadou Var : realisation de la structure HTML, du design avec Bootstrap et CSS, du logo et de l'adaptation de l'application aux differents ecrans. Il s'est egalement occupe des tests d'affichage et de l'accessibilite.

- Ndeye Gnagna Niang : realisation de la version bonus avec Vue.js 3, notamment les fichiers vue.html et js/vue-app.js. Elle a egalement prepare le README, teste cette version et verifie l'archive du projet.

- Ensemble nous avons utilisé GitHUb pour partager le code du projet, suivre les modifications et rassembler le travail des trois membres du groupe.

Enfin, les trois membres ont participe a la relecture et aux tests de l'ensemble de l'application.


==================================================
10. SOURCES ET VERSIONS UTILISEES
==================================================

Voici les principales ressources utilisees pour realiser le projet :

- Donnees de depart : creees par le groupe a partir d'exemples de depenses courantes d'un etudiant. Aucune donnee personnelle reelle n'a ete utilisee. Les memes donnees sont presentes dans js/script.js et js/vue-app.js.

- Bootstrap 5.3.3 : utilise pour la mise en page et le design. Nous avons utilise la version locale fournie pendant le cours.

- Vue.js 3.5.44 : version de production utilisee pour la page bonus, disponible dans js/vue.global.prod.js. Documentation : https://vuejs.org/

- Logo : cree par les membres du groupe et enregistre dans img/logo.svg.

Aucune autre bibliotheque, aucun CDN et aucune police externe n'ont ete utilises.


==================================================
11. REMARQUES IMPORTANTES
==================================================

- Pour retrouver les donnees de depart, cliquez sur le bouton "Reinitialiser les donnees".
- L'application peut etre utilisee sans connexion Internet en ouvrant directement index.html ou vue.html.
- Les donnees du localStorage dependent de la maniere dont la page est ouverte. Par exemple, les donnees enregistrees depuis http://localhost ne seront pas visibles si la page est ensuite ouverte directement avec file://.
