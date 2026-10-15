import { Service } from "@angular/core";
import { AbstractService } from "./abstractService";

@Service()
export class AgendamentoService extends AbstractService {
    constructor() {
        super("/agendamentos");
    }

}