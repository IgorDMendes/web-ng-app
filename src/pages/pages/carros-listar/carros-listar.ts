import { Component, inject } from '@angular/core';
import { Header } from '../../../shared/header/header';
import { Footer } from '../../../shared/footer/footer';
import { Router } from '@angular/router';
import { CarrosApi } from '../../../app/services/carros-api';
import { CarroModel } from '../../../app/Models/carro-model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Table } from '../../../shared/table/table';

@Component({
  selector: 'app-carros-listar',
  imports: [Header, Footer, FormsModule, CommonModule, Table],
  templateUrl: './carros-listar.html',
  styleUrl: './carros-listar.css',
})
export class CarrosListar {

  private readonly router:Router = inject(Router);
  private readonly carrosAPI: CarrosApi = inject(CarrosApi);
  protected listaCarros: CarroModel[] = []

  // constructor(private readonly router:Router){

  // } forma antiga que era feito a injeção de depêndencia com router

  protected Id: number | null = null;
  protected Nome: string = '';



  Pesquisar():void {

    if (this.Id !== null) {
      this.carrosAPI.GetById(this.Id).subscribe({
        next: (carros: CarroModel) => {
          this.listaCarros = [carros];
          return;
        },
        error: (error: HttpErrorResponse) => {
          if (error.status === 404) {
            this.listaCarros = [];
            return;
          }
          
          if (error.status === 500) {
            alert("Ocorreu um erro no servidor!\nEntre em contato com o suporte!");
          }
        }
      });

      return;
    }


    if (this.Nome !== '') {
      this.carrosAPI.GetByName(this.Nome).subscribe({
        next: (carros: CarroModel[]) => {
          this.listaCarros = carros;
          return;
        },
        error: (error: HttpErrorResponse) => {
          if (error.status === 500) {
            alert("Ocorreu um erro no servidor!\nEntre em contato com o suporte!");
          }
        }
      });

      return;
    }


    this.carrosAPI.GetAll().subscribe({
      next: (carros: CarroModel[]) => {
        this.listaCarros = carros;
        return;
      },
      error: (error: HttpErrorResponse) => {
        if (error.status === 500) {
          alert("Ocorreu um erro no servidor!\nEntre em contato com o suporte!");  
        }
      }
    });

    return;
  }


  RedirecionarParaNovo():void {
    this.router.navigate(['/carros/novo']);
  }

  ExcluirCarro(event:MouseEvent, id:number) {
      event.preventDefault();
      if (confirm(`Deseja realmente excluir o carro ${id}?`)) {
        this.carrosAPI.Delete(id).subscribe({
          next: () => {
            alert(`Carro ${id} excluído com sucesso!`);
            this.Pesquisar();
          },
          error: (error) => {
            if (error.status === 404) {
              alert(`Carro ${id} já foi excluído por outro usuário!`);
              this.Pesquisar();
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

}
