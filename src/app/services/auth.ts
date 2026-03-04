import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { Conta } from '../Models/usuario';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { login } from '../Models/login';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  private readonly http: HttpClient = inject(HttpClient);
  private readonly router: Router = inject(Router);

  public readonly loginUser: login = {
    Nome: '',
    Auth: false // Estado inicial: deslogado
  }

  // Método para verificar o status de login
  isLoggedIn(): boolean {
    // Você deve substituir isso pela sua lógica real (ex: verificar token no localStorage)
    this.loginUser.Auth = Boolean(localStorage.getItem("auth"))
    return this.loginUser.Auth;
  }

  // Métodos de exemplo
  login(conta: Conta): Observable<login> {
    return this.http.post<login>("https://localhost:44304/api/usuarios/login", conta);
  }

  logout() {
    localStorage.clear();
    this.router.navigate(["/login"]);
    // ... lógica para remover token, etc.
  }
}
