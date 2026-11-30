import { Component, ChangeDetectionStrategy, OnDestroy, computed, effect, inject } from '@angular/core';
import { GameService } from '../core/game.service';
import { formatBrl } from '../core/format';
import { MoneyComponent } from './money.component';
import { SafeImageComponent } from './safe-image.component';
import { ConfettiComponent } from './confetti.component';

const FEEDBACK_MS = 3000;

@Component({
  selector: 'app-question',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MoneyComponent, SafeImageComponent, ConfettiComponent],
  template: `
    @if (game.currentQuestion(); as q) {
      <header class="top">
        <span class="title">🎂 {{ game.config()!.game.title }}</span>
        <span class="progress">Pergunta {{ game.currentNumber() }} de {{ game.total() }}</span>
        <span class="balance">Saldo: <strong><app-money [value]="game.balance()" /></strong></span>
      </header>

      @for (item of [q]; track item.id) {
        <section class="screen question enter">
          <div class="pic"><app-safe-image [src]="item.image" /></div>
          <div class="side">
            <h2 class="q">{{ item.question }}</h2>
            <div class="answers" role="list">
              @for (a of game.currentAnswers(); track a.id) {
                <button
                  class="answer"
                  data-nav
                  role="listitem"
                  [class.correct]="record() && a.correct && record()!.answerId === a.id"
                  [class.wrong]="record() && !a.correct && record()!.answerId === a.id"
                  [class.reveal]="record() && !record()!.correct && a.correct"
                  [class.dim]="record() && record()!.answerId !== a.id && !(!record()!.correct && a.correct)"
                  [disabled]="!!record()"
                  (click)="game.answer(a.id)"
                >{{ a.text }}</button>
              }
            </div>
          </div>
        </section>
      }

      @if (record(); as r) {
        <div class="feedback" role="status" aria-live="assertive">
          @if (r.correct) {
            <app-confetti [count]="16" />
          }
          <div class="pill" [class.ok]="r.correct" [class.bad]="!r.correct">
            <span class="icon">{{ r.correct ? '✔' : '✖' }}</span>
            <span class="txt">{{ r.correct ? 'Correto!' : 'Incorreto' }}</span>
            <span class="val">{{ r.correct ? 'Ganhou + ' + reward : 'Deixou de ganhar ' + reward }}</span>
          </div>
        </div>
      }
      <footer class="foot">🎄 ✨ 🎁 ✨ 🎄 ✨ 🎁 ✨ 🎄</footer>
    }
  `,
  styles: `
    .top { position: absolute; top: 0; left: 0; right: 0; display: flex; justify-content: space-between;
      align-items: center; padding: 2vh 3vw; font-size: 1.8vw; background: rgba(0, 0, 0, .35); z-index: 5; }
    .balance strong { color: var(--gold); font-size: 2.2vw; }
    .question { display: flex; gap: 3vw; align-items: center; padding: 12vh 4vw 8vh; }
    .pic { flex: 0 0 38%; height: 55vh; border-radius: 2vw; overflow: hidden; border: .4vw solid var(--gold);
      box-shadow: 0 0 3vw rgba(255, 213, 74, .35); }
    .side { flex: 1; }
    .q { font-size: 2.8vw; margin: 0 0 4vh; line-height: 1.2; }
    .answers { display: grid; grid-template-columns: 1fr 1fr; gap: 2vh 1.5vw; }
    .answer { font: inherit; font-size: 1.9vw; padding: 3vh 1.5vw; color: #fff; cursor: pointer;
      background: linear-gradient(135deg, #3b2a8f, #1d1450); border: .25vw solid #7c6cf0; border-radius: 1.2vw;
      transition: transform .2s, background .2s; }
    .answer:focus, .answer:hover:not(:disabled) { outline: none; transform: scale(1.04); border-color: var(--gold);
      box-shadow: 0 0 2vw var(--gold); }
    .answer.correct, .answer.reveal { background: linear-gradient(135deg, #1fa653, #0e6b32); border-color: #9bffc0; }
    .answer.wrong { background: linear-gradient(135deg, #d63a3a, #7c1414); border-color: #ff9b9b; animation: shake .5s; }
    .answer.dim { opacity: .45; }
    .feedback { position: absolute; left: 0; right: 0; bottom: 9vh; z-index: 20; display: flex;
      justify-content: center; pointer-events: none; }
    .pill { display: flex; align-items: center; gap: 1.5vw; padding: 1.6vh 2.5vw; border-radius: 5vw;
      font-size: 2.2vw; font-weight: bold; background: rgba(10, 8, 32, .92); border: .2vw solid;
      box-shadow: 0 .5vw 2vw rgba(0, 0, 0, .5); animation: pop .35s ease both; }
    .pill.ok { border-color: #5be38a; } .pill.ok .icon, .pill.ok .val { color: #5be38a; }
    .pill.bad { border-color: #ff6b6b; } .pill.bad .icon, .pill.bad .val { color: #ff6b6b; }
    .val { padding-left: 1.5vw; border-left: .15vw solid rgba(255, 255, 255, .3); }
    .foot { position: absolute; bottom: 2vh; left: 0; right: 0; text-align: center; font-size: 2vw; opacity: .7; }
    .enter { animation: slideIn .6s ease both; }
  `,
})
export class QuestionComponent implements OnDestroy {
  readonly game = inject(GameService);
  readonly record = this.game.currentRecord;
  private timer: ReturnType<typeof setTimeout> | undefined;

  readonly rewardValue = computed(() => this.game.config()?.game.questionReward ?? 0);
  get reward(): string {
    return formatBrl(this.rewardValue());
  }

  constructor() {
    effect(() => {
      clearTimeout(this.timer);
      if (this.game.currentRecord()) {
        this.timer = setTimeout(() => this.game.next(), FEEDBACK_MS);
      }
    });
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
  }
}
