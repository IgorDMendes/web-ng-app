import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../app/services/auth';

@Component({
  selector: 'app-menu',
  imports: [RouterLink],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {

  private readonly logout: AuthService = inject(AuthService);
  protected user: string | null = localStorage.getItem("name");

  Logout() {
    this.logout.logout();
  }
}
