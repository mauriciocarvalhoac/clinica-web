import { Component, inject, OnInit } from '@angular/core';
import { CardAgenda } from '../../../shared/components/card-agenda/card-agenda';
import { AutoComplete } from '../../../shared/components/auto-complete/auto-complete';
import { PacienteService } from '../../../service/paciente-service';
import { AbstractComponent } from '../../abstract-component';
import { ReactiveFormsModule } from '@angular/forms';
import { AgendamentoService } from '../../../service/agendamento-service copy';
import { Router } from '@angular/router';
import { EnumFormaPagamento } from '../../../model/enum/enum-forma-pagamento';
import { TelefonePipe } from '../../../shared/pipes/cpf-telefone';
import { CpfPipe } from '../../../shared/pipes/cpf-pipe';
import { NgxMaskDirective } from 'ngx-mask';

@Component({
  selector: 'app-agendamento-reserva',
  imports: [ReactiveFormsModule, CardAgenda, AutoComplete, NgxMaskDirective],
  standalone: true,
  templateUrl: './agendamento-reserva.html',
  styleUrl: './agendamento-reserva.scss',
})
export class AgendamentoReserva extends AbstractComponent implements OnInit {
  serviceAgendamento = inject(AgendamentoService);
  servicePaciente = inject(PacienteService);
  router = inject(Router);

  listaPacientes: any[] = [];

  enumFormaPagamento = EnumFormaPagamento.values();

  ngOnInit(): void {
    this.listarPacientes();
    this.formulario = this.formBuilder.group({
      id: null,
      paciente: this.formBuilder.group({
        id: null,
        celular: null,
        cpf: null,
      }),
      formaPagamento: null,
      valorConsulta: null,
    });

    this.formulario.get('paciente')?.get('celular')?.disable();
    this.formulario.get('paciente')?.get('cpf')?.disable();

    this.formulario.get('paciente')?.get('id')?.valueChanges.subscribe((paciente) => {
      console.log('Paciente selecionado:', paciente);

      this.buscarInformacoesPaciente()
    });
  }

  constructor() {
    super();
  }

  listarPacientes() {
    this.servicePaciente.listar().subscribe((pacientes: any[]) => {
      this.listaPacientes = pacientes;
    });
  }

  buscarInformacoesPaciente() {
    const pacienteId = this.formulario.get('paciente')?.get('id')?.value;
    if (pacienteId) {
      this.servicePaciente.buscarPorId(pacienteId).subscribe((paciente: any) => {
        // this.formulario.patchValue({
        //   paciente: {
        //     id: paciente.id,
        //     cpf: paciente.cpf,
        //     celular: paciente.celular,
        //   },
        // });


        this.formulario.get('paciente')?.get('cpf')?.setValue(paciente?.cpf || '');
        this.formulario.get('paciente')?.get('celular')?.setValue(paciente?.celular || '');
      });
    }
  }

  salvar() {
    console.log("Agendamento", JSON.stringify(this.formulario.value));

    this.serviceAgendamento.salvar(this.formulario.value).subscribe({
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
