import type { StationId } from '../types/portfolio';

export interface StationMeta {
  id: StationId;
  index: string;
  label: string;
  shortLabel: string;
}

export const STATIONS: StationMeta[] = [
  { id: 'hero', index: '00', label: 'Overview', shortLabel: 'Home' },
  { id: 'works', index: '01', label: 'Studies', shortLabel: 'Studies' },
  { id: 'about', index: '02', label: 'About', shortLabel: 'About' },
  { id: 'contact', index: '03', label: 'Contact', shortLabel: 'Contact' },
];
