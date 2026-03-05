'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { useSalesOrders, useCreateSalesOrder } from '@/hooks/api'
import { Plus, TrendingUp, DollarSign, ShoppingCart, Clock, CheckCircle, AlertTriangle } from 'lucide-react'

export function Sales() {
  const { data: salesData, isLoading } = useSalesOrders()
  const createOrder = useCreateSalesOrder()
  const [filter, setFilter] = useState('all')
  const [showNewOrder, setShowNewOrder] = useState(false)
  const [newOrder, setNewOrder] = useState({
    customer: '',
    total: 0,
    status: 'PENDING'
  })

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>
  }

  const filteredOrders = salesData?.data.filter(order => {
    if (filter === 'all') return true
    return order.status === filter
  }) || []

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'bg-green-100 text-green-800'
      case 'PENDING': return 'bg-yellow-100 text-yellow-800'
      case 'CANCELLED': return 'bg-red-100 text-red-800'
      case 'PROCESSING': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'COMPLETED': return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'PENDING': return <Clock className="h-4 w-4 text-yellow-500" />
      case 'CANCELLED': return <AlertTriangle className="h-4 w-4 text-red-500" />
      case 'PROCESSING': return <TrendingUp className="h-4 w-4 text-blue-500" />
      default: return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Sales Orders</h2>
          <p className="text-muted-foreground">
            Track and manage your sales orders and customer relationships
          </p>
        </div>
        <Button onClick={() => setShowNewOrder(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Order
        </Button>
        {showNewOrder && (
          <Card className="p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Create Order</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowNewOrder(false)}>Cancel</Button>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="text-sm font-medium">Customer Name</label>
                <Input
                  value={newOrder.customer}
                  onChange={e => setNewOrder(prev => ({ ...prev, customer: e.target.value }))}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Total Amount</label>
                <Input
                  type="number"
                  value={newOrder.total}
                  onChange={e => setNewOrder(prev => ({ ...prev, total: Number(e.target.value) }))}
                  className="mt-1"
                />
              </div>
            </div>
            <Button className="mt-4" onClick={async () => {
              await createOrder.mutateAsync({
                customer: { name: newOrder.customer, email: '' },
                items: [],
                total: newOrder.total,
                status: newOrder.status,
                orderDate: new Date(),
              })
              setShowNewOrder(false)
              setNewOrder({ customer: '', total: 0, status: 'PENDING' })
            }}>
              Save Order
            </Button>
          </Card>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{salesData?.total || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${salesData?.data.reduce((acc, order) => acc + order.total, 0).toLocaleString() || '0'}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {salesData?.data.filter(o => o.status === 'COMPLETED').length || 0}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {salesData?.data.filter(o => o.status === 'PENDING').length || 0}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex space-x-2">
        {['all', 'PENDING', 'PROCESSING', 'COMPLETED', 'CANCELLED'].map((status) => (
          <Button
            key={status}
            variant={filter === status ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter(status)}
          >
            {status === 'all' ? 'All Orders' : status.replace('_', ' ')}
          </Button>
        ))}
      </div>

      {/* Orders Table */}
      <Card>
        <CardHeader>
          <CardTitle>Sales Orders</CardTitle>
          <CardDescription>
            Manage customer orders, track fulfillment status, and monitor sales performance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Products</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Order Date</TableHead>
                <TableHead>Expected Delivery</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">#{order.id.slice(-6)}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{order.customer.name}</div>
                      <div className="text-sm text-muted-foreground">{order.customer.email}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">${order.total.toFixed(2)}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(order.status)}
                      <Badge className={getStatusColor(order.status)}>
                        {order.status.replace('_', ' ')}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    {new Date(order.orderDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    {order.expectedDelivery ? new Date(order.expectedDelivery).toLocaleDateString() : 'TBD'}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end space-x-2">
                      <Button variant="ghost" size="sm">
                        View Details
                      </Button>
                      <Button variant="ghost" size="sm">
                        Update Status
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>
            Latest updates on your sales orders
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {salesData?.data.slice(0, 5).map((order) => (
              <div key={order.id} className="flex items-center space-x-4">
                <div className="flex-shrink-0">
                  {getStatusIcon(order.status)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">
                    Order #{order.id.slice(-6)} - {order.status.replace('_', ' ')}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {order.customer.name} • ${order.total.toFixed(2)}
                  </p>
                </div>
                <div className="text-sm text-muted-foreground">
                  {new Date(order.orderDate).toLocaleDateString()}
                </div>
              </div>
            )) || []}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}