'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { useAppStore } from '@/store'
import { useUpdateSettings } from '@/hooks/api'
import {
  User,
  Bell,
  Shield,
  Database,
  Palette,
  Globe,
  Mail,
  Key,
  Save,
  RefreshCw,
  Download,
  Upload,
  AlertTriangle
} from 'lucide-react'

export function Settings() {
  const { theme, setTheme } = useAppStore()
  const updateSettings = useUpdateSettings()
  const [activeTab, setActiveTab] = useState('profile')
  const [profileInfo, setProfileInfo] = useState({
    name: 'Admin User',
    email: 'admin@company.com',
    phone: '+251911123456',
    department: 'Management',
    bio: 'System administrator with 5+ years of experience in manufacturing ERP systems.'
  })

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'system', name: 'System', icon: Database },
    { id: 'appearance', name: 'Appearance', icon: Palette },
    { id: 'integrations', name: 'Integrations', icon: Globe },
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Profile Settings</CardTitle>
              <CardDescription>
                Manage your account information and preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="h-20 w-20 rounded-full bg-blue-500 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">A</span>
                </div>
                <div>
                  <Button variant="outline" size="sm">
                    <Upload className="mr-2 h-4 w-4" />
                    Change Avatar
                  </Button>
                  <p className="text-sm text-muted-foreground mt-1">
                    JPG, GIF or PNG. 1MB max.
                  </p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="text-sm font-medium">Full Name</label>
                  <Input value={profileInfo.name} onChange={e => setProfileInfo(prev => ({ ...prev, name: e.target.value }))} className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">Email</label>
                  <Input value={profileInfo.email} onChange={e => setProfileInfo(prev => ({ ...prev, email: e.target.value }))} type="email" className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">Phone</label>
                  <Input value={profileInfo.phone} onChange={e => setProfileInfo(prev => ({ ...prev, phone: e.target.value }))} className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">Department</label>
                  <Input value={profileInfo.department} onChange={e => setProfileInfo(prev => ({ ...prev, department: e.target.value }))} className="mt-1" />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Bio</label>
                <textarea
                  className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                  placeholder="Tell us about yourself..."
                  value={profileInfo.bio}
                  onChange={e => setProfileInfo(prev => ({ ...prev, bio: e.target.value }))}
                />
              </div>

              <Button onClick={() => updateSettings.mutateAsync({ profile: profileInfo })}>
                <Save className="mr-2 h-4 w-4" />
                Save Changes
              </Button>
            </CardContent>
          </Card>
        )

      case 'notifications':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Email Notifications</CardTitle>
                <CardDescription>
                  Choose what email notifications you want to receive
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { label: 'Low stock alerts', description: 'Get notified when inventory is running low' },
                  { label: 'Production delays', description: 'Alerts for production order delays' },
                  { label: 'New orders', description: 'Notifications for new sales orders' },
                  { label: 'System updates', description: 'Important system maintenance notifications' },
                  { label: 'Weekly reports', description: 'Receive weekly performance summaries' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <label className="text-sm font-medium">{item.label}</label>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>In-App Notifications</CardTitle>
                <CardDescription>
                  Configure notifications within the application
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { label: 'Browser notifications', description: 'Show desktop notifications' },
                  { label: 'Sound alerts', description: 'Play sound for important alerts' },
                  { label: 'Auto-refresh', description: 'Automatically refresh data every 5 minutes' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <label className="text-sm font-medium">{item.label}</label>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                    <input type="checkbox" defaultChecked className="rounded" />
                  </div>
                ))}
              </CardContent>
            </Card>
            <Button className="mt-4" onClick={() => updateSettings.mutateAsync({ notifications: 'saved' })}>
              Save Notifications Settings
            </Button>
          </div>
        )

      case 'security':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Password & Authentication</CardTitle>
                <CardDescription>
                  Manage your password and security settings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Current Password</label>
                  <Input type="password" className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">New Password</label>
                  <Input type="password" className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">Confirm New Password</label>
                  <Input type="password" className="mt-1" />
                </div>
                <Button onClick={() => updateSettings.mutateAsync({ security: 'password-changed' })}>Update Password</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Two-Factor Authentication</CardTitle>
                <CardDescription>
                  Add an extra layer of security to your account
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Authenticator App</h4>
                    <p className="text-sm text-muted-foreground">
                      Use an authenticator app to generate verification codes
                    </p>
                  </div>
                  <Button variant="outline">Enable 2FA</Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Login Sessions</CardTitle>
                <CardDescription>
                  Manage your active login sessions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">Current Session</p>
                      <p className="text-sm text-muted-foreground">Chrome on Windows • Addis Ababa, Ethiopia</p>
                    </div>
                    <span className="text-sm text-green-600">Active now</span>
                  </div>
                  <Button variant="outline" className="w-full">
                    View All Sessions
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case 'system':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>System Configuration</CardTitle>
                <CardDescription>
                  Configure system-wide settings and preferences
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="text-sm font-medium">Company Name</label>
                    <Input defaultValue="Smart Manufacturing Inc." className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Default Currency</label>
                    <select className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="ETB">Ethiopian Birr (ETB)</option>
                      <option value="USD">US Dollar (USD)</option>
                      <option value="EUR">Euro (EUR)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Time Zone</label>
                    <select className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="Africa/Addis_Ababa">East Africa Time (EAT)</option>
                      <option value="UTC">UTC</option>
                      <option value="America/New_York">Eastern Time</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Date Format</label>
                    <select className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                      <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                      <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                      <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium">Low Stock Threshold</label>
                  <Input type="number" defaultValue="10" className="mt-1 max-w-xs" />
                  <p className="text-sm text-muted-foreground mt-1">
                    Default percentage for low stock alerts
                  </p>
                </div>

                <Button>
                  <Save className="mr-2 h-4 w-4" />
                  Save System Settings
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Data Management</CardTitle>
                <CardDescription>
                  Import, export, and backup your data
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Export Data
                  </Button>
                  <Button variant="outline">
                    <Upload className="mr-2 h-4 w-4" />
                    Import Data
                  </Button>
                </div>

                <div className="border-t pt-4">
                  <h4 className="font-medium text-red-600 mb-2">Danger Zone</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    These actions cannot be undone. Please be careful.
                  </p>
                  <div className="flex space-x-2">
                    <Button variant="destructive" size="sm">
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Reset All Data
                    </Button>
                    <Button variant="destructive" size="sm">
                      <AlertTriangle className="mr-2 h-4 w-4" />
                      Delete Account
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      case 'appearance':
        return (
          <Card>
            <CardHeader>
              <CardTitle>Appearance Settings</CardTitle>
              <CardDescription>
                Customize the look and feel of your dashboard
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <label className="text-sm font-medium">Theme</label>
                <div className="flex space-x-4 mt-2">
                  <button
                    onClick={() => setTheme('light')}
                    className={`px-4 py-2 rounded-md border ${
                      theme === 'light'
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    Light
                  </button>
                  <button
                    onClick={() => setTheme('dark')}
                    className={`px-4 py-2 rounded-md border ${
                      theme === 'dark'
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    Dark
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Sidebar Position</label>
                <div className="flex space-x-4 mt-2">
                  <button className="px-4 py-2 rounded-md border border-blue-500 bg-blue-50 text-blue-700">
                    Left
                  </button>
                  <button className="px-4 py-2 rounded-md border border-gray-300 hover:bg-gray-50">
                    Right
                  </button>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">Compact Mode</label>
                <div className="flex items-center space-x-2 mt-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm">Use compact layout for better space utilization</span>
                </div>
              </div>

              <Button>
                <Save className="mr-2 h-4 w-4" />
                Save Appearance
              </Button>
            </CardContent>
          </Card>
        )

      case 'integrations':
        return (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>API Integrations</CardTitle>
                <CardDescription>
                  Connect with external services and APIs
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    name: 'Email Service',
                    description: 'Send automated emails and notifications',
                    status: 'Connected',
                    statusColor: 'text-green-600'
                  },
                  {
                    name: 'Payment Gateway',
                    description: 'Process online payments',
                    status: 'Not Connected',
                    statusColor: 'text-red-600'
                  },
                  {
                    name: 'SMS Service',
                    description: 'Send SMS notifications',
                    status: 'Connected',
                    statusColor: 'text-green-600'
                  },
                  {
                    name: 'Cloud Storage',
                    description: 'Store files and backups',
                    status: 'Not Connected',
                    statusColor: 'text-red-600'
                  },
                ].map((integration, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{integration.name}</h4>
                      <p className="text-sm text-muted-foreground">{integration.description}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`text-sm ${integration.statusColor}`}>
                        {integration.status}
                      </span>
                      <Button variant="outline" size="sm">
                        {integration.status === 'Connected' ? 'Configure' : 'Connect'}
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>API Keys</CardTitle>
                <CardDescription>
                  Manage your API keys and access tokens
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Key className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">Production API Key</p>
                        <p className="text-sm text-muted-foreground">••••••••••••••••abcd</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      Regenerate
                    </Button>
                  </div>

                  <Button variant="outline">
                    <Key className="mr-2 h-4 w-4" />
                    Generate New API Key
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
        <p className="text-muted-foreground">
          Manage your account, preferences, and system configuration
        </p>
      </div>

      <div className="flex space-x-1 border-b">
        {tabs.map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.name}</span>
            </button>
          )
        })}
      </div>

      <div className="mt-6">
        {renderTabContent()}
      </div>
    </div>
  )
}