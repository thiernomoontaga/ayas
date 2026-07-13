export type TeamMember = {
  name: string;
  role: string;
  summary: string;
  linkedin?: string;
  status: 'draft' | 'placeholder';
  isPlaceholder?: boolean;
};

export const teamMembers: TeamMember[] = [
  {
    name: 'Ibrahima DIALLO',
    role: 'Co-fondateur',
    summary: 'Profil à compléter. Le rôle et la biographie seront précisés ultérieurement.',
    status: 'placeholder',
    isPlaceholder: true,
  },
  {
    name: 'Thierno Segnane',
    role: 'Co-fondateur',
    summary: 'Profil à compléter. Le rôle et la biographie seront précisés ultérieurement.',
    status: 'placeholder',
    isPlaceholder: true,
  },
];
