import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarroNovo } from './carro-novo';

describe('CarroNovo', () => {
  let component: CarroNovo;
  let fixture: ComponentFixture<CarroNovo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarroNovo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarroNovo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
