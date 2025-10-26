export interface Candidate {
  candidateId: string;
  type: 'PRESIDENTE' | 'VICEPRESIDENTE_1' | 'VICEPRESIDENTE_2';
  fullName: string;
  party: Party;
  photo: string;
  bio: string;
  formula?: Formula;
  evaluation?: Evaluation;
  metadata?: CandidateMetadata;
}

export interface Party {
  name: string;
  logo: string;
  color: string;
  shortName?: string;
}

export interface Formula {
  presidente: string;
  vicePresidente1: string;
  vicePresidente2: string;
}

export interface Evaluation {
  totalScore: number;
  category: EvaluationCategory;
  criteria: Criterion[];
  lastUpdated?: string;
}

export type EvaluationCategory = 'MUY_BUENO' | 'BUENO' | 'ALERTA' | 'NO_RECOMENDADO';

export interface Criterion {
  id: number;
  question: string;
  value: boolean;
  sources: Source[];
  note?: string;
}

export interface Source {
  title: string;
  url: string;
  date?: string;
  organization?: string;
}

export interface CandidateMetadata {
  createdAt: string;
  updatedAt: string;
  verified: boolean;
  listNumber?: string;  // Número de lista electoral (01, 02, 03...)
}

// Helper function to get category label in Spanish
export function getCategoryLabel(category: EvaluationCategory): string {
  const labels: Record<EvaluationCategory, string> = {
    MUY_BUENO: 'Muy buen candidato',
    BUENO: 'Buen candidato con áreas de mejora',
    ALERTA: 'Alertas importantes',
    NO_RECOMENDADO: 'NO recomendado'
  };
  return labels[category];
}

// Helper function to get category color
export function getCategoryColor(category: EvaluationCategory): string {
  const colors: Record<EvaluationCategory, string> = {
    MUY_BUENO: 'text-success',
    BUENO: 'text-blue-600',
    ALERTA: 'text-warning',
    NO_RECOMENDADO: 'text-danger'
  };
  return colors[category];
}

// Helper function to calculate category from score
export function calculateCategory(score: number): EvaluationCategory {
  if (score >= 80) return 'MUY_BUENO';
  if (score >= 60) return 'BUENO';
  if (score >= 40) return 'ALERTA';
  return 'NO_RECOMENDADO';
}

