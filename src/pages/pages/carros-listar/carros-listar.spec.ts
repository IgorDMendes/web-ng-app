import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarrosListar } from './carros-listar';

describe('CarrosListar', () => {
  let component: CarrosListar;
  let fixture: ComponentFixture<CarrosListar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarrosListar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarrosListar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
