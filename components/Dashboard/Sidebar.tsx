'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Sidebar() {
  const pathname = usePathname()

  const isActive = (path: string) => {
    if (path === '/') {
      return pathname === path
    }
    return pathname.startsWith(path)
  }

  const navItems = [
    { href: '/', label: 'Dashboard', icon: '📊' },
    { href: '/posts', label: 'Posts', icon: '📝' },
    { href: '/authors', label: 'Authors', icon: '👤' },
    { href: '/categories', label: 'Categories', icon: '🏷️' },
  ]

  return (
    <aside className="w-64 bg-white border-r border-border min-h-screen p-6">
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900">Blog Dashboard</h2>
        <p className="text-sm text-gray-600 mt-1">Powered by Cosmic</p>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              isActive(item.href)
                ? 'bg-primary text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  )
}