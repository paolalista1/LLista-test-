
import { useState, useMemo } from 'react';
import { useDresses } from '@/hooks/useDresses';

export const useInventoryState = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [ownerFilter, setOwnerFilter] = useState('all');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(25); // Changed from 50 to 25

  const { data: dressesResult, isLoading, error, refetch } = useDresses({
    page: currentPage,
    limit: pageSize,
    search: searchQuery,
    ownerFilter,
    availabilityFilter
  });

  const dresses = dressesResult?.data || [];
  const totalCount = dressesResult?.count || 0;
  const totalPages = Math.ceil(totalCount / pageSize);

  // Get unique owners for filter dropdown - we'll need a separate query for this
  const uniqueOwners = useMemo(() => {
    // For simplicity, we'll use the current page's data
    // In a real app, you might want a separate query for all unique owners
    return [...new Set(dresses.map(dress => dress.dress_owner).filter(Boolean))];
  }, [dresses]);

  return {
    searchQuery,
    setSearchQuery,
    ownerFilter,
    setOwnerFilter,
    availabilityFilter,
    setAvailabilityFilter,
    isAddDialogOpen,
    setIsAddDialogOpen,
    dresses,
    allDresses: dresses, // For backward compatibility
    isLoading,
    error,
    refetch,
    uniqueOwners,
    // Pagination
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    totalCount,
    totalPages,
    hasNextPage: currentPage < totalPages,
    hasPreviousPage: currentPage > 1,
  };
};
