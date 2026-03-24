import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { DashboardPage } from '@/pages/DashboardPage'
import { WealthTrackingPage } from '@/pages/WealthTrackingPage'
import { BudgetingPage } from '@/pages/BudgetingPage'
import { AIInsightsPage } from '@/pages/AIInsightsPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="wealth-tracking" element={<WealthTrackingPage />} />
          <Route path="budgeting" element={<BudgetingPage />} />
          <Route path="ai-insights" element={<AIInsightsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
