import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CoordinatorDataService } from '../../core/coordinator-data.service';
import { Application, ApplicationStatus } from '../../core/models';

@Component({
  selector: 'app-supervision',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './supervision.component.html',
  styleUrl: './supervision.component.css'
})
export class SupervisionComponent {
  protected readonly dataService = inject(CoordinatorDataService);

  protected searchTerm = '';
  protected statusFilter = 'all';
  protected programFilter = 'all';
  protected selectedApplicationId = '';
  protected selectedCandidateName = '';
  protected selectedStatus: ApplicationStatus = 'en_attente';
  protected showHistoryModal = false;
  protected historyCandidateName = '';
  protected historyItems: string[] = [];
  protected showAdvancedFilters = false;
  protected feedbackMessage = '';

  protected get applications(): Application[] {
    return this.dataService.getApplications();
  }

  protected get programs() {
    return this.dataService.getPrograms();
  }

  protected get filteredApplications(): Application[] {
    return this.applications.filter((application) => {
      const search = this.searchTerm.toLowerCase();
      const matchesSearch =
        application.candidateName.toLowerCase().includes(search) ||
        application.programName.toLowerCase().includes(search);
      const matchesStatus = this.statusFilter === 'all' || application.status === this.statusFilter;
      const matchesProgram = this.programFilter === 'all' || application.programId === this.programFilter;
      return matchesSearch && matchesStatus && matchesProgram;
    });
  }

  protected openStatusEditor(application: Application): void {
    this.selectedApplicationId = application.id;
    this.selectedCandidateName = application.candidateName;
    this.selectedStatus = application.status;
    this.feedbackMessage = '';
  }

  protected saveStatus(): void {
    if (!this.selectedApplicationId) {
      return;
    }

    this.dataService.updateApplicationStatus(this.selectedApplicationId, this.selectedStatus);
    this.feedbackMessage = 'Le statut a ete modifie avec succes.';
    this.selectedApplicationId = '';
    this.selectedCandidateName = '';
  }

  protected cancelEdit(): void {
    this.selectedApplicationId = '';
    this.selectedCandidateName = '';
    this.feedbackMessage = '';
  }

  protected getSummaryValue(status: ApplicationStatus): number {
    return this.applications.filter((application) => application.status === status).length;
  }

  protected getTypeLabel(type: string): string {
    if (type === 'student') {
      return 'Etudiant';
    }
    return 'Enseignement';
  }

  protected openHistory(application: Application): void {
    this.historyCandidateName = application.candidateName;
    this.historyItems = this.dataService.getApplicationHistory(application.id);
    this.showHistoryModal = true;
  }

  protected closeHistory(): void {
    this.showHistoryModal = false;
    this.historyCandidateName = '';
    this.historyItems = [];
  }

  protected toggleAdvancedFilters(): void {
    this.showAdvancedFilters = !this.showAdvancedFilters;
  }

  protected resetFilters(): void {
    this.searchTerm = '';
    this.statusFilter = 'all';
    this.programFilter = 'all';
    this.feedbackMessage = 'Les filtres ont ete reinitialises.';
    this.showAdvancedFilters = false;
  }
}
