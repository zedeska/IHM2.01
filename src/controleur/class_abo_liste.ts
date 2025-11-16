import { LesAbo, UnAbo } from "../modele/data_abonnement";
import { LesAdherents } from "../modele/data_adherent";
import { LesCSP } from "../modele/data_csp";
import { LesAdhesion, UneAdhesion } from "../modele/data_adhesions";
import { LesThemes } from "../modele/data_theme";

type ListForm = {
    abonnementTable: HTMLTableElement,
    btnDetail: HTMLButtonElement,
    btnEdit: HTMLButtonElement,
    btnAdd: HTMLButtonElement,
    btnDelete: HTMLButtonElement,
}

class ListAbo {
    _form : ListForm;
    _noLigne : number = -1;
    _liste_abo : UnAbo[] = [];
    _liste_adhesion : UneAdhesion[] = [];

    init(form: ListForm) {
        this._form = form;

        this._liste_abo = new LesAbo().all();
        this._liste_adhesion = new LesAdhesion().all();

        for (var e of this.liste_abo) {
            const row = this._form.abonnementTable.tBodies[0].insertRow();
            row.onclick = () => this.selectionLigne.bind(this)(row.sectionRowIndex);
            const adh = new LesAdherents().byId(e.adhNum);
            const csp = new LesCSP().byId(adh.csp_num);
            const adhsion = this.liste_adhesion.filter(a => a.aboNum === e.aboNum);
            let montant : number = 0;

            for (var i of adhsion) {
                const theme = new LesThemes().byId(i.themeNum);
                if (i.papier === 1) {
                    montant += theme.theme_tarif * 2;
                } else {
                    montant += theme.theme_tarif;
                }
            }

            row.insertCell(0).innerHTML = e.aboNum.toString();
            row.insertCell(1).innerHTML = e.aboDate;
            row.insertCell(2).innerHTML = e.adhNum.toString() + " - " + adh.adh_nom.toUpperCase() + " " + adh.adh_prenom;
            row.insertCell(3).innerHTML = adh.csp_num.toString() + " - " + csp.csp_lib;
            row.insertCell(4).innerHTML = adhsion.length.toString();
            row.insertCell(5).innerHTML = montant.toString();
        }

        this.form.btnDetail.onclick = this.detail.bind(this);
        this.form.btnAdd.onclick = this.ajout.bind(this);
        this.form.btnDelete.onclick = this.delete.bind(this);
        this.form.btnEdit.onclick = this.edit.bind(this);
        /*
        this._form.btnDetail.addEventListener("click", () => {
            this.detail();
        });

        this._form.btnEdit.addEventListener("click", () => {
            this.edit();
        });

        this._form.btnAdd.addEventListener("click", () => {
            this.add();
        });

        this._form.btnDelete.addEventListener("click", () => {
            this.delete();
        });
        */
    }

    get noLigne(): number {
        return this._noLigne;
    }

    get form(): ListForm {
        return this._form;
    }

    get liste_abo(): UnAbo[] {
        return this._liste_abo;
    }
    get liste_adhesion(): UneAdhesion[] {
        return this._liste_adhesion;
    }

    selectionLigne(noLigne: number):void {
        if (this.noLigne !== -1) {
            this.form.abonnementTable.tBodies[0].rows[this.noLigne].style.backgroundColor = '#ffffff';
        }
        this._noLigne = noLigne;
        this.form.abonnementTable.tBodies[0].rows[this.noLigne].style.backgroundColor = '#78c8ff';
    }

    detail() : void {
        if (this.noLigne === -1) {
            alert("Veuillez sélectionner une ligne");
            return;
        }
        location.href = "abonnement_edit.html?type=affichage&abo_num=" + this.form.abonnementTable.tBodies[0].rows[this.noLigne].cells[0].innerHTML;
    }

    ajout() : void {
        location.href = "abonnement_edit.html?type=ajout";
    }

    edit() : void {
        if (this.noLigne === -1) {
            alert("Veuillez sélectionner une ligne");
            return;
        }
        location.href = "abonnement_edit.html?type=modification&abo_num=" + this.form.abonnementTable.tBodies[0].rows[this.noLigne].cells[0].innerHTML;
    }

    delete() : void {
        if (this.noLigne === -1) {
            alert("Veuillez sélectionner une ligne");
            return;
        }
        let num_abo = this.liste_abo[this.noLigne].aboNum;
        if (confirm("Voulez-vous vraiment supprimer l'abonnement n° " + num_abo + " ?")) {
            new LesAbo().supprimer(num_abo);
            new LesAdhesion().supprimer(num_abo);
            location.reload();
        }
    }
}

export { ListAbo, ListForm };