'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { useEmployees, useCreateEmployee } from '@/hooks/api'
import { Plus, Users, UserCheck, Shield, Mail, Phone } from 'lucide-react'

export function Employees() {
  const { data: employeesData, isLoading } = useEmployees()
  const createEmployee = useCreateEmployee()
  const [filter, setFilter] = useState('all')
  const [showCreate, setShowCreate] = useState(false)
  const [newEmp, setNewEmp] = useState({ name: '', employeeId: '', email: '', phone: '', role: 'STAFF', department: '', status: 'ACTIVE' })

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>
  }

  const filteredEmployees = employeesData?.data.filter(employee => {
    if (filter === 'all') return true
    return employee.role === filter
  }) || []

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'ADMIN': return 'bg-red-100 text-red-800'
      case 'MANAGER': return 'bg-blue-100 text-blue-800'
      case 'SUPERVISOR': return 'bg-purple-100 text-purple-800'
      case 'OPERATOR': return 'bg-green-100 text-green-800'
      case 'STAFF': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'bg-green-100 text-green-800'
      case 'INACTIVE': return 'bg-gray-100 text-gray-800'
      case 'ON_LEAVE': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Employees</h2>
          <p className="text-muted-foreground">
            Manage your workforce, roles, and permissions
          </p>
        </div>
        <Button onClick={() => setShowCreate(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Employee
        </Button>
        {showCreate && (
          <Card className="p-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">New Employee</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowCreate(false)}>Cancel</Button>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {['name','employeeId','email','phone','department'].map(f=> (
                <div key={f}>
                  <label className="text-sm font-medium capitalize">{f}</label>
                  <Input
                    value={(newEmp as any)[f]}
                    onChange={e=> setNewEmp(prev=> ({ ...prev, [f]: e.target.value }))}
                    className="mt-1"
                  />
                </div>
              ))}
              <div>
                <label className="text-sm font-medium">Role</label>
                <select
                  value={newEmp.role}
                  onChange={e=> setNewEmp(prev=> ({ ...prev, role: e.target.value }))}
                  className="mt-1 px-2 py-1 border rounded"
                >
                  <option>ADMIN</option>
                  <option>MANAGER</option>
                  <option>SUPERVISOR</option>
                  <option>OPERATOR</option>
                  <option>STAFF</option>
                </select>
              </div>
            </div>
            <Button className="mt-4" onClick={async () => {
              await createEmployee.mutateAsync(newEmp)
              setShowCreate(false)
              setNewEmp({ name: '', employeeId: '', email: '', phone: '', role: 'STAFF', department: '', status: 'ACTIVE' })
            }}>
              Save Employee
            </Button>
          </Card>
        )}
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{employeesData?.total || 0}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Employees</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {employeesData?.data.filter(e => e.status === 'ACTIVE').length || 0}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Departments</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Set(employeesData?.data.map(e => e.department)).size || 0}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On Leave</CardTitle>
            <div className="h-2 w-2 bg-yellow-500 rounded-full"></div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {employeesData?.data.filter(e => e.status === 'ON_LEAVE').length || 0}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex space-x-2">
        {['all', 'ADMIN', 'MANAGER', 'SUPERVISOR', 'OPERATOR', 'STAFF'].map((role) => (
          <Button
            key={role}
            variant={filter === role ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter(role)}
          >
            {role === 'all' ? 'All Roles' : role.replace('_', ' ')}
          </Button>
        ))}
      </div>

      {/* Employees Table */}
      <Card>
        <CardHeader>
          <CardTitle>Employee Directory</CardTitle>
          <CardDescription>
            Comprehensive employee information including roles, departments, and contact details
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Hire Date</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEmployees.map((employee) => (
                <TableRow key={employee.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{employee.name}</div>
                      <div className="text-sm text-muted-foreground">ID: {employee.employeeId}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getRoleColor(employee.role)}>
                      {employee.role.replace('_', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell>{employee.department}</TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(employee.status)}>
                      {employee.status.replace('_', ' ')}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {new Date(employee.hireDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center text-sm">
                        <Mail className="h-3 w-3 mr-1" />
                        {employee.email}
                      </div>
                      <div className="flex items-center text-sm">
                        <Phone className="h-3 w-3 mr-1" />
                        {employee.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end space-x-2">
                      <Button variant="ghost" size="sm">
                        View Profile
                      </Button>
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Permissions Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Role Permissions</CardTitle>
          <CardDescription>
            Overview of permissions assigned to different roles
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                role: 'ADMIN',
                permissions: ['Full System Access', 'User Management', 'System Configuration', 'Reports', 'Financial Data'],
                color: 'bg-red-50 border-red-200'
              },
              {
                role: 'MANAGER',
                permissions: ['Department Oversight', 'Team Management', 'Reports', 'Inventory Control'],
                color: 'bg-blue-50 border-blue-200'
              },
              {
                role: 'SUPERVISOR',
                permissions: ['Team Supervision', 'Production Monitoring', 'Quality Control', 'Basic Reports'],
                color: 'bg-purple-50 border-purple-200'
              },
              {
                role: 'OPERATOR',
                permissions: ['Production Operations', 'Equipment Control', 'Basic Inventory'],
                color: 'bg-green-50 border-green-200'
              },
              {
                role: 'STAFF',
                permissions: ['Basic Operations', 'View Reports', 'Limited Access'],
                color: 'bg-gray-50 border-gray-200'
              }
            ].map((roleInfo) => (
              <div key={roleInfo.role} className={`p-4 rounded-lg border ${roleInfo.color}`}>
                <h4 className="font-medium mb-2">{roleInfo.role}</h4>
                <ul className="text-sm space-y-1">
                  {roleInfo.permissions.map((permission, index) => (
                    <li key={index} className="flex items-center">
                      <div className="h-1.5 w-1.5 bg-current rounded-full mr-2"></div>
                      {permission}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}