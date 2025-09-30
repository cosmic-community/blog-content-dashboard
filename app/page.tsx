import { getDashboardStats } from '@/lib/cosmic'
import DashboardStats from '@/components/Dashboard/DashboardStats'
import RecentPosts from '@/components/Dashboard/RecentPosts'

export const revalidate = 0

export default async function DashboardPage() {
  const stats = await getDashboardStats()

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome to your blog content management dashboard</p>
      </div>

      <DashboardStats stats={stats} />
      <RecentPosts posts={stats.recentPosts} />
    </div>
  )
}