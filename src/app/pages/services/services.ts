import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../../shared/icon/icon';
import { CtaBand } from '../../shared/cta-band/cta-band';
import { SERVICES } from '../../data/services';

@Component({
  selector: 'app-services-page',
  imports: [RouterLink, Icon, CtaBand],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class ServicesPage {
  readonly services = SERVICES;

  readonly steps = [
    { n: '01', title: 'Ascoltiamo', text: 'Un primo confronto per capire esigenze, priorità e budget.' },
    {
      n: '02',
      title: 'Verifichiamo',
      text: 'Un sopralluogo per valutare lo spazio e definire gli interventi.',
    },
    {
      n: '03',
      title: 'Pianifichiamo',
      text: 'Un preventivo chiaro, con lavorazioni, costi e tempi condivisi.',
    },
    {
      n: '04',
      title: 'Realizziamo',
      text: 'Un referente dedicato, aggiornamenti e verifica finale insieme.',
    },
  ];
}
