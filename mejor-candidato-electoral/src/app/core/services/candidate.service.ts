import { Injectable, signal } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Candidate } from '../models';
import { MOCK_CANDIDATES, MOCK_VICE_PRESIDENTS, getVicePresidents } from '../../data/mock-candidates';

@Injectable({
  providedIn: 'root'
})
export class CandidateService {
  // Signal para candidatos reactivos
  private candidatesSignal = signal<Candidate[]>([]);
  
  // Getter público del signal
  public candidates = this.candidatesSignal.asReadonly();

  constructor() {
    // Cargar candidatos mock al inicializar
    this.loadMockCandidates();
  }

  /**
   * Carga candidatos mock (simula llamada a API)
   */
  private loadMockCandidates(): void {
    setTimeout(() => {
      this.candidatesSignal.set(MOCK_CANDIDATES);
    }, 100);
  }

  /**
   * Obtiene todos los candidatos presidenciales
   * Simula latencia de red (500ms)
   */
  getAllCandidates(): Observable<Candidate[]> {
    return of(MOCK_CANDIDATES).pipe(
      delay(500) // Simular latencia de red
    );
  }

  /**
   * Obtiene candidatos presidenciales (sin vicepresidentes)
   */
  getPresidentialCandidates(): Observable<Candidate[]> {
    const presidents = MOCK_CANDIDATES.filter(c => c.type === 'PRESIDENTE');
    return of(presidents).pipe(delay(500));
  }

  /**
   * Obtiene un candidato por ID
   */
  getCandidateById(id: string): Observable<Candidate | undefined> {
    const candidate = MOCK_CANDIDATES.find(c => c.candidateId === id);
    return of(candidate).pipe(delay(300));
  }

  /**
   * Obtiene los vicepresidentes de una fórmula
   */
  getVicePresidentsForFormula(formula: { vicePresidente1: string; vicePresidente2: string }) {
    return getVicePresidents(formula);
  }

  /**
   * Obtiene todos los vicepresidentes
   */
  getAllVicePresidents() {
    return MOCK_VICE_PRESIDENTS;
  }

  /**
   * Busca candidatos por nombre o partido
   */
  searchCandidates(query: string): Observable<Candidate[]> {
    const lowerQuery = query.toLowerCase();
    const filtered = MOCK_CANDIDATES.filter(c => 
      c.fullName.toLowerCase().includes(lowerQuery) ||
      c.party.name.toLowerCase().includes(lowerQuery) ||
      c.party.shortName?.toLowerCase().includes(lowerQuery)
    );
    return of(filtered).pipe(delay(300));
  }

  /**
   * Filtra candidatos por categoría de evaluación
   */
  getCandidatesByCategory(category: string): Observable<Candidate[]> {
    const filtered = MOCK_CANDIDATES.filter(c => 
      c.evaluation?.category === category
    );
    return of(filtered).pipe(delay(300));
  }

  /**
   * Obtiene candidatos ordenados por score (mejor a peor)
   */
  getCandidatesByScore(ascending: boolean = false): Observable<Candidate[]> {
    const sorted = [...MOCK_CANDIDATES].sort((a, b) => {
      const scoreA = a.evaluation?.totalScore || 0;
      const scoreB = b.evaluation?.totalScore || 0;
      return ascending ? scoreA - scoreB : scoreB - scoreA;
    });
    return of(sorted).pipe(delay(300));
  }

  /**
   * Obtiene Top N candidatos mejor evaluados
   */
  getTopCandidates(limit: number = 10): Observable<Candidate[]> {
    const sorted = [...MOCK_CANDIDATES]
      .filter(c => c.evaluation)
      .sort((a, b) => (b.evaluation!.totalScore || 0) - (a.evaluation!.totalScore || 0))
      .slice(0, limit);
    return of(sorted).pipe(delay(300));
  }

  /**
   * Obtiene estadísticas generales de candidatos
   */
  getCandidatesStats() {
    const total = MOCK_CANDIDATES.length;
    const withEvaluation = MOCK_CANDIDATES.filter(c => c.evaluation).length;
    
    let muyBuenos = 0;
    let buenos = 0;
    let alertas = 0;
    let noRecomendados = 0;

    MOCK_CANDIDATES.forEach(c => {
      if (!c.evaluation) return;
      switch (c.evaluation.category) {
        case 'MUY_BUENO': muyBuenos++; break;
        case 'BUENO': buenos++; break;
        case 'ALERTA': alertas++; break;
        case 'NO_RECOMENDADO': noRecomendados++; break;
      }
    });

    const avgScore = MOCK_CANDIDATES
      .filter(c => c.evaluation)
      .reduce((sum, c) => sum + (c.evaluation!.totalScore || 0), 0) / withEvaluation;

    return {
      total,
      withEvaluation,
      categories: {
        muyBuenos,
        buenos,
        alertas,
        noRecomendados
      },
      avgScore: Math.round(avgScore)
    };
  }
}

