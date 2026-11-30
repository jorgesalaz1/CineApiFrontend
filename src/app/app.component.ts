import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './layout/sidebar/sidebar.component'; 
import {TopbarComponent } from './layout/topbar/topbar.component';
import{DashboardComponent} from './page/dashboard/dashboard.component';
import {PeliculasComponent} from './page/peliculas/peliculas.component';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    SidebarComponent,
    TopbarComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'CineApiFrontend';
}
