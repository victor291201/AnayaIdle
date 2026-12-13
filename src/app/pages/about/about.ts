import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CtaBand } from '../../shared/cta-band/cta-band';
import { SERVICES } from '../../data/services';

@Component({
  selector: 'app-about',
  imports: [RouterLink, CtaBand],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  readonly services = SERVICES;

  readonly team = [
    {
      name: 'Rodrigo Anaya',
      role: 'Fondatore · Responsabile di cantiere',
      text: 'Con una lunga esperienza nel settore delle costruzioni, coordina i cantieri e segue ogni intervento dalla prima fase alla consegna.',
      image: 'images/person-placeholder.svg',
      alt: 'Segnaposto per la foto di Rodrigo Anaya',
    },
    {
      name: 'Miguel Angel Anaya',
      role: 'Aiutante di cantiere',
      text: 'Affianca la squadra nelle lavorazioni quotidiane e nella preparazione del cantiere.',
      image: 'images/person-placeholder.svg',
      alt: 'Segnaposto per la foto di Miguel Angel Anaya',
    },
    {
      name: 'Luis Angel Anaya',
      role: 'Aiutante di cantiere',
      text: 'Supporta le attività di cantiere e contribuisce alla cura e all’ordine degli spazi di lavoro.',
      image: 'images/person-placeholder.svg',
      alt: 'Segnaposto per la foto di Luis Angel Anaya',
    },
  ];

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
