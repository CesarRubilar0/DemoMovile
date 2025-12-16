import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'inicio',
    loadComponent: () => import('./pages/inicio/inicio.page').then((m) => m.InicioPage),
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'registro',
    loadComponent: () => import('./pages/registro/registro.page').then((m) => m.RegistroPage),
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
    canMatch: [() => import('./guards/auth.guard').then((m) => m.authGuard)],
  },
  {
    path: 'alumnos',
    loadComponent: () => import('./pages/alumno-form/alumno-form.page').then((m) => m.AlumnoFormPage),
    canMatch: [() => import('./guards/auth.guard').then((m) => m.authGuard)],
  },
  {
    path: 'alumnos/:id',
    loadComponent: () => import('./pages/alumno-form/alumno-form.page').then((m) => m.AlumnoFormPage),
    canMatch: [() => import('./guards/auth.guard').then((m) => m.authGuard)],
  },
  {
    path: 'galeria',
    loadComponent: () => import('./pages/galeria/galeria.page').then((m) => m.GaleriaPage),
    canMatch: [() => import('./guards/auth.guard').then((m) => m.authGuard)],
  },
  {
    path: 'plan',
    loadComponent: () => import('./pages/plan/plan.page').then((m) => m.PlanPage),
    canMatch: [() => import('./guards/auth.guard').then((m) => m.authGuard)],
  },
  {
    path: 'admin',
    loadComponent: () => import('./pages/admin-panel/admin-panel.page').then((m) => m.AdminPanelPage),
    canMatch: [() => import('./guards/auth.guard').then((m) => m.authGuard)],
  },
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full',
  },
];
