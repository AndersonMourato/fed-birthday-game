import { Component, ChangeDetectionStrategy, input, signal } from '@angular/core';

@Component({
  selector: 'app-safe-image',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (failed()) {
      <div class="fallback" aria-hidden="true">🎉</div>
    } @else {
      <img [src]="src()" alt="" (error)="failed.set(true)" />
    }
  `,
  styles: `
    :host { display: block; width: 100%; height: 100%; }
    img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .fallback { width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;
      font-size: 8vw; background: linear-gradient(135deg, #b0246a, #3a1a80); }
  `,
})
export class SafeImageComponent {
  readonly src = input.required<string>();
  readonly failed = signal(false);
}
