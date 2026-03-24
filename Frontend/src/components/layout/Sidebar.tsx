import { NavLink } from 'react-router-dom'
import { BarChart3, BrainCircuit, IndianRupee, LayoutDashboard, TrendingUp } from 'lucide-react'
import { cn } from '@/lib/utils'

interface NavItem {
  label: string
  to: string
  icon: React.ReactNode
}

const navItems: NavItem[] = [
  {
    label: 'Dashboard',
    to: '/',
    icon: <LayoutDashboard className="h-5 w-5" />,
  },
  {
    label: 'Wealth Tracking',
    to: '/wealth-tracking',
    icon: <TrendingUp className="h-5 w-5" />,
  },
  {
    label: 'Budgeting',
    to: '/budgeting',
    icon: <BarChart3 className="h-5 w-5" />,
  },
  {
    label: 'AI Insights',
    to: '/ai-insights',
    icon: <BrainCircuit className="h-5 w-5" />,
  },
]

export function Sidebar() {
  return (
    <aside className="flex h-full w-64 flex-col border-r border-border bg-card">
      {/* Logo / Brand */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-border">
        <IndianRupee className="h-7 w-7 text-primary" />
        <div>
          <h1 className="text-lg font-bold leading-tight text-foreground">Nidhi-Yukti</h1>
          <p className="text-xs text-muted-foreground">Financial Engine</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
                  )
                }
              >
                {item.icon}
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="border-t border-border px-4 py-4">
        <p className="text-xs text-muted-foreground text-center">
          &copy; {new Date().getFullYear()} TechCognia
        </p>
      </div>
    </aside>
  )
}
