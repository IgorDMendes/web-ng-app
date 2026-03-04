import { Component, inject } from '@angular/core';
import { Header } from "../../../shared/header/header";
import { Footer } from "../../../shared/footer/footer";
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CarrosApi } from '../../../app/services/carros-api';
import { CarroModel } from '../../../app/Models/carro-model';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-carro-editar',
  imports: [Header, Footer, FormsModule, RouterLink],
  templateUrl: './carro-editar.html',
  styleUrl: './carro-editar.css',
})
export class CarroEditar {

  protected readonly param: ActivatedRoute = inject(ActivatedRoute);

  constructor() {
    const id: number = Number(this.param.snapshot.paramMap.get("id"));
    this.PesquisarPorId(id);
  }

  protected readonly router: Router = inject(Router);

  protected readonly carroApi: CarrosApi = inject(CarrosApi);

  protected carro: CarroModel = {
    Id: 0,
    Nome: '',
    Valor: ''
  }

  RedirecionarParaListar() {
    this.router.navigate(['carros']);
  }
  
  Alterar() {
    this.carroApi.Put(this.carro).subscribe({
      next: () => {
        alert("Carro alterado com sucesso!");
        this.RedirecionarParaListar();
      },
      error: (error: HttpErrorResponse) => {
        if (error.status === 404) {
          alert("O carro não foi encontrado!\nVocê será redirecionado para a pesquisa!");
          this.RedirecionarParaListar();
          return;
        }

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

  PesquisarPorId(id: number) {
    this.carroApi.GetById(id).subscribe({
      next: (carro: CarroModel) => {
        this.carro = carro;
      },
      error: (error: HttpErrorResponse) => {
        if (error.status === 404) {
          alert("O carro não foi encontrado!\nVocê será redirecionado para a pesquisa!");
          this.RedirecionarParaListar();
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
