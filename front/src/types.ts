export type Role = 'owner' | 'member' | 'staff';
export type AccountType = 'company' | 'organization' | 'person';
export type PurchaseStatus = 'pending_confirmation' | 'active' | 'failed' | 'refused' | 'cancelled';
export type RefusalCode = 'OUT_OF_COVERAGE' | 'UNPUBLISHED' | 'PRICE_CHANGED' | 'OUT_OF_STOCK' | 'INVALID_PAYLOAD';

export interface Province {
  id: number;
  name: string;
}

export interface CategoryOption {
  name: string;
  slug: string;
}

export interface PlatformRef {
  name: string;
  slug: string;
}

export interface AuthAccount {
  id: number;
  name: string;
  type: AccountType;
  province_id: number | null;
}

export interface AuthUser {
  id: number;
  name: string;
  role: Role;
  account: AuthAccount | null;
}

export interface Flash {
  message: string | null;
  error: string | null;
}

export type SharedProps = {
  auth: AuthUser | null;
  flash: Flash;
};

export interface Paginated<T> {
  data: T[];
  current_page: number;
  last_page: number;
  total: number;
  prev_page_url: string | null;
  next_page_url: string | null;
}

export interface ProductItem {
  id: number;
  slug: string;
  name: string;
  summary: string;
  sector: string;
  type: string;
  price: number;
  currency: string;
  stale: boolean;
  cover_path: string | null;
  rating_avg: number | null;
  rating_count: number;
  platform: PlatformRef;
}

export interface ProductCoverage {
  province_id: number;
  province_name: string;
}

export interface ProductDetail extends ProductItem {
  description: string;
  coverages: ProductCoverage[];
}

export interface Suggestion extends ProductItem {
  reason: string;
}

export interface Rating {
  id: number;
  score: number;
  comment: string | null;
  created_at: string;
  account?: { name: string } | null;
}

export type CatalogFilters = {
  q?: string;
  sector?: string;
  tipo?: string;
  avaliacao?: string;
  provincia?: string;
};

export interface CatalogIndexProps {
  products: Paginated<ProductItem>;
  sectors: CategoryOption[];
  types: CategoryOption[];
  provinces: Province[];
  filters: CatalogFilters;
  hasPurchases: boolean;
}

export interface CatalogShowProps {
  product: ProductDetail;
  covered: boolean | null;
  suggestions: Suggestion[];
  ratings: Rating[];
}

export interface CheckoutShowProps {
  product: ProductDetail;
  covered: boolean;
}

export interface PurchaseGrant {
  reference: string;
}

export interface PurchaseEvent {
  id: number;
  label: string;
  created_at: string;
}

export interface Purchase {
  id: number;
  status: PurchaseStatus;
  quantity: number;
  total: number;
  currency: string;
  failure_reason: string | null;
  created_at: string;
  product_id: number;
  product: Pick<ProductItem, 'id' | 'slug' | 'name' | 'cover_path'>;
  platform: PlatformRef;
  grant: PurchaseGrant | null;
  events: PurchaseEvent[];
}

export interface PurchasesIndexProps {
  purchases: Paginated<Purchase>;
}

export interface PurchaseShowProps {
  purchase: Purchase;
  product: ProductItem;
}

export interface PurchaseAccessProps {
  purchase: Purchase;
}

export interface AccountUser {
  id: number;
  name: string;
  email: string;
  role: Role;
}

export interface AccountDetail {
  id: number;
  name: string;
  type: AccountType;
  province_id: number | null;
  province: Province | null;
  users: AccountUser[];
}

export interface AccountEditProps {
  account: AccountDetail;
  provinces: Province[];
}

export interface StaffTotals {
  sales_month: number;
  revenue_month: number;
  pending: number;
  failed: number;
  clients: number;
}

export interface ManagedProduct {
  id: number;
  name: string;
  slug: string;
  sector: string;
  price: number;
  currency: string;
  sales_month: number;
  featured: boolean;
  withdrawn: boolean;
}

export interface ManageDashboardProps {
  totals: StaffTotals;
  products: Paginated<ManagedProduct>;
}

export interface RegisterPageProps {
  provinces: Province[];
}

export interface RegisterForm {
  account_type: AccountType;
  account_name: string;
  name: string;
  email: string;
  province_id: string;
  password: string;
  password_confirmation: string;
}
