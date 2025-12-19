// ============================================
// ENUMS (Shared across frontend and backend)
// ============================================

export enum Role {
  ADMIN = 'ADMIN',
  VENDOR = 'VENDOR',
  CUSTOMER = 'CUSTOMER',
}

export enum OrderStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  PROCESSING = 'PROCESSING',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED',
}

export enum SplitStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  SETTLED = 'SETTLED',
  FAILED = 'FAILED',
}

export enum TransactionStatus {
  PENDING = 'PENDING',
  ESCROW_HOLD = 'ESCROW_HOLD',
  RELEASED = 'RELEASED',
  REFUNDED = 'REFUNDED',
  DISPUTED = 'DISPUTED',
}

// ============================================
// AUTH DTOs
// ============================================

export interface RegisterDto {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface AuthResponseDto {
  accessToken: string;
  user: UserDto;
}

export interface UserDto {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  role: Role;
  createdAt: string;
}

// ============================================
// VENDOR DTOs
// ============================================

export interface CreateVendorDto {
  businessName: string;
  storeSlug: string;
  description?: string;
}

export interface UpdateVendorDto {
  businessName?: string;
  description?: string;
  logo?: string;
  banner?: string;
}

export interface VendorBankDetailsDto {
  settlementBank: string; // Bank code (e.g., "058")
  accountNumber: string;
}

export interface VendorDto {
  id: string;
  businessName: string;
  storeSlug: string;
  description?: string;
  logo?: string;
  banner?: string;
  isVerified: boolean;
  isActive: boolean;
  paystackSubcode?: string;
  createdAt: string;
}

// ============================================
// PRODUCT DTOs
// ============================================

export interface CreateProductDto {
  name: string;
  description: string;
  price: number; // In minor units (kobo/cents)
  comparePrice?: number;
  currency?: string;
  sku?: string;
  stock: number;
  categoryId: string;
  images: string[];
  attributes?: Record<string, unknown>;
}

export interface UpdateProductDto {
  name?: string;
  description?: string;
  price?: number;
  comparePrice?: number;
  stock?: number;
  isActive?: boolean;
  isFeatured?: boolean;
  images?: string[];
  attributes?: Record<string, unknown>;
}

export interface ProductDto {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  comparePrice?: number;
  currency: string;
  sku?: string;
  stock: number;
  isActive: boolean;
  isFeatured: boolean;
  images: string[];
  attributes?: Record<string, unknown>;
  category: CategoryDto;
  vendor: VendorDto;
  createdAt: string;
}

export interface ProductListDto {
  id: string;
  name: string;
  slug: string;
  price: number;
  comparePrice?: number;
  currency: string;
  stock: number;
  images: string[];
  vendor: {
    id: string;
    businessName: string;
    storeSlug: string;
  };
}

// ============================================
// CATEGORY DTOs
// ============================================

export interface CreateCategoryDto {
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentId?: string;
}

export interface CategoryDto {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentId?: string;
}

// ============================================
// ADDRESS DTOs (African Market Specifics)
// ============================================

export interface CreateAddressDto {
  fullName: string;
  phoneNumber: string; // Critical for African delivery
  streetAddress: string;
  landmark?: string; // "Opposite Chicken Republic"
  city: string;
  state: string;
  postalCode?: string; // Optional for some African countries
  countryCode: string; // NG, GH, KE
  digitalAddress?: string; // GhanaPostGPS
  latitude?: number;
  longitude?: number;
  isDefault?: boolean;
}

export interface AddressDto {
  id: string;
  fullName: string;
  phoneNumber: string;
  streetAddress: string;
  landmark?: string;
  city: string;
  state: string;
  postalCode?: string;
  countryCode: string;
  digitalAddress?: string;
  latitude?: number;
  longitude?: number;
  isDefault: boolean;
}

// ============================================
// ORDER DTOs
// ============================================

export interface CreateOrderDto {
  shippingAddressId: string;
  items: OrderItemInputDto[];
}

export interface OrderItemInputDto {
  productId: string;
  quantity: number;
}

export interface OrderDto {
  id: string;
  reference: string;
  totalAmount: number;
  currency: string;
  status: OrderStatus;
  shippingCost: number;
  trackingCode?: string;
  carrier?: string;
  items: OrderItemDto[];
  shippingAddress: AddressDto;
  createdAt: string;
}

export interface OrderItemDto {
  id: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  productName: string;
  productImage?: string;
  productSku?: string;
}

// ============================================
// PAYMENT DTOs (Paystack Integration)
// ============================================

export interface InitializePaymentDto {
  orderId: string;
  email: string;
  callbackUrl: string;
}

export interface PaymentResponseDto {
  authorizationUrl: string;
  accessCode: string;
  reference: string;
}

export interface PaystackWebhookDto {
  event: string;
  data: {
    reference: string;
    amount: number;
    currency: string;
    status: string;
    channel: string;
    paid_at: string;
    customer: {
      email: string;
    };
  };
}

// ============================================
// BANK DTOs (Paystack Vendor Onboarding)
// ============================================

export interface BankDto {
  name: string;
  slug: string;
  code: string;
  country: string;
  currency: string;
}

export interface ResolveAccountDto {
  accountNumber: string;
  bankCode: string;
}

export interface ResolvedAccountDto {
  accountNumber: string;
  accountName: string;
  bankId: number;
}

// ============================================
// PAGINATION DTOs
// ============================================

export interface PaginationDto {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponseDto<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// ============================================
// API RESPONSE DTOs
// ============================================

export interface ApiResponseDto<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
