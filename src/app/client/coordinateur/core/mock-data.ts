import { Application, Interview, Program } from './models';

export const PROGRAMS: Program[] = [
  { id: '1', name: 'Echange Academique - Universite de Barcelone', country: 'Espagne', mobilityType: 'student', university: 'Universitat Pompeu Fabra', availablePlaces: 8 },
  { id: '2', name: 'Mobilite Enseignement - TU Berlin', country: 'Allemagne', mobilityType: 'teaching', university: 'Technische Universitat Berlin', availablePlaces: 3 },
  { id: '3', name: 'Semestre Recherche - Universite de Rome', country: 'Italie', mobilityType: 'student', university: 'Sapienza Universita di Roma', availablePlaces: 5 },
  { id: '4', name: 'Programme Intensif - Universite de Lisbonne', country: 'Portugal', mobilityType: 'student', university: 'Universidade de Lisboa', availablePlaces: 12 },
  { id: '5', name: 'Double Diplome - Universite de Stockholm', country: 'Suede', mobilityType: 'student', university: 'Stockholm University', availablePlaces: 4 }
];

export const APPLICATIONS: Application[] = [
  {
    id: '1',
    candidateName: 'Sophie Martin',
    programId: '1',
    programName: 'Echange Academique - Universite de Barcelone',
    mobilityType: 'student',
    status: 'entretien_planifie',
    submittedAt: '2026-02-15',
    phone: '+33 6 12 34 56 78',
    address: '45 Rue de la Republique, Paris',
    nationality: 'Francaise',
    cv: 'cv_sophie_martin.pdf',
    motivationLetter: 'lettre_motivation_barcelona.pdf',
    transcripts: 'releves_notes_l3.pdf',
    evaluationScore: 16,
    notes: 'Excellente candidate avec de solides competences linguistiques.'
  },
  {
    id: '2',
    candidateName: 'Lucas Dubois',
    programId: '3',
    programName: 'Semestre Recherche - Universite de Rome',
    mobilityType: 'student',
    status: 'preselectionne',
    submittedAt: '2026-02-20',
    phone: '+33 6 98 76 54 32',
    address: '12 Avenue des Champs, Lyon',
    nationality: 'Francaise',
    cv: 'cv_lucas_dubois.pdf',
    motivationLetter: 'lettre_motivation_rome.pdf',
    transcripts: 'releves_notes_m2.pdf',
    evaluationScore: 15,
    notes: 'Projet de recherche prometteur.'
  },
  {
    id: '3',
    candidateName: 'Emma Lefebvre',
    programId: '5',
    programName: 'Double Diplome - Universite de Stockholm',
    mobilityType: 'student',
    status: 'accepte',
    submittedAt: '2026-01-10',
    phone: '+33 7 45 67 89 01',
    address: '78 Boulevard Voltaire, Marseille',
    nationality: 'Francaise',
    cv: 'cv_emma_lefebvre.pdf',
    motivationLetter: 'lettre_motivation_stockholm.pdf',
    transcripts: 'releves_notes_m1.pdf',
    evaluationScore: 18,
    notes: 'Dossier exceptionnel.'
  },
  {
    id: '4',
    candidateName: 'Thomas Rousseau',
    programId: '1',
    programName: 'Echange Academique - Universite de Barcelone',
    mobilityType: 'student',
    status: 'en_attente',
    submittedAt: '2026-03-05',
    phone: '+33 6 23 45 67 89',
    address: '23 Rue du Commerce, Toulouse',
    nationality: 'Francaise',
    cv: 'cv_thomas_rousseau.pdf',
    motivationLetter: 'lettre_motivation_barcelona_2.pdf',
    transcripts: 'releves_notes_l3_2.pdf'
  },
  {
    id: '5',
    candidateName: 'Camille Petit',
    programId: '4',
    programName: 'Programme Intensif - Universite de Lisbonne',
    mobilityType: 'student',
    status: 'refuse',
    submittedAt: '2026-02-01',
    phone: '+33 7 89 01 23 45',
    address: '56 Place de la Victoire, Bordeaux',
    nationality: 'Francaise',
    cv: 'cv_camille_petit.pdf',
    motivationLetter: 'lettre_motivation_lisbonne.pdf',
    transcripts: 'releves_notes_l2.pdf',
    evaluationScore: 9,
    notes: 'Dossier incomplet.'
  }
];

export const INTERVIEWS: Interview[] = [
  { id: '1', candidateName: 'Sophie Martin', programName: 'Echange Academique - Universite de Barcelone', date: '2026-03-28', time: '14:00', location: 'Salle A', status: 'a_venir' },
  { id: '2', candidateName: 'Lucas Dubois', programName: 'Semestre Recherche - Universite de Rome', date: '2026-03-25', time: '10:30', location: 'Visioconference', status: 'a_venir' },
  { id: '3', candidateName: 'Emma Lefebvre', programName: 'Double Diplome - Universite de Stockholm', date: '2026-02-10', time: '15:00', location: 'Visioconference', status: 'termine' }
];
