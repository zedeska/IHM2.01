import { LesAbo, UnAbo } from "../modele/data_abonnement.js";
import { LesThemes, UnTheme } from "../modele/data_theme.js"
import { LesAdherents } from "../modele/data_adherent.js";
import { LesCSP } from "../modele/data_csp.js";
import { LesAdhesion, UneAdhesion } from "../modele/data_adhesions.js";

type abo_edit = {
    titre : HTMLTitleElement,
    numAbo : HTMLInputElement,
    date: HTMLInputElement,
    commentaire: HTMLInputElement,
    numAdh: HTMLInputElement,
    infosAdh: HTMLDivElement,
    identiteAdh: HTMLParagraphElement,
    mailAdh: HTMLParagraphElement,
    addrAdh: HTMLParagraphElement,
    professionAdh: HTMLParagraphElement,
    total: HTMLSpanElement,
    aboThemeDiv: HTMLDivElement,
    aboThemeTable: HTMLTableElement,
    btnThemeAjouter: HTMLButtonElement,
    btnThemeModifier: HTMLButtonElement,
    btnThemeSupprimer: HTMLButtonElement,
    aboEdit: HTMLDivElement,
    listAboEdit: HTMLSelectElement,
    chkEditPapier: HTMLInputElement,
    btnEditValider: HTMLButtonElement,
    btnEditAnnuler: HTMLButtonElement,
    aboAjout: HTMLDivElement,
    listAboAjout: HTMLSelectElement,
    chkAjoutPapier: HTMLInputElement,
    btnAjoutValider: HTMLButtonElement,
    btnAjoutAnnuler: HTMLButtonElement,
    btnValider: HTMLButtonElement,
    btnAnnuler: HTMLButtonElement,
    errId: HTMLParagraphElement,
    errAdh: HTMLParagraphElement,
    errAdhsion: HTMLParagraphElement,
    divBtnRetour: HTMLDivElement,
    btnRetour : HTMLButtonElement,
    divBtnValider : HTMLDivElement,
    divBtnTheme : HTMLDivElement
}

class ABOedit {
    private _form : abo_edit;
    private _noLigne : number = 0;
    private _total : number = 0;

    private _liste_theme : UnTheme[] = [];
    private _theme_choisis = new Map<string, boolean>();
    private _abo_num : number = 0;
    private _adh_num : number = 0;
    private _date : Date;

    init(form:abo_edit, type:string, num_abo:string="") {
        this._form = form;
        this._liste_theme = new LesThemes().all(); // on récupère la liste des thèmes

        if (type === "ajout") {
            this.form.titre.innerHTML = "Nouvel abonnement";

            this.abo_num = new LesAbo().last().aboNum + 1;
            this.date = new Date();
            this.form.date.value = this.date.toISOString().substring(0, 10);
            this.form.date.disabled = true;

            for (var e of this.liste_theme) {
                this.form.listAboAjout.options.add(new Option(e.theme_lib));
            }

            this.form.btnValider.onclick = this.validerAjout.bind(this);

        } else if (type === "affichage") {
            this.abo_num = Number(num_abo);
            this._liste_theme = new LesThemes().all();

            for (var e of this.liste_theme) {
                this.form.listAboAjout.options.add(new Option(e.theme_lib));
            }

            this.form.titre.innerHTML = "Détails d'un abonnement";
            this.form.commentaire.disabled = true;
            this.form.numAdh.disabled = true;
            this.form.divBtnTheme.style.display = "none";
            this.form.divBtnValider.style.display = "none";
            this.form.divBtnRetour.style.display = "flex";

            this.form.btnRetour.onclick = () => { location.href = "abonnement_liste.html" };

            this.getAbo();

        } else if (type === "modification") {
            this._liste_theme = new LesThemes().all();
            this.abo_num = Number(num_abo);

            this.form.titre.innerHTML = "Modification d'un abonnement";

            for (var e of this._liste_theme) {
                this.form.listAboAjout.options.add(new Option(e.theme_lib));
            }

            this.getAbo();

            this.form.btnValider.onclick = this.validerEdition.bind(this);
        }

        this.form.btnThemeAjouter.onclick = this.ajoutTheme.bind(this);
        this.form.btnAjoutValider.onclick = this.validerAjoutTheme.bind(this);
        this.form.btnAjoutAnnuler.onclick = this.AnnulerAjoutTheme.bind(this);
        this.form.btnEditAnnuler.onclick = this.AnnulerAjoutTheme.bind(this);
        this.form.btnThemeSupprimer.onclick = this.SupprimerTheme.bind(this);
        this.form.btnThemeModifier.onclick = this.modifierTheme.bind(this);
        this.form.btnEditAnnuler.onclick = this.AnnulerModifierTheme.bind(this);
        this.form.btnEditValider.onclick = this.validerModifierTheme.bind(this);

        this.form.numAdh.onkeyup = () => {
            this.adh_num = Number(this.form.numAdh.value);
        }

        this.form.btnAnnuler.onclick = () => {
            location.href = "abonnement_liste.html";
        }

    }

    get form() : abo_edit {
        return this._form;
    }

    get total() : number {
        return this._total;
    }

    get noLigne() : number {
        return this._noLigne;
    }

    get theme_choisis() : Map<string, boolean> {
        return this._theme_choisis;
    }

    set theme_choisis(theme: Map<string, boolean>) {
        this._theme_choisis = theme;
    }

    get abo_num() : number {
        return this._abo_num;
    }

    get adh_num() : number {
        return this._adh_num;
    }

    set adh_num(adh: number) {
        this.form.errAdh.hidden = true;
        this.form.infosAdh.style.display = "none";
        if (adh <= 0) {
            this.form.errAdh.hidden = false;
            this.form.errAdh.innerHTML = "Le numéro d'adhérent n'est pas valide.";
            return;
        }
        this._adh_num = adh;
        try {
            this.getAdh();
        } catch (e : any) {
            this.form.errAdh.hidden = false;
            this.form.errAdh.innerHTML = e.message;
            return;
        }
    }

    set abo_num(abo: number) {
        if (abo <= 0) {
            throw new Error("Le numéro d'abonnement n'est pas valide.");
        }
        this.form.numAbo.disabled = true;
        this.form.numAbo.value = String(abo);
        this._abo_num = abo;
    }

    get liste_theme() : UnTheme[] {
        return this._liste_theme;
    }

    get date() : Date {
        return this._date;
    }

    set date(date: Date) {
        if (date > new Date()) {
            throw new Error("La date d'abonnement ne peut pas être dans le futur.");
        }
        this._date = date;
    }

    // récupère les infos de l'adhérent et les affiche dans le formulaire
    getAdh() : void {
        this.form.errAdh.hidden = true;
        this.form.infosAdh.style.display = "none";

        const adh = new LesAdherents().byId(Number(this.adh_num));
        const csp = new LesCSP().byId(adh.csp_num);
        
        this.form.numAdh.value = this.adh_num.toString();
        this.form.infosAdh.style.display = "grid";
        this.form.identiteAdh.innerHTML = adh.adh_civ + " " + adh.adh_nom + " " + adh.adh_prenom;
        this.form.mailAdh.innerHTML = adh.adh_mel;
        this.form.addrAdh.innerHTML = adh.adh_adr + "</br>" + adh.adh_cp + " " + adh.adh_ville;
        this.form.professionAdh.innerHTML = csp.csp_lib;
    }

    // récupère les infos de l'abonnement et les affiche dans le formulaire
    getAbo() : void {
        const abo = new LesAbo().byAboNum(this.abo_num.toString());
        const themes_liste_id = new LesAdhesion().byAboNum(abo.aboNum);
        const Theme = new LesThemes();

        this.date = new Date(abo.aboDate);
        this.form.date.value = this.date.toISOString().substring(0, 10);
        this.form.date.disabled = true;
        this.form.commentaire.value = abo.aboCom;
        this.adh_num = abo.adhNum;

        for (var e of themes_liste_id) {
            const theme = Theme.byId(e.themeNum);
            let papier : string;

            if (e.papier == 1) {
                papier = "O";
            } else {
                papier = "N";
            }

            for (var i of this.form.listAboAjout.options) {
                if (i.text === theme.theme_lib) {
                    this.ajouterTable(i, papier);
                    break;
                }
            }
        }

    }

    selectionLigne(noLigne: number):void {
        this.form.aboThemeTable.tBodies[0].rows[this.noLigne].style.backgroundColor = '#ffffff';
        this._noLigne = noLigne;
        this.form.aboThemeTable.tBodies[0].rows[this.noLigne].style.backgroundColor = '#78c8ff';
    }

    ajoutTheme() {
        this.form.aboThemeDiv.hidden = true;
        this.form.aboAjout.hidden = false;
        this.form.chkEditPapier.checked = false;
    }

    // valide l'ajout d'un thème à l'abonnement (en appuyant sur le bouton "Valider" dans la fenêtre d'ajout de thème)
    validerAjoutTheme() : void {
        const selected = this.form.listAboAjout.item(this.form.listAboAjout.selectedIndex);

        let papier = "";

        if (this.form.chkAjoutPapier.checked) {
            papier = "O";
        } else {
            papier = "N";
        }
    
        this.ajouterTable(selected, papier);

        this.AnnulerAjoutTheme();
    }

    modifierTotoal(num : number) : void {
        this._total += num;
        this.form.total.innerHTML = String(this.total);
    }

    // permet de modifier un thème déjà présent dans l'abonnement
    modifierTheme() : void {
        this.form.aboEdit.hidden = false;
        this.form.aboThemeDiv.hidden = true;
        this.form.listAboEdit.innerHTML = "";

        const row = this.form.aboThemeTable.tBodies[0].rows[this.noLigne].cells;
        const libelle = row[0].innerHTML;
        const papier = row[2].innerHTML;
        this.form.listAboEdit.options.add(new Option(libelle));
        if (papier === "O") {
            this.form.chkEditPapier.checked = true;
        } else {
            this.form.chkEditPapier.checked = false;
        }
    }

    // valide la modification d'un thème dans l'abonnement
    validerModifierTheme() : void {
        const row = this.form.aboThemeTable.tBodies[0].rows[this.noLigne].cells;
        this.AnnulerModifierTheme();

        if (this.form.chkEditPapier.checked) {
            if (row[2].innerHTML === "O") {
                return;
            }
            row[2].innerHTML = "O";   
            row[3].innerHTML = String(Number(row[1].innerHTML) * 2);
            this.modifierTotoal(Number(row[1].innerHTML));
            this.theme_choisis.set(row[0].innerHTML, true);
        } else {
            if (row[2].innerHTML === "N") {
                return;
            }
            row[2].innerHTML = "N";
            row[3].innerHTML = row[1].innerHTML;
            this.modifierTotoal(- Number(row[1].innerHTML));
            this.theme_choisis.set(row[0].innerHTML, false);
        }
    }

    AnnulerModifierTheme() : void {
        this.form.aboEdit.hidden = true;
        this.form.aboThemeDiv.hidden = false;
    }

    // supprime un thème de l'abonnement
    SupprimerTheme() : void {
        if (this.form.aboThemeTable.rows.length <= 2) {
            window.alert("Il n'y a pas de thème à supprimer.");
            return;
        }
        if (!window.confirm("Etes-vous certains?")) {
            return;
        }
        const montant : number = Number(this.form.aboThemeTable.tBodies[0].rows[this.noLigne].cells[3].innerHTML);
        const lib = this.form.aboThemeTable.tBodies[0].rows[this.noLigne].cells[0].innerHTML;

        this.theme_choisis.delete(lib);
        this.form.listAboAjout.add(new Option(lib));
        this.form.aboThemeTable.tBodies[0].deleteRow(this.noLigne);
        this.modifierTotoal(- montant);
        this._noLigne = 0;
    }

    AnnulerAjoutTheme() : void {
        this.form.aboThemeDiv.hidden = false;
        this.form.aboAjout.hidden = true;
    }

    // ajoute un thème à l'abonnement et au tableau
    ajouterTable(elt : HTMLOptionElement, papier : string) : void {
        const table = this.form.aboThemeTable.tBodies[0];
        let tarif : number = 0;
        let montant : number = 0;
        let papier_bool : boolean;

        if (this.theme_choisis.has(elt.text)) {
            window.alert("Ce thème est déjà présent dans la liste.");
            return;
        }

        for (var e of this.liste_theme) {
            if (e.theme_lib === elt.text) {
                tarif = e.theme_tarif;
                if (papier === "O") {
                    montant = tarif * 2;
                    papier_bool = true;
                } else {
                    montant = tarif;
                    papier_bool = false;
                }
                this.theme_choisis.set(e.theme_lib, papier_bool);
                break;
            }
        }
        
        this.form.listAboAjout.remove(elt.index);
        
        let row1 = table.insertRow();
        row1.onclick = () => this.selectionLigne.bind(this)(row1.sectionRowIndex);
        row1.insertCell(0).innerHTML = elt.text;
        row1.insertCell(1).innerHTML = tarif.toString();
        row1.insertCell(2).innerHTML = papier;
        row1.insertCell(3).innerHTML = montant.toString();

        this.modifierTotoal(montant);
    }

    // valide l'ajout d'un nouvel abonnement dans la base de données
    validerAjout() : void {
        let err = false
        this.form.errAdhsion.hidden = true;
        this.form.errId.hidden = true;
        this.form.errAdh.hidden = true;

        if (this.form.numAdh.value === "") {
            this.form.errAdh.hidden = false;
            this.form.errAdh.innerHTML = "Veuillez entrer un numéro d'adhérent.";
            err = true;
        }
        if (this.theme_choisis.size <= 0) {
            this.form.errAdhsion.hidden = false;
            this.form.errAdhsion.innerHTML = "Veuillez ajouter au moins un thème.";
            err = true;
        }
        if (this.form.commentaire.value.length > 400) {
            this.form.errId.hidden = false;
            this.form.errId.innerHTML = "Le commentaire ne doit pas dépasser 400 caractères.";
            err = true;
        }
        if (err) {
            return;
        }

        new LesAbo().ajouter(new UnAbo(this.abo_num, this.date.toISOString().substring(0, 10), this.form.commentaire.value, this.adh_num));

        let adhesions : UneAdhesion[] = [];
        
        for (var e of this.theme_choisis) {
            let theme : UnTheme;

            for (var i of this.liste_theme) {
                if (i.theme_lib === e[0]) {
                    theme = i;
                    break;
                }
            }
            adhesions.push(new UneAdhesion(this.abo_num, theme.theme_num, e[1] ? 1 : 0));
        }

        new LesAdhesion().ajouter(adhesions);
        location.href = "abonnement_liste.html";

    }

    // valide la modification d'un abonnement dans la base de données
    validerEdition() : void {
        let err = false;
        this.form.errAdhsion.hidden = true;
        this.form.errId.hidden = true;
        if (this.theme_choisis.size <= 0) {
            this.form.errAdhsion.hidden = false;
            this.form.errAdhsion.innerHTML = "Veuillez ajouter au moins un thème.";
            err = true;
        }
        if (this.form.commentaire.value.length > 400) {
            this.form.errId.hidden = false;
            this.form.errId.innerHTML = "Le commentaire ne doit pas dépasser 400 caractères.";
            err = true;
        }
        if (err) {
            return;
        }

        new LesAbo().modifier(new UnAbo(this.abo_num, this.date.toISOString().substring(0, 10), this.form.commentaire.value, this.adh_num));
        const adhesion = new LesAdhesion();
        adhesion.supprimerByAboNum(this.abo_num);

        let adhesions : UneAdhesion[] = [];
        for (var e of this.theme_choisis) {
            let theme : UnTheme;

            for (var i of this.liste_theme) {
                if (i.theme_lib === e[0]) {
                    theme = i;
                    break;
                }
            }
            adhesions.push(new UneAdhesion(this.abo_num, theme.theme_num, e[1] ? 1 : 0));
        }

        adhesion.ajouter(adhesions);
        location.href = "abonnement_liste.html";

    }
}

export { ABOedit, abo_edit }