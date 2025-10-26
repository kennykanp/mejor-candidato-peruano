import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Candidate } from '../../../core/models';
import { getVicePresidents } from '../../../data/mock-candidates';

@Component({
  selector: 'app-candidate-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './candidate-card.component.html',
  styleUrls: ['./candidate-card.component.scss']
})
export class CandidateCardComponent {
  @Input({ required: true }) candidate!: Candidate;
  @Input() selected: boolean = false;
  @Output() candidateSelected = new EventEmitter<string>();

  get vicePresidents() {
    if (!this.candidate.formula) return null;
    return getVicePresidents(this.candidate.formula);
  }

  get scoreColor(): string {
    if (!this.candidate.evaluation) return 'text-gray-500';
    const score = this.candidate.evaluation.totalScore;
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-warning';
    return 'text-danger';
  }

  get scoreBgColor(): string {
    if (!this.candidate.evaluation) return 'bg-gray-100';
    const score = this.candidate.evaluation.totalScore;
    if (score >= 80) return 'bg-green-50';
    if (score >= 60) return 'bg-blue-50';
    if (score >= 40) return 'bg-yellow-50';
    return 'bg-red-50';
  }

  getCategoryLabel(): string {
    if (!this.candidate.evaluation) return 'Sin evaluar';
    const score = this.candidate.evaluation.totalScore;
    if (score >= 80) return 'Muy Bueno';
    if (score >= 60) return 'Bueno';
    if (score >= 40) return 'Alerta';
    return 'No Recomendado';
  }

  getListNumber(): string {
    if (this.candidate.metadata?.listNumber) {
      return this.candidate.metadata.listNumber;
    }
    // Fallback: generar número basado en el índice del candidateId
    const match = this.candidate.candidateId.match(/\d+/);
    if (match) {
      return match[0].padStart(2, '0');
    }
    return '01';
  }

  onCardClick(): void {
    this.candidateSelected.emit(this.candidate.candidateId);
  }
}

