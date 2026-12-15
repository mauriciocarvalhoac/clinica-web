import { Component, input, Input } from '@angular/core';

@Component({
  selector: 'card-agenda',
  imports: [],
  standalone: true,
  templateUrl: './card-agenda.html',
  styleUrl: './card-agenda.scss',
})
export class CardAgenda {

  // dados = input.required<any>();
  dado = input<any>();
  // @Input("dado") dado  !: any;
}
