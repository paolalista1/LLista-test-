
import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'sonner'
import Layout from './components/Layout'
import DressInventory from './pages/DressInventory'
import RentalRequests from './pages/RentalRequests'
import RentalTracking from './pages/RentalTracking'
import Schedule from './pages/Schedule'
import Finances from './pages/Finances'
import Damages from './pages/Damages'
import NotFound from './pages/NotFound'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
    },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Schedule />} />
            <Route path="/schedule" element={<Schedule />} />
            <Route path="/inventory" element={<DressInventory />} />
            <Route path="/rental-requests" element={<RentalRequests />} />
            <Route path="/rental-tracking" element={<RentalTracking />} />
            <Route path="/finances" element={<Finances />} />
            <Route path="/damages" element={<Damages />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </Router>
      <Toaster />
    </QueryClientProvider>
  )
}

export default App
