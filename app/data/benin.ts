/**
 * Matière historique du site : Bénin (ex-Dahomey), 1600 → 2026.
 * Toutes les données proviennent de la synthèse fournie.
 */

export type Chapter = {
  id: string
  no: string
  title: string
  period: string
}

export const chapters: Chapter[] = [
  { id: 'ouverture', no: '00', title: 'Ouverture', period: '1960-2026' },
  { id: 'royaume', no: '01', title: 'Le royaume du Danxomè', period: '1600-1900' },
  { id: 'independance', no: '02', title: 'La marche vers 1960', period: '1944-1960' },
  { id: 'instabilite', no: '03', title: 'L’enfant malade de l’Afrique', period: '1960-1972' },
  { id: 'revolution', no: '04', title: 'La révolution', period: '1972-1990' },
  { id: 'conference', no: '05', title: 'La Conférence nationale', period: 'Février 1990' },
  { id: 'alternances', no: '06', title: 'Les alternances', period: '1991-2026' },
  { id: 'galerie', no: '07', title: 'Les chefs d’État', period: '19 mandats' },
  { id: 'aujourdhui', no: '08', title: 'Aujourd’hui', period: '2026' }
]

/* --------------------------------------------------------------------------
   Chapitre 01 : le royaume du Danxomè
   -------------------------------------------------------------------------- */

export const kingdomFacts = [
  { value: '1727', label: 'Prise du port de Ouidah', note: 'Le royaume devient un centre majeur de la traite transatlantique.' },
  { value: '1892', label: 'Abomey tombe le 17 novembre', note: 'Béhanzin fait incendier sa capitale avant de fuir.' },
  { value: '1894', label: 'Reddition de Béhanzin, 15 janvier', note: 'Exil en Martinique puis en Algérie, où il meurt en 1906.' },
  { value: '1900', label: 'Administration directe, 12 février', note: 'Le territoire prend officiellement le nom de « Dahomey ».' }
]

export const cities = [
  { name: 'Kandi', x: 69.7, y: 34.8 },
  { name: 'Natitingou', x: 21.3, y: 55.9 },
  { name: 'Parakou', x: 60.3, y: 80.3 },
  { name: 'Abomey', x: 40.3, y: 135.2 },
  { name: 'Ouidah', x: 43.1, y: 156 },
  { name: 'Cotonou', x: 53.8, y: 155.7 },
  { name: 'Porto-Novo', x: 60.3, y: 152.4 }
]

/** Silhouette simplifiée du territoire, viewBox 0 0 100 160. */
export const beninOutline =
  'M28.8 159 L64.1 155.7 L65.3 142.2 L64.1 116.8 L71.9 101.6 L65.6 87.6 L76.6 85.1 ' +
  'L90.6 62.2 L98.4 48.3 L90.6 34.3 L87.5 15.2 L92.2 7.6 L68.8 2.5 L53.1 3.8 ' +
  'L40.6 12.7 L21.9 26.7 L7.8 38.1 L9.4 50.8 L20.3 68.6 L28.8 87.6 L28.8 114.3 ' +
  'L28.1 129.5 L33.8 142.2 Z'

/* --------------------------------------------------------------------------
   Chapitre 02 : la marche vers l'indépendance
   -------------------------------------------------------------------------- */

export const roadToIndependence = [
  {
    date: '23 juin 1956',
    title: 'Loi-cadre Defferre',
    text: 'La loi n° 56-619 transfère des pouvoirs de Paris aux assemblées territoriales élues, instaure le suffrage universel et supprime le double collège électoral.'
  },
  {
    date: '28 septembre 1958',
    title: 'Référendum constitutionnel',
    text: 'Le « oui » à la Communauté française l’emporte à 97,84 % : 418 963 voix contre 9 246, pour une participation de 55,65 %.'
  },
  {
    date: '4 décembre 1958',
    title: 'République du Dahomey',
    text: 'État membre de la Communauté. Sourou-Migan Apithy dirige le gouvernement provisoire ; une première Constitution est promulguée le 15 février 1959.'
  },
  {
    date: '11 juillet 1960',
    title: 'Accords de transfert',
    text: 'Signés à Paris par Michel Debré côté français et Hubert Maga côté dahoméen. La fonction de chef de l’État est établie le 28 juillet.'
  },
  {
    date: '1ᵉʳ août 1960',
    title: 'L’indépendance',
    text: 'Hubert Maga la proclame à Porto-Novo, au palais des gouverneurs, en agbada, au son de 101 coups de canon, devant les chefs d’État de l’Entente.'
  },
  {
    date: '11 décembre 1960',
    title: 'Premier président élu',
    text: 'Après la Constitution du 26 novembre, Maga remporte les élections générales et devient le premier président de la République.'
  }
]

export const nameChanges = [
  {
    year: '1960',
    name: 'République du Dahomey',
    note: 'Toponymie héritée d’une campagne militaire : le seul exemple connu en Afrique, note l’historien Robert Cornevin.',
    swatch: ['#008751', '#fcd116', '#e8112d']
  },
  {
    year: '1975',
    name: 'République populaire du Bénin',
    note: 'Le 30 novembre, en référence à l’ancien royaume du Bénin. Drapeau vert frappé d’une étoile rouge.',
    swatch: ['#008751', '#e8112d', '#008751']
  },
  {
    year: '1990',
    name: 'République du Bénin',
    note: 'Le 1ᵉʳ mars, après la Conférence nationale. Nouvelle Constitution promulguée le 11 décembre 1990.',
    swatch: ['#008751', '#fcd116', '#e8112d']
  }
]

/* --------------------------------------------------------------------------
   Chapitre 03 : l'instabilité (défilement horizontal)
   -------------------------------------------------------------------------- */

export const poles = [
  { name: 'Hubert Maga', zone: 'Nord', people: 'Bariba', city: 'Parakou · Natitingou', tone: 'green' },
  { name: 'Sourou-Migan Apithy', zone: 'Sud-est', people: 'Yoruba · Goun', city: 'Porto-Novo', tone: 'yellow' },
  { name: 'Justin Ahomadégbé', zone: 'Centre-sud', people: 'Fon', city: 'Abomey', tone: 'red' }
]

export const coups = [
  {
    date: '28 octobre 1963',
    title: 'Le premier',
    text: 'Le colonel Christophe Soglo, conseiller militaire de Maga, renverse le président « pour éviter la guerre civile », dissout l’Assemblée et rend le pouvoir aux civils trois mois plus tard.'
  },
  {
    date: '29 novembre 1965',
    title: 'La démission forcée',
    text: 'Le conflit d’attributions entre le président Apithy et son vice-président Ahomadégbé conduit le général Soglo à les contraindre tous deux à la démission.'
  },
  {
    date: '22 décembre 1965',
    title: 'L’intérim déposé',
    text: 'Tahirou Congacou, président de l’Assemblée nationale chargé d’organiser une présidentielle, est déposé par le général Soglo, qui reprend le pouvoir.'
  },
  {
    date: '17 décembre 1967',
    title: 'Les Jeunes cadres',
    text: 'Un groupe de jeunes officiers mené par le commandant Maurice Kouandété renverse Soglo. Comité révolutionnaire de quatre jours, puis Alphonse Alley est installé.'
  },
  {
    date: '17 juillet 1968',
    title: 'La passation contrainte',
    text: 'Après l’annulation de la présidentielle de mai (boycottée, moins de 25 % de participation), Alley doit céder le pouvoir à Émile Derlin Zinsou.'
  },
  {
    date: '10 décembre 1969',
    title: 'Trois jours de pouvoir',
    text: 'Le colonel Kouandété renverse Zinsou et ne dirige que trois jours avant de céder la place à un Directoire militaire présidé par Paul-Émile de Souza.'
  },
  {
    date: '7 mai 1970',
    title: 'Le monstre à trois têtes',
    text: 'Le Conseil présidentiel installe une présidence tournante entre Maga, Ahomadégbé et Apithy, tous les deux ans. La seule passation pacifique de la période, en mai 1972.'
  },
  {
    date: '26 octobre 1972',
    title: 'Le dernier',
    text: 'Le commandant Mathieu Kérékou renverse Ahomadégbé. Les trois membres du triumvirat resteront en résidence surveillée jusqu’en 1981. La série s’arrête pour dix-huit ans.'
  }
]

/* --------------------------------------------------------------------------
   Chapitre 04 : la révolution
   -------------------------------------------------------------------------- */

export const revolutionPhases = [
  { range: '1972-1974', label: 'Phase nationaliste', text: 'Discours-programme du 30 novembre 1972 : « politique nouvelle d’indépendance nationale ».' },
  { range: '1974-1982', label: 'Phase socialiste', text: 'Marxisme-léninisme proclamé à Abomey le 30 novembre 1974 ; parti unique (PRPB) et nationalisations en 1975.' },
  { range: '1982-1990', label: 'Phase d’ouverture', text: 'Glissement progressif vers le libéralisme économique, avant la crise sociale de la fin des années 1980.' }
]

/* --------------------------------------------------------------------------
   Chapitre 06 : les alternances
   -------------------------------------------------------------------------- */

export const alternances = [
  {
    years: '1991-1996',
    name: 'Nicéphore Soglo',
    headline: '67,73 %',
    text: 'Premier ministre du gouvernement de transition issu de la Conférence nationale, il est élu président le 24 mars 1991 face à Mathieu Kérékou, puis battu par ce dernier au scrutin de 1996.'
  },
  {
    years: '1996-2006',
    name: 'Mathieu Kérékou',
    headline: 'Démocratie apaisée',
    text: 'Revenu au pouvoir par les urnes en 1996, réélu en 2001. La Constitution lui fermant un nouveau mandat, par la limite d’âge comme par celle des deux mandats, il quitte la présidence en avril 2006.'
  },
  {
    years: '2006-2016',
    name: 'Thomas Boni Yayi',
    headline: '53,8 %',
    text: 'Candidat sans étiquette élu en 2006, réélu au premier tour en 2011. Il préside l’Union africaine en 2012-2013 et achève son second mandat en avril 2016.'
  },
  {
    years: '2016-2026',
    name: 'Patrice Talon',
    headline: 'La rupture',
    text: 'Élu en 2016, réélu en 2021. Le pays figure parmi les premiers producteurs de coton du continent et place en 2021 un emprunt obligataire adossé aux Objectifs de développement durable. Une révision constitutionnelle adoptée en novembre 2025 porte le mandat présidentiel de cinq à sept ans.'
  }
]

/* --------------------------------------------------------------------------
   Chapitre 07 : la galerie des chefs d'État
   -------------------------------------------------------------------------- */

export type Leader = {
  no: string
  name: string
  /** Monogramme de la plaque, écrit à la main, les règles automatiques se trompent
   *  sur les noms composés (Sourou-Migan Apithy, Paul-Émile de Souza…). */
  initials: string
  period: string
  span: string
  kind: string
  tone: 'green' | 'yellow' | 'red' | 'ink'
  note: string
  /** Portrait dans /public/images. Choisi en fonction de la date du mandat quand
   *  plusieurs clichés existent (Kérékou en uniforme pour 1972, âgé pour 1996).
   *  Sans portrait, la fiche retombe sur la plaque au monogramme. */
  photo?: string
}

export const leaders: Leader[] = [
  {
    no: '01',
    name: 'Hubert Maga',
    initials: 'HM',
    period: 'du 1ᵉʳ août 1960 au 28 octobre 1963',
    span: '1960',
    kind: 'Premier président',
    tone: 'green',
    note: 'Né à Parakou en 1916, instituteur, figure bariba du Nord. Proclame l’indépendance, lance un plan quadriennal en 1961, tombe sous le premier coup d’État.',
    photo: '/images/Hubertmaga.jpg'
  },
  {
    no: '02',
    name: 'Christophe Soglo',
    initials: 'CS',
    period: 'du 28 octobre 1963 au 25 janvier 1964',
    span: '1963',
    kind: 'Gouvernement provisoire',
    tone: 'ink',
    note: 'Militaire de carrière de l’armée française (Maroc, Corse, Elbe, Indochine), puis chef d’état-major de Maga. Prend le pouvoir puis le rend aux civils.',
    photo: '/images/nicephoresoglo.jpg'
  },
  {
    no: '03',
    name: 'Sourou-Migan Apithy',
    initials: 'SA',
    period: 'du 25 janvier 1964 au 27 novembre 1965',
    span: '1964',
    kind: 'Deuxième président',
    tone: 'yellow',
    note: 'Expert-comptable formé à Bordeaux, porte-voix des Yoruba et des Goun de Porto-Novo. Renversé par le conflit avec son vice-président Ahomadégbé.',
    photo: '/images/APITHY.jpg'
  },
  {
    no: '04',
    name: 'Tahirou Congacou',
    initials: 'TC',
    period: 'du 29 novembre au 22 décembre 1965',
    span: '1965',
    kind: 'Intérim constitutionnel',
    tone: 'ink',
    note: 'Président de l’Assemblée nationale, chargé d’organiser une présidentielle. Déposé au bout de trois semaines par le général Soglo.',
    photo: '/images/Tahirou Congacou.jpg'
  },
  {
    no: '05',
    name: 'Christophe Soglo',
    initials: 'CS',
    period: 'du 22 décembre 1965 au 17 décembre 1967',
    span: '1965',
    kind: 'Chef de l’État',
    tone: 'ink',
    note: 'Second passage au pouvoir, avec un Comité de rénovation nationale. Renversé par les « Jeunes cadres de l’Armée ».',
    photo: '/images/nicephoresoglo.jpg'
  },
  {
    no: '06',
    name: 'Jean-Baptiste Hachème',
    initials: 'JH',
    period: 'du 19 au 20 décembre 1967',
    span: '1967',
    kind: 'Comité révolutionnaire',
    tone: 'red',
    note: 'Premier des deux intérims de vingt-quatre heures qui suivent la chute de Christophe Soglo, à la tête du Comité révolutionnaire.',
    photo: '/images/Jean-Baptiste Hachème.jpg'
  },
  {
    no: '07',
    name: 'Maurice Kouandété',
    initials: 'MK',
    period: 'du 20 au 21 décembre 1967',
    span: '1967',
    kind: 'Comité révolutionnaire',
    tone: 'ink',
    note: 'Commandant à l’origine du coup d’État des « Jeunes cadres de l’Armée ». Vingt-quatre heures au pouvoir, avant la remise du commandement à Alphonse Alley.',
    photo: '/images/Maurice Kouandété.jpg'
  },
  {
    no: '08',
    name: 'Alphonse Alley',
    initials: 'AA',
    period: 'du 21 décembre 1967 au 17 juillet 1968',
    span: '1967',
    kind: 'Chef de l’État',
    tone: 'green',
    note: 'Chef d’état-major né à Bassila. Supervise une Constitution et une présidentielle annulée pour boycott, puis cède la place à Zinsou.',
    photo: '/images/Alphonse Alley.jpg'
  },
  {
    no: '09',
    name: 'Émile Derlin Zinsou',
    initials: 'EZ',
    period: 'du 17 juillet 1968 au 10 décembre 1969',
    span: '1968',
    kind: 'Président',
    tone: 'yellow',
    note: 'Médecin formé à Dakar, ancien ministre des Affaires étrangères. Mandat ratifié par référendum, politique de rigueur budgétaire, renversé par Kouandété.',
    photo: '/images/emile derlin zinsou.jpg'
  },
  {
    no: '10',
    name: 'Maurice Kouandété',
    initials: 'MK',
    period: 'du 10 au 13 décembre 1969',
    span: '1969',
    kind: 'Chef de l’État',
    tone: 'red',
    note: 'Trois jours au sommet après avoir renversé Zinsou, avant de céder le pouvoir au directoire militaire.',
    photo: '/images/Maurice Kouandété.jpg'
  },
  {
    no: '11',
    name: 'Paul-Émile de Souza',
    initials: 'PS',
    period: 'du 13 décembre 1969 au 7 mai 1970',
    span: '1969',
    kind: 'Directoire militaire',
    tone: 'ink',
    note: 'Dirige le Directoire militaire pendant cinq mois, puis passe la main au Conseil présidentiel.',
    photo: '/images/paul emile desouza.png'
  },
  {
    no: '12',
    name: 'Conseil présidentiel',
    initials: 'CP',
    period: 'du 7 mai 1970 au 26 octobre 1972',
    span: '1970',
    kind: 'Maga · Ahomadégbé · Apithy',
    tone: 'yellow',
    note: 'Présidence tournante tous les deux ans entre les trois pôles régionaux, « le monstre à trois têtes ». Maga y crée l’Université du Dahomey.'
  },
  {
    no: '13',
    name: 'Justin Ahomadégbé-Tomêtin',
    initials: 'JA',
    period: 'du 7 mai au 26 octobre 1972',
    span: '1972',
    kind: 'Président du Conseil',
    tone: 'red',
    note: 'Descendant direct des rois d’Abomey, chirurgien-dentiste, maire d’Abomey en 1956. Dernier renversé de la série.',
    photo: '/images/ahomadegbe.png'
  },
  {
    no: '14',
    name: 'Mathieu Kérékou',
    initials: 'MK',
    period: 'du 26 octobre 1972 au 4 avril 1991',
    span: '1972',
    kind: 'Ère révolutionnaire',
    tone: 'green',
    note: 'Surnommé « le Caméléon ». Marxisme-léninisme en 1974, parti unique et République populaire en 1975, opération Crevette déjouée en 1977, puis la Conférence nationale.',
    photo: '/images/kerokou plus jeune.png'
  },
  {
    no: '15',
    name: 'Nicéphore Soglo',
    initials: 'NS',
    period: 'du 4 avril 1991 au 4 avril 1996',
    span: '1991',
    kind: 'Première alternance',
    tone: 'yellow',
    note: 'Économiste passé par le FMI et la Banque mondiale, Premier ministre de la transition puis président. Maire de Cotonou de 2003 à 2015.',
    photo: '/images/nicephore jeune.png'
  },
  {
    no: '16',
    name: 'Mathieu Kérékou',
    initials: 'MK',
    period: 'du 4 avril 1996 au 6 avril 2006',
    span: '1996',
    kind: 'Retour par les urnes',
    tone: 'green',
    note: 'Dix ans de « démocratie apaisée » : respect des institutions, dialogue social, liberté de la presse, et un départ volontaire.',
    photo: '/images/kereokouvieux.png'
  },
  {
    no: '17',
    name: 'Thomas Boni Yayi',
    initials: 'BY',
    period: 'du 6 avril 2006 au 6 avril 2016',
    span: '2006',
    kind: 'Le Changement',
    tone: 'red',
    note: 'Docteur en économie, ancien président de la BOAD. Élu en outsider, réélu au premier tour, président de l’Union africaine en 2012-2013.',
    photo: '/images/yayi boni.jpg'
  },
  {
    no: '18',
    name: 'Patrice Talon',
    initials: 'PT',
    period: 'du 6 avril 2016 au 24 mai 2026',
    span: '2016',
    kind: 'La rupture',
    tone: 'green',
    note: 'Homme d’affaires, « roi du coton ». Deux mandats marqués par des réformes économiques et institutionnelles et un vaste programme de grands travaux.',
    photo: '/images/Benin-Patrice-Talon-President.jpg'
  },
  {
    no: '19',
    name: 'Romuald Wadagni',
    initials: 'RW',
    period: 'Depuis le 24 mai 2026',
    span: '2026',
    kind: 'Président en exercice',
    tone: 'yellow',
    note: 'Expert-comptable né à Lokossa en 1976, ministre de l’Économie et des Finances de 2016 à 2026, élu au premier tour pour un mandat de sept ans.',
    photo: '/images/romulad.jpeg'
  }
]

/* --------------------------------------------------------------------------
   Chapitre 08 : aujourd'hui
   -------------------------------------------------------------------------- */

export const todayStats = [
  { value: 94.05, suffix: ' %', decimals: 2, label: 'des voix au premier tour', note: 'Résultats provisoires de la Cena ; 94,27 % selon la Cour constitutionnelle.' },
  { value: 58.75, suffix: ' %', decimals: 2, label: 'de participation', note: '4 640 354 votants sur 7 897 287 inscrits, selon la Cena.' },
  { value: 7, suffix: ' ans', decimals: 0, label: 'de mandat présidentiel', note: 'Réforme votée le 15 novembre 2025, promulguée le 17 décembre 2025.' }
]

/* --------------------------------------------------------------------------
   Frise transversale
   -------------------------------------------------------------------------- */

export const timeline = [
  { year: '1600', label: 'Fondation du royaume du Danxomè sur le plateau d’Abomey.' },
  { year: '1727', label: 'Conquête du port de Ouidah, entrée dans la traite transatlantique.' },
  { year: '1892', label: 'Prise d’Abomey par le colonel Dodds ; Béhanzin incendie sa capitale.' },
  { year: '1900', label: 'Administration directe française ; le territoire devient le Dahomey.' },
  { year: '1958', label: 'Le « oui » au référendum l’emporte à 97,84 % ; République du Dahomey.' },
  { year: '1960', label: 'Indépendance proclamée le 1ᵉʳ août par Hubert Maga.' },
  { year: '1972', label: 'Coup d’État de Mathieu Kérékou, fin de douze ans d’instabilité.' },
  { year: '1975', label: 'Naissance de la République populaire du Bénin, parti unique.' },
  { year: '1990', label: 'Conférence nationale des forces vives ; retour au pluralisme.' },
  { year: '1991', label: 'Nicéphore Soglo, première alternance par les urnes.' },
  { year: '2006', label: 'Kérékou passe la main à Boni Yayi sans réviser la Constitution.' },
  { year: '2016', label: 'Patrice Talon élu ; programme de « rupture ».' },
  { year: '2026', label: 'Romuald Wadagni investi le 24 mai pour sept ans.' }
]
