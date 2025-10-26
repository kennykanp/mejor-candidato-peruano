import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Candidate, getCategoryLabel, getCategoryColor } from '../../../core/models';
import { CandidateService, VoteService } from '../../../core/services';
import { getVicePresidents } from '../../../data/mock-candidates';

@Component({
  selector: 'app-vote-result',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vote-result.component.html',
  styleUrls: ['./vote-result.component.scss']
})
export class VoteResultComponent implements OnInit {
  candidate = signal<Candidate | null>(null);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);
  expandedCriteria = signal<Set<number>>(new Set());

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private candidateService: CandidateService,
    private voteService: VoteService
  ) {}

  ngOnInit(): void {
    const candidateId = this.route.snapshot.paramMap.get('candidateId');
    if (candidateId) {
      this.loadCandidate(candidateId);
    } else {
      this.error.set('No se especificó un candidato');
      this.loading.set(false);
    }
  }

  private loadCandidate(candidateId: string): void {
    this.loading.set(true);
    this.candidateService.getCandidateById(candidateId).subscribe({
      next: (candidate) => {
        if (candidate) {
          this.candidate.set(candidate);
          this.loading.set(false);
        } else {
          this.error.set('Candidato no encontrado');
          this.loading.set(false);
        }
      },
      error: (error) => {
        console.error('Error cargando candidato:', error);
        this.error.set('Error al cargar información del candidato');
        this.loading.set(false);
      }
    });
  }

  get vicePresidents() {
    const c = this.candidate();
    if (!c || !c.formula) return null;
    return getVicePresidents(c.formula);
  }

  getCategoryLabel(): string {
    const c = this.candidate();
    if (!c || !c.evaluation) return '';
    return getCategoryLabel(c.evaluation.category);
  }

  getCategoryColorClass(): string {
    const c = this.candidate();
    if (!c || !c.evaluation) return 'text-gray-500';
    return getCategoryColor(c.evaluation.category);
  }

  getScoreColor(): string {
    const c = this.candidate();
    if (!c || !c.evaluation) return 'bg-gray-100';
    const score = c.evaluation.totalScore;
    if (score >= 80) return 'bg-success';
    if (score >= 60) return 'bg-blue-600';
    if (score >= 40) return 'bg-warning';
    return 'bg-danger';
  }

  getScorePercentage(): number {
    const c = this.candidate();
    return c?.evaluation?.totalScore || 0;
  }

  toggleCriterion(criterionId: number): void {
    const expanded = this.expandedCriteria();
    const newExpanded = new Set(expanded);
    
    if (newExpanded.has(criterionId)) {
      newExpanded.delete(criterionId);
    } else {
      newExpanded.add(criterionId);
    }
    
    this.expandedCriteria.set(newExpanded);
  }

  isCriterionExpanded(criterionId: number): boolean {
    return this.expandedCriteria().has(criterionId);
  }

  voteAgain(): void {
    this.router.navigate(['/votar']);
  }

  viewStatistics(): void {
    this.router.navigate(['/dashboard']);
  }

  shareResult(): void {
    const c = this.candidate();
    if (!c) return;

    const text = `Acabo de evaluar a ${c.fullName} en el Simulador de Voto Perú 2026. Puntuación: ${c.evaluation?.totalScore}% - ${this.getCategoryLabel()}`;
    const url = window.location.href;

    if (navigator.share) {
      navigator.share({
        title: 'Simulador de Voto Perú 2026',
        text: text,
        url: url
      }).catch(err => console.log('Error compartiendo:', err));
    } else {
      // Fallback: copiar al clipboard
      navigator.clipboard.writeText(`${text}\n${url}`).then(() => {
        alert('¡Enlace copiado al portapapeles!');
      });
    }
  }

  getTrueCount(): number {
    const c = this.candidate();
    if (!c || !c.evaluation) return 0;
    return c.evaluation.criteria.filter(cr => cr.value).length;
  }

  getFalseCount(): number {
    const c = this.candidate();
    if (!c || !c.evaluation) return 0;
    return c.evaluation.criteria.filter(cr => !cr.value).length;
  }
}

