import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-cta-band',
  imports: [RouterLink, Icon],
  template: `
    <section class="cta" [class.cta--tan]="variant() === 'tan'">
      <div class="container cta__inner">
        <div class="cta__copy">
          <p class="eyebrow" [class.eyebrow--light]="variant() === 'green'">
            Il prossimo progetto è il tuo
          </p>
          <h2>Diamo forma alle tue idee.</h2>
          <p class="cta__text">Raccontaci cosa vuoi realizzare. Il primo confronto è senza impegno.</p>
        </div>
        <a class="btn" [class.btn--light]="variant() === 'green'" routerLink="/contatti">
          Richiedi un preventivo
          <app-icon name="arrow" [size]="15" />
        </a>
      </div>
    </section>
  `,
  styles: `
    .cta {
      background: var(--green);
      color: #dce5df;
    }

    .cta--tan {
      background: var(--gold);
      color: #4c4a3b;
    }

    .cta__inner {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      gap: 56px;
      padding: 62px 0;
    }

    .cta h2 {
      color: #fff;
      font-size: clamp(34px, 4.4vw, 52px);
    }

    .cta--tan h2 {
      color: var(--ink);
    }

    .cta__text {
      max-width: 52ch;
      margin-top: 14px;
      font-size: 13.5px;
      line-height: 1.6;
    }

    .cta .btn {
      min-width: 224px;
    }

    @media (max-width: 860px) {
      .cta__inner {
        grid-template-columns: 1fr;
        gap: 26px;
        padding: 50px 0;
      }

      .cta .btn {
        justify-self: start;
      }
    }
  `,
})
export class CtaBand {
  readonly variant = input<'green' | 'tan'>('green');
}
