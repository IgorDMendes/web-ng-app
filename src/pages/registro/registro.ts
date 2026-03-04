import { Component, inject } from '@angular/core';
import { Footer } from '../../shared/footer/footer';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Usuario } from '../../app/Models/usuario';
import { CreateUser } from '../../app/services/create/create-user';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-registro',
  imports: [Footer, FormsModule, CommonModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {

  private readonly router: Router = inject(Router);
  private readonly user: CreateUser = inject(CreateUser);

  protected usuario: Usuario = {
    Nome: '',
    Email: '',
    Senha: '',
    ConfirmarSenha: ''
  };

  protected emailJaExiste: boolean = false;
  protected verificandoEmail: boolean = false;
  protected carregando: boolean = false;

  RedirecionarParaLogin(): void {
    this.router.navigate(['/login']);
  }

  VerificarEmailExistente(): void {
    if (this.usuario.Email && this.ValidarEmail(this.usuario.Email)) {
      this.verificandoEmail = true;
      this.emailJaExiste = false;

      this.user.VerificarEmailExiste(this.usuario.Email).subscribe({
        next: (existe: boolean) => {
          this.emailJaExiste = existe;
          this.verificandoEmail = false;
        },
        error: (error) => {
          console.error('Erro ao verificar email:', error);
          this.verificandoEmail = false;
        }
      });
    }
  }

  ValidarEmail(email: string): boolean {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  Registrar(): void {

    if (this.usuario.Senha !== this.usuario.ConfirmarSenha) {
      alert('As senhas não conferem!');
      return;
    }

    if (this.emailJaExiste) {
      alert('Este email já está cadastrado!');
      return;
    }

    this.carregando = true;

    this.user.Register(this.usuario).subscribe({
      next: () => {
        this.carregando = false;
        alert('Usuario cadastrado com sucesso!');
        this.RedirecionarParaLogin();
      },
      error: (error) => {
        this.carregando = false;

        if (error.status === 409) {
          // Código 409 = Conflict (email duplicado)
          alert('Este email já está cadastrado no sistema.');
          this.emailJaExiste = true;
        } else if (error.error?.message) {
          alert(error.error.message);
        } else {
          alert('Erro ao cadastrar usuário. Tente novamente.');
        }
      }
    });
  }
}