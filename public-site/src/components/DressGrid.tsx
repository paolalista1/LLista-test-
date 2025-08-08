
import React from 'react'
import DressCard from './DressCard'
import type { Dress } from '@/lib/utils'

interface DressGridProps {
  dresses: Dress[]
}

const DressGrid: React.FC<DressGridProps> = ({ dresses }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {dresses.map((dress, index) => (
        <div 
          key={dress.id} 
          className="animate-fade-in"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <DressCard dress={dress} />
        </div>
      ))}
    </div>
  )
}

export default DressGrid
