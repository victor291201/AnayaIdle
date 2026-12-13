import { IconName } from '../shared/icon/icon';

export interface Service {
  slug: string;
  number: string;
  title: string;
  nav: string;
  icon: IconName;
  short: string;
  description: string;
  bullets: string[];
  image: string;
  alt: string;
}

export const SERVICES: Service[] = [
  {
    slug: 'ristrutturazioni',
    number: '01',
    title: 'Ristrutturazioni',
    nav: 'Ristrutturazioni',
    icon: 'house',
    short:
      "Ripensiamo case e ambienti di lavoro, valorizzando quello che c'è e ciò che può diventare.",
    description:
      'Trasformiamo abitazioni, uffici e locali commerciali con interventi completi o parziali. Valorizziamo gli spazi esistenti e seguiamo ogni fase, senza perdere di vista il budget.',
    bullets: [
      'Ristrutturazione completa e parziale',
      'Bagni, cucine e redistribuzione degli spazi',
      'Pavimenti, rivestimenti e finiture',
      'Interventi su strutture e opere murarie',
    ],
    image: 'images/srv1.jpg',
    alt: 'Bagno ristrutturato con mobile in legno e rivestimenti effetto pietra',
  },
  {
    slug: 'imbiancature',
    number: '02',
    title: 'Imbiancature civili e industriali',
    nav: 'Imbiancature',
    icon: 'building',
    short:
      'Imbiancature civili e industriali con finiture di qualità, per ambienti curati e duraturi.',
    description:
      "Eseguiamo tinteggiature e verniciature di ambienti residenziali e industriali, con preparazione accurata delle superfici e materiali di qualità. Il risultato è uniforme, duraturo e curato.",
    bullets: [
      'Tinteggiatura di interni ed esterni',
      'Riparazione di crepe e piccoli danni',
      'Preparazione e stuccatura delle superfici',
      'Riparazione di intonaci e tinteggiature esistenti',
    ],
    image: 'images/srv2.jpg',
    alt: 'Stanza con pareti interne appena tinteggiate e pavimento in legno',
  },
  {
    slug: 'demolizioni',
    number: '03',
    title: 'Demolizione murature',
    nav: 'Demolizioni',
    icon: 'wall',
    short:
      'Demolizione murature in sicurezza, con precisione e rispetto delle strutture esistenti.',
    description:
      'Realizziamo demolizioni controllate di murature interne ed esterne, con attenzione alla sicurezza del cantiere e allo smaltimento corretto dei materiali. Valutiamo ogni intervento per garantire la stabilità strutturale.',
    bullets: [
      'Demolizione di tramezzi e pareti interne',
      'Rimozione di pavimenti e rivestimenti',
      'Smaltimento dei materiali di risulta',
      'Interventi in sicurezza con verifica strutturale',
    ],
    image: 'images/srv3.jpg',
    alt: 'Cantiere durante i lavori di rimozione e rifacimento degli ambienti',
  },
  {
    slug: 'posa-piastrelle',
    number: '04',
    title: 'Posa piastrelle',
    nav: 'Posa piastrelle',
    icon: 'tile',
    short:
      'Posa di piastrelle e rivestimenti ceramici, con lavorazioni accurate e finiture impeccabili.',
    description:
      'Posiamo piastrelle e rivestimenti in ceramica, gres e pietra naturale, per pavimenti, bagni e cucine. Curiamo la preparazione del sottofondo e la fugatura per un risultato impeccabile nel tempo.',
    bullets: [
      'Posa di pavimenti in ceramica, gres e pietra',
      'Rivestimenti per bagni e cucine',
      'Preparazione e livellamento dei sottofondi',
      'Fugatura e sigillatura a regola d’arte',
    ],
    image: 'images/srv4.jpg',
    alt: 'Posa di piastrelle in un bagno in fase di ristrutturazione',
  },
  {
    slug: 'pulizie',
    number: '05',
    title: 'Pulizie',
    nav: 'Pulizie',
    icon: 'clean',
    short:
      "Pulizie professionali post-cantiere e di manutenzione, per consegnare spazi pronti all'uso.",
    description:
      'Offriamo servizi di pulizia professionale per cantieri post-lavori, abitazioni, uffici e locali commerciali. Ambienti consegnati puliti e pronti all’uso, con prodotti e attrezzature adeguate.',
    bullets: [
      'Pulizie post cantiere e post ristrutturazione',
      'Pulizie periodiche di abitazioni e uffici',
      'Pulizia di vetrate, serramenti e pavimenti',
      'Servizi programmati su misura per uffici e attività',
    ],
    image: 'images/srv5.jpg',
    alt: 'Bagno ristrutturato, pulito e pronto all’uso',
  },
  {
    slug: 'assistenza-impianti',
    number: '06',
    title: 'Assistenza posa impianti idraulici ed elettrici',
    nav: 'Assistenza impianti',
    icon: 'pipe',
    short:
      "Assistenza alla posa di impianti idraulici ed elettrici, in coordinamento con i professionisti dell'impianto.",
    description:
      "Forniamo assistenza e supporto operativo durante la posa di impianti idraulici ed elettrici, collaborando con i tecnici abilitati. Il nostro ruolo è facilitare le lavorazioni edili complementari, garantendo continuità e coordinamento sul cantiere.",
    bullets: [
      'Assistenza durante la posa di impianti idraulici',
      'Supporto operativo per impianti elettrici',
      'Coordinamento con tecnici specializzati abilitati',
      'Opere murarie di contorno (traccia, chiusure)',
    ],
    image: 'images/srv6.jpg',
    alt: 'Collettore idraulico con tubazioni durante la posa degli impianti',
  },
  {
    slug: 'cartongesso',
    number: '07',
    title: 'Abbassamenti in cartongesso',
    nav: 'Cartongesso',
    icon: 'panel',
    short:
      'Abbassamenti in cartongesso per controsoffitti, nicchie e pareti, con finitura impeccabile.',
    description:
      "Realizziamo abbassamenti e soffitti in cartongesso per migliorare l'estetica e l'isolamento degli ambienti. Progettiamo strutture su misura integrate con illuminazione, acustica e impianti.",
    bullets: [
      'Abbassamenti di soffitti in cartongesso',
      'Controsoffitti e finiture su misura',
      'Integrazione con illuminazione e impianti',
      'Finiture, stuccatura e tinteggiatura delle strutture',
    ],
    image: 'images/srv7.jpg',
    alt: 'Controsoffitto in cartongesso con illuminazione LED integrata',
  },
];
