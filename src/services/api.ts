// This is a mock API service for development
// In production, this would be replaced with actual API calls

import { MaterialStatus } from '@prisma/client'

class ApiService {
  // Mock data and methods for development

  // Auth methods
  async login(email: string, password: string) {
    // Mock login - in real app, verify credentials
    const mockUser = {
      id: '1',
      email,
      name: 'Admin User',
      role: 'ADMIN' as const,
      department: 'Management',
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    return mockUser
  }

  // Dashboard methods
  async getDashboardStats() {
    return {
      totalRevenue: 125000,
      totalOrders: 45,
      inventoryValue: 75000,
      productionOutput: 120,
    }
  }

  // Settings
  private settings: any = {}

  async updateSettings(data: any) {
    // merge into stored settings
    this.settings = { ...this.settings, ...data }
    return this.settings
  }

  async getRevenueChart() {
    return [
      { name: 'Jan', value: 15000 },
      { name: 'Feb', value: 18000 },
      { name: 'Mar', value: 22000 },
      { name: 'Apr', value: 19000 },
      { name: 'May', value: 25000 },
      { name: 'Jun', value: 28000 },
    ]
  }

  async getProductionChart() {
    return [
      { name: 'Week 1', value: 25 },
      { name: 'Week 2', value: 30 },
      { name: 'Week 3', value: 28 },
      { name: 'Week 4', value: 37 },
    ]
  }

  // Inventory methods
  async getMaterials(params?: { page?: number; limit?: number; search?: string }) {
    const mockMaterials = [
      {
        id: '1',
        name: 'Steel',
        description: 'High-quality carbon steel for manufacturing',
        sku: 'STL-001',
        category: 'Metal',
        unit: 'kg',
        currentStock: 1200,
        minStock: 100,
        maxStock: 5000,
        unitCost: 2.5,
        warehouse: 'Main Storage',
        status: MaterialStatus.IN_STOCK,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '2',
        name: 'Plastic',
        description: 'Recycled plastic pellets for injection molding',
        sku: 'PLS-001',
        category: 'Polymer',
        unit: 'kg',
        currentStock: 800,
        minStock: 150,
        maxStock: 3000,
        unitCost: 1.8,
        warehouse: 'Main Storage',
        status: MaterialStatus.IN_STOCK,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]
    return {
      data: mockMaterials,
      total: 2,
      page: 1,
      limit: 10,
      totalPages: 1,
    }
  }

  async createMaterial(data: any) {
    return {
      id: Date.now().toString(),
      ...data,
      status: 'IN_STOCK',
      createdAt: new Date(),
      updatedAt: new Date(),
    }
  }

  async updateMaterial(id: string, data: any) {
    return {
      id,
      ...data,
      updatedAt: new Date(),
    }
  }

  async deleteMaterial(id: string) {
    return { success: true }
  }

  // Production methods
  async getProductionOrders(params?: { page?: number; limit?: number; status?: string }) {
    const mockOrders = [
      {
        id: '1',
        productId: '1',
        product: { name: 'Office Chair', sku: 'CHR-001' },
        quantity: 50,
        status: 'IN_PROGRESS',
        priority: 2,
        startDate: new Date(),
        deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        assignedTo: '1',
        user: { name: 'John Worker' },
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]
    return {
      data: mockOrders,
      total: 1,
      page: 1,
      limit: 10,
      totalPages: 1,
    }
  }

  async createProductionOrder(data: any) {
    return {
      id: Date.now().toString(),
      ...data,
      status: 'PLANNED',
      createdAt: new Date(),
      updatedAt: new Date(),
    }
  }

  // Employees methods
  async getEmployees(params?: { page?: number; limit?: number; department?: string }) {
    const mockEmployees = [
      {
        id: '1',
        name: 'John Doe',
        employeeId: 'EMP001',
        email: 'john.doe@company.et',
        phone: '+251911123456',
        role: 'MANAGER',
        department: 'Production',
        status: 'ACTIVE',
        hireDate: new Date('2022-01-15'),
      },
      {
        id: '2',
        name: 'Jane Smith',
        employeeId: 'EMP002',
        email: 'jane.smith@company.et',
        phone: '+251922345678',
        role: 'SUPERVISOR',
        department: 'Quality Control',
        status: 'ACTIVE',
        hireDate: new Date('2022-03-20'),
      },
    ]
    return {
      data: mockEmployees,
      total: 2,
      page: 1,
      limit: 10,
      totalPages: 1,
    }
  }

  async createEmployee(data: any) {
    return {
      id: Date.now().toString(),
      ...data,
      status: data.status || 'ACTIVE',
      hireDate: data.hireDate || new Date(),
    }
  }

  // Reports methods
  async getReportsData() {
    return {
      revenueTrend: [
        { month: 'Jan', revenue: 15000 },
        { month: 'Feb', revenue: 18000 },
        { month: 'Mar', revenue: 22000 },
        { month: 'Apr', revenue: 19000 },
        { month: 'May', revenue: 25000 },
        { month: 'Jun', revenue: 28000 },
      ],
      departmentPerformance: [
        { department: 'Production', efficiency: 92 },
        { department: 'Quality', efficiency: 88 },
        { department: 'Logistics', efficiency: 95 },
        { department: 'Sales', efficiency: 87 },
      ],
      salesByProduct: [
        { product: 'Steel Sheets', sales: 45000 },
        { product: 'Plastic Parts', sales: 32000 },
        { product: 'Aluminum Bars', sales: 28000 },
      ],
      salesTrend: [
        { date: '2024-01-01', sales: 1200 },
        { date: '2024-01-02', sales: 1350 },
        { date: '2024-01-03', sales: 1180 },
      ],
      stockLevels: [
        { name: 'Raw Materials', value: 65 },
        { name: 'Work in Progress', value: 25 },
        { name: 'Finished Goods', value: 10 },
      ],
      inventoryTurnover: [
        { month: 'Jan', turnover: 8.5 },
        { month: 'Feb', turnover: 9.2 },
        { month: 'Mar', turnover: 8.8 },
      ],
      productionEfficiency: [
        { date: '2024-01-01', efficiency: 92 },
        { date: '2024-01-02', efficiency: 94 },
        { date: '2024-01-03', efficiency: 91 },
      ],
      qualityMetrics: [
        { month: 'Jan', defectRate: 2.1, qualityScore: 97.9 },
        { month: 'Feb', defectRate: 1.8, qualityScore: 98.2 },
        { month: 'Mar', defectRate: 2.3, qualityScore: 97.7 },
      ],
      profitLoss: [
        { month: 'Jan', revenue: 15000, expenses: 12000, profit: 3000 },
        { month: 'Feb', revenue: 18000, expenses: 13500, profit: 4500 },
        { month: 'Mar', revenue: 22000, expenses: 16500, profit: 5500 },
      ],
      costAnalysis: [
        { name: 'Materials', value: 45 },
        { name: 'Labor', value: 30 },
        { name: 'Overhead', value: 15 },
        { name: 'Other', value: 10 },
      ],
    }
  }

  // Supplier methods
  async getSuppliers(params?: { page?: number; limit?: number; search?: string }) {
    const mockSuppliers = [
      {
        id: '1',
        name: 'Addis Steel PLC',
        email: 'contact@addissteel.com',
        phone: '+251911123456',
        address: 'Addis Ababa, Ethiopia',
        location: 'Addis Ababa',
        contactPerson: 'Abebe Kebede',
        rating: 4.5,
        status: 'ACTIVE',
        productsCount: 25,
        lastOrderDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]
    return {
      data: mockSuppliers,
      total: 1,
      page: 1,
      limit: 10,
      totalPages: 1,
    }
  }

  async createSupplier(data: any) {
    return {
      id: Date.now().toString(),
      ...data,
      status: data.status || 'ACTIVE',
      createdAt: new Date(),
      updatedAt: new Date(),
    }
  }

  // Sales methods
  async getSalesOrders(params?: { page?: number; limit?: number; status?: string }) {
    const mockOrders = [
      {
        id: '1',
        customerId: '1',
        customer: { name: 'ABC Corp', company: 'ABC Corporation', email: 'orders@abc.com' },
        items: [{ name: 'Steel Sheets', quantity: 100, price: 150 }],
        total: 15000,
        status: 'PROCESSING',
        orderDate: new Date(),
        expectedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        totalAmount: 15000,
        createdBy: '1',
        user: { name: 'Sales Manager' },
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]
    return {
      data: mockOrders,
      total: 1,
      page: 1,
      limit: 10,
      totalPages: 1,
    }
  }

  async createSalesOrder(data: any) {
    return {
      id: Date.now().toString(),
      ...data,
      status: data.status || 'PENDING',
      createdAt: new Date(),
      updatedAt: new Date(),
    }
  }

  // User methods
  async getUsers(params?: { page?: number; limit?: number; role?: string }) {
    const mockUsers = [
      {
        id: '1',
        name: 'Admin User',
        email: 'admin@company.com',
        role: 'ADMIN',
        department: 'Management',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '2',
        name: 'Factory Manager',
        email: 'manager@company.com',
        role: 'FACTORY_MANAGER',
        department: 'Production',
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]
    return {
      data: mockUsers,
      total: 2,
      page: 1,
      limit: 10,
      totalPages: 1,
    }
  }

  // Notification methods
  async getNotifications(userId?: string) {
    const mockNotifications = [
      {
        id: '1',
        type: 'LOW_STOCK',
        title: 'Low Stock Alert',
        message: 'Steel inventory is below minimum threshold',
        priority: 'HIGH',
        isRead: false,
        userId: '1',
        createdAt: new Date(),
      },
      {
        id: '2',
        type: 'PRODUCTION_DELAY',
        title: 'Production Delay',
        message: 'Production Order #123 is delayed by 2 days',
        priority: 'MEDIUM',
        isRead: false,
        userId: '1',
        createdAt: new Date(),
      },
    ]
    return mockNotifications
  }
}

export const apiService = new ApiService()