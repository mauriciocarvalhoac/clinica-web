export class EnumFormaPagamento {
    static values(): any[] {
        return [
            { valor: "P", descricao: "Particular" },
            { valor: "C", descricao: "Convênio" },
        ]
    }

    static get(v: string) {
        for (let i of EnumFormaPagamento.values()) {
            if (i.valor === v) {
                return i;
            }
        }
        return null;
    }
}