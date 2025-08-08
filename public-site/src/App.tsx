
import React from 'react'
import DressCollection from './components/DressCollection'
import Header from './components/Header'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <DressCollection />
      </main>
      <Footer />
    </div>
  )
}

export default App
