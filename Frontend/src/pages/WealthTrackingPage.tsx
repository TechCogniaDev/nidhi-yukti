import { TrendingUp, PieChart, Landmark } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export function WealthTrackingPage() {
  const assets = [
    { name: 'Equity Mutual Funds', value: '₹4,80,000', allocation: '38%', icon: <TrendingUp className="h-4 w-4" /> },
    { name: 'Fixed Deposits', value: '₹3,20,000', allocation: '26%', icon: <Landmark className="h-4 w-4" /> },
    { name: 'Direct Stocks', value: '₹2,40,000', allocation: '19%', icon: <PieChart className="h-4 w-4" /> },
    { name: 'Gold ETF', value: '₹1,00,500', allocation: '8%', icon: <TrendingUp className="h-4 w-4" /> },
    { name: 'Emergency Fund', value: '₹1,00,000', allocation: '8%', icon: <Landmark className="h-4 w-4" /> },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Wealth Tracking</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Monitor your portfolio performance and asset allocation.
        </p>
      </div>

      {/* Total Net Worth */}
      <Card className="bg-primary text-primary-foreground">
        <CardHeader>
          <CardDescription className="text-primary-foreground/70">Total Net Worth</CardDescription>
          <CardTitle className="text-4xl font-bold text-primary-foreground">₹12,40,500</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-primary-foreground/80">+₹52,000 (4.3%) since last month</p>
        </CardContent>
      </Card>

      {/* Asset Breakdown */}
      <div>
        <h2 className="text-lg font-semibold mb-3">Asset Breakdown</h2>
        <div className="space-y-3">
          {assets.map((asset) => (
            <Card key={asset.name}>
              <CardContent className="flex items-center justify-between py-4">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    {asset.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{asset.name}</p>
                    <p className="text-xs text-muted-foreground">{asset.allocation} of portfolio</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-foreground">{asset.value}</span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
