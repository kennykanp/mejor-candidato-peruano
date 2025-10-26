import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CandidateService } from '../../../core/services/candidate.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  totalCandidatos = 0;
  totalVotos = 1247; // Mock inicial
  menuOpen = false;

  constructor(
    private router: Router,
    private candidateService: CandidateService
  ) {}

  ngOnInit(): void {
    this.loadStats();
  }

  /**
   * Cargar estadísticas iniciales
   */
  private loadStats(): void {
    this.candidateService.getPresidentialCandidates().subscribe({
      next: (candidates) => {
        this.totalCandidatos = candidates.length;
      },
      error: (error) => {
        console.error('Error cargando estadísticas:', error);
        this.totalCandidatos = 8; // fallback
      }
    });
  }

  /**
   * Iniciar la simulación - navegar a la cédula
   */
  iniciarSimulacion(): void {
    this.router.navigate(['/cedula']);
  }

  /**
   * Abrir/cerrar menú flotante
   */
  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  /**
   * Cerrar menú
   */
  closeMenu(): void {
    this.menuOpen = false;
  }

  /**
   * Navegar a una ruta específica
   */
  goTo(path: string): void {
    this.router.navigate([path]);
  }
}
