
import { Routes } from '@angular/router';
import { Inicio } from './Inicio/inicio';
import { Mascotas } from './mascotas/mascotas';
import { Citas } from './citas/citas';
import { Administracion } from './administracion/administracion';
import { Propietarios } from './propietarios/propietarios';

export const routes: Routes = [
  { path: '', component: Inicio, pathMatch: 'full' },
  { path: 'propietarios', component: Propietarios },
  { path: 'mascotas', component: Mascotas },
  { path: 'citas', component: Citas },
  { path: 'administracion', component: Administracion },
  { path: '**', redirectTo: '' }
];
