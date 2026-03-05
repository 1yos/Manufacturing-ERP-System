'use client'

import React from 'react'
import { Layout } from '@/components/layout'
import { Inventory } from '@/features/inventory'

export default function InventoryPage() {
  return (
    <Layout title="Inventory Management">
      <Inventory />
    </Layout>
  )
}