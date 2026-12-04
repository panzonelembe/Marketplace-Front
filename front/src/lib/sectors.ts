import {
  Building2,
  Fish,
  GraduationCap,
  Leaf,
  ShieldCheck,
  Wheat,
  Wifi,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { SectorId } from '../types';

interface SectorStyle {
  label: string;
  icon: LucideIcon;
  color: string;
}

export const SECTORS: Record<SectorId, SectorStyle> = {
  agricultura: { label: 'Agricultura', icon: Wheat, color: '#22C55E' },
  ambiente: { label: 'Ambiente', icon: Leaf, color: '#29B6E0' },
  cidades: { label: 'Cidades', icon: Building2, color: '#A78BFA' },
  energia: { label: 'Energia', icon: Zap, color: '#FFB020' },
  pescas: { label: 'Pescas', icon: Fish, color: '#7ADBF5' },
  conectividade: { label: 'Conectividade', icon: Wifi, color: '#6C5CE7' },
  educacao: { label: 'Educação', icon: GraduationCap, color: '#FFD166' },
  seguranca: { label: 'Segurança', icon: ShieldCheck, color: '#4F7CFF' },
};

export const SECTOR_ORDER = Object.keys(SECTORS) as SectorId[];
