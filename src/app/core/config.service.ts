import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { GameConfig } from '../models/game-config.model';

export function validateConfig(config: GameConfig): string | null {
  if (!config || !config.game || !config.prize || !Array.isArray(config.questions)) {
    return 'Estrutura do arquivo de configuração inválida.';
  }
  if (config.questions.length === 0) {
    return 'Nenhuma pergunta configurada.';
  }
  const ids = new Set<number>();
  for (const q of config.questions) {
    if (ids.has(q.id)) {
      return `Pergunta com id duplicado: ${q.id}.`;
    }
    ids.add(q.id);
    if (!q.answers || q.answers.length < 2 || q.answers.filter((a) => a.correct).length !== 1) {
      return `A pergunta ${q.id} precisa de ao menos 2 alternativas e exatamente 1 correta.`;
    }
  }
  return null;
}

@Injectable({ providedIn: 'root' })
export class ConfigService {
  private readonly http = inject(HttpClient);

  readonly config = signal<GameConfig | null>(null);
  readonly error = signal<string | null>(null);
  readonly loading = signal(true);

  load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.http.get<GameConfig>('assets/config/game-config.json').subscribe({
      next: (cfg) => {
        const problem = validateConfig(cfg);
        if (problem) {
          this.error.set(problem);
        } else {
          this.config.set(cfg);
        }
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Não foi possível carregar assets/config/game-config.json.');
        this.loading.set(false);
      },
    });
  }
}
