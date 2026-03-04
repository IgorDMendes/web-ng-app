import { Component, inject } from '@angular/core';
import { Footer } from '../../shared/footer/footer';
import { Router } from '@angular/router';
import { AuthService } from '../../app/services/auth';
import { Conta } from '../../app/Models/usuario';
import { FormsModule } from '@angular/forms';
import { login } from '../../app/Models/login';
import { HttpErrorResponse } from '@angular/common/http';


@Component({
  selector: 'app-login',
  imports: [Footer, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private readonly router: Router = inject(Router);
  private readonly login: AuthService = inject(AuthService);

  protected readonly user: Conta = {
    Email: '',
    Senha: ''
  }

  Login ():void {
    this.login.login(this.user).subscribe({
      next: (auth: login) => {
        localStorage.setItem("auth", `${auth.Auth}`);
        localStorage.setItem("name", `${auth.Nome}`);
        this.router.navigate(["/home"]);
      },
      error: (erro: HttpErrorResponse) => {
        if (erro.status === 404) {
          alert("Email e/ou senha incorretos!");
        }
      }
    })
  }

  RedirecionarParaRegistro(): void {
    this.router.navigate(['/registro']);
  }
}