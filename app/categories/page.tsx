import { getCategories } from '@/lib/cosmic'
import CategoriesTable from '@/components/Categories/CategoriesTable'
import Link from 'next/link'

export const revalidate = 0

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Categories</h1>
          <p className="text-gray-600 mt-2">Manage your content categories</p>
        </div>
        <Link href="/categories/new" className="btn btn-primary">
          Add Category
        </Link>
      </div>

      <CategoriesTable categories={categories} />
    </div>
  )
}