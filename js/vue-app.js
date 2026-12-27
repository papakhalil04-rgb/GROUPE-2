/* =========================================================
   Mon petit budget — page bonus Vue.js 3 (vue.html)
   Projet PICC 2 — Sujet 5 — bonus Vue
   ========================================================= */

const CLE_DEPENSES_VUE = "picc2_vue_depenses";
const CLE_BUDGET_VUE = "picc2_vue_budget";
const BUDGET_INITIAL_VUE = 60000;
const CATEGORIES_VUE = [
  "Nourriture",
  "Déplacement",
  "Études",
  "Téléphone/Internet",
  "Santé",
  "Loisirs",
  "Autres"
];
const MOYENS_VUE = ["Espèces", "Wave", "Orange Money"];

/* ---------- Données de départ (identiques à script.js) ---------- */

function donneesDepartVue() {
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

function budgetDepartVue() {
  return BUDGET_INITIAL_VUE;
}

/* ---------- Fonctions utilitaires ---------- */

function estDansListeVue(liste, valeur) {
  for (let i = 0; i < liste.length; i++) {
    if (liste[i] === valeur) {
      return true;
    }
  }
  return false;
}

function formaterFcfaVue(valeur) {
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

function estDepenseValideVue(depense) {
  if (typeof depense !== "object" || depense === null) {
    return false;
  }
  if (typeof depense.libelle !== "string" || depense.libelle.length < 3 || depense.libelle.length > 40) {
    return false;
  }
  if (!estDansListeVue(CATEGORIES_VUE, depense.categorie)) {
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
  if (!estDansListeVue(MOYENS_VUE, depense.moyen)) {
    return false;
  }
  return true;
}

function estTableauValideVue(tableau) {
  if (typeof tableau !== "object" || tableau === null || typeof tableau.length !== "number") {
    return false;
  }
  for (let i = 0; i < tableau.length; i++) {
    if (!estDepenseValideVue(tableau[i])) {
      return false;
    }
  }
  return true;
}

/* ---------- Persistance dédiée à la page Vue ---------- */

function chargerDepensesVue() {
  const depensesEnregistrees = localStorage.getItem(CLE_DEPENSES_VUE);
  if (depensesEnregistrees !== null) {
    const donneesParsees = JSON.parse(depensesEnregistrees);
    if (estTableauValideVue(donneesParsees)) {
      return donneesParsees;
    }
  }
  return donneesDepartVue();
}

function chargerBudgetVue() {
  const budgetEnregistre = localStorage.getItem(CLE_BUDGET_VUE);
  if (budgetEnregistre !== null) {
    const budgetConverti = Number(budgetEnregistre);
    if (!isNaN(budgetConverti) && budgetConverti >= 0 &&
        Math.floor(budgetConverti) === budgetConverti) {
      return budgetConverti;
    }
  }
  return budgetDepartVue();
}

function sauvegarderVue(depenses, budget) {
  localStorage.setItem(CLE_DEPENSES_VUE, JSON.stringify(depenses));
  localStorage.setItem(CLE_BUDGET_VUE, String(budget));
}

/* ---------- Application Vue ---------- */

Vue.createApp({
  data: function () {
    const budgetInitial = chargerBudgetVue();
    return {
      depenses: chargerDepensesVue(),
      budget: budgetInitial,
      filtre: "Toutes",
      libelle: "",
      categorie: "Nourriture",
      montant: "",
      jour: "",
      moyen: "Espèces",
      budgetSaisi: String(budgetInitial),
      messageErreur: "",
      messageSucces: "",
      messageBudget: "",
      erreurBudget: "",
      messageReset: "",
      champInvalide: ""
    };
  },

  methods: {
    formaterFcfa: function (valeur) {
      return formaterFcfaVue(valeur);
    },

    depensesAffichees: function () {
      if (this.filtre === "Toutes") {
        return this.depenses;
      }

      const resultat = [];
      for (let i = 0; i < this.depenses.length; i++) {
        if (this.depenses[i].categorie === this.filtre) {
          resultat.push(this.depenses[i]);
        }
      }
      return resultat;
    },

    nombreAffiche: function () {
      return this.depensesAffichees().length;
    },

    total: function () {
      let total = 0;
      for (let i = 0; i < this.depenses.length; i++) {
        total += this.depenses[i].montant;
      }
      return total;
    },

    solde: function () {
      return this.budget - this.total();
    },

    plusGrosseDepense: function () {
      let maximum = 0;
      for (let i = 0; i < this.depenses.length; i++) {
        if (this.depenses[i].montant > maximum) {
          maximum = this.depenses[i].montant;
        }
      }
      return maximum;
    },

    ajouterDepense: function () {
      this.messageErreur = "";
      this.messageSucces = "";
      this.messageReset = "";
      this.champInvalide = "";

      const libelle = String(this.libelle).trim();
      const texteMontant = String(this.montant).trim();
      const texteJour = String(this.jour).trim();

      if (libelle.length < 3 || libelle.length > 40) {
        this.messageErreur = "Le libellé doit contenir entre 3 et 40 caractères.";
        this.champInvalide = "libelle";
        return;
      }

      if (!estDansListeVue(CATEGORIES_VUE, this.categorie)) {
        this.messageErreur = "Choisissez une catégorie valide.";
        this.champInvalide = "categorie";
        return;
      }

      if (texteMontant === "") {
        this.messageErreur = "Le montant est obligatoire.";
        this.champInvalide = "montant";
        return;
      }

      const montant = Number(texteMontant);
      if (isNaN(montant) || montant <= 0) {
        this.messageErreur = "Le montant doit être un nombre strictement positif.";
        this.champInvalide = "montant";
        return;
      }

      if (Math.floor(montant) !== montant) {
        this.messageErreur = "Le montant doit être un nombre entier.";
        this.champInvalide = "montant";
        return;
      }

      if (texteJour === "") {
        this.messageErreur = "Le jour est obligatoire.";
        this.champInvalide = "jour";
        return;
      }

      const jour = Number(texteJour);
      if (isNaN(jour) || Math.floor(jour) !== jour || jour < 1 || jour > 31) {
        this.messageErreur = "Le jour doit être un entier compris entre 1 et 31.";
        this.champInvalide = "jour";
        return;
      }

      if (!estDansListeVue(MOYENS_VUE, this.moyen)) {
        this.messageErreur = "Choisissez un moyen de paiement valide.";
        this.champInvalide = "moyen";
        return;
      }

      this.depenses.push({
        libelle: libelle,
        categorie: this.categorie,
        montant: montant,
        jour: jour,
        moyen: this.moyen
      });
      sauvegarderVue(this.depenses, this.budget);

      this.messageSucces = "Dépense ajoutée : " + formaterFcfaVue(montant) + ".";
      this.libelle = "";
      this.categorie = "Nourriture";
      this.montant = "";
      this.jour = "";
      this.moyen = "Espèces";
    },

    mettreAJourBudget: function () {
      this.erreurBudget = "";
      this.messageBudget = "";
      this.messageReset = "";

      const texteBudget = String(this.budgetSaisi).trim();
      if (texteBudget === "") {
        this.erreurBudget = "Le budget est obligatoire.";
        return;
      }

      const nouveauBudget = Number(texteBudget);
      if (isNaN(nouveauBudget) || nouveauBudget < 0) {
        this.erreurBudget = "Le budget doit être un nombre supérieur ou égal à 0.";
        return;
      }

      if (Math.floor(nouveauBudget) !== nouveauBudget) {
        this.erreurBudget = "Le budget doit être un nombre entier.";
        return;
      }

      this.budget = nouveauBudget;
      sauvegarderVue(this.depenses, this.budget);
      this.budgetSaisi = String(nouveauBudget);
      this.messageBudget = "Budget mis à jour : " + formaterFcfaVue(nouveauBudget) + ".";
    },

    reinitialiser: function () {
      this.depenses = donneesDepartVue();
      this.budget = budgetDepartVue();
      this.filtre = "Toutes";
      this.libelle = "";
      this.categorie = "Nourriture";
      this.montant = "";
      this.jour = "";
      this.moyen = "Espèces";
      this.budgetSaisi = String(this.budget);
      this.messageErreur = "";
      this.messageSucces = "";
      this.messageBudget = "";
      this.erreurBudget = "";
      this.messageReset = "";
      this.champInvalide = "";

      sauvegarderVue(this.depenses, this.budget);
      this.messageReset = "Données réinitialisées : 10 dépenses et budget de 60 000 FCFA.";
    }
  }
}).mount("#app");
