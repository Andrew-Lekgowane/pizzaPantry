'use client'

import { useState, useMemo } from 'react'
import useSWR from 'swr'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { ItemForm } from './components/ItemForm'
import { ItemCard } from './components/ItemCard'
import { QuantityAdjustModal } from './components/QuantityAdjustModal'
import { AuditLogModal } from './components/AuditLogModal'
import { DeleteConfirmModal } from './components/DeleteConfirmModal'
import { UserButton } from '@clerk/nextjs'
import Link from 'next/link'
import type { Item } from '@/types'
import { itemsApi, categoriesApi } from '@/lib/api'

export function InventoryClient() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<Item | null>(null)
  const [adjustingItem, setAdjustingItem] = useState<Item | null>(null)
  const [auditItem, setAuditItem] = useState<Item | null>(null)
  const [deletingItem, setDeletingItem] = useState<Item | null>(null)

  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [sortBy, setSortBy] = useState('createdAt')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')
  const [page, setPage] = useState(1)
  const [limit] = useState(6)

  const { data, error, isLoading, mutate } = useSWR(
    ['items', search, categoryFilter, sortBy, sortOrder, page, limit],
    () => itemsApi.getAll({ search, category: categoryFilter, sortBy, sortOrder, page, limit })
  )

  const items = data?.items || []
  const pagination = data?.pagination || { page: 1, limit: 6, total: 0, totalPages: 0 }

  const { data: categories = [] } = useSWR('categories', categoriesApi.getAll)

  const stats = useMemo(() => {
    if (!Array.isArray(items)) {
      return { total: 0, lowStock: 0, outOfStock: 0, totalValue: 0 }
    }

    const total = items.length
    const outOfStock = items.filter((item: Item) => item.quantity === 0).length
    const lowStock = items.filter((item: Item) =>
      item.quantity > 0 && item.quantity <= item.reorderThreshold && item.reorderThreshold > 0
    ).length
    const totalValue = items.reduce((sum: number, item: Item) =>
      sum + (item.quantity * item.costPrice), 0
    )

    return { total, lowStock, outOfStock, totalValue }
  }, [items])

  const hasActiveFilters = search !== '' || categoryFilter !== 'all' || sortBy !== 'createdAt' || sortOrder !== 'desc'

  const handleClearFilters = () => {
    setSearch('')
    setCategoryFilter('all')
    setSortBy('createdAt')
    setSortOrder('desc')
    setPage(1)
  }

  const handleSearchChange = (value: string) => {
    setSearch(value)
    setPage(1)
  }

  const handleCategoryChange = (value: string) => {
    setCategoryFilter(value)
    setPage(1)
  }

  const handleSortByChange = (value: string) => {
    setSortBy(value)
    setPage(1)
  }

  const handleSortOrderChange = (value: 'asc' | 'desc') => {
    setSortOrder(value)
    setPage(1)
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-2">Error Loading Inventory</h2>
          <p className="text-gray-600 dark:text-gray-400">{error.message || 'Something went wrong'}</p>
          <Button onClick={() => mutate()} className="mt-4">Retry</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                🍕 Pizza Pantry
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <Button onClick={() => setIsAddModalOpen(true)}>
                + Add Item
              </Button>
              <UserButton />
            </div>
          </div>
        </div>
      </header>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <Link href="/">
            <Button variant="secondary" className="gap-2">
              ← Back to Home
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Items</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stats.total}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400">Low Stock</p>
            <p className="text-2xl font-bold text-orange-600">{stats.lowStock}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400">Out of Stock</p>
            <p className="text-2xl font-bold text-red-600">{stats.outOfStock}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400">Total Value</p>
            <p className="text-2xl font-bold text-green-600">${stats.totalValue.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">Filters & Sort</h3>
            {hasActiveFilters && (
              <Button
                variant="secondary"
                onClick={handleClearFilters}
                className="text-sm"
              >
                Clear Filters
              </Button>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Input
              placeholder="Search items..."
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
            />
            <select
              value={categoryFilter}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
            >
              <option value="all">All Categories</option>
              {Array.isArray(categories) && categories.map((cat: string) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <select
              value={sortBy}
              onChange={(e) => handleSortByChange(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
            >
              <option value="createdAt">Date Created</option>
              <option value="name">Name</option>
              <option value="quantity">Quantity</option>
              <option value="category">Category</option>
            </select>
            <select
              value={sortOrder}
              onChange={(e) => handleSortOrderChange(e.target.value as 'asc' | 'desc')}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
            >
              <option value="desc">Descending</option>
              <option value="asc">Ascending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Items Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600 dark:text-gray-400">Loading inventory...</p>
            </div>
          </div>
        ) : !Array.isArray(items) || items.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-lg p-12 text-center border border-gray-200 dark:border-gray-700">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
              {search || categoryFilter !== 'all' ? 'No items found' : 'No items yet'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {search || categoryFilter !== 'all'
                ? 'Try adjusting your filters'
                : 'Get started by adding your first inventory item'}
            </p>
            {!search && categoryFilter === 'all' && (
              <Button onClick={() => setIsAddModalOpen(true)}>
                + Add Your First Item
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item: Item) => (
              <ItemCard
                key={item._id}
                item={item}
                onEdit={() => setEditingItem(item)}
                onAdjust={() => setAdjustingItem(item)}
                onViewAudit={() => setAuditItem(item)}
                onDelete={() => setDeletingItem(item)}
              />
            ))}
          </div>
        )}

        {/* Pagination */}
        {pagination.total > 0 && (
          <div className="mt-8 flex items-center justify-center gap-2">
            <Button
              variant="secondary"
              onClick={() => setPage(page - 1)}
              disabled={page === 1}
            >
              ← Previous
            </Button>

            <div className="flex items-center gap-2">
              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((pageNum) => {
                const showPage =
                  pageNum === 1 ||
                  pageNum === pagination.totalPages ||
                  (pageNum >= page - 1 && pageNum <= page + 1)

                if (!showPage) {
                  if (pageNum === page - 2 || pageNum === page + 2) {
                    return <span key={pageNum} className="px-2 text-gray-500">...</span>
                  }
                  return null
                }

                return (
                  <Button
                    key={pageNum}
                    variant={pageNum === page ? 'primary' : 'secondary'}
                    onClick={() => setPage(pageNum)}
                    className="min-w-[40px]"
                  >
                    {pageNum}
                  </Button>
                )
              })}
            </div>

            <Button
              variant="secondary"
              onClick={() => setPage(page + 1)}
              disabled={page === pagination.totalPages}
            >
              Next →
            </Button>
          </div>
        )}

        {pagination.total > 0 && (
          <div className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
            Showing {((page - 1) * limit) + 1} to {Math.min(page * limit, pagination.total)} of {pagination.total} items
          </div>
        )}
      </div>

      {/* Modals */}
      {isAddModalOpen && (
        <ItemForm
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onSuccess={() => {
            mutate()
            setIsAddModalOpen(false)
          }}
        />
      )}

      {editingItem && (
        <ItemForm
          isOpen={!!editingItem}
          item={editingItem}
          onClose={() => setEditingItem(null)}
          onSuccess={() => {
            mutate()
            setEditingItem(null)
          }}
        />
      )}

      {adjustingItem && (
        <QuantityAdjustModal
          isOpen={!!adjustingItem}
          item={adjustingItem}
          onClose={() => setAdjustingItem(null)}
          onSuccess={() => {
            mutate()
            setAdjustingItem(null)
          }}
        />
      )}

      {auditItem && (
        <AuditLogModal
          isOpen={!!auditItem}
          item={auditItem}
          onClose={() => setAuditItem(null)}
        />
      )}

      {deletingItem && (
        <DeleteConfirmModal
          isOpen={!!deletingItem}
          item={deletingItem}
          onClose={() => setDeletingItem(null)}
          onSuccess={() => {
            mutate()
            setDeletingItem(null)
          }}
        />
      )}
    </div>
  )
}
