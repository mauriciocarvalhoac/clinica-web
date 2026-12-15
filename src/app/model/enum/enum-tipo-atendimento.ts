export class EnumTipoAtendimento {
    static values(): any[] {
        return [
            { valor: "P", descricao: "Primeiro Atendimento" },
            { valor: "N", descricao: "Normal" },
            { valor: "R", descricao: "Retorno" },
        ]
    }
}