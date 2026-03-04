import { Component, inject } from '@angular/core';
import { Header } from "../../../shared/header/header";
import { Footer } from "../../../shared/footer/footer";
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CarrosApi } from '../../../app/services/carros-api';
import { CarroModelPost } from '../../../app/Models/carro-model';

@Component({
  selector: 'app-carro-novo',
  imports: [Header, Footer, FormsModule],
  templateUrl: './carro-novo.html',
  styleUrl: './carro-novo.css',
})
export class CarroNovo {

  RedirecionarParaListar():void {
    this.router.navigate(['carros']);
  }

  private readonly router:Router = inject(Router);
  private readonly carroApi: CarrosApi = inject(CarrosApi);

  protected readonly carro: CarroModelPost = {
    Nome: '', Valor: ''
  }

  Cadastrar(): void {
    this.carroApi.Post(this.carro).subscribe({
      next: () => {
        alert("Carro cadastrado com sucesso!");
        this.RedirecionarParaListar();
        return;
      },
      error: (error) => {
        if (error.status === 400) {
          alert("Algum dado obrigatório não foi enviado ou algum dado foi enviado fora do padrão!");
          return;
        }

        if (error.status === 500) {
          alert("Ocorreu um erro no servidor!\nEntre em contato com o suporte!");
          return;
        }
      }
    })
  }

}
