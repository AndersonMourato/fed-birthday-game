import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { GameService } from '../core/game.service';
import { formatBrl } from '../core/format';
import { ConfettiComponent } from './confetti.component';

@Component({
  selector: 'app-money-result',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ConfettiComponent],
  template: `
    @if (game.config(); as cfg) {
      <section class="screen result">
        <app-confetti />
        <img src="assets/images/prizes/money.svg" alt="" />
        <h1>{{ money }}</h1>
        <p>{{ cfg.prize.moneyMessage }}</p>
        <button class="btn" data-nav autofocus (click)="game.restart()">JOGAR NOVAMENTE</button>
      </section>
    }
  `,
  styles: `
    .result { text-align: center; animation: fadeIn .8s ease both; }
    img { height: 28vh; animation: pulse 2s ease-in-out infinite; }
    h1 { font-size: 7vw; margin: 1vh 0; color: var(--gold); }
    p { font-size: 3vw; margin: 1vh 0 5vh; }
  `,
})
export class MoneyResultComponent {
  readonly game = inject(GameService);
  get money(): string {
    return formatBrl(this.game.balance());
  }
}
