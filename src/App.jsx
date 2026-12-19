
import { useState } from 'react'
import Dashboard from './components/Dashboard'

function App() {
  const [showDashboard, setShowDashboard] = useState(false)

  if (showDashboard) {
    return <Dashboard />
  }

  return (
    <div>
      <div className="p-5">
        <button
          onClick={() => setShowDashboard(true)}
          className="bg-pink-500 text-white px-5 py-3 rounded-full"
        >
          Open My Dashboard
        </button>
      </div>
    </div>
  )
}

export default App
