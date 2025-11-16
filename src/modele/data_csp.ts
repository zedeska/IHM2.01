import { APIsql } from "../modele/connexion.js";

class UneCSP {
    private _csp_num: string;
    private _csp_lib: string;

    constructor(csp_num = "", csp_lib = "") {
        this._csp_num = csp_num;
        this._csp_lib = csp_lib;
    }

    get csp_num() { return this._csp_num; }
    set csp_num(val: string) { this._csp_num = val; }

    get csp_lib() { return this._csp_lib; }
    set csp_lib(val: string) { this._csp_lib = val; }

    toArray(): APIsql.TtabAsso {
        return {
            "csp_num": this._csp_num,
            "csp_lib": this._csp_lib
        };
    }
}

type TCSP = { [key: string]: UneCSP };

class LesCSP {
    private load(result: APIsql.TdataSet): TCSP {
        const csps: TCSP = {};
        for (let i = 0; i < result.length; i++) {
            const item = result[i];
            const csp = new UneCSP(item["csp_num"], item["csp_lib"]);
            csps[csp.csp_num] = csp;
        }
        return csps;
    }

    private prepare(where: string): string {
        let sql = "SELECT * FROM csp";
        if (where !== "") {
            sql += " WHERE " + where;
        }
        return sql;
    }

    all(): TCSP {
        return this.load(APIsql.sqlWeb.SQLloadData(this.prepare(""), []));
    }

    byId(id: string): UneCSP {
        const csps = this.load(APIsql.sqlWeb.SQLloadData(this.prepare("csp_num = ?"), [id]));
        const cles = Object.keys(csps);
        return cles.length > 0 ? csps[cles[0]] : new UneCSP();
    }

    toArray(csps: TCSP): APIsql.TdataSet {
        const T: APIsql.TdataSet = [];
        for (let key in csps) {
            T.push(csps[key].toArray());
        }
        return T;
    }
}

export { UneCSP, LesCSP, TCSP };
