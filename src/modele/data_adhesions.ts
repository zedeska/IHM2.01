import { APIsql } from "../modele/connexion.js";

class UneAdhesion { // définition de la classe gérant les données d’un département
    _aboNum: number;
    _themeNum: number;
    _papier: number;

    constructor(abo_num : number = 0, theme_num : number = 0, papier : number = 0) {
        this._aboNum = abo_num;
        this._themeNum = theme_num;
        this._papier = papier;
    }

    // définition des « getters » et des « setters » pour la lecture/écriture des attributs privés de la classe
    get aboNum(): number { return this._aboNum; }
    set aboNum(abo_num: number) { this._aboNum = abo_num; }
    get themeNum(): number { return this._themeNum; }
    set themeNum(theme_num: number) { this._themeNum = theme_num; }
    get papier(): number { return this._papier; }
    set papier(papier: number) { this._papier = papier; }
}

class LesAdhesion { // définition de la classe gérant les données de la table ABONNEMENT

    private load(result: APIsql.TdataSet): UneAdhesion[] {
        // à partir d’un TdataSet, conversion en tableau d’objets UnDept
        const abos: UneAdhesion[] = [];
        for (let i = 0; i < result.length; i++) {
            const item: APIsql.TtabAsso = result[i];
            const abo = new UneAdhesion(Number(item['abon_num']), Number(item['theme_num']), Number(item['envoi_papier']));
            abos.push(abo); // clé d’un élément du tableau : code dépt
        }
        return abos;
    }

    private prepare(params : string = ""): string { // préparation de la requête avec ou sans restriction (WHERE)
        let sql: string;
        sql = "SELECT abon_num, theme_num, envoi_papier FROM adhesion";
        if (params !== "") {
            sql += " " + params;
        }
        return sql;
    }

    byAboNum(abon_num : number) : UneAdhesion[] {
        return this.load(APIsql.sqlWeb.SQLloadData(this.prepare(" WHERE abon_num = ?"),[abon_num.toString()]));
    }

    ajouter(adhesion: UneAdhesion[]): void { // ajoute un abonnement
        const sql = "INSERT INTO adhesion (abon_num, theme_num, envoi_papier) VALUES (?,?,?)";
        for (var e of adhesion) {
            const params = [e.aboNum, e.themeNum, e.papier];
            APIsql.sqlWeb.SQLloadData(sql, params.map(param => param.toString()));
        }
    }

    supprimer(abo_num: number): void { // supprime un abonnement
        const sql = "DELETE FROM adhesion WHERE abon_num = ?";
        APIsql.sqlWeb.SQLloadData(sql, [abo_num.toString()]);
    }

    supprimerByAboNum(abo_num: number): void { // supprime les adhésions d'un abonnement
        const sql = "DELETE FROM adhesion WHERE abon_num = ?";
        APIsql.sqlWeb.SQLloadData(sql, [abo_num.toString()]);
    }
    
    all(): UneAdhesion[] { // renvoie le tableau d’objets contenant tous les départements
        return this.load(APIsql.sqlWeb.SQLloadData(this.prepare("ORDER BY abon_num ASC"), []));
    }
}

export { LesAdhesion, UneAdhesion };