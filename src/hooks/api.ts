import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiService } from '@/services/api'
import { useAuthStore } from '@/store'

// Auth hooks
export const useLogin = () => {
  const login = useAuthStore((state) => state.login)

  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      apiService.login(email, password),
    onSuccess: (user) => {
      login(user)
    },
  })
}

// Dashboard hooks
export const useDashboardStats = () => {
  return useQuery({
    queryKey: ['dashboard', 'stats'],
    queryFn: () => apiService.getDashboardStats(),
  })
}

export const useRevenueChart = () => {
  return useQuery({
    queryKey: ['dashboard', 'revenue-chart'],
    queryFn: () => apiService.getRevenueChart(),
  })
}

export const useProductionChart = () => {
  return useQuery({
    queryKey: ['dashboard', 'production-chart'],
    queryFn: () => apiService.getProductionChart(),
  })
}

// Inventory hooks
export const useMaterials = (params?: { page?: number; limit?: number; search?: string }) => {
  return useQuery({
    queryKey: ['materials', params],
    queryFn: () => apiService.getMaterials(params),
  })
}

export const useCreateMaterial = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: apiService.createMaterial,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['materials'] })
    },
  })
}

export const useUpdateMaterial = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) =>
      apiService.updateMaterial(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['materials'] })
    },
  })
}

export const useDeleteMaterial = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: apiService.deleteMaterial,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['materials'] })
    },
  })
}

// Production hooks
export const useProductionOrders = (params?: { page?: number; limit?: number; status?: string }) => {
  return useQuery({
    queryKey: ['production-orders', params],
    queryFn: () => apiService.getProductionOrders(params),
  })
}

export const useCreateProductionOrder = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: apiService.createProductionOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['production-orders'] })
    },
  })
}

// Employees hooks
export const useEmployees = (params?: { page?: number; limit?: number; department?: string }) => {
  return useQuery({
    queryKey: ['employees', params],
    queryFn: () => apiService.getEmployees(params),
  })
}

// Reports hooks
export const useReportsData = () => {
  return useQuery({
    queryKey: ['reports'],
    queryFn: () => apiService.getReportsData(),
  })
}

// Supplier hooks
export const useSuppliers = (params?: { page?: number; limit?: number; search?: string }) => {
  return useQuery({
    queryKey: ['suppliers', params],
    queryFn: () => apiService.getSuppliers(params),
  })
}

export const useCreateSupplier = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: apiService.createSupplier,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['suppliers'] })
    },
  })
}

// Sales hooks
export const useSalesOrders = (params?: { page?: number; limit?: number; status?: string }) => {
  return useQuery({
    queryKey: ['sales-orders', params],
    queryFn: () => apiService.getSalesOrders(params),
  })
}

export const useCreateSalesOrder = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: apiService.createSalesOrder,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sales-orders'] })
    },
  })
}

// User hooks
export const useUsers = (params?: { page?: number; limit?: number; role?: string }) => {
  return useQuery({
    queryKey: ['users', params],
    queryFn: () => apiService.getUsers(params),
  })
}

export const useCreateEmployee = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: apiService.createEmployee,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['employees'] })
    },
  })
}

// Notification hooks
export const useNotifications = (userId?: string) => {
  return useQuery({
    queryKey: ['notifications', userId],
    queryFn: () => apiService.getNotifications(userId),
  })
}

// Settings hooks
export const useUpdateSettings = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: apiService.updateSettings,
    onSuccess: () => {
      // invalidate settings-related queries if any
    },
  })
}