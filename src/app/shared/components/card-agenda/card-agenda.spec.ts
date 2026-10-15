import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardAgenda } from './card-agenda';

describe('CardAgenda', () => {
  let component: CardAgenda;
  let fixture: ComponentFixture<CardAgenda>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardAgenda],
    }).compileComponents();

    fixture = TestBed.createComponent(CardAgenda);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
