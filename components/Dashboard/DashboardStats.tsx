import type { DashboardStats as Stats } from '@/types'

interface DashboardStatsProps {
  stats: Stats
}

export default function DashboardStats({ stats }: DashboardStatsProps) {
  const statCards = [
    {
      label: 'Total Posts',
      value: stats.totalPosts,
      icon: '📝',
      color: 'bg-blue-50 text-blue-600',
    },
    {
      label: 'Authors',
      value: stats.totalAuthors,
      icon: '👤',
      color: 'bg-green-50 text-green-600',
    },
    {
      label: 'Categories',
      value: stats.totalCategories,
      icon: '🏷️',
      color: 'bg-purple-50 text-purple-600',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {statCards.map((stat) => (
        <div key={stat.label} className="card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
            </div>
            <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center text-2xl`}>
              {stat.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}