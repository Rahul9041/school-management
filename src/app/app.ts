// src/app/app.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Navbar } from './layout/navbar/navbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, Navbar],
  template: `
    <div class="app-shell">
      <app-navbar></app-navbar>
      <div class="content-wrapper">
        <main class="page-content">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `,
  styles: [`
    .content-wrapper { display:flex; height: calc(100vh - 56px); }
    .page-content { flex:1; padding: 1rem; background:#f5f6fa; }
  `]
})
export class App {}
