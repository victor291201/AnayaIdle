import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Icon } from '../../shared/icon/icon';
import { CtaBand } from '../../shared/cta-band/cta-band';
import { SERVICES } from '../../data/services';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Icon, CtaBand],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  readonly services = SERVICES;

  readonly stats = [
    { value: '15+', label: 'anni di esperienza' },
    { value: '120+', label: 'progetti realizzati' },
    { value: '1', label: "referente, dall'inizio alla fine" },
  ];

  readonly projects = [
    {
      title: 'Appartamento in centro',
      meta: 'Vigevano · Ristrutturazione completa · 95 m²',
      image: 'images/project-casa.jpg',
      alt: 'Camera da letto ristrutturata con parete blu petrolio e arredi su misura',
    },
    {
      title: 'Studio dentistico',
      meta: 'Vigevano · Ristrutturazione locale commerciale · 110 m²',
      image: 'images/project-corte.jpg',
      alt: 'Reception di uno studio dentistico con bancone in marmo e controsoffitto illuminato',
    },
  ];

  readonly checklist = [
    'Sopralluogo e ascolto delle tue esigenze',
    'Costi e tempi condivisi prima di iniziare',
    'Cura dei dettagli, fino alla consegna',
  ];
}
