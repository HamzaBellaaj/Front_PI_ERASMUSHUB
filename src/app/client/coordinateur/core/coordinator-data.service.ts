import { Injectable } from '@angular/core';
import { APPLICATIONS, INTERVIEWS, PROGRAMS } from './mock-data';
import { Application, ApplicationStatus, Interview, Program, StatusSummary } from './models';

@Injectable({
  providedIn: 'root'
})
export class CoordinatorDataService {
  private applications: Application[] = APPLICATIONS.map((application) => ({ ...application }));
  private readonly programs: Program[] = PROGRAMS;
  private readonly interviews: Interview[] = INTERVIEWS;
  private history: { [key: string]: string[] } = {
    '1': ['Dossier depose le 15/02/2026', 'Entretien planifie par le responsable'],
    '2': ['Dossier depose le 20/02/2026', 'Candidature preselectionnee'],
    '3': ['Dossier depose le 10/01/2026', 'Candidature acceptee'],
    '4': ['Dossier depose le 05/03/2026'],
    '5': ['Dossier depose le 01/02/2026', 'Candidature refusee']
  };

  getApplications(): Application[] {
    return this.applications.map((application) => ({ ...application }));
  }

  getApplicationById(id: string): Application | undefined {
    const application = this.applications.find((item) => item.id === id);
    if (application) {
      return { ...application };
    }
    return undefined;
  }

  getPrograms(): Program[] {
    return [...this.programs];
  }

  getInterviews(): Interview[] {
    return [...this.interviews];
  }

  updateApplicationStatus(applicationId: string, newStatus: ApplicationStatus): void {
    this.applications = this.applications.map((application) =>
      application.id === applicationId ? { ...application, status: newStatus } : application
    );

    const label = this.getStatusLabel(newStatus);
    if (!this.history[applicationId]) {
      this.history[applicationId] = [];
    }
    this.history[applicationId].push(`Statut change vers ${label}`);
  }

  getApplicationHistory(applicationId: string): string[] {
    const items = this.history[applicationId] || [];
    return [...items];
  }

  getStatusLabel(status: ApplicationStatus): string {
    const labels: Record<ApplicationStatus, string> = {
      en_attente: 'En attente',
      preselectionne: 'Preselectionne',
      entretien_planifie: 'Entretien planifie',
      accepte: 'Accepte',
      refuse: 'Refuse'
    };

    return labels[status];
  }

  getStatusClass(status: ApplicationStatus): string {
    const classes: Record<ApplicationStatus, string> = {
      en_attente: 'status-pending',
      preselectionne: 'status-preselected',
      entretien_planifie: 'status-interview',
      accepte: 'status-accepted',
      refuse: 'status-rejected'
    };

    return classes[status];
  }

  getDashboardStats() {
    return {
      totalApplications: this.applications.length,
      activePrograms: this.programs.length,
      acceptedApplications: this.applications.filter((item) => item.status === 'accepte').length,
      totalInterviews: this.interviews.length
    };
  }

  getStatusSummary(): StatusSummary[] {
    return [
      { label: 'En attente', value: this.applications.filter((item) => item.status === 'en_attente').length, color: '#64748b' },
      { label: 'Preselectionne', value: this.applications.filter((item) => item.status === 'preselectionne').length, color: '#f97316' },
      { label: 'Entretien planifie', value: this.applications.filter((item) => item.status === 'entretien_planifie').length, color: '#7c3aed' },
      { label: 'Accepte', value: this.applications.filter((item) => item.status === 'accepte').length, color: '#22c55e' },
      { label: 'Refuse', value: this.applications.filter((item) => item.status === 'refuse').length, color: '#ef4444' }
    ];
  }

  getApplicationsPerCountry() {
    return this.programs.map((program) => ({
      country: program.country,
      applications: this.applications.filter((item) => item.programId === program.id).length,
      places: program.availablePlaces
    }));
  }

  getProgramsWithApplications() {
    return this.programs.map((program) => {
      const total = this.applications.filter((item) => item.programId === program.id).length;
      return {
        country: program.country,
        total: total
      };
    });
  }

  getMonthlyApplications() {
    return [
      { month: 'Jan', total: 12 },
      { month: 'Fev', total: 19 },
      { month: 'Mar', total: 24 },
      { month: 'Avr', total: 18 }
    ];
  }

  getMonthlyReportData() {
    return [
      { month: 'Janvier', candidatures: 12, acceptations: 5 },
      { month: 'Fevrier', candidatures: 19, acceptations: 8 },
      { month: 'Mars', candidatures: 24, acceptations: 10 },
      { month: 'Avril', candidatures: 18, acceptations: 7 }
    ];
  }

  getMobilitySummary() {
    return {
      student: this.applications.filter((item) => item.mobilityType === 'student').length,
      teaching: this.applications.filter((item) => item.mobilityType === 'teaching').length
    };
  }

  getRecentApplications(): Application[] {
    return this.getApplications()
      .sort((first, second) => second.submittedAt.localeCompare(first.submittedAt))
      .slice(0, 4);
  }
}
