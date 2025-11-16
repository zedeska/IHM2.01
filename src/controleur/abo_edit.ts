import { ABOedit, abo_edit } from "./classe_abo_edit.js";

const form: abo_edit = {
    titre : document.querySelector('[id=titre]'),
    numAbo : document.querySelector('[id=numAbo]'),
    date: document.querySelector('[id=date]'),
    commentaire: document.querySelector('[id=commentaire]'),
    numAdh: document.querySelector('[id=numAdh]'),
    infosAdh: document.querySelector('[id=infosAdh]'),
    identiteAdh: document.querySelector('[id=identiteAdh]'),
    mailAdh: document.querySelector('[id=mailAdh]'),
    addrAdh: document.querySelector('[id=addrAdh]'),
    professionAdh: document.querySelector('[id=professionAdh]'),
    total: document.querySelector('[id=total]'),
    aboThemeDiv: document.querySelector('[id=aboThemeDiv]'),
    aboThemeTable: document.querySelector('[id=aboThemeTable]'),
    btnThemeAjouter: document.querySelector('[id=btnThemeAjouter]'),
    btnThemeModifier: document.querySelector('[id=btnThemeModifier]'),
    btnThemeSupprimer: document.querySelector('[id=btnThemeSupprimer]'),
    aboEdit: document.querySelector('[id=aboEdit]'),
    listAboEdit: document.querySelector('[id=listAboEdit]'),
    chkEditPapier: document.querySelector('[id=chkEditPapier]'),
    btnEditValider: document.querySelector('[id=btnEditValider]'),
    btnEditAnnuler: document.querySelector('[id=btnEditAnnuler]'),
    aboAjout: document.querySelector('[id=aboAjout]'),
    listAboAjout: document.querySelector('[id=listAboAjout]'),
    chkAjoutPapier: document.querySelector('[id=chkAjoutPapier]'),
    btnAjoutValider: document.querySelector('[id=btnAjoutValider]'),
    btnAjoutAnnuler: document.querySelector('[id=btnAjoutAnnuler]'),
    btnValider: document.querySelector('[id=btnValider]'),
    btnAnnuler: document.querySelector('[id=btnAnnuler]'),
    errId: document.querySelector('[id=errId]'),
    errAdh: document.querySelector('[id=errAdh]'),
    errAdhsion: document.querySelector('[id=errAdhsion]'),
    divBtnRetour: document.querySelector('[id=divBtnRetour]'),
    btnRetour : document.querySelector("[id=btnRetour]"),
    divBtnValider : document.querySelector("[id=divBtnValider]"),
    divBtnTheme : document.querySelector("[id=divBtnTheme]")
};

const aboEdit = new ABOedit;

const urlParam = new URLSearchParams(window.location.search);
const type = urlParam.get("type");

if (type === "affichage") {
    let num_abo = urlParam.get("abo_num");
    aboEdit.init(form, type, num_abo);
} else if (type === "ajout") {
    aboEdit.init(form, type);
} else if (type === "modification") {
    let num_abo = urlParam.get("abo_num");
    aboEdit.init(form, type, num_abo);
}

