import { Routes } from '@angular/router';
import { TecnologiaEmergenteOscarAndresGuifarro } from './pages/tecnologia-emergente-oscar-andres-guifarro/tecnologia-emergente-oscar-andres-guifarro';

export const routes: Routes = [
  { path: '', redirectTo: 'tecnologia', pathMatch: 'full' },
  { path: 'tecnologia', component: TecnologiaEmergenteOscarAndresGuifarro },
];