import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { GameService } from '../core/game.service';
import { ConfettiComponent } from './confetti.component';

@Component({
  selector: 'app-welcome',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ConfettiComponent],
  template: `
    @if (game.config(); as cfg) {
      <section class="screen welcome">
        <app-confetti [count]="30" />
        <img class="tree left" src="assets/images/decorations/tree.svg" alt="" />
        <img class="tree right" src="assets/images/decorations/tree.svg" alt="" />
        <div class="badge">🎂 {{ cfg.game.age }} anos 🎄</div>
        <h1>{{ cfg.game.title }}</h1>
        <h2 class="name">{{ cfg.game.birthdayPerson }}</h2>
        <p class="msg">{{ cfg.game.welcomeMessage }}</p>
        <button class="btn" data-nav autofocus (click)="game.start()">INICIAR JOGO</button>
      </section>
    }
  `,
  styles: `
    .welcome { text-align: center; animation: fadeIn 1s ease both; }
    h1 { font-size: 6vw; margin: 0; color: var(--gold); text-shadow: 0 0 2vw rgba(255, 213, 74, .6); }
    .name { font-size: 4.5vw; margin: 1vh 0; }
    .msg { font-size: 2.2vw; margin: 2vh 0 5vh; opacity: .9; }
    .badge { font-size: 2.2vw; margin-bottom: 2vh; animation: pulse 2s ease-in-out infinite; }
    .tree { position: absolute; bottom: 4vh; height: 38vh; opacity: .9; }
    .tree.left { left: 5vw; } .tree.right { right: 5vw; }
  `,
})
export class WelcomeComponent {
  readonly game = inject(GameService);
}
