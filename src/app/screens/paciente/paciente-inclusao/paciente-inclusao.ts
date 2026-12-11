import { Component, inject, OnInit } from '@angular/core';
import { AbstractComponent, CrudEnum } from '../../abstract-component';
import { PacienteService } from '../../../service/paciente-service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EnumGenero } from '../../../model/enum/enum-genero';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Validator } from '../../../shared/validator/validator';
import { NgxMaskDirective } from 'ngx-mask';
import { EnumEstados } from '../../../model/enum/enum-estado';
import { EnumPais } from '../../../model/enum/enum-pais';
import { MsgUtil } from '../../../shared/utilitario/msg.-util';
import { CepService } from '../../../service/cep-service';
import { ConvenioService } from '../../../service/convenio-service';

@Component({
  selector: 'app-paciente-inclusao',
  imports: [ReactiveFormsModule, RouterLink, CommonModule, NgxMaskDirective],
  templateUrl: './paciente-inclusao.html',
  styleUrl: './paciente-inclusao.scss',
})
export class PacienteInclusao extends AbstractComponent implements OnInit {
  service = inject(PacienteService);
  route = inject(ActivatedRoute);
  router = inject(Router);
  serviceCep = inject(CepService);
  serviceConvenio = inject(ConvenioService);

  enumGeneros = EnumGenero.values();
  enumEstados = EnumEstados.values();
  enumPais = EnumPais.values();
  listaConvenios: any[] = [];
  listaPlanos: any[] = [];

  constructor() {
    super();
    this.listarConvenios();

  }

  ngOnInit(): void {
    this.formulario = this.formBuilder.group({
      id: [null],
      nome: [null, [Validators.required, Validators.maxLength(250)]],
      cpf: [null, [Validators.required]],
      rg: [null, [Validators.maxLength(20)]],
      dataNascimento: [null, [Validators.required, Validator.dateOfBirth]],
      genero: [null],
      email: [null, [Validators.required, Validators.maxLength(100)]],
      celular: [null, [Validators.required]],
      paisOrigem: [null],
      telefone: [null],

      convenio: this.formBuilder.group({
        id: [null],
      }),
      plano: this.formBuilder.group({
        id: [null],
      }),
      validadeCarteirinha: [null],
      numeroCarteirinha: [null],

      endereco: this.formBuilder.group({
        cep: [null],
        estado: [null],
        cidade: [null],
        bairro: [null],
        logradouro: [null],
        numero: [null],
        complemento: [null],
      }),
    });

    var id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.service.buscarPorId(id).subscribe((obj: any) => {
        this.formulario.patchValue(obj);
        this.isCRUD = CrudEnum.U.toString();
      });
    }
    this.formulario.get("convenio")?.valueChanges.subscribe((id: any) => {
      this.listaPlanos = [];
      this.listaConvenios.forEach(c => {
        if (id['id'] == c.id) {
          this.listaPlanos = c.planos
          console.log("PLANOS", JSON.stringify(this.listaPlanos))
        }

      });

    });
  }

  listarConvenios() {
    this.serviceConvenio.listar().subscribe((convenios: any[]) => {
      this.listaConvenios = convenios;
      console.log("Convenios", JSON.stringify(convenios))
    });
  }

  salvar() {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      this.alert.alertWarning(MsgUtil.validar_campos_obrigatorios);
      return;
    }

    if (!this.formulario.value.id) {
      this.service.salvar(this.formulario.value).subscribe({
        next: () => {
          this.router.navigate(['/paciente-listagem']);
          this.alert.alertInfo(MsgUtil.salvar_sucesso);
        },
        error: (error) => {
          this.alert.alertDanger(error.error.message);
        }
      });
    } else {
      this.service.editar(this.formulario.value).subscribe({
        next: () => {
          this.router.navigate(['/paciente-listagem']);
          this.alert.alertInfo(MsgUtil.atualizar_sucesso);
        },
        error: (error) => {
          this.alert.alertDanger(error.error.message);
        }
      });
    }
  }

  cancelar() {
    if (this.formulario.value.id) {
      this.service.buscarPorId(this.formulario.value.id).subscribe((obj: any) => {
        this.formulario.patchValue(obj);
        this.formulario.disable();
        this.isCRUD = CrudEnum.R.toString();
      });
    }
  }

  limpar() {
    this.formulario.reset();
  }

  habilitarCampos() {
    this.formulario.enable();
    this.isCRUD = CrudEnum.U.toString();
  }

  onConsultarCEP() {
    if (this.formulario.get('endereco')?.get('cep')?.value?.length == 8) {
      this.serviceCep.consultarCep(this.formulario.get('endereco')?.get('cep')?.value).subscribe({
        next: (value) => {
          this.formulario.get("endereco")?.patchValue({
            cep: value?.cep,
            estado: value?.uf,
            bairro: value?.bairro,
            cidade: value?.localidade,
            logradouro: value?.logradouro,
          })
        },
        error: (err) => {
          this.alert.alertDanger("Esse CEP não existe.");
        },
      });
    }
  }

}
