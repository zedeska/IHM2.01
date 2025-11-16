import { APIsql } from "../modele/connexion.js";

class UnAdherent {
    private _adh_num: number;
    private _adh_civ: string;
    private _adh_nom: string;
    private _adh_prenom: string;
    private _adh_adr: string;
    private _adh_cp: string;
    private _adh_ville: string;
    private _adh_mel: string;
    private _csp_num: string;

    constructor(
        adh_num = 0, adh_civ = "", adh_nom = "", adh_prenom = "",
        adh_adr = "", adh_cp = "", adh_ville = "", adh_mel = "", csp_num = ""
    ) {
        this._adh_num = adh_num;
        this._adh_civ = adh_civ;
        this._adh_nom = adh_nom;
        this._adh_prenom = adh_prenom;
        this._adh_adr = adh_adr;
        this._adh_cp = adh_cp;
        this._adh_ville = adh_ville;
        this._adh_mel = adh_mel;
        this._csp_num = csp_num;
    }

    get adh_num() { return this._adh_num; }
    set adh_num(val: number) { this._adh_num = val; }

    get adh_civ() { return this._adh_civ; }
    set adh_civ(val: string) { this._adh_civ = val; }

    get adh_nom() { return this._adh_nom; }
    set adh_nom(val: string) { this._adh_nom = val; }

    get adh_prenom() { return this._adh_prenom; }
    set adh_prenom(val: string) { this._adh_prenom = val; }

    get adh_adr() { return this._adh_adr; }
    set adh_adr(val: string) { this._adh_adr = val; }

    get adh_cp() { return this._adh_cp; }
    set adh_cp(val: string) { this._adh_cp = val; }

    get adh_ville() { return this._adh_ville; }
    set adh_ville(val: string) { this._adh_ville = val; }

    get adh_mel() { return this._adh_mel; }
    set adh_mel(val: string) { this._adh_mel = val; }

    get csp_num() { return this._csp_num; }
    set csp_num(val: string) { this._csp_num = val; }

    toArray(): APIsql.TtabAsso {
        return {
            "adh_num": this._adh_num.toString(),
            "adh_civ": this._adh_civ,
            "adh_nom": this._adh_nom,
            "adh_prenom": this._adh_prenom,
            "adh_adr": this._adh_adr,
            "adh_cp": this._adh_cp,
            "adh_ville": this._adh_ville,
            "adh_mel": this._adh_mel,
            "csp_num": this._csp_num
        };
    }
}

type TAdherents = { [key: string]: UnAdherent };

class LesAdherents {
    private load(result: APIsql.TdataSet): TAdherents {
        if (result.length === 0) {
            throw new Error("Aucun adhérent trouvé");
        }
        const adherents: TAdherents = {};
        for (let i = 0; i < result.length; i++) {
            const item = result[i];
            const adh = new UnAdherent(
                Number(item["adh_num"]),
                item["adh_civ"],
                item["adh_nom"],
                item["adh_prenom"],
                item["adh_adr"] ?? "",
                item["adh_cp"] ?? "",
                item["adh_ville"] ?? "",
                item["adh_mel"],
                item["csp_num"]
            );
            adherents[adh.adh_num] = adh;
        }
        return adherents;
    }

    private prepare(where: string): string {
        let sql = "SELECT * FROM adherent";
        if (where !== "") {
            sql += " WHERE " + where;
        }
        return sql;
    }

    all(): TAdherents {
        return this.load(APIsql.sqlWeb.SQLloadData(this.prepare(""), []));
    }

    byId(id: number): UnAdherent {
        const adherents = this.load(APIsql.sqlWeb.SQLloadData(this.prepare("adh_num = ?"), [id.toString()]));
        const cles = Object.keys(adherents);
        return cles.length > 0 ? adherents[cles[0]] : new UnAdherent();
    }

    toArray(adherents: TAdherents): APIsql.TdataSet {
        const T: APIsql.TdataSet = [];
        for (let key in adherents) {
            T.push(adherents[key].toArray());
        }
        return T;
    }
}

export { UnAdherent, LesAdherents, TAdherents };
