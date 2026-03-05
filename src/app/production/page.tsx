'use client'

import React from 'react'
import { Layout } from '@/components/layout'
import { Production } from '@/features/production'

export default function ProductionPage() {
  return (
    <Layout title="Production Management">
      <Production />
    </Layout>
  )
}