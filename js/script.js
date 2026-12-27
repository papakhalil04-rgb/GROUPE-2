/* =========================================================
   Mon petit budget — logique JavaScript Vanilla (index.html)
   Projet PICC 2 — Sujet 5 — exigences E1 à E8
   ========================================================= */

const CLE_DEPENSES = "picc2_budget_depenses";
const CLE_BUDGET = "picc2_budget_mensuel";
const BUDGET_INITIAL = 60000;
const CATEGORIES = [
  "Nourriture",
  "Déplacement",
  "Études",
  "Téléphone/Internet",
  "Santé",
  "Loisirs",
  "Autres"
];
const MOYENS = ["Espèces", "Wave", "Orange Money"];

/* État de l'application */
let depenses = [];
let budget = BUDGET_INITIAL;
let filtre = "Toutes";

/* Éléments du DOM (script chargé avec defer : le HTML est prêt) */
const listeDepenses = document.getElementById("listeDepenses");
const compteurDepenses = document.getElementById("compteurDepenses");
const messageListe = document.getElementById("messageListe");
const affichageBudget = document.getElementById("budgetAffiche");
const affichageTotal = document.getElementById("totalDepenses");
const affichageSolde = document.getElementById("solde");
const carteSolde = document.getElementById("carteSolde");
const etatSolde = document.getElementById("etatSolde");
const affichagePlusGrosse = document.getElementById("plusGrosseDepense");
const filtreCategorie = document.getElementById("filtreCategorie");
const boutonReinitialiser = document.getElementById("btnReinitialiser");
const messageReset = document.getElementById("messageReset");

const formBudget = document.getElementById("formBudget");
const champBudget = document.getElementById("champBudget");
const erreurBudget = document.getElementById("erreurBudget");
const messageBudget = document.getElementById("messageBudget");

const formDepense = document.getElementById("formDepense");
const champLibelle = document.getElementById("libelle");
const champCategorie = document.getElementById("categorie");
const champMontant = document.getElementById("montant");
const champJour = document.getElementById("jour");
const champMoyen = document.getElementById("moyen");
const erreurLibelle = document.getElementById("erreurLibelle");
const erreurCategorie = document.getElementById("erreurCategorie");
const erreurMontant = document.getElementById("erreurMontant");
const erreurJour = document.getElementById("erreurJour");
const erreurMoyen = document.getElementById("erreurMoyen");
const messageDepense = document.getElementById("messageDepense");

/* ---------- Données de départ (E1) ---------- */

function donneesDepart() {
  return [
    { libelle: "Restaurant universitaire", categorie: "Nourriture", montant: 1500, jour: 2, moyen: "Espèces" },
    { libelle: "Taxi université–centre-ville", categorie: "Déplacement", montant: 1000, jour: 3, moyen: "Espèces" },
    { libelle: "Photocopies TD", categorie: "Études", montant: 1500, jour: 4, moyen: "Espèces" },
    { libelle: "Recharge téléphonique", categorie: "Téléphone/Internet", montant: 2000, jour: 5, moyen: "Wave" },
    { libelle: "Pain, café et eau", categorie: "Nourriture", montant: 1200, jour: 6, moyen: "Espèces" },
    { libelle: "Forfait internet mensuel", categorie: "Téléphone/Internet", montant: 5000, jour: 7, moyen: "Orange Money" },
    { libelle: "Déjeuner au campus", categorie: "Nourriture", montant: 2000, jour: 8, moyen: "Espèces" },
    { libelle: "Cahier et stylos", categorie: "Études", montant: 2500, jour: 10, moyen: "Espèces" },
    { libelle: "Consultation au poste de santé", categorie: "Santé", montant: 3000, jour: 12, moyen: "Espèces" },
    { libelle: "Sortie au cinéma", categorie: "Loisirs", montant: 3500, jour: 14, moyen: "Wave" }
  ];
}

function budgetDepart() {
  return BUDGET_INITIAL;
}

/* ---------- Fonctions utilitaires ---------- */

function estDansListe(liste, valeur) {
  for (let i = 0; i < liste.length; i++) {
    if (liste[i] === valeur) {
      return true;
    }
  }
  return false;
}

function formaterFcfa(valeur) {
  const nombre = Math.round(Number(valeur));
  if (isNaN(nombre)) {
    return "0 FCFA";
  }

  const chiffres = String(Math.abs(nombre));
  let resultat = "";
  let compteur = 0;

  for (let i = chiffres.length - 1; i >= 0; i--) {
    resultat = chiffres[i] + resultat;
    compteur++;
    if (compteur % 3 === 0 && i > 0) {
      resultat = " " + resultat;
    }
  }

  if (nombre < 0) {
    resultat = "-" + resultat;
  }
  return resultat + " FCFA";
}

function estDepenseValide(depense) {
  if (typeof depense !== "object" || depense === null) {
    return false;
  }
  if (typeof depense.libelle !== "string" || depense.libelle.length < 3 || depense.libelle.length > 40) {
    return false;
  }
  if (!estDansListe(CATEGORIES, depense.categorie)) {
    return false;
  }
  if (typeof depense.montant !== "number" || isNaN(depense.montant) ||
      depense.montant <= 0 || Math.floor(depense.montant) !== depense.montant) {
    return false;
  }
  if (typeof depense.jour !== "number" || isNaN(depense.jour) ||
      depense.jour < 1 || depense.jour > 31 || Math.floor(depense.jour) !== depense.jour) {
    return false;
  }
  if (!estDansListe(MOYENS, depense.moyen)) {
    return false;
  }
  return true;
}

function estTableauValide(tableau) {
  if (typeof tableau !== "object" || tableau === null || typeof tableau.length !== "number") {
    return false;
  }
  for (let i = 0; i < tableau.length; i++) {
    if (!estDepenseValide(tableau[i])) {
      return false;
    }
  }
  return true;
}

/* ---------- Persistance (E7) ---------- */

function chargerDonnees() {
  const depensesEnregistrees = localStorage.getItem(CLE_DEPENSES);
  if (depensesEnregistrees !== null) {
    const donneesParsees = JSON.parse(depensesEnregistrees);
    if (estTableauValide(donneesParsees)) {
      depenses = donneesParsees;
    } else {
      depenses = donneesDepart();
    }
  } else {
    depenses = donneesDepart();
  }

  const budgetEnregistre = localStorage.getItem(CLE_BUDGET);
  if (budgetEnregistre !== null) {
    const budgetConverti = Number(budgetEnregistre);
    if (!isNaN(budgetConverti) && budgetConverti >= 0 &&
        Math.floor(budgetConverti) === budgetConverti) {
      budget = budgetConverti;
    } else {
      budget = budgetDepart();
    }
  } else {
    budget = budgetDepart();
  }
}

function sauvegarder() {
  localStorage.setItem(CLE_DEPENSES, JSON.stringify(depenses));
  localStorage.setItem(CLE_BUDGET, String(budget));
}

/* ---------- Affichage de la liste (E2, E4) ---------- */

function afficher() {
  listeDepenses.textContent = "";
  let nombreAffiche = 0;

  for (let i = 0; i < depenses.length; i++) {
    const depense = depenses[i];

    if (filtre === "Toutes" || depense.categorie === filtre) {
      const colonne = document.createElement("div");
      colonne.classList.add("col-12", "col-md-6");

      const carte = document.createElement("article");
      carte.classList.add("card", "h-100");

      const corps = document.createElement("div");
      corps.classList.add("card-body");

      const titre = document.createElement("h3");
      titre.classList.add("h5", "card-title");
      titre.textContent = depense.libelle;

      const montant = document.createElement("p");
      montant.classList.add("fs-5", "fw-bold", "mb-2");
      montant.textContent = formaterFcfa(depense.montant);

      const details = document.createElement("p");
      details.classList.add("small", "text-muted", "mb-0");
      details.textContent = `${depense.categorie} · jour ${depense.jour} · ${depense.moyen}`;

      corps.append(titre, montant, details);
      carte.append(corps);
      colonne.append(carte);
      listeDepenses.append(colonne);
      nombreAffiche++;
    }
  }

  compteurDepenses.textContent = nombreAffiche + (nombreAffiche === 1 ? " dépense" : " dépenses");

  if (nombreAffiche === 0) {
    if (filtre === "Toutes") {
      messageListe.textContent = "Aucune dépense enregistrée.";
    } else {
      messageListe.textContent = "Aucune dépense dans cette catégorie.";
    }
    messageListe.classList.remove("d-none");
  } else {
    messageListe.textContent = "";
    messageListe.classList.add("d-none");
  }
}

/* ---------- Statistiques (E3 et solde négatif) ---------- */

function mettreAJourStatistiques() {
  let total = 0;
  let maximum = 0;

  for (let i = 0; i < depenses.length; i++) {
    total += depenses[i].montant;
    if (depenses[i].montant > maximum) {
      maximum = depenses[i].montant;
    }
  }

  const solde = budget - total;

  affichageBudget.textContent = formaterFcfa(budget);
  affichageTotal.textContent = formaterFcfa(total);
  affichageSolde.textContent = formaterFcfa(solde);

  if (depenses.length === 0) {
    affichagePlusGrosse.textContent = "Aucune dépense";
  } else {
    affichagePlusGrosse.textContent = formaterFcfa(maximum);
  }

  if (solde < 0) {
    carteSolde.classList.add("solde-negatif");
    etatSolde.classList.remove("d-none");
  } else {
    carteSolde.classList.remove("solde-negatif");
    etatSolde.classList.add("d-none");
  }
}

function rafraichir() {
  afficher();
  mettreAJourStatistiques();
}

/* ---------- Validation (E6) ---------- */

function montrerErreur(champ, zoneErreur, message) {
  champ.classList.add("invalide");
  zoneErreur.textContent = message;
  zoneErreur.classList.remove("d-none");
}

function masquerErreur(champ, zoneErreur) {
  champ.classList.remove("invalide");
  zoneErreur.textContent = "";
  zoneErreur.classList.add("d-none");
}

function effacerErreursDepense() {
  masquerErreur(champLibelle, erreurLibelle);
  masquerErreur(champCategorie, erreurCategorie);
  masquerErreur(champMontant, erreurMontant);
  masquerErreur(champJour, erreurJour);
  masquerErreur(champMoyen, erreurMoyen);
}

function effacerErreurBudget() {
  champBudget.classList.remove("invalide");
  erreurBudget.textContent = "";
  erreurBudget.classList.add("d-none");
}

function masquerMessage(element) {
  element.textContent = "";
  element.classList.add("d-none");
}

function validerDepense() {
  effacerErreursDepense();
  let estValide = true;

  const libelle = champLibelle.value.trim();
  if (libelle.length < 3 || libelle.length > 40) {
    montrerErreur(champLibelle, erreurLibelle, "Le libellé doit contenir entre 3 et 40 caractères.");
    estValide = false;
  }

  if (!estDansListe(CATEGORIES, champCategorie.value)) {
    montrerErreur(champCategorie, erreurCategorie, "Choisissez une catégorie valide.");
    estValide = false;
  }

  const texteMontant = champMontant.value.trim();
  if (texteMontant === "") {
    montrerErreur(champMontant, erreurMontant, "Le montant est obligatoire.");
    estValide = false;
  } else {
    const montant = Number(texteMontant);
    if (isNaN(montant) || montant <= 0) {
      montrerErreur(champMontant, erreurMontant, "Le montant doit être un nombre strictement positif.");
      estValide = false;
    } else if (Math.floor(montant) !== montant) {
      montrerErreur(champMontant, erreurMontant, "Le montant doit être un nombre entier.");
      estValide = false;
    }
  }

  const texteJour = champJour.value.trim();
  if (texteJour === "") {
    montrerErreur(champJour, erreurJour, "Le jour est obligatoire.");
    estValide = false;
  } else {
    const jour = Number(texteJour);
    if (isNaN(jour) || Math.floor(jour) !== jour || jour < 1 || jour > 31) {
      montrerErreur(champJour, erreurJour, "Le jour doit être un entier compris entre 1 et 31.");
      estValide = false;
    }
  }

  if (!estDansListe(MOYENS, champMoyen.value)) {
    montrerErreur(champMoyen, erreurMoyen, "Choisissez un moyen de paiement valide.");
    estValide = false;
  }

  return estValide;
}

/* ---------- Ajout d'une dépense (E5) ---------- */

function ajouterDepense(evenement) {
  evenement.preventDefault();
  masquerMessage(messageDepense);
  masquerMessage(messageReset);

  if (!validerDepense()) {
    return;
  }

  const nouvelleDepense = {
    libelle: champLibelle.value.trim(),
    categorie: champCategorie.value,
    montant: Number(champMontant.value),
    jour: Number(champJour.value),
    moyen: champMoyen.value
  };

  depenses.push(nouvelleDepense);
  sauvegarder();
  rafraichir();

  formDepense.reset();
  effacerErreursDepense();

  messageDepense.textContent = `Dépense ajoutée : ${formaterFcfa(nouvelleDepense.montant)}.`;
  messageDepense.classList.remove("d-none");
}

/* ---------- Budget mensuel (spécifique Sujet 5) ---------- */

function mettreAJourBudget(evenement) {
  evenement.preventDefault();
  effacerErreurBudget();
  masquerMessage(messageBudget);
  masquerMessage(messageReset);

  const texteBudget = champBudget.value.trim();
  if (texteBudget === "") {
    montrerErreur(champBudget, erreurBudget, "Le budget est obligatoire.");
    return;
  }

  const nouveauBudget = Number(texteBudget);
  if (isNaN(nouveauBudget) || nouveauBudget < 0) {
    montrerErreur(champBudget, erreurBudget, "Le budget doit être un nombre supérieur ou égal à 0.");
    return;
  }
  if (Math.floor(nouveauBudget) !== nouveauBudget) {
    montrerErreur(champBudget, erreurBudget, "Le budget doit être un nombre entier.");
    return;
  }

  budget = nouveauBudget;
  sauvegarder();
  mettreAJourStatistiques();
  champBudget.value = String(budget);

  messageBudget.textContent = `Budget mis à jour : ${formaterFcfa(budget)}.`;
  messageBudget.classList.remove("d-none");
}

/* ---------- Réinitialisation (E7) ---------- */

function reinitialiser() {
  depenses = donneesDepart();
  budget = budgetDepart();
  filtre = "Toutes";
  filtreCategorie.value = "Toutes";

  formDepense.reset();
  formBudget.reset();
  champBudget.value = String(budget);

  effacerErreursDepense();
  effacerErreurBudget();
  masquerMessage(messageDepense);
  masquerMessage(messageBudget);
  masquerMessage(messageReset);

  sauvegarder();
  rafraichir();

  messageReset.textContent = "Données réinitialisées : 10 dépenses et budget de 60 000 FCFA.";
  messageReset.classList.remove("d-none");
}

/* ---------- Initialisation ---------- */

function initialiser() {
  chargerDonnees();
  filtre = "Toutes";
  filtreCategorie.value = "Toutes";
  champBudget.value = String(budget);

  formDepense.addEventListener("submit", ajouterDepense);
  formBudget.addEventListener("submit", mettreAJourBudget);
  filtreCategorie.addEventListener("change", function () {
    filtre = filtreCategorie.value;
    afficher();
  });
  boutonReinitialiser.addEventListener("click", reinitialiser);

  effacerErreursDepense();
  effacerErreurBudget();
  masquerMessage(messageDepense);
  masquerMessage(messageBudget);
  masquerMessage(messageReset);

  rafraichir();
}

initialiser();
