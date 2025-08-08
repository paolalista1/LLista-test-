
import React from 'react'
import { Search, Package } from 'lucide-react'

interface EmptyStateProps {
  hasFilters: boolean
  onClearFilters: () => void
}

const EmptyState: React.FC<EmptyStateProps> = ({ hasFilters, onClearFilters }) => {
  if (hasFilters) {
    return (
      <div className="text-center py-12">
        <Search className="mx-auto h-12 w-12 text-gray-400 mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No dresses found</h3>
        <p className="text-gray-600 mb-4">
          Try adjusting your search terms or filters
        </p>
        <button 
          onClick={onClearFilters}
          className="btn-primary"
        >
          Clear all filters
        </button>
      </div>
    )
  }

  return (
    <div className="text-center py-12">
      <Package className="mx-auto h-12 w-12 text-gray-400 mb-4" />
      <h3 className="text-lg font-medium text-gray-900 mb-2">No dresses available</h3>
      <p className="text-gray-600">
        Check back soon for new additions to our collection!
      </p>
    </div>
  )
}

export default EmptyState
