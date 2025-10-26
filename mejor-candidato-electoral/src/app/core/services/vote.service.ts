import { Injectable, signal, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Observable, of, throwError, delay } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { 
  Vote, 
  VoteRequest, 
  VoteResult, 
  VoteStats, 
  RateLimitInfo,
  generateVoteId,
  canUserVote 
} from '../models/vote.model';
import { Candidate } from '../models/candidate.model';
import { CandidateService } from './candidate.service';
import { FingerprintService } from './fingerprint.service';

@Injectable({
  providedIn: 'root'
})
export class VoteService {
  private readonly STORAGE_KEY = 'simulador_votes';
  private readonly MAX_VOTES_PER_HOUR = 10;
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  // Signal para el voto actual
  private currentVoteSignal = signal<Vote | null>(null);
  public currentVote = this.currentVoteSignal.asReadonly();

  // Signal para estadísticas del usuario
  private userStatsSignal = signal<VoteStats | null>(null);
  public userStats = this.userStatsSignal.asReadonly();

  constructor(
    private candidateService: CandidateService,
    private fingerprintService: FingerprintService
  ) {
    this.loadUserStats();
  }

  /**
   * Envía un voto y retorna el resultado de la evaluación
   */
  submitVote(candidateId: string): Observable<VoteResult> {
    return new Observable(observer => {
      // Validar rate limiting
      const rateLimitInfo = this.checkRateLimit();
      if (!rateLimitInfo.isAllowed) {
        observer.error({
          message: rateLimitInfo.message,
          rateLimitInfo
        });
        return;
      }

      // Obtener candidato
      this.candidateService.getCandidateById(candidateId).subscribe({
        next: (candidate) => {
          if (!candidate) {
            observer.error({ message: 'Candidato no encontrado' });
            return;
          }

          if (!candidate.evaluation) {
            observer.error({ message: 'Candidato sin evaluación disponible' });
            return;
          }

          // Generar fingerprint y guardar voto
          this.fingerprintService.generateFingerprint().then(fingerprint => {
            const userId = this.fingerprintService.getUserId();
            
            const vote: Vote = {
              voteId: generateVoteId(),
              userId,
              candidateId,
              timestamp: new Date().toISOString(),
              fingerprint,
              metadata: {
                userAgent: navigator.userAgent,
                screenResolution: `${screen.width}x${screen.height}`,
                timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                voteChanges: this.getUserVoteCount()
              }
            };

            // Guardar voto (reemplaza votos anteriores del mismo usuario)
            this.saveVote(vote);

            // Actualizar signal
            this.currentVoteSignal.set(vote);
            this.loadUserStats();

            // Retornar resultado
            const result: VoteResult = {
              success: true,
              candidateId: candidate.candidateId,
              candidateName: candidate.fullName,
              evaluation: candidate.evaluation!,
              timestamp: vote.timestamp,
              message: '¡Voto registrado exitosamente!'
            };

            observer.next(result);
            observer.complete();
          }).catch(error => {
            observer.error({ message: 'Error al generar fingerprint', error });
          });
        },
        error: (error) => {
          observer.error({ message: 'Error al obtener candidato', error });
        }
      });
    });
  }

  /**
   * Guarda un voto en localStorage
   * Solo mantiene el último voto del usuario
   */
  private saveVote(vote: Vote): void {
    if (!this.isBrowser) return;

    try {
      const votes = this.getUserVotes();
      
      // Agregar nuevo voto
      votes.push(vote);

      // Guardar en localStorage
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(votes));
    } catch (error) {
      console.error('Error guardando voto:', error);
    }
  }

  /**
   * Obtiene todos los votos del usuario actual
   */
  getUserVotes(): Vote[] {
    if (!this.isBrowser) return [];

    try {
      const userId = this.fingerprintService.getUserId();
      const votesJson = localStorage.getItem(this.STORAGE_KEY);
      
      if (!votesJson) return [];

      const allVotes: Vote[] = JSON.parse(votesJson);
      
      // Filtrar solo votos del usuario actual
      return allVotes.filter(v => v.userId === userId);
    } catch (error) {
      console.error('Error leyendo votos:', error);
      return [];
    }
  }

  /**
   * Obtiene el último voto del usuario
   */
  getLastUserVote(): Vote | null {
    const votes = this.getUserVotes();
    if (votes.length === 0) return null;

    // Ordenar por timestamp descendente y retornar el más reciente
    const sorted = votes.sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
    
    return sorted[0];
  }

  /**
   * Obtiene el conteo de votos del usuario
   */
  getUserVoteCount(): number {
    return this.getUserVotes().length;
  }

  /**
   * Verifica el rate limiting
   */
  checkRateLimit(): RateLimitInfo {
    const userVotes = this.getUserVotes();
    return canUserVote(userVotes, this.MAX_VOTES_PER_HOUR);
  }

  /**
   * Carga estadísticas del usuario
   */
  private loadUserStats(): void {
    const votes = this.getUserVotes();
    const lastVote = this.getLastUserVote();
    const rateLimitInfo = this.checkRateLimit();

    const stats: VoteStats = {
      totalVotes: votes.length,
      userVoteCount: votes.length,
      lastVoteTimestamp: lastVote?.timestamp,
      canVoteAgain: rateLimitInfo.isAllowed,
      nextVoteAllowedAt: rateLimitInfo.resetTime
    };

    this.userStatsSignal.set(stats);
  }

  /**
   * Obtiene estadísticas globales (mock - en el futuro vendría del backend)
   */
  getGlobalStatistics(): Observable<any> {
    // Por ahora retornamos mock data
    // En el futuro esto vendría del backend con estadísticas reales
    const mockStats = {
      totalVotes: 12547,
      uniqueUsers: 8932,
      topVoted: [
        { candidateId: 'PRES-001', votes: 2341, percentage: 18.6 },
        { candidateId: 'PRES-003', votes: 2156, percentage: 17.2 },
        { candidateId: 'PRES-006', votes: 1987, percentage: 15.8 },
        { candidateId: 'PRES-008', votes: 1654, percentage: 13.2 },
        { candidateId: 'PRES-004', votes: 1432, percentage: 11.4 }
      ],
      lastUpdated: new Date().toISOString()
    };

    return of(mockStats).pipe(delay(300));
  }

  /**
   * Limpia todos los votos del usuario (para testing)
   */
  clearUserVotes(): void {
    if (!this.isBrowser) return;

    const userId = this.fingerprintService.getUserId();
    try {
      const votesJson = localStorage.getItem(this.STORAGE_KEY);
      if (!votesJson) return;

      const allVotes: Vote[] = JSON.parse(votesJson);
      
      // Filtrar votos que NO son del usuario actual
      const otherUsersVotes = allVotes.filter(v => v.userId !== userId);
      
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(otherUsersVotes));
      
      this.currentVoteSignal.set(null);
      this.loadUserStats();
    } catch (error) {
      console.error('Error limpiando votos:', error);
    }
  }

  /**
   * Obtiene el ID del candidato votado actualmente
   */
  getCurrentVotedCandidateId(): string | null {
    const lastVote = this.getLastUserVote();
    return lastVote?.candidateId || null;
  }

  /**
   * Verifica si el usuario ya votó por un candidato específico
   */
  hasVotedFor(candidateId: string): boolean {
    const lastVote = this.getLastUserVote();
    return lastVote?.candidateId === candidateId;
  }

  /**
   * Obtiene información de rate limiting formateada
   */
  getRateLimitMessage(): string {
    const info = this.checkRateLimit();
    return info.message;
  }
}

