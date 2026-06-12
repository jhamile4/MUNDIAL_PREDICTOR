export interface Sala {
  id: string;
  name: string;
  code: string;
  members: number;
  maxMembers: number;
  createdBy: string;
}

export const salas: Sala[] = [
  { id: 's1', name: 'Los Cracks del Barrio', code: 'CRACK26', members: 5, maxMembers: 10, createdBy: 'u5' },
  { id: 's2', name: 'Liga Oficina', code: 'OFI2026', members: 8, maxMembers: 10, createdBy: 'u1' },
];