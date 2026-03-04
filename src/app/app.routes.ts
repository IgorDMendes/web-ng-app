import { Routes } from '@angular/router';
import { Home } from '../pages/home/home';
import { Login } from '../pages/login/login';
import { Registro } from '../pages/registro/registro';
import { CarrosListar } from '../pages/pages/carros-listar/carros-listar';
import { CarroNovo } from '../pages/pages/carro-novo/carro-novo';
import { CarroEditar } from '../pages/pages/carro-editar/carro-editar';
import { Message404 } from '../pages/pages/message404/message404';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
    { path: "", redirectTo: "login", pathMatch: "full" },

    { path:'login', component: Login},
    { path:'registro', component: Registro },

    { path: "home", component: Home, canActivate: [authGuard] },
    { path: "carros", component: CarrosListar, canActivate: [authGuard] },
    { path: "carros/novo", component: CarroNovo, canActivate: [authGuard] },
    { path: "carros/editar/:id", component: CarroEditar, canActivate: [authGuard] },
    
    { path: "**", component: Message404 }

];
