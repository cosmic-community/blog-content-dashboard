import { getPosts, getAuthors, getCategories } from '@/lib/cosmic'
import PostsTable from '@/components/Posts/PostsTable'
import Link from 'next/link'

export const revalidate = 0

export default async function PostsPage() {
  const [posts, authors, categories] = await Promise.all([
    getPosts(),
    getAuthors(),
    getCategories(),
  ])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Posts</h1>
          <p className="text-gray-600 mt-2">Manage your blog posts</p>
        </div>
        <Link href="/posts/new" className="btn btn-primary">
          Create Post
        </Link>
      </div>

      <PostsTable 
        posts={posts} 
        authors={authors}
        categories={categories}
      />
    </div>
  )
}