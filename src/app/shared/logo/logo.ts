import { Component } from '@angular/core';

@Component({
  selector: 'app-logo',
  template: `
    <svg viewBox="0 0 128 54" role="img" aria-label="Anaya Edile">
      <g
        fill="none"
        stroke="currentColor"
        stroke-width="1.35"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M8 27 24 10l16 17" />
        <path d="M13.5 25v20h21V19" />
        <path d="M21 45V32.5h7V45" />
        <path d="M30.5 27v-4.5" />
        <path d="M31 22.5h3.5" />
        <path d="M4.5 45h25" />
        <path d="M5 48.5c6-.8 10 1.5 15 .4" />
      </g>
      <text
        x="44"
        y="33"
        font-family="Caveat, cursive"
        font-size="27"
        font-weight="600"
        fill="currentColor"
        letter-spacing="0.5"
      >
        Anaya
      </text>
      <text
        x="58"
        y="49"
        font-family="Caveat, cursive"
        font-size="21"
        font-weight="600"
        fill="currentColor"
        letter-spacing="0.5"
      >
        Edile
      </text>
      <path
        d="M45 38c12-2.5 22-1.5 33-4"
        fill="none"
        stroke="currentColor"
        stroke-width="0.9"
        stroke-linecap="round"
      />
      <path
        d="M76 34.5c3-.6 5.5-1.2 8-2"
        fill="none"
        stroke="currentColor"
        stroke-width="0.9"
        stroke-linecap="round"
      />
    </svg>
  `,
  styles: `
    :host {
      display: block;
      color: var(--green);
      line-height: 0;
    }

    svg {
      display: block;
      width: 100%;
      height: auto;
    }
  `,
})
export class Logo {}
