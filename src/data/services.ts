export type ServiceItem = {
  id: string;
  label: string;
  shortLabel: string;
  headline: string;
  tagline: string;
  description: string;
  deliverables: string[];
  benefits: string[];
  collaborationModels: string[];
  clients: string[];
  imgUrl: string;
};

export const services: ServiceItem[] = [
  {
    id: 'consulting',
    label: 'Consulting & prestations',
    shortLabel: 'Consulting',
    headline: 'Conseil digital et architecture',
    tagline: 'Rigueur et clarté pour des décisions technologiques solides',
    description:
      'Nous accompagnons les entreprises dans l’audit de leurs systèmes, le cadrage de leurs besoins et la définition d’une architecture robuste, sécurisée et évolutive.',
    deliverables: ['Audit technique', 'Cadrage fonctionnel', 'Architecture cible', 'Cybersécurité', 'Conformité', 'Accompagnement stratégique'],
    benefits: ['Objectifs alignés', 'Réduction des risques', 'Roadmap claire', 'Décisions fondées'],
    collaborationModels: ['Mission ponctuelle', 'Conseil stratégique', 'Atelier de cadrage'],
    clients: ['Dirigeants', 'DSI', 'Product teams'],
    imgUrl: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/gen_60d3d18d96_1f9baf49e387b20f.png',
  },
  {
    id: 'development',
    label: 'Développement & régie',
    shortLabel: 'Development',
    headline: 'Applications web, mobiles et plateformes cloud',
    tagline: 'Des solutions fiables, maintenables et prêtes à évoluer',
    description:
      'Nous concevons des solutions web et mobile, des API et des microservices, puis assurons leur maintenance et leur modernisation au quotidien.',
    deliverables: ['Applications web', 'Applications mobiles', 'API & microservices', 'Solutions cloud', 'Maintenance', 'Modernisation'],
    benefits: ['Déploiement rapide', 'Maintenance fiable', 'Évolutivité', 'Qualité continue'],
    collaborationModels: ['Projet au forfait', 'Régie', 'Équipe dédiée'],
    clients: ['PME', 'Startups', 'Équipes produit'],
    imgUrl: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/gen_604ca679a3_0cb5fa62b9cc5396.png',
  },
  {
    id: 'teams',
    label: 'Équipes augmentées',
    shortLabel: 'Teams',
    headline: 'Renfort technique et squads dédiées',
    tagline: 'Un levier de productivité sans alourdir votre structure',
    description:
      'Nous mettons à disposition des profils qualifiés pour renforcer vos équipes, accélérer la livraison ou prendre en charge des chantiers métiers complets.',
    deliverables: ['Profils qualifiés', 'Renfort ponctuel', 'Squads dédiées', 'Accompagnement long terme'],
    benefits: ['Livraison plus rapide', 'Coût maîtrisé', 'Flexibilité', 'Transfert de compétences'],
    collaborationModels: ['Mission ponctuelle', 'Équipe dédiée', 'Régie'],
    clients: ['Équipes techniques', 'Produit', 'DSI'],
    imgUrl: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/gen_1736ce63ca_b0e8136fd78c87fe.png',
  },
  {
    id: 'innovation',
    label: 'Innovation & SaaS',
    shortLabel: 'Innovation',
    headline: 'Produits innovants et services SaaS',
    tagline: 'Transformer des idées en plateformes concrètes et prêtes à être utilisées',
    description:
      'Nous explorons des usages innovants autour de la facturation, de l’e-commerce cloud, de l’EdTech, des tableaux de bord et des infrastructures cloud.',
    deliverables: ['Concepts & cadrage', 'Architecture produit', 'Expérimentation', 'MVP', 'Évolution produit'],
    benefits: ['Itération rapide', 'Valeur métier', 'Écosystème prêt', 'Scalabilité'],
    collaborationModels: ['Atelier d’innovation', 'Équipe dédiée', 'Projet au forfait'],
    clients: ['Startups', 'PME', 'Organisations en transformation'],
    imgUrl: 'https://storage.googleapis.com/uxpilot-auth.appspot.com/gen_1ac8c955e5_ea3b49c496d5a410.png',
  },
];
