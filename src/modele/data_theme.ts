import { APIsql } from "../modele/connexion.js";

class UnTheme {
    private _theme_num: number;
    private _theme_lib: string;
    private _theme_tarif: number;

    constructor(theme_num = 0, theme_lib = "", theme_tarif = 0.0) {
        this._theme_num = theme_num;
        this._theme_lib = theme_lib;
        this._theme_tarif = theme_tarif;
    }

    get theme_num() { return this._theme_num; }
    set theme_num(val: number) { this._theme_num = val; }

    get theme_lib() { return this._theme_lib; }
    set theme_lib(val: string) { this._theme_lib = val; }

    get theme_tarif() { return this._theme_tarif; }
    set theme_tarif(val: number) { this._theme_tarif = val; }

    toArray(): APIsql.TtabAsso {
        return {
            "theme_num": this._theme_num.toString(),
            "theme_lib": this._theme_lib,
            "theme_tarif": this._theme_tarif.toString()
        };
    }
}

class LesThemes {
    private load(result: APIsql.TdataSet): UnTheme[] {
        const themes: UnTheme[] = [];
        for (let i = 0; i < result.length; i++) {
            const item = result[i];
            const th = new UnTheme(
                Number(item["theme_num"]),
                item["theme_lib"],
                Number(item["theme_tarif"])
            );
            themes.push(th);
        }
        return themes;
    }

    private prepare(where: string): string {
        let sql = "SELECT * FROM theme";
        if (where !== "") {
            sql += " WHERE " + where;
        }
        return sql;
    }

    all(): UnTheme[] {
        return this.load(APIsql.sqlWeb.SQLloadData(this.prepare(""), []));
    }

    byId(id: number): UnTheme {
        const themes = this.load(APIsql.sqlWeb.SQLloadData(this.prepare("theme_num = ?"), [id.toString()]));
        const cles = Object.keys(themes);
        return cles.length > 0 ? themes[Number(cles[0])] : new UnTheme();
    }

    byLib(lib: string): UnTheme {
        const themes = this.load(APIsql.sqlWeb.SQLloadData(this.prepare("theme_lib = ?"), [lib]));
        const cles = Object.keys(themes);
        return cles.length > 0 ? themes[Number(cles[0])] : new UnTheme();
    }
}

export { UnTheme, LesThemes };
