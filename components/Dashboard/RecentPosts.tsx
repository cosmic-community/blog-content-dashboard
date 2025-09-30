import type { Post } from '@/types'
import Link from 'next/link'

interface RecentPostsProps {
  posts: Post[]
}

export default function RecentPosts({ posts }: RecentPostsProps) {
  if (!posts || posts.length === 0) {
    return (
      <div className="card p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Posts</h2>
        <p className="text-gray-600">No posts yet. Create your first post to get started!</p>
      </div>
    )
  }

  return (
    <div className="card p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Posts</h2>
      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="flex items-start gap-4 pb-4 border-b border-border last:border-0 last:pb-0">
            {post.metadata?.featured_image && (
              <img
                src={`${post.metadata.featured_image.imgix_url}?w=100&h=100&fit=crop&auto=format,compress`}
                alt={post.title}
                className="w-16 h-16 rounded-lg object-cover"
              />
            )}
            <div className="flex-1 min-w-0">
              <Link href={`/posts/${post.id}`} className="font-medium text-gray-900 hover:text-primary">
                {post.title}
              </Link>
              <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                {post.metadata?.author && (
                  <span>By {post.metadata.author.title}</span>
                )}
                {post.metadata?.category && (
                  <span className="px-2 py-1 bg-gray-100 rounded">
                    {post.metadata.category.title}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6">
        <Link href="/posts" className="text-primary hover:underline font-medium">
          View all posts →
        </Link>
      </div>
    </div>
  )
}