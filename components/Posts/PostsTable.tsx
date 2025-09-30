'use client'

import type { Post, Author, Category } from '@/types'
import { useState } from 'react'
import { cosmic } from '@/lib/cosmic'
import { useRouter } from 'next/navigation'

interface PostsTableProps {
  posts: Post[]
  authors: Author[]
  categories: Category[]
}

export default function PostsTable({ posts, authors, categories }: PostsTableProps) {
  const [filter, setFilter] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const router = useRouter()

  const filteredPosts = posts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(filter.toLowerCase())
    const matchesCategory = !categoryFilter || post.metadata?.category?.id === categoryFilter
    return matchesSearch && matchesCategory
  })

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this post?')) {
      return
    }

    try {
      await cosmic.objects.deleteOne(id)
      router.refresh()
    } catch (error) {
      console.error('Error deleting post:', error)
      alert('Failed to delete post')
    }
  }

  if (!posts || posts.length === 0) {
    return (
      <div className="card p-8 text-center">
        <p className="text-gray-600 mb-4">No posts yet. Create your first post to get started!</p>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="p-6 border-b border-border">
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Search posts..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="input flex-1"
          />
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="input w-48"
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-border">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Title
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Author
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Category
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
            {filteredPosts.map((post) => (
              <tr key={post.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    {post.metadata?.featured_image && (
                      <img
                        src={`${post.metadata.featured_image.imgix_url}?w=50&h=50&fit=crop&auto=format,compress`}
                        alt={post.title}
                        className="w-10 h-10 rounded object-cover"
                      />
                    )}
                    <div>
                      <div className="font-medium text-gray-900">{post.title}</div>
                      <div className="text-sm text-gray-500">{post.slug}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {post.metadata?.author?.title || '-'}
                </td>
                <td className="px-6 py-4">
                  {post.metadata?.category && (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      {post.metadata.category.title}
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {new Date(post.created_at).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right text-sm font-medium">
                  <button
                    onClick={() => handleDelete(post.id)}
                    className="text-red-600 hover:text-red-900 ml-4"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredPosts.length === 0 && (
        <div className="p-8 text-center text-gray-600">
          No posts found matching your filters.
        </div>
      )}
    </div>
  )
}