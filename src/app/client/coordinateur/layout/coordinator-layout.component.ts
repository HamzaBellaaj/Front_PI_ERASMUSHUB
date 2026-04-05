import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-coordinator-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './coordinator-layout.component.html',
  styleUrl: './coordinator-layout.component.css'
})
export class CoordinatorLayoutComponent {
  protected readonly menuItems = [
    { label: 'Dashboard', route: '/client/coordinateur/dashboard' },
    { label: 'Supervision', route: '/client/coordinateur/supervision' },
    { label: 'Rapports', route: '/client/coordinateur/rapports' }
  ];
}
