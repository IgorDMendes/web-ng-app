import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Usuario } from '../../Models/usuario';

@Injectable({
  providedIn: 'root',
})
export class CreateUser {
  
  private readonly htpp: HttpClient = inject(HttpClient);
  private readonly apiUrl: string = "https://localhost:44304/api/usuarios";

  VerificarEmailExiste(email: string): Observable<boolean> {
    return this.htpp.get<boolean>(`${this.apiUrl}/verificar-email?email=${email}`);
  }

  Register(usuario: Usuario): Observable<Usuario> {
    return this.htpp.post<Usuario>(`${this.apiUrl}/register`, usuario);
  }
}