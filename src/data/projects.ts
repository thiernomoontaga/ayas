export type ProjectItem = {
  id: string;
  title: string;
  client: string;
  category: string;
  year: string;
  summary: string;
  tags: string[];
  status: 'draft' | 'placeholder';
  isPlaceholder?: boolean;
  imgUrl: string;
};

export const projects: ProjectItem[] = [
  {
    id: 'sodipas',
    title: 'Programme de transformation numérique',
    client: 'SODIPAS',
    category: 'Conseil',
    year: '2025',
    summary: 'Contenu à valider avec le client. Structure prête à accueillir les informations réelles.',
    tags: ['Transformation', 'Architecture', 'À valider'],
    status: 'placeholder',
    isPlaceholder: true,
    imgUrl: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/gen_3586afcc64_b6af6b44a26acc1b.png',
  },
  {
    id: 'docsen',
    title: 'Digitisation des processus métier',
    client: 'DOCSEN',
    category: 'Product',
    year: '2025',
    summary: 'Données à confirmer. Ce cas est présenté comme une structure éditoriale temporaire.',
    tags: ['Product', 'Workflow', 'À valider'],
    status: 'placeholder',
    isPlaceholder: true,
    imgUrl: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/gen_c8bd5d8908_16d2ca84ef16c7e0.png',
  },
  {
    id: 'zaid',
    title: 'Plateforme de formation et d’apprentissage',
    client: 'ZAID ACADEMY',
    category: 'EdTech',
    year: '2025',
    summary: 'Projet de référence à détailler avec les équipes internes. Données de démonstration uniquement.',
    tags: ['EdTech', 'LMS', 'À valider'],
    status: 'placeholder',
    isPlaceholder: true,
    imgUrl: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/gen_9bbe41697d_793755e37334e9c7.png',
  },
];
