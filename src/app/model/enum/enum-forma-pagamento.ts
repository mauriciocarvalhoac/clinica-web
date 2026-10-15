export class EnumFormaPagamento {
    static values(): any[] {
        return [
            { valor: "P", descricao: "Particular" },
            { valor: "C", descricao: "Convênio" },
        ]
    }
}