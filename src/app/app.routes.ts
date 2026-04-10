import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Destinos } from './components/destinos/destinos';
import { Contato } from './components/contato/contato';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'destinos',component:Destinos},
    {path:'Contato',component:Contato}
];
