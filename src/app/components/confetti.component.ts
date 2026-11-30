import { Component, ChangeDetectionStrategy, input } from '@angular/core';

@Component({
  selector: 'app-confetti',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="confetti" aria-hidden="true">
      @for (p of pieces; track p.i) {
        <span
          [style.left.%]="p.left"
          [style.background]="p.color"
          [style.animation-delay.s]="p.delay"
          [style.animation-duration.s]="p.duration"
        ></span>
      }
    </div>
  `,
  styles: `
    .confetti { position: fixed; inset: 0; pointer-events: none; overflow: hidden; z-index: 50; }
    span {
      position: absolute; top: -5vh; width: 1vw; height: 1.6vw; opacity: 0;
      animation-name: fall; animation-timing-function: linear; animation-iteration-count: infinite;
    }
    @keyframes fall {
      0% { transform: translate3d(0, 0, 0) rotate(0); opacity: 1; }
      100% { transform: translate3d(4vw, 110vh, 0) rotate(720deg); opacity: 1; }
    }
    @media (prefers-reduced-motion: reduce) { span { animation: none; display: none; } }
  `,
})
export class ConfettiComponent {
  readonly count = input(36);
  private static readonly colors = ['#ffd54a', '#ff4d8d', '#4dd0ff', '#7ee787', '#ff8a3d', '#c792ff'];

  get pieces() {
    return Array.from({ length: this.count() }, (_, i) => ({
      i,
      left: (i * 97) % 100,
      color: ConfettiComponent.colors[i % ConfettiComponent.colors.length],
      delay: (i % 12) * 0.35,
      duration: 4 + (i % 5) * 0.8,
    }));
  }
}
