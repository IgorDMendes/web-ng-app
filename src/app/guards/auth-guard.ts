import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth'; // Ajuste o caminho

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    // Usuário logado: permite o acesso à rota
    return true;
  } else {
    // Usuário deslogado: redireciona para a rota de login
    return router.createUrlTree(['/login']);
  }
};
