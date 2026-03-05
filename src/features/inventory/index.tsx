'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useMaterials, useCreateMaterial, useUpdateMaterial, useDeleteMaterial } from '@/hooks/api'
import { Plus, Search, Edit, Trash2, AlertTriangle, CheckCircle, Clock } from 'lucide-react'
import { Material } from '@/types'

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'IN_STOCK':
      return <CheckCircle className="h-4 w-4 text-green-500" />
    case 'LOW_STOCK':
      return <AlertTriangle className="h-4 w-4 text-yellow-500" />
    case 'OUT_OF_STOCK':
      return <Clock className="h-4 w-4 text-red-500" />
    default:
      return <Clock className="h-4 w-4 text-gray-500" />
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'IN_STOCK':
      return 'text-green-700 bg-green-100'
    case 'LOW_STOCK':
      return 'text-yellow-700 bg-yellow-100'
    case 'OUT_OF_STOCK':
      return 'text-red-700 bg-red-100'
    default:
      return 'text-gray-700 bg-gray-100'
  }
}

export function Inventory() {
  const [searchTerm, setSearchTerm] = useState('')
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newMaterial, setNewMaterial] = useState({
    name: '',
    sku: '',
    category: '',
    unit: '',
    currentStock: 0,
    minStock: 0,
    unitCost: 0,
    warehouse: '',
  })

  const { data: materialsData, isLoading } = useMaterials({
    search: searchTerm || undefined,
    limit: 50
  })

  const createMaterial = useCreateMaterial()
  const updateMaterial = useUpdateMaterial()
  const deleteMaterial = useDeleteMaterial()

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this material?')) {
      await deleteMaterial.mutateAsync(id)
    }
  }

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Inventory Management</h2>
          <p className="text-muted-foreground">
            Track and manage your materials and inventory levels
          </p>
        </div>
        <Button onClick={() => setShowCreateForm(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Material
        </Button>
      </div>
      {showCreateForm && (
        <Card className="p-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold">New Material</h3>
            <Button variant="ghost" size="sm" onClick={() => setShowCreateForm(false)}>
              Cancel
            </Button>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {['name','sku','category','unit','warehouse'].map(field=> (
              <div key={field}>
                <label className="text-sm font-medium capitalize">{field}</label>
                <Input
                  value={(newMaterial as any)[field]}
                  onChange={e => setNewMaterial(prev => ({ ...prev, [field]: e.target.value }))}
                  className="mt-1"
                />
              </div>
            ))}
            <div>
              <label className="text-sm font-medium">Current Stock</label>
              <Input
                type="number"
                value={newMaterial.currentStock}
                onChange={e => setNewMaterial(prev => ({ ...prev, currentStock: Number(e.target.value) }))}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Min Stock</label>
              <Input
                type="number"
                value={newMaterial.minStock}
                onChange={e => setNewMaterial(prev => ({ ...prev, minStock: Number(e.target.value) }))}
                className="mt-1"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Unit Cost</label>
              <Input
                type="number"
                value={newMaterial.unitCost}
                onChange={e => setNewMaterial(prev => ({ ...prev, unitCost: Number(e.target.value) }))}
                className="mt-1"
              />
            </div>
          </div>
          <Button
            className="mt-4"
            onClick={async () => {
              await createMaterial.mutateAsync(newMaterial)
              setShowCreateForm(false)
              setNewMaterial({ name: '', sku: '', category: '', unit: '', currentStock: 0, minStock: 0, unitCost: 0, warehouse: '' })
            }}
          >
            Save Material
          </Button>
        </Card>
      )}

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Materials</CardTitle>
          <CardDescription>
            Search and filter your inventory items
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search materials..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>

          {/* Materials Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>SKU</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Current Stock</TableHead>
                  <TableHead>Min Stock</TableHead>
                  <TableHead>Unit Cost</TableHead>
                  <TableHead>Warehouse</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {materialsData?.data.map((material: Material) => (
                  <TableRow key={material.id}>
                    <TableCell className="font-medium">{material.sku}</TableCell>
                    <TableCell>{material.name}</TableCell>
                    <TableCell>{material.category}</TableCell>
                    <TableCell>{material.currentStock} {material.unit}</TableCell>
                    <TableCell>{material.minStock} {material.unit}</TableCell>
                    <TableCell>${material.unitCost}</TableCell>
                    <TableCell>{material.warehouse}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(material.status)}
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(material.status)}`}>
                          {material.status.replace('_', ' ')}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end space-x-2">
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(material.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {materialsData?.data.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No materials found.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Create Material Form Modal would go here */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Add New Material</CardTitle>
              <CardDescription>
                Enter the details for the new material
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Name</label>
                  <Input placeholder="Material name" />
                </div>
                <div>
                  <label className="text-sm font-medium">SKU</label>
                  <Input placeholder="Unique SKU" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Category</label>
                    <Input placeholder="Category" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Unit</label>
                    <Input placeholder="kg, pieces, etc." />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Min Stock</label>
                    <Input type="number" placeholder="0" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Unit Cost</label>
                    <Input type="number" step="0.01" placeholder="0.00" />
                  </div>
                </div>
              </div>
              <div className="flex justify-end space-x-2 mt-6">
                <Button variant="outline" onClick={() => setShowCreateForm(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setShowCreateForm(false)}>
                  Create Material
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}