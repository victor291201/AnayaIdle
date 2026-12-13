import { Component, input } from '@angular/core';

export type IconName =
  | 'arrow'
  | 'house'
  | 'building'
  | 'wall'
  | 'tile'
  | 'clean'
  | 'pipe'
  | 'panel'
  | 'check'
  | 'phone'
  | 'mail'
  | 'pin'
  | 'doc'
  | 'chevron'
  | 'whatsapp';

@Component({
  selector: 'app-icon',
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      @switch (name()) {
        @case ('arrow') {
          <path d="M7 17 17 7" />
          <path d="M8 7h9v9" />
        }
        @case ('house') {
          <path d="M3.5 10.5 12 3l8.5 7.5" />
          <path d="M5.5 9.5V21h13V9.5" />
          <path d="M9.5 21v-6.5h5V21" />
        }
        @case ('building') {
          <path d="M3.5 21h17" />
          <path d="M5.5 21V5.5h8V21" />
          <path d="M13.5 10.5h5V21" />
          <path d="M8 8.5h1.5M11 8.5h1.5M8 12h1.5M11 12h1.5M8 15.5h1.5M11 15.5h1.5M16 14h1M16 17.5h1" />
        }
        @case ('wall') {
          <path d="M3.5 21h17" />
          <path d="M4 5h16v12H4z" />
          <path d="M4 9.5h16M4 14h16" />
          <path d="M9.5 5v4.5M15 5v4.5M7 9.5V14M12 9.5V14M17 9.5V14M9.5 14v3M15 14v3" />
        }
        @case ('tile') {
          <path d="M14.5 3.5 20.5 9.5 11 19H5v-6z" />
          <path d="M3 21l2.5-2.5" />
          <path d="M12.5 5.5l6 6" />
        }
        @case ('clean') {
          <path d="M8.5 8.5h6V21h-6z" />
          <path d="M9.5 8.5V5.5h3v3" />
          <path d="M12.5 5.5 17 3.5" />
          <path d="M16 8h4.5" />
          <path d="M16 12h3M16 16h4.5" />
        }
        @case ('pipe') {
          <path d="M3.5 8h5a3 3 0 0 1 3 3v10" />
          <path d="M3.5 5v6" />
          <path d="M11.5 21h9" />
          <path d="M16 17.5V21" />
          <path d="M14 17.5h5" />
        }
        @case ('panel') {
          <path d="M3.5 4h7v16h-7zM13.5 4h7v16h-7z" />
          <path d="M6 4v16M17 4v16M3.5 9h7M13.5 15h7" />
        }
        @case ('check') {
          <path d="m4 12.5 5 5 11-11" />
        }
        @case ('phone') {
          <path
            d="M7 3h3.5l1.5 4.5-2.2 1.7a12.5 12.5 0 0 0 4.8 4.8l1.7-2.2L21 13.3V17a2 2 0 0 1-2 2A16 16 0 0 1 5 5a2 2 0 0 1 2-2Z"
          />
        }
        @case ('mail') {
          <rect x="3" y="5" width="18" height="14" rx="1" />
          <path d="m3.5 7 8.5 6 8.5-6" />
        }
        @case ('pin') {
          <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
          <circle cx="12" cy="10" r="2.5" />
        }
        @case ('doc') {
          <path d="M6 3h8l5 5v13H6z" />
          <path d="M14 3v5h5" />
          <path d="M9 13h7M9 17h7" />
        }
        @case ('chevron') {
          <path d="m6 9 6 6 6-6" />
        }
        @case ('whatsapp') {
          <path
            fill="currentColor"
            stroke="none"
            d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.33 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.83.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.37c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.55-3.7 8.24-8.25 8.24Zm4.52-6.17c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.24.25-.4.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.11-.22-.17-.47-.29Z"
          />
        }
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      flex: none;
    }
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly size = input(20);
}
