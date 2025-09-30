import { getAuthors } from '@/lib/cosmic'
import AuthorsTable from '@/components/Authors/AuthorsTable'
import Link from 'next/link'

export const revalidate = 0

export default async function AuthorsPage() {
  const authors = await getAuthors()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Authors</h1>
          <p className="text-gray-600 mt-2">Manage your blog authors</p>
        </div>
        <Link href="/authors/new" className="btn btn-primary">
          Add Author
        </Link>
      </div>

      <AuthorsTable authors={authors} />
    </div>
  )
}