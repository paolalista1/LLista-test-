
import React from 'react'
import { Search, Filter } from 'lucide-react'

interface DressFiltersProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  filters: {
    availability: string
    status: string
    owner: string
    priceRange: string
  }
  onFiltersChange: (filters: any) => void
  availableOwners: string[]
}

const DressFilters: React.FC<DressFiltersProps> = ({
  searchQuery,
  onSearchChange,
  filters,
  onFiltersChange,
  availableOwners
}) => {
  const updateFilter = (key: string, value: string) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  return (
    <div className="bg-white card p-6 mb-8">
      <div className="flex items-center mb-4">
        <Filter className="h-5 w-5 text-gray-400 mr-2" />
        <h3 className="text-lg font-semibold text-gray-900">Filter Dresses</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Search */}
        <div className="lg:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Search
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search dresses..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="input pl-10"
            />
          </div>
        </div>

        {/* Availability */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Type
          </label>
          <select
            value={filters.availability}
            onChange={(e) => updateFilter('availability', e.target.value)}
            className="input"
          >
            <option value="all">All Types</option>
            <option value="rent">For Rent</option>
            <option value="sale">For Sale</option>
            <option value="try-on">Try-On Available</option>
          </select>
        </div>

        {/* Status */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Status
          </label>
          <select
            value={filters.status}
            onChange={(e) => updateFilter('status', e.target.value)}
            className="input"
          >
            <option value="available">Available</option>
            <option value="all">All Status</option>
            <option value="rented">Currently Rented</option>
            <option value="sold">Sold</option>
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Price Range
          </label>
          <select
            value={filters.priceRange}
            onChange={(e) => updateFilter('priceRange', e.target.value)}
            className="input"
          >
            <option value="all">All Prices</option>
            <option value="under-100">Under $100</option>
            <option value="100-200">$100 - $200</option>
            <option value="200-300">$200 - $300</option>
            <option value="over-300">Over $300</option>
          </select>
        </div>
      </div>
    </div>
  )
}

export default DressFilters
