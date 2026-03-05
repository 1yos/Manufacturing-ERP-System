'use client'

import React from 'react'
import { Layout } from '@/components/layout'
import { Dashboard } from '@/features/dashboard'

export default function Home() {
  return (
    <Layout title="Dashboard">
      <Dashboard />
    </Layout>
  )
}