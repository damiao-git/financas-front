import { Component, signal, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Toolbar } from './shared/toolbar/toolbar';
import { Sidenav } from './shared/sidenav/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    CommonModule,
    Toolbar,
    Sidenav,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatSidenavModule,
  ],
  template: `
    <app-toolbar [toggleSidenav]="sidenav.toggle.bind(sidenav)"></app-toolbar>
    <app-sidenav #sidenav>
      <router-outlet></router-outlet>
    </app-sidenav>
  `,
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('financas-front');

  @ViewChild('sidenav') sidenav!: MatSidenav;

  toggleSidenav() {
    this.sidenav.toggle();
  }

}
