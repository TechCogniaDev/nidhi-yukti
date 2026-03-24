import { BrainCircuit, Sparkles, TrendingUp, ShieldCheck } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface InsightCard {
  title: string
  body: string
  type: 'savings' | 'investment' | 'risk'
  icon: React.ReactNode
}

const insights: InsightCard[] = [
  {
    title: 'Increase SIP by ₹5,000',
    body: 'Based on your surplus of ₹32,000/month and current savings rate of 37%, increasing your SIP contribution by ₹5,000 could help you reach your ₹1 Cr goal 14 months earlier.',
    type: 'investment',
    icon: <TrendingUp className="h-5 w-5" />,
  },
  {
    title: 'Entertainment spend is above budget',
    body: 'You have overspent on entertainment by ₹1,100 this month. Reducing discretionary spending to budget limits could free up an additional ₹13,200/year for investments.',
    type: 'savings',
    icon: <Sparkles className="h-5 w-5" />,
  },
  {
    title: 'Emergency Fund nearly optimal',
    body: 'Your emergency fund is at 68% of the recommended 6-month expense target. At your current savings rate, you will hit 100% within 3 months.',
    type: 'risk',
    icon: <ShieldCheck className="h-5 w-5" />,
  },
]

const typeColors: Record<InsightCard['type'], string> = {
  investment: 'bg-blue-50 text-blue-700 border-blue-200',
  savings: 'bg-amber-50 text-amber-700 border-amber-200',
  risk: 'bg-green-50 text-green-700 border-green-200',
}

export function AIInsightsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">AI Insights</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Powered by Azure AI Foundry — personalised wealth-building recommendations.
        </p>
      </div>

      {/* AI Agent Banner */}
      <Card className="border-2 border-primary/30 bg-primary/5">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center">
              <BrainCircuit className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <CardTitle className="text-base">Nidhi AI Agent</CardTitle>
              <CardDescription>Azure AI Foundry · GPT-4o based financial advisor</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm text-foreground">
            Hi! I've analysed your financial profile. Here are this month's top recommendations to
            optimise your wealth strategy.
          </p>
          <Button size="sm">
            <BrainCircuit className="h-4 w-4 mr-1" />
            Ask AI a question
          </Button>
        </CardContent>
      </Card>

      {/* Insight Cards */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">This Month's Insights</h2>
        {insights.map((insight, i) => (
          <div
            key={i}
            className={`rounded-lg border p-4 ${typeColors[insight.type]}`}
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5">{insight.icon}</div>
              <div className="space-y-1">
                <p className="text-sm font-semibold">{insight.title}</p>
                <p className="text-sm opacity-80">{insight.body}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
