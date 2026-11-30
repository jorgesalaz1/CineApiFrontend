import { Routes } from '@angular/router';
import { DashboardComponent } from './page/dashboard/dashboard.component';
import { PeliculasComponent } from './page/peliculas/peliculas.component';
import { TablapeliculafechaComponent } from './page/tablapeliculafecha/tablapeliculafecha.component';
import{FormcrearComponent} from './form/formcrear/formcrear.component';
import{FormeditarComponent} from './form/formeditar/formeditar.component';
import { SalasComponent } from './page/salas/salas.component';
import { CarteleraComponent } from './page/cartelera/cartelera.component';


export const routes: Routes = [
    {
        path: 'dashboard',
        component: DashboardComponent
    },
    {
        path: 'peliculas',
        component: PeliculasComponent
    },
    {
        path: 'crearPelicula',
        component: FormcrearComponent
    },
    {
        path: 'editarPelicula/:id',
        component: FormeditarComponent
    },
    {
        path: 'peliculaPorFecha',
        component: TablapeliculafechaComponent
    },
    {
        path: 'salas',
        component: SalasComponent
    },
    {
        path: 'cartelera',
        component: CarteleraComponent
    },
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },
    {
        path: '**',
        redirectTo: 'dashboard'
    }
   
];
