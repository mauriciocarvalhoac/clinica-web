import { Component, inject, OnInit, Signal, signal } from '@angular/core';
import { CardAgenda } from '../../../shared/components/card-agenda/card-agenda';
import { AutoComplete } from '../../../shared/components/auto-complete/auto-complete';
import { PacienteService } from '../../../service/paciente-service';
import { AbstractComponent } from '../../abstract-component';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AgendamentoService } from '../../../service/agendamento-service copy';
import { Router } from '@angular/router';
import { EnumFormaPagamento } from '../../../model/enum/enum-forma-pagamento';
import { TelefonePipe } from '../../../shared/pipes/cpf-telefone';
import { CpfPipe } from '../../../shared/pipes/cpf-pipe';
import { NgxMaskDirective } from 'ngx-mask';
import { EspecialidadeService } from '../../../service/especialidade-service';
import { EnumModoAtendimento } from '../../../model/enum/enum-modo-atendimento';
import { AgendaService } from '../../../service/agenda-service';
import { EnumTipoAtendimento } from '../../../model/enum/enum-tipo-atendimento';
import { EnumDia } from '../../../model/enum/enum-dia';
import { FuncionarioService } from '../../../service/funcionario-service';
import { disabled } from '@angular/forms/signals';

@Component({
  selector: 'app-agendamento-reserva',
  imports: [ReactiveFormsModule, AutoComplete, NgxMaskDirective],
  standalone: true,
  templateUrl: './agendamento-reserva.html',
  styleUrl: './agendamento-reserva.scss',
})
export class AgendamentoReserva extends AbstractComponent implements OnInit {
  serviceAgendamento = inject(AgendamentoService);
  servicePaciente = inject(PacienteService);
  serviceEspecialidade = inject(EspecialidadeService);
  serviceAgenda = inject(AgendaService);
  serviceFuncionario = inject(FuncionarioService);

  router = inject(Router);

  listaPacientes: any[] = [];
  listaEspecialdiade = signal<any[]>([]);
  listaAgendas = signal<any[]>([]);
  listaHorarios = signal<any[]>([]);
  listaMedicos = signal<any[]>([]);

  enumFormaPagamento = EnumFormaPagamento.values();
  enumModoAtendimento = EnumModoAtendimento.values();
  enumTipoAtendimento = EnumTipoAtendimento.values();
  formularioAux!: FormGroup;

  constructor() {
    super();
  }

  ngOnInit(): void {
    this.listarPacientes();
    this.listarEspecialidades();
    this.listarMedicos();
    this.formularioAux = this.formBuilder.group({
      celular: null,
      cpf: null,
      convenio: this.formBuilder.group({
        id: null,
        descricaoCompleta: null,
      }),
      diaDaSemana: null
    })

    this.formulario = this.formBuilder.group({
      id: null,
      paciente: this.formBuilder.group({
        id: null,
      }),
      formaPagamento: null,
      convenio: this.formBuilder.group({
        id: null,
      }),
      plano: this.formBuilder.group({
        id: null,
      }),
      valorConsulta: null,
      especialidade: this.formBuilder.group({
        id: null,
      }),
      dataAtendimento: null,
      modoAtendimento: null,
      tipoAtendimento: null,
      agenda: this.formBuilder.group({
        id: null,
      }),
      medico: this.formBuilder.group({
        id: null,
        nome: null,
      }),
      horaAtendimentoIni: null,
      observacao: null,
    });

    this.formularioAux.get('celular')?.disable();
    this.formularioAux.get('cpf')?.disable();
    this.formularioAux.get('convenio')?.get('descricaoCompleta')?.disable();
    this.formulario.get('medico')?.get('nome')?.disable();

    this.valueChangesBuscarInformacoesDoPaciente();
    this.valueChangesBuscarAgendasByEspecialidade();
    this.valueChangesDiaAtendimento();
    this.valueChangesAgenda();
  }

  valueChangesBuscarInformacoesDoPaciente() {
    this.formulario.get('paciente')?.get('id')?.valueChanges.subscribe((paciente) => {
      if (paciente)
        this.buscarInformacoesPaciente()
    });
  }

  valueChangesDiaAtendimento() {
    this.formulario.get('dataAtendimento')?.valueChanges.subscribe((data) => {
      // this.formularioAux.get('diaDaSemana')?.setValue(EnumDia.getSigla(new Date(data).getDay()));
      // console.log("Date:", this.formularioAux.get('diaDaSemana')?.value)
      this.buscarHorariosByAgendaAndDataAndEspecialidade();
    })
  }

  valueChangesBuscarAgendasByEspecialidade() {
    this.formulario.get('especialidade')?.get('id')?.valueChanges.subscribe((id: any) => {
      if (id)
        this.serviceAgenda.buscarAgendasByEspecialidadeId(id).subscribe((obj: any) => {
          this.listaAgendas.set(obj);
        });
    });
  }

  valueChangesAgenda() {
    //buscar os hoarios da agenda 
    this.formulario.get('agenda')?.get('id')?.valueChanges.subscribe((id) => {
      this.buscarHorariosByAgendaAndDataAndEspecialidade();

      this.buscarInformacoesDoMedico(id);
    });
  }

  buscarInformacoesDoMedico(id: any) {
    this.serviceAgenda.buscarPorId(id).subscribe((obj) => {
      this.formulario.patchValue({
        medico: {
          id: obj?.funcionario?.id,
          nome: obj?.funcionario?.nome,
        }
      });
    });
  }

  buscarHorariosByAgendaAndDataAndEspecialidade() {
    const agendaID = this.formulario.get('agenda')?.get('id')?.value;
    const especialidadeID = this.formulario.get('especialidade')?.get('id')?.value;
    const dataAtendimento = this.formulario.get('dataAtendimento')?.value

    if (!agendaID) {
      this.alert.alertWarning("Agenda é um campo obrigatório");
      return;
    }
    if (!especialidadeID) {
      this.alert.alertWarning("Especialidade é um campo obrigatório");
      return;
    }
    if (!dataAtendimento) {
      this.alert.alertWarning("Data Atendimento é um campo obrigatório");
      return;
    }

    console.log("PASSOU");
    this.serviceAgenda.buscarHorariosByAgendaAndDataAndEspecialidade(agendaID, dataAtendimento, especialidadeID).subscribe((horarios) => {
      console.log("Horarios", horarios);
      this.listaHorarios.set(horarios);
    });
  }

  listarPacientes() {
    this.servicePaciente.listar().subscribe((pacientes: any[]) => {
      this.listaPacientes = pacientes;
    });
  }

  listarMedicos() {
    this.serviceFuncionario.listarMedicos().subscribe((medicos: any[]) => {
      this.listaMedicos.set(medicos);
    })
  }
  listarEspecialidades() {
    this.serviceEspecialidade.listar().subscribe((especialidades: any[]) => {
      this.listaEspecialdiade.set(especialidades);
    })
  }

  buscarInformacoesPaciente() {
    const pacienteId = this.formulario.get('paciente')?.get('id')?.value;

    if (pacienteId) {
      this.servicePaciente.buscarPorId(pacienteId).subscribe((paciente: any) => {

        this.formularioAux.patchValue({
          cpf: paciente?.cpf || '',
          celular: paciente?.celular || '',
          convenio: {
            id: paciente?.convenio?.id,
            descricaoCompleta: (paciente?.convenio?.nomeFantasia + " - " + paciente?.plano?.descricao) || '',
          },
          plano: {
            id: paciente?.plano?.id,
          }
        });

        this.formulario.patchValue({
          formaPagamento: paciente?.convenio ? "C" : "P",
          convenio: {
            id: paciente?.convenio?.id,
          },
          plano: {
            id: paciente?.plano?.id,
          }
        });

        // this.formulario.get('paciente')?.get('cpf')?.setValue(paciente?.cpf || '');
        // this.formulario.get('paciente')?.get('celular')?.setValue(paciente?.celular || '');


        // if (this.formulario.get('paciente')?.get('convenio')?.get('id')?.value) {
        //   console.log("Forma de pagamento Convenio")
        //   this.formulario.get('formaPagamento')?.setValue("C");
        //   this.formulario.get('paciente')?.get('convenio')?.get('descricaoCompleta')?.setValue(paciente?.convenio?.nomeFantasia + " - " + paciente?.plano?.descricao || '');
        // } else {
        //   console.log("Forma de pagamento Particular")
        //   this.formulario.get('formaPagamento')?.setValue("P");
        // }
      });
    }
  }

  salvar() {
    const payload = this.formulario.getRawValue();

    if (payload.formaPagamento === 'C') {
      console.log("Convenio");
      delete payload.valorConsulta;
    }
    if (payload.formaPagamento === 'P') {
      console.log("Particular");
      delete payload.convenio;
      delete payload.plano;
    }

    // console.log("Agendamento", JSON.stringify(payload));

    this.serviceAgendamento.salvar(payload).subscribe({
      next: () => {
        this.alert.alertInfo("Agendamento realizado com sucesso!");
        // this.router.navigate(['/agendamento']);
      },
      error: (error) => {
        console.error('Erro ao salvar agendamento:', error);
        this.alert.alertDanger("Ocorreu um erro ao realizar o agendamento. Por favor, tente novamente.");
      }
    });
  }

}
