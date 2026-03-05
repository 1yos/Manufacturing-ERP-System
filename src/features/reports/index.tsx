'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts'
import { Download, FileText, TrendingUp, TrendingDown, DollarSign, Package, Users, BarChart3, Calendar, Filter } from 'lucide-react'

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']

export function Reports() {
  const [dateRange, setDateRange] = useState('30d')

  // Mock data for reports
  const salesData = [
    { month: 'Jan', revenue: 15000, orders: 45, profit: 3750 },
    { month: 'Feb', revenue: 18000, orders: 52, profit: 4500 },
    { month: 'Mar', revenue: 22000, orders: 61, profit: 5500 },
    { month: 'Apr', revenue: 19000, orders: 48, profit: 4750 },
    { month: 'May', revenue: 25000, orders: 67, profit: 6250 },
    { month: 'Jun', revenue: 28000, orders: 73, profit: 7000 },
  ]

  const inventoryData = [
    { category: 'Metal', value: 45000, turnover: 12 },
    { category: 'Wood', value: 32000, turnover: 8 },
    { category: 'Plastic', value: 28000, turnover: 15 },
    { category: 'Fabric', value: 18000, turnover: 6 },
    { category: 'Other', value: 12000, turnover: 10 },
  ]

  const productionData = [
    { week: 'Week 1', output: 125, efficiency: 92 },
    { week: 'Week 2', output: 138, efficiency: 95 },
    { week: 'Week 3', output: 142, efficiency: 97 },
    { week: 'Week 4', output: 135, efficiency: 94 },
  ]

  const supplierData = [
    { name: 'Addis Steel PLC', onTime: 95, quality: 4.8, cost: 2.5 },
    { name: 'Ethio Plastics Ltd', onTime: 88, quality: 4.6, cost: 1.8 },
    { name: 'WoodWorks Co.', onTime: 92, quality: 4.7, cost: 3.2 },
    { name: 'Fabric Suppliers Inc.', onTime: 85, quality: 4.4, cost: 2.1 },
  ]

  const exportReport = (reportType: string) => {
    // generate CSV from the mock data
    let data: any[] = []
    switch (reportType) {
      case 'Sales':
        data = salesData
        break
      case 'Inventory':
        data = inventoryData
        break
      case 'Production':
        data = productionData
        break
      case 'Suppliers':
        data = supplierData
        break
      default:
        alert(`No data for ${reportType}`)
        return
    }
    if (data.length === 0) return
    const headers = Object.keys(data[0]).join(',')
    const rows = data.map(row => Object.values(row).join(',')).join('\n')
    const csv = headers + '\n' + rows
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${reportType}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Reports & Analytics</h2>
          <p className="text-muted-foreground">
            Comprehensive business intelligence and performance reports
          </p>
        </div>
        <div className="flex space-x-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$127,000</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
              +12.5% from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inventory Turnover</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">10.2x</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
              +2.1% from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Production Efficiency</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94.5%</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingDown className="h-3 w-3 mr-1 text-red-500" />
              -1.2% from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Customer Satisfaction</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.7/5</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
              +0.3 from last period
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Sales Performance */}
      <Card>
        <CardHeader className="flex justify-between items-center">
          <div>
            <CardTitle>Sales Performance</CardTitle>
            <CardDescription>Revenue and order trends over time</CardDescription>
          </div>
          <Button variant="outline" size="sm" onClick={() => exportReport('Sales')}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value, name) => [
                name === 'revenue' ? `$${value}` : value,
                name === 'revenue' ? 'Revenue' : name === 'orders' ? 'Orders' : 'Profit'
              ]} />
              <Area type="monotone" dataKey="revenue" stackId="1" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
              <Area type="monotone" dataKey="profit" stackId="2" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Inventory & Production */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader className="flex justify-between items-center">
            <div>
              <CardTitle>Inventory Analysis</CardTitle>
              <CardDescription>Stock value and turnover by category</CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={() => exportReport('Inventory')}>
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={inventoryData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip formatter={(value, name) => [
                  name === 'value' ? `$${value}` : `${value}x`,
                  name === 'value' ? 'Value' : 'Turnover'
                ]} />
                <Bar dataKey="value" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex justify-between items-center">
            <div>
              <CardTitle>Production Efficiency</CardTitle>
              <CardDescription>Output and efficiency trends</CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={() => exportReport('Production')}>
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={productionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="output" stroke="#8884d8" strokeWidth={2} />
                <Line type="monotone" dataKey="efficiency" stroke="#82ca9d" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Supplier Performance */}
      <Card>
        <CardHeader className="flex justify-between items-center">
          <div>
            <CardTitle>Supplier Performance</CardTitle>
            <CardDescription>On-time delivery, quality ratings, and cost analysis</CardDescription>
          </div>
          <Button variant="outline" size="sm" onClick={() => exportReport('Suppliers')}>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {supplierData.map((supplier, index) => (
              <div key={supplier.name} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium">{supplier.name}</h4>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                    <span>On-time: {supplier.onTime}%</span>
                    <span>Quality: {supplier.quality}/5</span>
                    <span>Cost: ${supplier.cost}/unit</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${supplier.onTime}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium">{supplier.onTime}%</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Report Templates */}
      <Card>
        <CardHeader>
          <CardTitle>Report Templates</CardTitle>
          <CardDescription>Generate and download various business reports</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
              <div className="flex items-center space-x-3">
                <FileText className="h-8 w-8 text-blue-500" />
                <div>
                  <h4 className="font-medium">Financial Report</h4>
                  <p className="text-sm text-muted-foreground">Revenue, expenses, and profitability</p>
                </div>
              </div>
              <Button className="w-full mt-3" size="sm" onClick={() => exportReport('Financial')}>
                <Download className="mr-2 h-4 w-4" />
                Generate PDF
              </Button>
            </div>

            <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
              <div className="flex items-center space-x-3">
                <Package className="h-8 w-8 text-green-500" />
                <div>
                  <h4 className="font-medium">Inventory Report</h4>
                  <p className="text-sm text-muted-foreground">Stock levels and turnover analysis</p>
                </div>
              </div>
              <Button className="w-full mt-3" size="sm" variant="outline" onClick={() => exportReport('Inventory')}>
                <Download className="mr-2 h-4 w-4" />
                Generate Excel
              </Button>
            </div>

            <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
              <div className="flex items-center space-x-3">
                <Users className="h-8 w-8 text-purple-500" />
                <div>
                  <h4 className="font-medium">Sales Report</h4>
                  <p className="text-sm text-muted-foreground">Customer orders and performance</p>
                </div>
              </div>
              <Button className="w-full mt-3" size="sm" variant="outline" onClick={() => exportReport('Sales')}>
                <Download className="mr-2 h-4 w-4" />
                Generate PDF
              </Button>
            </div>

            <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
              <div className="flex items-center space-x-3">
                <BarChart3 className="h-8 w-8 text-orange-500" />
                <div>
                  <h4 className="font-medium">Production Report</h4>
                  <p className="text-sm text-muted-foreground">Efficiency and output metrics</p>
                </div>
              </div>
              <Button className="w-full mt-3" size="sm" variant="outline" onClick={() => exportReport('Production')}>
                <Download className="mr-2 h-4 w-4" />
                Generate Excel
              </Button>
            </div>

            <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
              <div className="flex items-center space-x-3">
                <TrendingUp className="h-8 w-8 text-red-500" />
                <div>
                  <h4 className="font-medium">Performance Report</h4>
                  <p className="text-sm text-muted-foreground">KPI dashboard and metrics</p>
                </div>
              </div>
              <Button className="w-full mt-3" size="sm" variant="outline" onClick={() => exportReport('Performance')}>
                <Download className="mr-2 h-4 w-4" />
                Generate PDF
              </Button>
            </div>

            <div className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer">
              <div className="flex items-center space-x-3">
                <Calendar className="h-8 w-8 text-indigo-500" />
                <div>
                  <h4 className="font-medium">Custom Report</h4>
                  <p className="text-sm text-muted-foreground">Build your own report</p>
                </div>
              </div>
              <Button className="w-full mt-3" size="sm" variant="outline" onClick={() => exportReport('Custom')}>
                <Download className="mr-2 h-4 w-4" />
                Create Report
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}