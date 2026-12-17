export class EnumDia {

    static values(): any[] {
        return [
            { indice: 0, sigla: "MONDAY", descricao: "Segunda" },
            { indice: 1, sigla: "TUESDAY", descricao: "Terça" },
            { indice: 2, sigla: "WEDNESDAY", descricao: "Quarta" },
            { indice: 3, sigla: "THURSDAY", descricao: "Quinta" },
            { indice: 4, sigla: "FRIDAY", descricao: "Sexta" },
            { indice: 5, sigla: "SATURDAY", descricao: "Sábado" },
            { indice: 6, sigla: "SUNDAY", descricao: "Domingo" },
        ]
    }

    static descricao(dia: string) {
        for (let e of this.values()) {
            if (e.sigla === dia) {
                return e.descricao;
            }
        }
        return "";
    }

    static getSigla(indice: any) {
        for (let d of this.values()) {
            if (d.indice === indice) {
                console.log("Dia do input", d.sigla);
                return d.sigla;
            }
        }
        return null;
    }
}