import { Component, ChangeDetectionStrategy, OnDestroy, effect, input, signal } from '@angular/core';
import { formatBrl } from '../core/format';

@Component({
  selector: 'app-money',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `{{ text() }}`,
})
export class MoneyComponent implements OnDestroy {
  readonly value = input.required<number>();
  readonly text = signal('R$ 0,00');
  private shown = 0;
  private frame = 0;

  constructor() {
    effect(() => this.animateTo(this.value()));
  }

  private animateTo(target: number): void {
    cancelAnimationFrame(this.frame);
    const from = this.shown;
    const start = performance.now();
    const duration = 900;
    const step = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      this.shown = from + (target - from) * t;
      this.text.set(formatBrl(this.shown));
      if (t < 1) {
        this.frame = requestAnimationFrame(step);
      }
    };
    this.frame = requestAnimationFrame(step);
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.frame);
  }
}
