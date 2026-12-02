import type { StationId } from '../types/portfolio';

export interface StationMeta {
  id: StationId;
  index: string;
  label: string;
}

export const STATIONS: StationMeta[] = [
  { id: 'hero', index: '00', label: 'Overview' },
  { id: 'works', index: '01', label: 'Projects' },
  { id: 'about', index: '02', label: 'About' },
  { id: 'contact', index: '03', label: 'Contact' },
];
