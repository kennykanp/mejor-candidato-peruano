import { Candidate, Criterion } from '../core/models';

// Lista de 15 criterios basados en TEST-BEST-CANDIDAT.md
const CRITERIA_QUESTIONS: string[] = [
  '¿Presenta propuestas económicas claras y viables?',
  '¿Ha demostrado honestidad y transparencia en sus funciones públicas previas?',
  '¿Respeta las instituciones, la democracia y la Constitución?',
  '¿Ha evitado involucrarse en casos de corrupción, investigaciones graves o sentencias?',
  '¿Muestra apertura al diálogo, tolerancia y capacidad de escuchar a diferentes sectores?',
  '¿Tiene experiencia en gestión pública o liderazgo relevante para el cargo?',
  '¿Sus propuestas consideran la inclusión social y reducción de desigualdades?',
  '¿Promueve políticas de salud, educación y trabajo bien fundamentadas?',
  '¿Presenta un equipo técnico competente y de trayectoria limpia?',
  '¿Ha sido coherente en su discurso y acciones en los últimos años?',
  '¿Tiene propuestas claras respecto al desarrollo nacional y la seguridad ciudadana?',
  '¿Promueve un país sin discriminación ni discursos de odio?',
  '¿Ha hecho públicas sus fuentes de financiamiento de campaña?',
  '¿Su plan de gobierno explica cómo va a financiar sus promesas?',
  '¿Promete cambios realistas y no "soluciones milagrosas"?'
];

// Helper function to create criteria
function createCriteria(values: boolean[]): Criterion[] {
  return CRITERIA_QUESTIONS.map((question, index) => ({
    id: index + 1,
    question,
    value: values[index],
    sources: [
      {
        title: 'Plan de Gobierno JNE 2026',
        url: 'https://jne.gob.pe',
        date: '2025-12-01',
        organization: 'JNE'
      }
    ]
  }));
}

// Helper function to calculate score
function calculateScore(criteria: Criterion[]): number {
  const trueCount = criteria.filter(c => c.value).length;
  return Math.round((trueCount / criteria.length) * 100);
}

// Helper function to determine category
function getCategory(score: number): 'MUY_BUENO' | 'BUENO' | 'ALERTA' | 'NO_RECOMENDADO' {
  if (score >= 80) return 'MUY_BUENO';
  if (score >= 60) return 'BUENO';
  if (score >= 40) return 'ALERTA';
  return 'NO_RECOMENDADO';
}

export const MOCK_CANDIDATES: Candidate[] = [
  {
    candidateId: 'PRES-001',
    type: 'PRESIDENTE',
    fullName: 'María Elena Sánchez Torres',
    party: {
      name: 'Partido Progreso Nacional',
      shortName: 'PPN',
      logo: 'https://ui-avatars.com/api/?name=PPN&background=2563eb&color=fff&size=128',
      color: '#2563eb'
    },
    photo: 'https://i.pravatar.cc/300?img=47',
    bio: 'Ex congresista y economista con 20 años de experiencia en gestión pública.',
    formula: {
      presidente: 'PRES-001',
      vicePresidente1: 'VICE-001',
      vicePresidente2: 'VICE-002'
    },
    evaluation: (() => {
      const criteria = createCriteria([true, true, true, true, true, true, true, true, true, true, true, true, true, true, false]);
      const score = calculateScore(criteria);
      return {
        totalScore: score,
        category: getCategory(score),
        criteria,
        lastUpdated: '2025-12-15T10:00:00Z'
      };
    })(),
    metadata: {
      createdAt: '2025-11-01T00:00:00Z',
      updatedAt: '2025-12-15T10:00:00Z',
      verified: true,
      listNumber: '01'
    }
  },
  {
    candidateId: 'PRES-002',
    type: 'PRESIDENTE',
    fullName: 'Carlos Alberto Mendoza Ruiz',
    party: {
      name: 'Frente Democrático Popular',
      shortName: 'FDP',
      logo: 'https://ui-avatars.com/api/?name=FDP&background=dc2626&color=fff&size=128',
      color: '#dc2626'
    },
    photo: 'https://i.pravatar.cc/300?img=12',
    bio: 'Empresario y ex alcalde provincial, conocido por su gestión en infraestructura.',
    formula: {
      presidente: 'PRES-002',
      vicePresidente1: 'VICE-003',
      vicePresidente2: 'VICE-004'
    },
    evaluation: (() => {
      const criteria = createCriteria([true, false, true, false, true, true, false, true, false, true, true, true, false, false, false]);
      const score = calculateScore(criteria);
      return {
        totalScore: score,
        category: getCategory(score),
        criteria,
        lastUpdated: '2025-12-15T10:00:00Z'
      };
    })()
  },
  {
    candidateId: 'PRES-003',
    type: 'PRESIDENTE',
    fullName: 'Roberto José Vargas Contreras',
    party: {
      name: 'Alianza Verde Perú',
      shortName: 'AVP',
      logo: 'https://ui-avatars.com/api/?name=AVP&background=16a34a&color=fff&size=128',
      color: '#16a34a'
    },
    photo: 'https://i.pravatar.cc/300?img=33',
    bio: 'Ambientalista y ex ministro de Ambiente, promotor de desarrollo sostenible.',
    formula: {
      presidente: 'PRES-003',
      vicePresidente1: 'VICE-005',
      vicePresidente2: 'VICE-006'
    },
    evaluation: (() => {
      const criteria = createCriteria([true, true, true, true, true, true, true, true, true, false, true, true, true, true, true]);
      const score = calculateScore(criteria);
      return {
        totalScore: score,
        category: getCategory(score),
        criteria,
        lastUpdated: '2025-12-15T10:00:00Z'
      };
    })()
  },
  {
    candidateId: 'PRES-004',
    type: 'PRESIDENTE',
    fullName: 'Ana Lucía Fernández Ponce',
    party: {
      name: 'Movimiento Popular Unido',
      shortName: 'MPU',
      logo: 'https://ui-avatars.com/api/?name=MPU&background=f59e0b&color=fff&size=128',
      color: '#f59e0b'
    },
    photo: 'https://i.pravatar.cc/300?img=45',
    bio: 'Profesora universitaria y activista social, enfocada en educación y derechos humanos.',
    formula: {
      presidente: 'PRES-004',
      vicePresidente1: 'VICE-007',
      vicePresidente2: 'VICE-008'
    },
    evaluation: (() => {
      const criteria = createCriteria([true, true, true, true, true, false, true, true, true, true, false, true, true, false, true]);
      const score = calculateScore(criteria);
      return {
        totalScore: score,
        category: getCategory(score),
        criteria,
        lastUpdated: '2025-12-15T10:00:00Z'
      };
    })()
  },
  {
    candidateId: 'PRES-005',
    type: 'PRESIDENTE',
    fullName: 'Jorge Luis Paredes Silva',
    party: {
      name: 'Partido Nacional Peruano',
      shortName: 'PNP',
      logo: 'https://ui-avatars.com/api/?name=PNP&background=7c3aed&color=fff&size=128',
      color: '#7c3aed'
    },
    photo: 'https://i.pravatar.cc/300?img=52',
    bio: 'Ex militar y congresista, propone mano dura contra la delincuencia.',
    formula: {
      presidente: 'PRES-005',
      vicePresidente1: 'VICE-009',
      vicePresidente2: 'VICE-010'
    },
    evaluation: (() => {
      const criteria = createCriteria([false, false, true, false, false, true, false, false, false, false, true, false, false, false, false]);
      const score = calculateScore(criteria);
      return {
        totalScore: score,
        category: getCategory(score),
        criteria,
        lastUpdated: '2025-12-15T10:00:00Z'
      };
    })()
  },
  {
    candidateId: 'PRES-006',
    type: 'PRESIDENTE',
    fullName: 'Patricia Isabel Ramírez Campos',
    party: {
      name: 'Perú Primero',
      shortName: 'PP',
      logo: 'https://ui-avatars.com/api/?name=PP&background=ea580c&color=fff&size=128',
      color: '#ea580c'
    },
    photo: 'https://i.pravatar.cc/300?img=48',
    bio: 'Empresaria y ex viceministra de Economía, enfocada en desarrollo empresarial.',
    formula: {
      presidente: 'PRES-006',
      vicePresidente1: 'VICE-011',
      vicePresidente2: 'VICE-012'
    },
    evaluation: (() => {
      const criteria = createCriteria([true, true, true, true, false, true, true, true, true, true, true, true, true, true, true]);
      const score = calculateScore(criteria);
      return {
        totalScore: score,
        category: getCategory(score),
        criteria,
        lastUpdated: '2025-12-15T10:00:00Z'
      };
    })()
  },
  {
    candidateId: 'PRES-007',
    type: 'PRESIDENTE',
    fullName: 'Miguel Ángel Torres Gutiérrez',
    party: {
      name: 'Fuerza del Pueblo',
      shortName: 'FP',
      logo: 'https://ui-avatars.com/api/?name=FP&background=059669&color=fff&size=128',
      color: '#059669'
    },
    photo: 'https://i.pravatar.cc/300?img=51',
    bio: 'Ex gobernador regional, promete descentralización y desarrollo regional.',
    formula: {
      presidente: 'PRES-007',
      vicePresidente1: 'VICE-013',
      vicePresidente2: 'VICE-014'
    },
    evaluation: (() => {
      const criteria = createCriteria([true, false, true, true, true, true, true, true, false, false, true, true, false, true, false]);
      const score = calculateScore(criteria);
      return {
        totalScore: score,
        category: getCategory(score),
        criteria,
        lastUpdated: '2025-12-15T10:00:00Z'
      };
    })()
  },
  {
    candidateId: 'PRES-008',
    type: 'PRESIDENTE',
    fullName: 'Sandra Verónica Castillo Díaz',
    party: {
      name: 'Cambio Democrático',
      shortName: 'CD',
      logo: 'https://ui-avatars.com/api/?name=CD&background=0891b2&color=fff&size=128',
      color: '#0891b2'
    },
    photo: 'https://i.pravatar.cc/300?img=44',
    bio: 'Abogada constitucionalista y defensora de derechos civiles.',
    formula: {
      presidente: 'PRES-008',
      vicePresidente1: 'VICE-015',
      vicePresidente2: 'VICE-016'
    },
    evaluation: (() => {
      const criteria = createCriteria([true, true, true, true, true, true, true, true, true, true, true, true, false, true, true]);
      const score = calculateScore(criteria);
      return {
        totalScore: score,
        category: getCategory(score),
        criteria,
        lastUpdated: '2025-12-15T10:00:00Z'
      };
    })()
  }
];

// Mock de vice presidentes (datos básicos)
export const MOCK_VICE_PRESIDENTS = [
  { candidateId: 'VICE-001', fullName: 'Juan Carlos López', type: 'VICEPRESIDENTE_1' as const, photo: 'https://i.pravatar.cc/150?img=11' },
  { candidateId: 'VICE-002', fullName: 'Rosa María Díaz', type: 'VICEPRESIDENTE_2' as const, photo: 'https://i.pravatar.cc/150?img=26' },
  { candidateId: 'VICE-003', fullName: 'Pedro Sánchez', type: 'VICEPRESIDENTE_1' as const, photo: 'https://i.pravatar.cc/150?img=13' },
  { candidateId: 'VICE-004', fullName: 'Carmen Flores', type: 'VICEPRESIDENTE_2' as const, photo: 'https://i.pravatar.cc/150?img=30' },
  { candidateId: 'VICE-005', fullName: 'Luis Alberto Cruz', type: 'VICEPRESIDENTE_1' as const, photo: 'https://i.pravatar.cc/150?img=15' },
  { candidateId: 'VICE-006', fullName: 'María José Rojas', type: 'VICEPRESIDENTE_2' as const, photo: 'https://i.pravatar.cc/150?img=32' },
  { candidateId: 'VICE-007', fullName: 'Ricardo Morales', type: 'VICEPRESIDENTE_1' as const, photo: 'https://i.pravatar.cc/150?img=60' },
  { candidateId: 'VICE-008', fullName: 'Elena Gutiérrez', type: 'VICEPRESIDENTE_2' as const, photo: 'https://i.pravatar.cc/150?img=27' },
  { candidateId: 'VICE-009', fullName: 'Alberto Vega', type: 'VICEPRESIDENTE_1' as const, photo: 'https://i.pravatar.cc/150?img=59' },
  { candidateId: 'VICE-010', fullName: 'Sofía Hernández', type: 'VICEPRESIDENTE_2' as const, photo: 'https://i.pravatar.cc/150?img=38' },
  { candidateId: 'VICE-011', fullName: 'Fernando Ortiz', type: 'VICEPRESIDENTE_1' as const, photo: 'https://i.pravatar.cc/150?img=58' },
  { candidateId: 'VICE-012', fullName: 'Gabriela Ramos', type: 'VICEPRESIDENTE_2' as const, photo: 'https://i.pravatar.cc/150?img=43' },
  { candidateId: 'VICE-013', fullName: 'Diego Peña', type: 'VICEPRESIDENTE_1' as const, photo: 'https://i.pravatar.cc/150?img=56' },
  { candidateId: 'VICE-014', fullName: 'Valeria Castro', type: 'VICEPRESIDENTE_2' as const, photo: 'https://i.pravatar.cc/150?img=41' },
  { candidateId: 'VICE-015', fullName: 'Andrés Silva', type: 'VICEPRESIDENTE_1' as const, photo: 'https://i.pravatar.cc/150?img=54' },
  { candidateId: 'VICE-016', fullName: 'Daniela Mendoza', type: 'VICEPRESIDENTE_2' as const, photo: 'https://i.pravatar.cc/150?img=49' }
];

// Helper para obtener vice presidentes de una fórmula
export function getVicePresidents(formula: { vicePresidente1: string; vicePresidente2: string }) {
  return {
    vice1: MOCK_VICE_PRESIDENTS.find(vp => vp.candidateId === formula.vicePresidente1),
    vice2: MOCK_VICE_PRESIDENTS.find(vp => vp.candidateId === formula.vicePresidente2)
  };
}

