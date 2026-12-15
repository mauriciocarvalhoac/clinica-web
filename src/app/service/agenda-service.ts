import { Service } from "@angular/core";
import { AbstractService } from "./abstractService";
import { Observable } from "rxjs";

@Service()
export class AgendaService extends AbstractService {
    constructor() {
        super("/agendas");
    }

    public buscarAgendasByEspecialidadeId(id: any): Observable<any> {
        return this.http.get<any>(`${this.url}/${id}/especialidade`);
    }
}