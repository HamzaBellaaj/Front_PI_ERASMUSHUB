import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CoordinatorDataService } from '../../core/coordinator-data.service';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.css'
})
export class ReportsComponent {
  protected readonly dataService = inject(CoordinatorDataService);

  protected readonly stats = this.dataService.getDashboardStats();
  protected readonly statusSummary = this.dataService.getStatusSummary();
  protected readonly countryStats = this.dataService.getApplicationsPerCountry();
  protected readonly mobilitySummary = this.dataService.getMobilitySummary();
  protected readonly monthlyReportData = this.dataService.getMonthlyReportData();
  protected exportMessage = '';

  protected get acceptanceRate(): number {
    if (!this.stats.totalApplications) {
      return 0;
    }

    return Math.round((this.stats.acceptedApplications / this.stats.totalApplications) * 100);
  }

  protected exportReport(type: string, format: string): void {
    this.exportMessage = `Export ${type} lance au format ${format}.`;
  }

  protected getCountryBarHeight(value: number): string {
    return `${value * 18}px`;
  }

  protected getCountryPlaceHeight(value: number): string {
    return `${value * 8}px`;
  }

  protected getReportPolyline(type: 'candidatures' | 'acceptations'): string {
    const xPositions = [30, 130, 230, 330];
    const max = 24;

    return this.monthlyReportData
      .map((item, index) => {
        const value = type === 'candidatures' ? item.candidatures : item.acceptations;
        const y = 160 - (value / max) * 120;
        return `${xPositions[index]},${y}`;
      })
      .join(' ');
  }
}
