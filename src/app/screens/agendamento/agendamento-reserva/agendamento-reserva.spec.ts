import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgendamentoReserva } from './agendamento-reserva';

describe('AgendamentoReserva', () => {
  let component: AgendamentoReserva;
  let fixture: ComponentFixture<AgendamentoReserva>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgendamentoReserva],
    }).compileComponents();

    fixture = TestBed.createComponent(AgendamentoReserva);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
