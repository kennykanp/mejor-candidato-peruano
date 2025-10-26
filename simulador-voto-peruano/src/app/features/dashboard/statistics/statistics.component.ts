import { Component, OnInit, signal, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { interval, Subscription } from 'rxjs';

interface CandidateStats {
  candidateId: string;
  name: string;
  party: string;
  partyColor: string;
  votes: number;
  percentage: number;
  score: number;
  trend: 'up' | 'down' | 'stable';
}

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './statistics.component.html',
  styleUrls: ['./statistics.component.scss']
})
export class StatisticsComponent implements OnInit, OnDestroy {
  // Estadísticas generales
  totalVotes = signal(0);
  uniqueUsers = signal(0);
  avgScore = signal(0);
  lastUpdate = signal(new Date());

  // Top candidatos
  topVoted = signal<CandidateStats[]>([]);
  topRated = signal<CandidateStats[]>([]);

  // Subscription para auto-actualización
  private updateSubscription?: Subscription;

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadMockData();
    this.startAutoUpdate();
  }

  ngOnDestroy(): void {
    this.updateSubscription?.unsubscribe();
  }

  /**
   * Carga datos mock iniciales
   */
  private loadMockData(): void {
    // Estadísticas generales
    this.totalVotes.set(12547);
    this.uniqueUsers.set(8932);
    this.avgScore.set(67);

    // Top 10 más votados
    const votedCandidates: CandidateStats[] = [
      { candidateId: 'PRES-001', name: 'María Elena Sánchez', party: 'Partido Progreso Nacional', partyColor: '#2563eb', votes: 2341, percentage: 18.6, score: 93, trend: 'up' },
      { candidateId: 'PRES-003', name: 'Roberto José Vargas', party: 'Alianza Verde Perú', partyColor: '#16a34a', votes: 2156, percentage: 17.2, score: 93, trend: 'up' },
      { candidateId: 'PRES-006', name: 'Patricia Isabel Ramírez', party: 'Perú Primero', partyColor: '#ea580c', votes: 1987, percentage: 15.8, score: 93, trend: 'stable' },
      { candidateId: 'PRES-008', name: 'Sandra Verónica Castillo', party: 'Cambio Democrático', partyColor: '#0891b2', votes: 1654, percentage: 13.2, score: 93, trend: 'up' },
      { candidateId: 'PRES-004', name: 'Ana Lucía Fernández', party: 'Movimiento Popular Unido', partyColor: '#f59e0b', votes: 1432, percentage: 11.4, score: 80, trend: 'down' },
      { candidateId: 'PRES-002', name: 'Carlos Alberto Mendoza', party: 'Frente Democrático Popular', partyColor: '#dc2626', votes: 987, percentage: 7.9, score: 53, trend: 'down' },
      { candidateId: 'PRES-007', name: 'Miguel Ángel Torres', party: 'Fuerza del Pueblo', partyColor: '#059669', votes: 876, percentage: 7.0, score: 60, trend: 'stable' },
      { candidateId: 'PRES-005', name: 'Jorge Luis Paredes', party: 'Partido Nacional Peruano', partyColor: '#7c3aed', votes: 654, percentage: 5.2, score: 27, trend: 'down' },
    ];

    this.topVoted.set(votedCandidates);

    // Top 10 mejor evaluados (ordenados por score)
    const ratedCandidates = [...votedCandidates].sort((a, b) => b.score - a.score);
    this.topRated.set(ratedCandidates);
  }

  /**
   * Simula actualización en tiempo real (cada 5 segundos)
   */
  private startAutoUpdate(): void {
    this.updateSubscription = interval(5000).subscribe(() => {
      // Incrementar votos aleatoriamente
      const currentTotal = this.totalVotes();
      const increment = Math.floor(Math.random() * 20) + 5;
      this.totalVotes.set(currentTotal + increment);

      // Actualizar timestamp
      this.lastUpdate.set(new Date());

      // Simular cambios en porcentajes
      const candidates = this.topVoted();
      const updated = candidates.map(c => ({
        ...c,
        votes: c.votes + Math.floor(Math.random() * 5),
        percentage: c.percentage + (Math.random() - 0.5) * 0.5,
        trend: Math.random() > 0.5 ? 'up' as const : (Math.random() > 0.3 ? 'stable' as const : 'down' as const)
      }));
      this.topVoted.set(updated);
    });
  }

  /**
   * Navega a página de voto
   */
  goToVote(): void {
    this.router.navigate(['/votar']);
  }

  /**
   * Formatea números con separador de miles
   */
  formatNumber(num: number): string {
    return num.toLocaleString('es-PE');
  }

  /**
   * Obtiene icono de tendencia
   */
  getTrendIcon(trend: 'up' | 'down' | 'stable'): string {
    switch(trend) {
      case 'up': return '↑';
      case 'down': return '↓';
      case 'stable': return '→';
    }
  }

  /**
   * Obtiene color de tendencia
   */
  getTrendColor(trend: 'up' | 'down' | 'stable'): string {
    switch(trend) {
      case 'up': return 'text-green-600';
      case 'down': return 'text-red-600';
      case 'stable': return 'text-gray-600';
    }
  }

  /**
   * Obtiene color del score
   */
  getScoreColor(score: number): string {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-blue-600';
    if (score >= 40) return 'text-warning';
    return 'text-danger';
  }

  /**
   * Obtiene color de fondo del score
   */
  getScoreBgColor(score: number): string {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-blue-100';
    if (score >= 40) return 'bg-yellow-100';
    return 'bg-red-100';
  }
}
