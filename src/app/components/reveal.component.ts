import { Component, ChangeDetectionStrategy, OnDestroy, inject, signal } from '@angular/core';
import { GameService } from '../core/game.service';
import { SoundService } from '../core/sound.service';
import { ConfettiComponent } from './confetti.component';
import { SafeImageComponent } from './safe-image.component';

@Component({
  selector: 'app-reveal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ConfettiComponent, SafeImageComponent],
  template: `
    @if (game.config(); as cfg) {
      <section class="screen reveal">
        @if (opened()) {
          <app-confetti [count]="48" />
          <div class="content">
            <h1>{{ cfg.prize.surpriseTitle }}</h1>
            @if (game.round()!.chosenPrize === 'money') {
              <p class="redirect">{{ cfg.prize.surpriseRedirectMessage }}</p>
            }
            <div class="gift-img"><app-safe-image [src]="cfg.prize.giftImage" /></div>
            <p class="desc">{{ cfg.prize.giftDescription }}</p>
            <p class="msg">{{ cfg.prize.surpriseMessage }}</p>
            <button class="btn" data-nav autofocus (click)="game.restart()">JOGAR NOVAMENTE</button>
          </div>
        } @else {
          @if (game.round()!.chosenPrize === 'money') {
            <p class="redirect">{{ cfg.prize.surpriseRedirectMessage }}</p>
          }
          <button class="box" data-nav autofocus (click)="open()" [class.opening]="opening()">
            <span class="lid">🎀</span>
            <span class="body">🎁</span>
            <span class="hint">Pressione OK para abrir</span>
          </button>
        }
      </section>
    }
  `,
  styles: `
    .reveal { text-align: center; animation: fadeIn .8s ease both; }
    .redirect { font-size: 2.4vw; color: var(--gold); margin: 0 0 3vh; }
    .box { background: none; border: none; color: #fff; font: inherit; cursor: pointer; padding: 2vh 3vw; border-radius: 2vw; }
    .box:focus { outline: none; box-shadow: 0 0 3vw var(--gold); }
    .body { display: block; font-size: 16vw; line-height: 1; animation: pulse 1.6s ease-in-out infinite; }
    .lid { display: block; font-size: 5vw; }
    .hint { display: block; font-size: 2vw; margin-top: 2vh; }
    .opening .body { animation: open .8s ease forwards; }
    .content { animation: pop .6s ease both; }
    h1 { font-size: 4.5vw; margin: 0 0 2vh; color: var(--gold); }
    .gift-img { width: 24vw; height: auto; margin: 0 auto; border-radius: 2vw; overflow: hidden; border: .3vw solid var(--gold); }
    .desc { font-size: 2.4vw; margin: 2vh 0 0; } .msg { font-size: 2vw; margin: 1vh 0 3vh; opacity: .9; }
    @keyframes open { 0% { transform: scale(1) rotate(0); } 60% { transform: scale(1.4) rotate(-8deg); } 100% { transform: scale(2); opacity: 0; } }
  `,
})
export class RevealComponent implements OnDestroy {
  readonly game = inject(GameService);
  private readonly sound = inject(SoundService);
  readonly opening = signal(false);
  readonly opened = signal(false);
  private timer: ReturnType<typeof setTimeout> | undefined;

  open(): void {
    if (this.opening()) {
      return;
    }
    this.opening.set(true);
    this.sound.gift();
    this.timer = setTimeout(() => this.opened.set(true), 800);
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
  }
}
