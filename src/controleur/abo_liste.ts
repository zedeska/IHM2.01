import { ListAbo, ListForm } from "./class_abo_liste";

const form: ListForm = {
    abonnementTable: document.querySelector('[id=abonnementTable]'),
    btnDetail: document.querySelector('[id=btnDetail]'),
    btnEdit: document.querySelector('[id=btnEdit]'),
    btnAdd: document.querySelector('[id=btnAdd]'),
    btnDelete: document.querySelector('[id=btnDelete]'),
}

const listeAbo = new ListAbo();
listeAbo.init(form);