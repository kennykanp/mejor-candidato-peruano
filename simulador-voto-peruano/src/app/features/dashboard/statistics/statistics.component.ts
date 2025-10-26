import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="statistics-container">
      <div class="coming-soon">
        <svg class="icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
        <h1 class="title">Estadísticas en Tiempo Real</h1>
        <p class="message">Esta funcionalidad estará disponible próximamente</p>
        <p class="description">
          Aquí podrás ver las tendencias de votación, los candidatos más votados,
          y comparaciones entre popularidad y calidad de evaluación.
        </p>
        <button class="back-button" (click)="goBack()">
          <svg class="button-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Volver a votar
        </button>
      </div>
    </div>
  `,
  styles: [`
    .statistics-container {
      @apply min-h-screen bg-gray-50 flex items-center justify-center px-4 py-20;

      .coming-soon {
        @apply max-w-2xl text-center;

        .icon {
          @apply w-24 h-24 text-primary mx-auto mb-6;
        }

        .title {
          @apply text-4xl font-bold text-gray-900 mb-4;
        }

        .message {
          @apply text-xl text-gray-700 mb-4;
        }

        .description {
          @apply text-gray-600 mb-8;
        }

        .back-button {
          @apply inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-blue-700 transition-colors;

          .button-icon {
            @apply w-5 h-5;
          }
        }
      }
    }
  `]
})
export class StatisticsComponent implements OnInit {
  constructor(private router: Router) {}

  ngOnInit(): void {
    // Placeholder para futura implementación
  }

  goBack(): void {
    this.router.navigate(['/votar']);
  }
}

