import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PlusCircle } from 'lucide-react'

interface BudgetCategory {
  name: string
  budgeted: number
  spent: number
  emoji: string
}

const categories: BudgetCategory[] = [
  { name: 'Housing & Rent', budgeted: 25000, spent: 22000, emoji: '🏠' },
  { name: 'Groceries & Food', budgeted: 8000, spent: 6500, emoji: '🛒' },
  { name: 'Transportation', budgeted: 5000, spent: 4200, emoji: '🚗' },
  { name: 'Healthcare', budgeted: 3000, spent: 1200, emoji: '🏥' },
  { name: 'Entertainment', budgeted: 4000, spent: 5100, emoji: '🎬' },
  { name: 'Investments & SIP', budgeted: 15000, spent: 15000, emoji: '📈' },
]

export function BudgetingPage() {
  const totalBudgeted = categories.reduce((s, c) => s + c.budgeted, 0)
  const totalSpent = categories.reduce((s, c) => s + c.spent, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Budgeting</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Track spending against your monthly budget.
          </p>
        </div>
        <Button size="sm">
          <PlusCircle className="h-4 w-4 mr-1" />
          Add Category
        </Button>
      </div>

      {/* Budget Summary */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Monthly Budget</CardDescription>
            <CardTitle className="text-xl">₹{totalBudgeted.toLocaleString('en-IN')}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Spent</CardDescription>
            <CardTitle className="text-xl text-red-500">₹{totalSpent.toLocaleString('en-IN')}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Remaining</CardDescription>
            <CardTitle className={`text-xl ${totalBudgeted - totalSpent >= 0 ? 'text-green-600' : 'text-red-500'}`}>
              ₹{Math.abs(totalBudgeted - totalSpent).toLocaleString('en-IN')}
              {totalBudgeted - totalSpent < 0 ? ' over' : ' left'}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Category Breakdown */}
      <div className="space-y-3">
        {categories.map((cat) => {
          const pct = Math.min((cat.spent / cat.budgeted) * 100, 100)
          const isOver = cat.spent > cat.budgeted
          return (
            <Card key={cat.name}>
              <CardContent className="py-4 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground">
                    {cat.emoji} {cat.name}
                  </span>
                  <span className={isOver ? 'text-red-500 font-semibold' : 'text-muted-foreground'}>
                    ₹{cat.spent.toLocaleString('en-IN')} / ₹{cat.budgeted.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
                  <div
                    className={`h-2 rounded-full transition-all ${isOver ? 'bg-red-500' : 'bg-primary'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
