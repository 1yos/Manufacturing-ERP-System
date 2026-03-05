import { User, Material, Product, ProductionOrder, Supplier, PurchaseOrder, Customer, SalesOrder, Notification, AuditLog, MaterialStatus } from '@prisma/client'

// Re-export Prisma types
export type { User, Material, Product, ProductionOrder, Supplier, PurchaseOrder, Customer, SalesOrder, Notification, AuditLog, MaterialStatus }

// Common API Response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

// Form types
export interface LoginForm {
  email: string
  password: string
}

export interface CreateUserForm {
  name: string
  email: string
  role: User['role']
  department?: string
}

export interface CreateMaterialForm {
  name: string
  description?: string
  sku: string
  category: string
  unit: string
  minStock: number
  maxStock?: number
  unitCost: number
  warehouse?: string
}

export interface CreateProductForm {
  name: string
  description?: string
  sku: string
  category: string
  unitPrice: number
}

export interface CreateProductionOrderForm {
  productId: string
  quantity: number
  priority: number
  deadline?: Date
  notes?: string
  materials: Array<{
    materialId: string
    requiredQty: number
  }>
}

export interface CreateSupplierForm {
  name: string
  email?: string
  phone?: string
  address?: string
  contactPerson?: string
  paymentTerms?: string
}

export interface CreatePurchaseOrderForm {
  supplierId: string
  items: Array<{
    materialId: string
    quantity: number
    unitPrice: number
  }>
  expectedDate?: Date
  notes?: string
}

export interface CreateCustomerForm {
  name: string
  email?: string
  phone?: string
  company?: string
  address?: string
  creditLimit?: number
}

export interface CreateSalesOrderForm {
  customerId: string
  items: Array<{
    productId: string
    quantity: number
    unitPrice: number
    discount?: number
  }>
  notes?: string
}

// Dashboard types
export interface DashboardStats {
  totalRevenue: number
  totalOrders: number
  inventoryValue: number
  productionOutput: number
}

export interface ChartData {
  name: string
  value: number
  date?: string
}

// Filter types
export interface DateRange {
  from: Date
  to: Date
}

export interface TableFilters {
  search?: string
  status?: string
  dateRange?: DateRange
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

// Navigation types
export interface NavItem {
  name: string
  href: string
  icon: string
  badge?: number
  children?: NavItem[]
}

// Role-based permissions
export interface Permission {
  resource: string
  actions: string[]
}

export type Permissions = Record<User['role'], Permission[]>