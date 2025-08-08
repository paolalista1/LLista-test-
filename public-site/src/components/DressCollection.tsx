
import React, { useState, useMemo } from 'react'
import { useDresses } from '@/hooks/useDresses'
import DressCard from './DressCard'
import DressFilters from './DressFilters'
import DressGrid from './DressGrid'
import LoadingSpinner from './LoadingSpinner'
import EmptyState from './EmptyState'

const DressCollection = () => {
  const { data: dresses = [], isLoading, error } = useDresses()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilters, setSelectedFilters] = useState({
    availability: 'all', // all, rent, sale, try-on
    status: 'available', // all, available, rented
    owner: 'all',
    priceRange: 'all' // all, under-100, 100-200, 200-300, over-300
  })

  const filteredDresses = useMemo(() => {
    const filtered = dresses.filter(dress => {
      // Search filter
      const matchesSearch = dress.dress_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           dress.color?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           dress.type?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           dress.dress_brand?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           dress.dress_owner?.toLowerCase().includes(searchQuery.toLowerCase())

      // Availability filter
      const matchesAvailability = selectedFilters.availability === 'all' ||
        (selectedFilters.availability === 'rent' && dress.rent_or_sale === 'rent' && dress.rental_availability) ||
        (selectedFilters.availability === 'sale' && (dress.rent_or_sale === 'sale' || dress.rent_or_sale === 'both')) ||
        (selectedFilters.availability === 'try-on' && dress.try_on_availability)

      // Status filter
      const matchesStatus = selectedFilters.status === 'all' ||
        (selectedFilters.status === 'available' && dress.rental_availability) ||
        (selectedFilters.status === 'rented' && !dress.rental_availability)

      // Owner filter
      const matchesOwner = selectedFilters.owner === 'all' || dress.dress_owner === selectedFilters.owner

      // Price range filter
      const price = dress.rent_price || 0
      const matchesPriceRange = selectedFilters.priceRange === 'all' ||
        (selectedFilters.priceRange === 'under-100' && price < 100) ||
        (selectedFilters.priceRange === '100-200' && price >= 100 && price < 200) ||
        (selectedFilters.priceRange === '200-300' && price >= 200 && price < 300) ||
        (selectedFilters.priceRange === 'over-300' && price >= 300)

      return matchesSearch && matchesAvailability && matchesStatus && matchesOwner && matchesPriceRange
    })

    // Apply the same robust sorting to filtered results
    return filtered.sort((a, b) => {
      // Extract only numbers from dress_number strings
      const numA = parseInt(a.dress_number.replace(/\D/g, '')) || 0;
      const numB = parseInt(b.dress_number.replace(/\D/g, '')) || 0;
      return numB - numA; // Descending order (highest numbers first)
    })
  }, [dresses, searchQuery, selectedFilters])

  const availableOwners = useMemo(() => {
    return [...new Set(dresses.map(dress => dress.dress_owner).filter(Boolean))].sort()
  }, [dresses])

  if (isLoading) return <LoadingSpinner />
  if (error) return <div className="text-center py-12 text-red-600">Error loading dresses</div>

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
          Find Your Perfect Dress
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Browse our curated collection of beautiful dresses available for rent, sale, and try-on appointments.
        </p>
      </div>

      {/* Filters */}
      <DressFilters 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        filters={selectedFilters}
        onFiltersChange={setSelectedFilters}
        availableOwners={availableOwners}
      />

      {/* Results Summary */}
      <div className="mb-6">
        <p className="text-gray-600">
          Showing {filteredDresses.length} of {dresses.length} dresses
        </p>
      </div>

      {/* Dress Grid */}
      {filteredDresses.length > 0 ? (
        <DressGrid dresses={filteredDresses} />
      ) : (
        <EmptyState 
          hasFilters={searchQuery !== '' || Object.values(selectedFilters).some(filter => filter !== 'all' && filter !== 'available')}
          onClearFilters={() => {
            setSearchQuery('')
            setSelectedFilters({
              availability: 'all',
              status: 'available',
              owner: 'all',
              priceRange: 'all'
            })
          }}
        />
      )}
    </div>
  )
}

export default DressCollection
