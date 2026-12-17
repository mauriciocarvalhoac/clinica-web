import { Service } from "@angular/core";
import { AbstractService } from "./abstractService";
import { Observable } from "rxjs";
import { HttpParams } from "@angular/common/http";

@Service()
export class AgendaService extends AbstractService {
    constructor() {
        super("/agendas");
    }

    public buscarAgendasByEspecialidadeId(id: any): Observable<any> {
        return this.http.get<any>(`${this.url}/${id}/especialidade`);
    }

    public buscarHorariosByAgendaAndDataAndEspecialidade(agendaID: any, dataAtendimento: any, especialidadeID: any): Observable<any> {
        var params = new HttpParams();
        if (agendaID)
            params = params.set('agenda', agendaID);

        if (dataAtendimento)
            params = params.set('data_atendimento', dataAtendimento);

        if (especialidadeID)
            params = params.set('especialidade', especialidadeID);

        return this.http.get<any>(`${this.url}/filter-agenda`, { params });
    }
}