import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgendamentoVisualizacao } from './agendamento-visualizacao';

describe('AgendamentoVisualizacao', () => {
  let component: AgendamentoVisualizacao;
  let fixture: ComponentFixture<AgendamentoVisualizacao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgendamentoVisualizacao],
    }).compileComponents();

    fixture = TestBed.createComponent(AgendamentoVisualizacao);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
