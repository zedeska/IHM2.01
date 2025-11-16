import { connexion, APIsql } from "../modele/connexion.js"
class UnAbo { // définition de la classe gérant les données d’un département
    private _aboNum: number;
    private _aboDate: string;
    private _aboCom: string;
    private _adhNum: number;
    constructor(abo_num = 0, abo_date = "", abo_com = "", adh_num = 0) {
        // initialisation à l’instanciation
        this._aboNum = abo_num;
        this._aboDate = abo_date;
        this._aboCom = abo_com;
        this._adhNum = adh_num;
    }
    // définition des « getters » et des « setters » pour la lecture/écriture des attributs privés de la classe
    get aboNum(): number { return this._aboNum; }
    set aboNum(abo_num: number) { this._aboNum = abo_num; }
    get aboDate(): string { return this._aboDate; }
    set aboDate(abo_date: string) { this._aboDate = abo_date; }
    get aboCom(): string { return this._aboCom; }
    set aboCom(abo_com: string) { this._aboCom = abo_com; }
    get adhNum(): number { return this._adhNum; }
    set adhNum(adh_num: number) { this._adhNum = adh_num; }

    toArray(): APIsql.TtabAsso { // renvoie l’objet sous la forme d’un tableau associatif
        // pour un affichage dans une ligne d’un tableau HTML
        let tableau: APIsql.TtabAsso = {
            'aboNum': this.aboNum.toString(), 'aboDate': this.aboDate,
            'aboCom': this.aboCom, 'adhNum': this.adhNum.toString()
        };
        return tableau;
    }
}

class LesAbo { // définition de la classe gérant les données de la table ABONNEMENT
    constructor() {
        // rien
    }
    private load(result: APIsql.TdataSet): UnAbo[] {
        // à partir d’un TdataSet, conversion en tableau d’objets UnDept
        const abos: UnAbo[] = [];
        for (let i = 0; i < result.length; i++) {
            const item: APIsql.TtabAsso = result[i];
            const abo = new UnAbo(Number(item['abon_num']), item['abon_date'], item['abon_comment'], Number(item['adh_num']));
            abos.push(abo);
        }
        return abos;
    }

    private prepare(params : string = ""): string { // préparation de la requête avec ou sans restriction (WHERE)
        let sql: string;
        sql = "SELECT abon_num, abon_date, abon_comment, adh_num FROM abonnement";
        if (params !== "") {
            sql += " " + params;
        }
        return sql;
    }
    
    all(): UnAbo[] { // renvoie le tableau d’objets contenant tous les départements
        return this.load(APIsql.sqlWeb.SQLloadData(this.prepare("ORDER BY abon_num ASC"), []));
    }

    last() : UnAbo {
        let abo = new UnAbo;
        const abos = this.load(APIsql.sqlWeb.SQLloadData(this.prepare("ORDER BY abon_num DESC LIMIT 1"), ));
        // affecte les clés du tableau associatif « depts » dans le tableau de chaines « lesCles »
        if ( abos.length > 0) {
            abo = abos[0]; // récupérer le 1er élément du tableau associatif « depts »
        }

        return abo;
    }

    ajouter(abo: UnAbo): void { // ajoute un abonnement
        const sql = "INSERT INTO abonnement (abon_num, abon_date, abon_comment, adh_num) VALUES (?,?,?,?)";
        const params = [abo.aboNum, abo.aboDate, abo.aboCom, abo.adhNum];
        APIsql.sqlWeb.SQLloadData(sql, params.map(param => param.toString()));
    }

    supprimer(abo_num: number) : void { // supprime un abonnement
        const sql = "DELETE FROM abonnement WHERE abon_num = ?";
        const params = [abo_num];
        APIsql.sqlWeb.SQLexec(sql, params.map(param => param.toString()));
    }

    modifier(abo: UnAbo): boolean { // modifie un abonnement
        const sql = "UPDATE abonnement SET abon_date = ?, abon_comment = ?, adh_num = ? WHERE abon_num = ?";
        const params = [abo.aboDate, abo.aboCom, abo.adhNum, abo.aboNum];
        APIsql.sqlWeb.SQLexec(sql, params.map(param => param.toString()));
        return true;
    }

    byAboNum(abon_num : string) : UnAbo { // renvoie l’objet correspondant au département code_dept
        let abo = new UnAbo;
        const abos = this.load(APIsql.sqlWeb.SQLloadData(this.prepare(" WHERE abon_num = ?"),[abon_num]));
        if ( abos.length > 0) {
            abo = abos[0]; // récupérer le 1er élément du tableau associatif « depts »
        }

        return abo;
    }


}

export {connexion}
export {UnAbo}
export {LesAbo}
