import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Resumen de compras',
    // Carga diferida: el código de la pantalla se descarga solo al entrar en ella.
    loadComponent: () =>
      import('./feature/resumen-page.component').then((m) => m.ResumenPageComponent),
  },
  { path: '**', redirectTo: '' },
];
