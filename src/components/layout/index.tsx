'use client'

import React from 'react'
import { Sidebar } from './sidebar'
import { Header } from './header'
import { useAppStore } from '@/store'
import { cn } from '@/utils/cn'

interface LayoutProps {
  children: React.ReactNode
  title: string
}

export function Layout({ children, title }: LayoutProps) {
  const { sidebarOpen } = useAppStore()

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar />

      <div
        className={cn(
          'flex flex-1 flex-col transition-all duration-200 ease-in-out',
          sidebarOpen ? 'lg:ml-64' : 'lg:ml-0'
        )}
      >
        <Header title={title} />

        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}