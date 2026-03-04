import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarroEditar } from './carro-editar';

describe('CarroEditar', () => {
  let component: CarroEditar;
  let fixture: ComponentFixture<CarroEditar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarroEditar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarroEditar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
