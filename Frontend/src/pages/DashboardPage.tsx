import { TrendingUp, Wallet, Target, ArrowUpRight } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface StatCardProps {
  title: string
  value: string
  description: string
  icon: React.ReactNode
  trend?: string
}

function StatCard({ title, value, description, icon, trend }: StatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
        {trend && (
          <div className="flex items-center gap-1 mt-2 text-xs text-green-600 font-medium">
            <ArrowUpRight className="h-3 w-3" />
            {trend}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Welcome to Nidhi-Yukti — your integrated wealth and budget engine.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Total Net Worth"
          value="₹12,40,500"
          description="Across all tracked assets"
          icon={<Wallet className="h-4 w-4" />}
          trend="+4.3% from last month"
        />
        <StatCard
          title="Monthly Surplus"
          value="₹32,000"
          description="Income minus expenses"
          icon={<TrendingUp className="h-4 w-4" />}
          trend="+8.1% from last month"
        />
        <StatCard
          title="Savings Goal Progress"
          value="68%"
          description="Emergency fund: ₹6,80,000 / ₹10,00,000"
          icon={<Target className="h-4 w-4" />}
        />
      </div>

      {/* Quick Summary */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest financial movements</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {[
                { label: 'Salary credited', amount: '+₹85,000', date: 'Mar 1' },
                { label: 'Rent payment', amount: '-₹22,000', date: 'Mar 3' },
                { label: 'SIP investment', amount: '-₹10,000', date: 'Mar 5' },
                { label: 'Grocery', amount: '-₹4,500', date: 'Mar 10' },
              ].map((item, i) => (
                <li key={i} className="flex items-center justify-between text-sm">
                  <span className="text-foreground">{item.label}</span>
                  <span
                    className={
                      item.amount.startsWith('+') ? 'text-green-600 font-medium' : 'text-red-500 font-medium'
                    }
                  >
                    {item.amount}
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Navigation</CardTitle>
            <CardDescription>Jump to any section</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>📈 <span className="font-medium text-foreground">Wealth Tracking</span> — View portfolio performance</li>
              <li>📊 <span className="font-medium text-foreground">Budgeting</span> — Manage income &amp; expenses</li>
              <li>🤖 <span className="font-medium text-foreground">AI Insights</span> — Azure AI-powered recommendations</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
