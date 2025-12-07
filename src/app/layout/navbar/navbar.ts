// src/app/layout/navbar/navbar.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
<header class="navbar">
  <div class="brand">One-Stop School Solution</div>

  <nav class="nav-links">
    <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
    <a routerLink="/students" routerLinkActive="active">Students</a>
    <a routerLink="/attendance" routerLinkActive="active">Attendance</a>
    <a routerLink="/announcements" routerLinkActive="active">Announcements</a>
  </nav>

  <div class="right">
    <!-- <span>Admin</span> -->
  </div>
</header>
  `,
  styles: [`
  .navbar {
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 1.2rem;
    background: #3949ab;
    color: #fff;
    font-family: 'Poppins', sans-serif;
  }

  .brand {
    font-size: 18px;
    font-weight: 600;
  }

  .nav-links {
    display: flex;
    gap: 2rem;
  }

  .nav-links a {
    cursor: pointer;
    font-weight: 500;
    padding: 6px 14px;
    border-radius: 6px;
    text-decoration: none;      /* ❌ Remove underline */
    color: #fff;                /* Default white */
    transition: 0.3s ease;
  }

  /* 🔥 Hover Effect */
  .nav-links a:hover {
    background: #fff;
    color: #3949ab;
    transform: translateY(-2px);
    box-shadow: 0 2px 6px rgba(255, 255, 255, 0.4);
  }

  /* 🔥 Active link styling */
  .nav-links a.active {
    background: #fff;
    color: #3949ab !important;
    font-weight: 600;
  }

  .right span {
    background: #fff;
    padding: 6px 14px;
    border-radius: 20px;
    color: #3949ab;
    font-weight: 600;
  }
`]
})
export class Navbar {}
