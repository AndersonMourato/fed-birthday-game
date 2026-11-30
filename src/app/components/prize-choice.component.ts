import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { GameService } from '../core/game.service';
import { formatBrl } from '../core/format';
import { ConfettiComponent } from './confetti.component';

@Component({
  selector: 'app-prize-choice',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ConfettiComponent],
  template: `
    @if (game.config(); as cfg) {
      <section class="screen prize">
        <app-confetti />
        <h1>{{ cfg.game.congratsMessage }}</h1>
        <p class="bal">Você conquistou <strong>{{ money }}</strong></p>
        <div class="options">
          <button class="card" data-nav autofocus (click)="game.pickPrize('money')">
            <img src="assets/images/prizes/money.svg" alt="" />
            <span class="v">{{ money }}</span>
            <span class="t">Quero meu prêmio em dinheiro!</span>
          </button>
          <button class="card" data-nav (click)="game.pickPrize('surprise')">
            <img src="assets/images/prizes/gift.svg" alt="" />
            <span class="v">???</span>
            <span class="t">Quero meu presente surpresa!</span>
          </button>
        </div>
      </section>
    }
  `,
  styles: `
    .prize { text-align: center; animation: fadeIn .8s ease both; padding-top: 6vh; }
    h1 { font-size: 4vw; margin: 0; color: var(--gold); }
    .bal { font-size: 2.4vw; margin: 1vh 0 4vh; }
    .options { display: flex; justify-content: center; gap: 4vw; }
    .card { font: inherit; color: #fff; width: 30vw; padding: 3vh 2vw; cursor: pointer; display: flex;
      flex-direction: column; align-items: center; gap: 1.5vh; border-radius: 2vw; border: .3vw solid #7c6cf0;
      background: linear-gradient(160deg, #3b2a8f, #1d1450); transition: transform .25s, box-shadow .25s;
      animation: pulse 2.5s ease-in-out infinite; }
    .card img { height: 22vh; }
    .v { font-size: 3vw; color: var(--gold); font-weight: bold; }
    .t { font-size: 1.9vw; }
    .card:focus, .card:hover { outline: none; transform: scale(1.06); border-color: var(--gold); box-shadow: 0 0 3vw var(--gold); }
  `,
})
export class PrizeChoiceComponent {
  readonly game = inject(GameService);
  get money(): string {
    return formatBrl(this.game.balance());
  }
}
