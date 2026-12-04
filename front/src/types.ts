import type { FormEvent } from 'react';

export type Theme = 'dark' | 'light';

export type SectorId =
  | 'agricultura'
  | 'ambiente'
  | 'cidades'
  | 'energia'
  | 'pescas'
  | 'conectividade'
  | 'educacao'
  | 'seguranca';

export type ProductType = 'Dados' | 'Software' | 'Conectividade' | 'Sensor';

export type PlatformHealth = 'ok' | 'degraded' | 'offline';

export type PurchaseStatus = 'pending_confirmation' | 'active' | 'refused' | 'failed' | 'cancelled' | 'revoked';

export type RatingDistribution = [number, number, number, number, number];

export interface Province {
  id: number;
  name: string;
  code: string;
  row: number;
  column: number;
}

export interface Platform {
  slug: string;
  name: string;
  health: PlatformHealth;
}

export interface Partner {
  name: string;
  status: 'live' | 'soon';
}

export interface HeroStat {
  id: string;
  label: string;
  value: number;
  decimals?: number;
  suffix?: string;
}

export interface AccountSummary {
  holderName: string;
  provinceId: number;
  provinceName: string;
  municipality: string;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  summary: string;
  sector: SectorId;
  type: ProductType;
  platformSlug: string;
  platformName: string;
  priceCents: number;
  featured: boolean;
  isNew: boolean;
  ratingAverage: number | null;
  ratingCount: number;
  provinceIds: number[];
}

export interface Review {
  id: number;
  author: string;
  score: number;
  comment: string;
  date: string;
  isExample: boolean;
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface ProductDetail extends Product {
  description: string;
  includes: string[];
  specs: SpecRow[];
  ratingDistribution: RatingDistribution;
  reviews: Review[];
}

export interface BuyOrder {
  productId: number;
  quantity: number;
}

export interface Purchase {
  id: number;
  productId: number;
  productName: string;
  platformName: string;
  status: PurchaseStatus;
  quantity: number;
  totalCents: number;
  createdAt: string;
  note: string | null;
  activationCode: string | null;
  accessUrl: string | null;
  activatedAt: string | null;
}

export interface KpiMetric {
  id: string;
  label: string;
  value: number;
  format: 'number' | 'currency';
  series: number[];
}

export interface ManagedProduct {
  id: number;
  name: string;
  sector: SectorId;
  priceCents: number;
  salesMonth: number;
  featured: boolean;
  withdrawn: boolean;
}

export interface SectorSales {
  sector: SectorId;
  value: number;
}

export interface LoginErrors {
  email?: string;
  password?: string;
}

export interface CatalogIndexProps {
  products: Product[];
  popular: Product[];
  sectors: SectorId[];
  types: ProductType[];
  provinces: Province[];
  partners: Partner[];
  stats: HeroStat[];
  searchPlaceholders: string[];
  account: AccountSummary | null;
  onOpenProduct: (slug: string) => void;
}

export interface CatalogShowProps {
  product: ProductDetail;
  provinces: Province[];
  account: AccountSummary | null;
  sectorPeers: Product[];
  boughtTogether: Product[];
  onBuy: (order: BuyOrder) => void;
  onNotifyWhenCovered: (productId: number) => void;
}

export interface PurchasesIndexProps {
  purchases: Purchase[];
  onCancel: (purchaseId: number) => void;
}

export interface PurchaseAccessProps {
  purchase: Purchase;
  accountName: string;
}

export interface ManageDashboardProps {
  kpis: KpiMetric[];
  platforms: Platform[];
  products: ManagedProduct[];
  salesBySector: SectorSales[];
  onToggleFeatured: (productId: number, featured: boolean) => void;
  onWithdraw: (productId: number) => void;
  onRestore: (productId: number) => void;
}

export interface LoginProps {
  action: string;
  tagline: string;
  registerHref: string;
  recoverHref: string;
  errors?: LoginErrors;
  processing?: boolean;
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
}

export interface RegisterProps {
  action: string;
  provinces: Province[];
  municipalities: Record<number, string[]>;
  onSubmit?: (event: FormEvent<HTMLFormElement>) => void;
}
