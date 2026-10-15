import { Component, forwardRef, Input, input, OnInit } from '@angular/core';
import { ControlValueAccessor, FormControl, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'auto-complete',
  imports: [ReactiveFormsModule],
  templateUrl: './auto-complete.html',
  styleUrl: './auto-complete.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => AutoComplete),
      multi: true,
    },
  ]
})
export class AutoComplete implements OnInit, ControlValueAccessor {
  @Input() placeholder: string = "Digite para buscar...";
  @Input() list: any[] = [];
  @Input() field: string = "";
  @Input() field2: string = "";

  buscaControl = new FormControl('', { nonNullable: true });
  filtrados: any[] = [];
  listaAberta = false;
  desabilitado = false;

  private onChange: (value: any) => void = () => { };
  private onTouched: () => void = () => { };

  ngOnInit() {
    this.buscaControl.valueChanges.subscribe(value => {
      this.onChange(null);
      const texto = value.trim().toLowerCase();

      if (!value) {
        this.filtrados = [];
        this.listaAberta = false;
        return;
      }

      this.filtrados = this.list.filter((item) => item?.[this.field]?.toLowerCase().includes(texto));

      this.listaAberta = this.filtrados.length > 0;
    });
  }

  selecionar(item: any) {
    this.buscaControl.setValue(item[this.field], { emitEvent: false });
    this.onChange(item.id);
    this.listaAberta = false;
  }

  abrirLista() {
    if (this.desabilitado) {
      return;
    }

    const texto = this.buscaControl.value.trim().toLowerCase();

    this.filtrados = texto
      ? this.list.filter((i) => i?.[this.field]?.toLowerCase().includes(texto))
      : [...this.list];

    this.listaAberta = this.filtrados.length > 0;
  }

  aoSairDoCampo() {
    this.onTouched();
    setTimeout(() => (this.listaAberta = false), 150);
  }

  writeValue(obj: any): void {
    this.buscaControl.setValue(obj?.[this.field] || '', { emitEvent: false });
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    this.desabilitado = isDisabled;
  }

}
