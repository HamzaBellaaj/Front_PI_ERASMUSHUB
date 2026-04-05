export type ApplicationStatus =
  | 'en_attente'
  | 'preselectionne'
  | 'entretien_planifie'
  | 'accepte'
  | 'refuse';

export type MobilityType = 'student' | 'teaching';

export interface Program {
  id: string;
  name: string;
  country: string;
  mobilityType: MobilityType;
  university: string;
  availablePlaces: number;
}

export interface Application {
  id: string;
  candidateName: string;
  programId: string;
  programName: string;
  mobilityType: MobilityType;
  status: ApplicationStatus;
  submittedAt: string;
  phone?: string;
  address?: string;
  nationality?: string;
  cv?: string;
  motivationLetter?: string;
  transcripts?: string;
  evaluationScore?: number;
  notes?: string;
}

export interface Interview {
  id: string;
  candidateName: string;
  programName: string;
  date: string;
  time: string;
  location: string;
  status: 'a_venir' | 'termine';
}

export interface StatusSummary {
  label: string;
  value: number;
  color: string;
}
