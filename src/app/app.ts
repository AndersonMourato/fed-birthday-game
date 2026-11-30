import { Component, ChangeDetectionStrategy, HostListener, OnInit, effect, inject } from '@angular/core';
import { ConfigService } from './core/config.service';
import { GameService } from './core/game.service';
import { SoundService } from './core/sound.service';
import { WelcomeComponent } from './components/welcome.component';
import { QuestionComponent } from './components/question.component';
import { PrizeChoiceComponent } from './components/prize-choice.component';
import { MoneyResultComponent } from './components/money-result.component';
import { RevealComponent } from './components/reveal.component';

const PREV_KEYS = ['ArrowUp', 'ArrowLeft'];
const NEXT_KEYS = ['ArrowDown', 'ArrowRight'];
const BACK_KEYS = ['Backspace', 'Escape', 'BrowserBack', 'XF86Back', 'GoBack'];
const BACK_CODES = [8, 27, 10009, 461];
const KEY_CODES: Record<number, string> = { 37: 'ArrowLeft', 38: 'ArrowUp', 39: 'ArrowRight', 40: 'ArrowDown' };

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [WelcomeComponent, QuestionComponent, PrizeChoiceComponent, MoneyResultComponent, RevealComponent],
  template: `
    <div class="stage">
      <div class="snow" aria-hidden="true"></div>
      @if (cfg.loading()) {
        <section class="screen center"><h2>Carregando…</h2></section>
      } @else if (cfg.error(); as err) {
        <section class="screen center">
          <h2>Ops! Algo deu errado 😕</h2>
          <p>{{ err }}</p>
          <button class="btn" data-nav (click)="cfg.load()">TENTAR NOVAMENTE</button>
        </section>
      } @else {
        @switch (game.phase()) {
          @case ('welcome') { <app-welcome /> }
          @case ('question') { <app-question /> }
          @case ('prize') { <app-prize-choice /> }
          @case ('money') { <app-money-result /> }
          @case ('reveal') { <app-reveal /> }
        }
      }
    </div>
  `,
})
export class App implements OnInit {
  readonly cfg = inject(ConfigService);
  readonly game = inject(GameService);
  private readonly sound = inject(SoundService);

  constructor() {
    effect(() => {
      this.game.phase();
      this.game.currentNumber();
      this.game.currentRecord();
      this.cfg.loading();
      setTimeout(() => this.ensureFocus(), 60);
    });
  }

  ngOnInit(): void {
    this.cfg.load();
    const wait = setInterval(() => {
      if (this.cfg.config()) {
        clearInterval(wait);
        this.game.restore();
      } else if (!this.cfg.loading()) {
        clearInterval(wait);
      }
    }, 50);
    // mantém o histórico para que "voltar" do controle não saia do jogo
    history.pushState(null, '', location.href);
  }

  @HostListener('window:popstate')
  onPopState(): void {
    history.pushState(null, '', location.href);
  }

  @HostListener('document:click')
  onClick(): void {
    this.sound.unlock();
  }

  @HostListener('document:keydown', ['$event'])
  onKey(event: KeyboardEvent): void {
    this.sound.unlock();
    if (event.key === 'm' || event.key === 'M') {
      this.sound.toggleMute();
      return;
    }
    const key = KEY_CODES[event.keyCode] ?? event.key;
    if (BACK_KEYS.includes(key) || BACK_CODES.includes(event.keyCode)) {
      event.preventDefault();
      return;
    }
    const prev = PREV_KEYS.includes(key);
    if (!prev && !NEXT_KEYS.includes(key)) {
      return;
    }
    event.preventDefault();
    const items = this.items();
    if (!items.length) {
      return;
    }
    const idx = items.indexOf(document.activeElement as HTMLElement);
    const next = idx < 0 ? 0 : Math.max(0, Math.min(items.length - 1, idx + (prev ? -1 : 1)));
    items[next].focus();
    if (next !== idx) {
      this.sound.tick();
    }
  }

  private items(): HTMLElement[] {
    return Array.from(document.querySelectorAll<HTMLElement>('[data-nav]')).filter(
      (el) => !(el as HTMLButtonElement).disabled,
    );
  }

  private ensureFocus(): void {
    const items = this.items();
    if (items.length && !items.includes(document.activeElement as HTMLElement)) {
      items[0].focus();
    }
  }
}
