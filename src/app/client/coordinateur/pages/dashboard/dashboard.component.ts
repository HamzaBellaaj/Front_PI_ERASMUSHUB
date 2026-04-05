import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CoordinatorDataService } from '../../core/coordinator-data.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  protected readonly dataService = inject(CoordinatorDataService);
  protected readonly stats = this.dataService.getDashboardStats();
  protected readonly statusSummary = this.dataService.getStatusSummary();
  protected readonly countryStats = this.dataService.getApplicationsPerCountry();
  protected readonly recentApplications = this.dataService.getRecentApplications();
  protected readonly monthlyData = this.dataService.getMonthlyApplications();

  protected getBarHeight(value: number): string {
    return `${value * 68}px`;
  }

  protected getPolylinePoints(): string {
    const xPositions = [30, 120, 210, 300];
    const max = 24;

    return this.monthlyData
      .map((item, index) => {
        const y = 160 - (item.total / max) * 120;
        return `${xPositions[index]},${y}`;
      })
      .join(' ');
  }

  protected getCountryText(country: { applications: number; places: number }): string {
    return `${country.applications} candidature(s) / ${country.places} place(s)`;
  }
}
