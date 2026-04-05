import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CoordinatorDataService } from '../../core/coordinator-data.service';
import { ApplicationStatus } from '../../core/models';

@Component({
  selector: 'app-application-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './application-detail.component.html',
  styleUrl: './application-detail.component.css'
})
export class ApplicationDetailComponent {
  private route = inject(ActivatedRoute);
  protected dataService = inject(CoordinatorDataService);

  protected id = this.route.snapshot.paramMap.get('id') || '';
  protected application = this.dataService.getApplicationById(this.id);
  protected showStatusModal = false;
  protected message = '';
  protected selectedStatus: ApplicationStatus = this.application?.status || 'en_attente';
  protected evaluationScore = this.application?.evaluationScore ?? 0;
  protected evaluationNotes = this.application?.notes ?? '';

  protected openStatusModal(): void {
    this.showStatusModal = true;
    this.message = '';
    if (this.application) {
      this.selectedStatus = this.application.status;
    }
  }

  protected closeStatusModal(): void {
    this.showStatusModal = false;
  }

  protected saveStatus(): void {
    if (!this.application) {
      return;
    }

    this.dataService.updateApplicationStatus(this.application.id, this.selectedStatus);
    this.application = this.dataService.getApplicationById(this.application.id);
    this.showStatusModal = false;
    this.message = 'Le statut a ete modifie.';
  }

  protected quickSetStatus(status: ApplicationStatus): void {
    if (!this.application) {
      return;
    }

    this.dataService.updateApplicationStatus(this.application.id, status);
    this.application = this.dataService.getApplicationById(this.application.id);
    this.selectedStatus = status;
    this.message = this.getActionMessage(status);
  }

  protected getActionMessage(status: ApplicationStatus): string {
    if (status === 'accepte') {
      return 'La candidature a ete acceptee.';
    }
    if (status === 'refuse') {
      return 'La candidature a ete refusee.';
    }
    if (status === 'entretien_planifie') {
      return 'L entretien a ete planifie.';
    }
    return 'L action a ete enregistree.';
  }

  protected downloadDocument(name: string): void {
    this.message = `Telechargement lance pour ${name}.`;
  }

  protected saveEvaluation(): void {
    this.message = 'L evaluation a ete enregistree.';
  }
}
