'use client'

import type { Author } from '@/types'
import { useState } from 'react'
import { cosmic } from '@/lib/cosmic'
import { useRouter } from 'next/navigation'

interface AuthorsTableProps {
  authors: Author[]
}

export default function AuthorsTable({ authors }: AuthorsTableProps) {
  const [filter, setFilter] = useState('')
  const router = useRouter()

  const filteredAuthors = authors.filter((author) =>
    author.title.toLowerCase().includes(filter.toLowerCase())
  )

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this author?')) {
      return
    }

    try {
      await cosmic.objects.deleteOne(id)
      router.refresh()
    } catch (error) {
      console.error('Error deleting author:', error)
      alert('Failed to delete author')
    }
  }

  if (!authors || authors.length === 0) {
    return (
      <div className="card p-8 text-center">
        <p className="text-gray-600 mb-4">No authors yet. Add your first author to get started!</p>
      </div>
    )
  }

  return (
    <div className="card">
      <div className="p-6 border-b border-border">
        <input
          type="text"
          placeholder="Search authors..."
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
                Author
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email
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
            {filteredAuthors.map((author) => (
              <tr key={author.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    {author.metadata?.profile_photo ? (
                      <img
                        src={`${author.metadata.profile_photo.imgix_url}?w=50&h=50&fit=crop&auto=format,compress`}
                        alt={author.title}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-medium">
                        {author.title.charAt(0)}
                      </div>
                    )}
                    <div>
                      <div className="font-medium text-gray-900">{author.title}</div>
                      {author.metadata?.bio && (
                        <div className="text-sm text-gray-500 truncate max-w-md">
                          {author.metadata.bio}
                        </div>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {author.metadata?.email || '-'}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">
                  {new Date(author.created_at).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 text-right text-sm font-medium">
                  <button
                    onClick={() => handleDelete(author.id)}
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

      {filteredAuthors.length === 0 && (
        <div className="p-8 text-center text-gray-600">
          No authors found matching your search.
        </div>
      )}
    </div>
  )
}