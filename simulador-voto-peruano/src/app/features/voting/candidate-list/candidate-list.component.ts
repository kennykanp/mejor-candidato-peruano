import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CandidateCardComponent } from '../candidate-card/candidate-card.component';
import { Candidate } from '../../../core/models';
import { CandidateService, VoteService } from '../../../core/services';

@Component({
  selector: 'app-candidate-list',
  standalone: true,
  imports: [CommonModule, CandidateCardComponent],
  templateUrl: './candidate-list.component.html',
  styleUrls: ['./candidate-list.component.scss']
})
export class CandidateListComponent implements OnInit {
  candidates = signal<Candidate[]>([]);
  loading = signal<boolean>(true);
  selectedCandidateId = signal<string | null>(null);
  error = signal<string | null>(null);
  submitting = signal<boolean>(false);

  constructor(
    private candidateService: CandidateService,
    private voteService: VoteService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCandidates();
    this.loadLastVote();
  }

  /**
   * Carga los candidatos presidenciales
   */
  loadCandidates(): void {
    this.loading.set(true);
    this.candidateService.getPresidentialCandidates().subscribe({
      next: (candidates) => {
        this.candidates.set(candidates);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error cargando candidatos:', error);
        this.error.set('Error al cargar candidatos. Por favor, recarga la página.');
        this.loading.set(false);
      }
    });
  }

  /**
   * Carga el último voto del usuario si existe
   */
  private loadLastVote(): void {
    const lastVote = this.voteService.getLastUserVote();
    if (lastVote) {
      this.selectedCandidateId.set(lastVote.candidateId);
    }
  }

  /**
   * Maneja la selección de un candidato
   */
  onCandidateSelected(candidateId: string): void {
    this.selectedCandidateId.set(candidateId);
  }

  /**
   * Confirma el voto y navega al resultado
   */
  onConfirmVote(): void {
    const candidateId = this.selectedCandidateId();
    
    if (!candidateId) {
      alert('Por favor selecciona un candidato antes de confirmar.');
      return;
    }

    // Verificar rate limiting
    const rateLimitInfo = this.voteService.checkRateLimit();
    if (!rateLimitInfo.isAllowed) {
      alert(rateLimitInfo.message);
      return;
    }

    this.submitting.set(true);

    this.voteService.submitVote(candidateId).subscribe({
      next: (result) => {
        this.submitting.set(false);
        // Navegar a la página de resultado
        this.router.navigate(['/resultado', candidateId]);
      },
      error: (error) => {
        this.submitting.set(false);
        console.error('Error al enviar voto:', error);
        alert(error.message || 'Error al procesar tu voto. Intenta nuevamente.');
      }
    });
  }

  /**
   * Verifica si hay un candidato seleccionado
   */
  hasSelection(): boolean {
    return this.selectedCandidateId() !== null;
  }

  /**
   * Obtiene información de rate limiting
   */
  getRateLimitInfo() {
    return this.voteService.checkRateLimit();
  }
}

