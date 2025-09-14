import { Routes } from '@angular/router';
import { Home } from './paginas/home/home';
import { Financas } from './paginas/financas/financas';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'financas', component: Financas }
];
