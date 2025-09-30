'use client'

import type { Category } from '@/types'
import { useState } from 'react'
import { cosmic } from '@/lib/cosmic'
import { useRouter } from 'next/navigation'

interface CategoriesTableProps {
  categories: Category[]
}

export default function CategoriesTable({ categories }: CategoriesTableProps) {
  const [filter, setFilter] = useState('')
  const router = useRouter()

  const filteredCategories = categories.filter((category) =>
    category.title.toLowerCase().includes(filter.toLowerCase())
  )

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this category?')) {
      return
    }

    try {
      await cosmic.objects.deleteOne(id)
      router.refresh()
    } catch (error) {
      console.error('Error deleting category:', error)
      alert('Failed to delete category')
    }
  }

  if (!categories || categories.length === 0) {
    return (
      <div className="card p-8 text-center">
        <p className="text-gray-600 mb-4">No categories yet. Add your first category to get started!</p>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="p-6 border-b border-border">
        <input
          type="text"
          placeholder="Search categories..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="input"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-border">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Description
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Created
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-border">
            {filteredCategories.map((category) => (
              <tr key={category.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-900">{category.title}</div>
                  <div className="text-sm text-gray-500">{category.slug}</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {category.metadata?.description || '-'}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {new Date(category.created_at).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right text-sm font-medium">
                  <button
                    onClick={() => handleDelete(category.id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredCategories.length === 0 && (
        <div className="p-8 text-center text-gray-600">
          No categories found matching your search.
        </div>
      )}
    </div>
  )
}