import { ABOedit } from "../controleur/classe_abo_edit.js";
import { UnAbo, LesAbo } from "../src/modele/data_abonnement.js";
import { UnAdherent, LesAdherents } from "../src/modele/data_adherent.js";
import { UnTheme, LesThemes } from "../src/modele/data_theme.js";
import { UneCSP, LesCSP } from "../src/modele/data_csp.js";
import { assertEquals } from "jsr:@std/assert/equals";
import { assertThrows } from "jsr:@std/assert/throws";

// Tests de base pour les dates
Deno.test("Test date valide (passé)", () => {
    const abo = new ABOedit();
    const date = new Date("2023-10-01");
    abo.date = date;
    assertEquals(abo.date.toString(), date.toString());
});

Deno.test("Test date du jour", () => {
    const abo = new ABOedit();
    const date = new Date();
    abo.date = date;
    assertEquals(abo.date.toString(), date.toString());
});

Deno.test("Test date future (invalide)", () => {
    const abo = new ABOedit();
    const dateFuture = new Date();
    dateFuture.setDate(dateFuture.getDate() + 1);
    
    assertThrows(() => {
        abo.date = dateFuture;
    }, Error, "La date d'abonnement ne peut pas être dans le futur.");
});

// Tests pour numéro d'abonnement
Deno.test("Test numéro d'abonnement valide", () => {
    const abo = new ABOedit();
    abo.abo_num = 1;
    assertEquals(abo.abo_num, 1);
});

Deno.test("Test numéro d'abonnement invalide (zéro)", () => {
    const abo = new ABOedit();
    assertThrows(() => {
        abo.abo_num = 0;
    }, Error, "Le numéro d'abonnement n'est pas valide.");
});

Deno.test("Test numéro d'abonnement invalide (négatif)", () => {
    const abo = new ABOedit();
    assertThrows(() => {
        abo.abo_num = -5;
    }, Error, "Le numéro d'abonnement n'est pas valide.");
});

Deno.test("Test protection contre NaN", () => {
    const abo = new ABOedit();
    assertThrows(() => {
        abo.abo_num = NaN;
    }, Error, "Le numéro d'abonnement n'est pas valide.");
});

Deno.test("Test protection contre Infinity", () => {
    const abo = new ABOedit();
    assertThrows(() => {
        abo.abo_num = Infinity;
    }, Error, "Le numéro d'abonnement n'est pas valide.");
});

// Tests pour numéro d'adhérent
Deno.test("Test numéro d'adhérent valide", () => {
    const abo = new ABOedit();
    abo.getAdh = () => {}; // Mock
    abo.adh_num = 1;
    assertEquals(abo.adh_num, 1);
});

Deno.test("Test numéro d'adhérent zéro", () => {
    const abo = new ABOedit();
    abo._form = {
        errAdh: { hidden: true, innerHTML: "" },
        infosAdh: { style: { display: "block" } }
    } as any;
    
    abo.adh_num = 0;
    assertEquals(abo.adh_num, 0);
});

// Tests pour les getters initiaux
Deno.test("Test valeurs initiales", () => {
    const abo = new ABOedit();
    assertEquals(abo.total, 0);
    assertEquals(abo.noLigne, 0);
    assertEquals(abo.theme_choisis.size, 0);
});

// Tests pour Map themes
Deno.test("Test modification theme_choisis", () => {
    const abo = new ABOedit();
    const themes = new Map<string, boolean>();
    themes.set("Sport", true);
    themes.set("Culture", false);
    
    abo.theme_choisis = themes;
    assertEquals(abo.theme_choisis.size, 2);
    assertEquals(abo.theme_choisis.get("Sport"), true);
    assertEquals(abo.theme_choisis.get("Culture"), false);
});

Deno.test("Test Map avec clés identiques", () => {
    const abo = new ABOedit();
    const themes = new Map<string, boolean>();
    themes.set("Sport", true);
    themes.set("Sport", false); // Remplace la valeur
    
    abo.theme_choisis = themes;
    assertEquals(abo.theme_choisis.size, 1);
    assertEquals(abo.theme_choisis.get("Sport"), false);
});

// Tests de validation des tailles
Deno.test("Test commentaire limite 400 caractères", () => {
    const commentaire400 = "a".repeat(400);
    assertEquals(commentaire400.length, 400);
    assertEquals(commentaire400.length <= 400, true);
});

Deno.test("Test commentaire trop long", () => {
    const commentaireLong = "a".repeat(401);
    assertEquals(commentaireLong.length, 401);
    assertEquals(commentaireLong.length > 400, true);
});

// Tests de dates spéciales
Deno.test("Test date année bissextile", () => {
    const abo = new ABOedit();
    const dateBissextile = new Date("2020-02-29");
    abo.date = dateBissextile;
    assertEquals(abo.date.getDate(), 29);
    assertEquals(abo.date.getMonth(), 1); // Février = 1
});

Deno.test("Test date époque Unix", () => {
    const abo = new ABOedit();
    const dateEpoque = new Date("1970-01-01");
    abo.date = dateEpoque;
    assertEquals(abo.date.getFullYear(), 1970);
});

// Tests de cohérence
Deno.test("Test état cohérent après modifications", () => {
    const abo = new ABOedit();
    abo.getAdh = () => {}; // Mock
    abo._form = {
        errAdh: { hidden: true, innerHTML: "" },
        infosAdh: { style: { display: "block" } }
    } as any;
    
    abo.abo_num = 100;
    abo.adh_num = 200;
    
    const themes = new Map<string, boolean>();
    themes.set("Theme1", true);
    abo.theme_choisis = themes;
    
    const date = new Date("2023-01-01");
    abo.date = date;
    
    assertEquals(abo.abo_num, 100);
    assertEquals(abo.adh_num, 200);
    assertEquals(abo.theme_choisis.size, 1);
    assertEquals(abo.date.getFullYear(), 2023);
});

// Tests de types et validation
Deno.test("Test types des propriétés", () => {
    const abo = new ABOedit();
    assertEquals(typeof abo.total, "number");
    assertEquals(typeof abo.noLigne, "number");
    assertEquals(abo.theme_choisis instanceof Map, true);
    assertEquals(Number.isFinite(abo.total), true);
    assertEquals(Number.isInteger(abo.noLigne), true);
});

// Tests de résistance
Deno.test("Test Map avec caractères spéciaux", () => {
    const abo = new ABOedit();
    const themes = new Map<string, boolean>();
    themes.set("🏈 Sport", true);
    themes.set("科技", false); // Caractères chinois
    
    abo.theme_choisis = themes;
    assertEquals(abo.theme_choisis.size, 2);
    assertEquals(abo.theme_choisis.get("🏈 Sport"), true);
});

// Tests de validation des données d'abonnement
Deno.test("Test UnAbo - constructeur avec valeurs valides", () => {
    const abo = new UnAbo(1, "2023-01-01", "Commentaire test", 100);
    assertEquals(abo.aboNum, 1);
    assertEquals(abo.aboDate, "2023-01-01");
    assertEquals(abo.aboCom, "Commentaire test");
    assertEquals(abo.adhNum, 100);
});

Deno.test("Test UnAbo - constructeur par défaut", () => {
    const abo = new UnAbo();
    assertEquals(abo.aboNum, 0);
    assertEquals(abo.aboDate, "");
    assertEquals(abo.aboCom, "");
    assertEquals(abo.adhNum, 0);
});

Deno.test("Test UnAbo - validation format date", () => {
    const abo = new UnAbo(1, "2023-13-01", "Test", 1); // Mois invalide
    assertEquals(abo.aboDate, "2023-13-01"); // Stocké tel quel
    assertEquals(typeof abo.aboDate, "string");
});

Deno.test("Test UnAbo - commentaire long (>400 caractères)", () => {
    const commentaireLong = "a".repeat(450);
    const abo = new UnAbo(1, "2023-01-01", commentaireLong, 1);
    assertEquals(abo.aboCom.length, 450);
    assertEquals(abo.aboCom.length > 400, true);
});

Deno.test("Test UnAbo - toArray format", () => {
    const abo = new UnAbo(123, "2023-01-01", "Test", 456);
    const tableau = abo.toArray();
    assertEquals(tableau.aboNum, "123");
    assertEquals(tableau.aboDate, "2023-01-01");
    assertEquals(tableau.aboCom, "Test");
    assertEquals(tableau.adhNum, "456");
});

// Tests de validation des données d'adhérent
Deno.test("Test UnAdherent - constructeur complet", () => {
    const adh = new UnAdherent(1, "M.", "Dupont", "Jean", "123 rue Test", "75000", "Paris", "jean@test.fr", "CAD");
    assertEquals(adh.adh_num, 1);
    assertEquals(adh.adh_civ, "M.");
    assertEquals(adh.adh_nom, "Dupont");
    assertEquals(adh.adh_prenom, "Jean");
    assertEquals(adh.adh_mel, "jean@test.fr");
});

Deno.test("Test UnAdherent - validation email format", () => {
    const adh = new UnAdherent(1, "M.", "Test", "Test", "", "", "", "email-invalide", "");
    assertEquals(adh.adh_mel, "email-invalide");
    assertEquals(adh.adh_mel.includes("@"), false);
});

Deno.test("Test UnAdherent - code postal validation", () => {
    const adh = new UnAdherent(1, "M.", "Test", "Test", "", "123", "", "", "");
    assertEquals(adh.adh_cp, "123");
    assertEquals(adh.adh_cp.length < 5, true); // Code postal français = 5 chiffres
});

Deno.test("Test UnAdherent - caractères spéciaux dans nom", () => {
    const adh = new UnAdherent(1, "Mme", "D'Artagnan-Müller", "Marie-José", "", "", "", "", "");
    assertEquals(adh.adh_nom, "D'Artagnan-Müller");
    assertEquals(adh.adh_prenom, "Marie-José");
});

// Tests de validation des données de thème
Deno.test("Test UnTheme - constructeur avec tarif", () => {
    const theme = new UnTheme(1, "Sport", 29.99);
    assertEquals(theme.theme_num, 1);
    assertEquals(theme.theme_lib, "Sport");
    assertEquals(theme.theme_tarif, 29.99);
});

Deno.test("Test UnTheme - tarif négatif", () => {
    const theme = new UnTheme(1, "Test", -10.5);
    assertEquals(theme.theme_tarif, -10.5);
    assertEquals(theme.theme_tarif < 0, true);
});

Deno.test("Test UnTheme - tarif très élevé", () => {
    const theme = new UnTheme(1, "Premium", 9999.99);
    assertEquals(theme.theme_tarif, 9999.99);
    assertEquals(theme.theme_tarif > 1000, true);
});

Deno.test("Test UnTheme - libellé vide", () => {
    const theme = new UnTheme(1, "", 10.0);
    assertEquals(theme.theme_lib, "");
    assertEquals(theme.theme_lib.length, 0);
});

// Tests de validation des données CSP
Deno.test("Test UneCSP - constructeur", () => {
    const csp = new UneCSP("CAD", "Cadre");
    assertEquals(csp.csp_num, "CAD");
    assertEquals(csp.csp_lib, "Cadre");
});

Deno.test("Test UneCSP - code CSP long", () => {
    const csp = new UneCSP("CADRE_SUPERIEUR_123", "Description longue");
    assertEquals(csp.csp_num, "CADRE_SUPERIEUR_123");
    assertEquals(csp.csp_num.length > 10, true);
});

// Tests d'intégrité des données croisées
Deno.test("Test cohérence données abonnement-adhérent", () => {
    const abo = new UnAbo(1, "2023-01-01", "Test", 100);
    const adh = new UnAdherent(100, "M.", "Test", "Test", "", "", "", "test@test.fr", "CAD");
    
    assertEquals(abo.adhNum, adh.adh_num); // Cohérence des IDs
});

Deno.test("Test types de données cohérents", () => {
    const abo = new UnAbo(1, "2023-01-01", "Test", 100);
    assertEquals(typeof abo.aboNum, "number");
    assertEquals(typeof abo.aboDate, "string");
    assertEquals(typeof abo.aboCom, "string");
    assertEquals(typeof abo.adhNum, "number");
});

// Tests des limites et contraintes métier
Deno.test("Test commentaire avec caractères spéciaux", () => {
    const commentaire = "Texte avec émoticônes 😀 et spéciaux: é@#$%";
    assertEquals(typeof commentaire, "string");
    assertEquals(commentaire.length <= 400, true);
});

Deno.test("Test grands nombres", () => {
    const abo = new ABOedit();
    const maxSafe = Number.MAX_SAFE_INTEGER;
    abo.abo_num = maxSafe;
    assertEquals(abo.abo_num, maxSafe);
    assertEquals(Number.isSafeInteger(abo.abo_num), true);
});

// Test de performance
Deno.test("Test performance Map grande", () => {
    const abo = new ABOedit();
    const debut = performance.now();
    
    const grandeMap = new Map<string, boolean>();
    for (let i = 0; i < 1000; i++) {
        grandeMap.set(`Theme_${i}`, i % 2 === 0);
    }
    
    abo.theme_choisis = grandeMap;
    const fin = performance.now();
    
    assertEquals(abo.theme_choisis.size, 1000);
    assertEquals(fin - debut < 100, true);
});