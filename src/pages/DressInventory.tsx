
import React, { useState } from 'react';
import { useInventoryState } from '@/hooks/useInventoryState';
import InventoryHeader from '@/components/inventory/InventoryHeader';
import InventoryFilters from '@/components/inventory/InventoryFilters';
import PaginatedInventoryGrid from '@/components/inventory/PaginatedInventoryGrid';
import AddDressForm from '@/components/AddDressForm';
import BulkDressImport from '@/components/BulkDressImport';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

const DressInventory = () => {
  const {
    searchQuery,
    setSearchQuery,
    ownerFilter,
    setOwnerFilter,
    availabilityFilter,
    setAvailabilityFilter,
    isAddDialogOpen,
    setIsAddDialogOpen,
    dresses,
    isLoading,
    error,
    refetch,
    uniqueOwners,
    currentPage,
    setCurrentPage,
    pageSize,
    setPageSize,
    totalCount,
    totalPages,
    hasNextPage,
    hasPreviousPage,
  } = useInventoryState();

  if (isLoading) {
    return (
      <div className="container mx-auto max-w-full py-6">
        <div className="text-center py-12">
          <div className="text-slate-600 flex items-center justify-center gap-2">
            <RefreshCw className="h-5 w-5 animate-spin" />
            Loading inventory...
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto max-w-full py-6">
        <Alert variant="destructive" className="mb-6">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription className="flex items-center justify-between">
            <span>Error loading inventory: {error.message}</span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              className="ml-4"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry
            </Button>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-full py-6">
      <InventoryHeader 
        onAddDress={() => setIsAddDialogOpen(true)}
        totalDresses={totalCount}
        onInventoryUpdate={refetch}
      />

      <InventoryFilters
        searchQuery={searchQuery}
        onSearchChange={(value) => {
          setSearchQuery(value);
          setCurrentPage(1); // Reset to first page when searching
        }}
        ownerFilter={ownerFilter}
        onOwnerFilterChange={(value) => {
          setOwnerFilter(value);
          setCurrentPage(1); // Reset to first page when filtering
        }}
        availabilityFilter={availabilityFilter}
        onAvailabilityFilterChange={(value) => {
          setAvailabilityFilter(value);
          setCurrentPage(1); // Reset to first page when filtering
        }}
        uniqueOwners={uniqueOwners as string[]}
      />

      <PaginatedInventoryGrid
        dresses={dresses}
        onDressUpdate={refetch}
        currentPage={currentPage}
        totalPages={totalPages}
        totalCount={totalCount}
        pageSize={pageSize}
        hasNextPage={hasNextPage}
        hasPreviousPage={hasPreviousPage}
        onPageChange={setCurrentPage}
        onPageSizeChange={(size) => {
          setPageSize(size);
          setCurrentPage(1); // Reset to first page when changing page size
        }}
      />

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] w-full">
          <DialogHeader>
            <DialogTitle>Add Dress(es)</DialogTitle>
          </DialogHeader>
          <Tabs defaultValue="single" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="single">Single Dress</TabsTrigger>
              <TabsTrigger value="bulk">Bulk Import</TabsTrigger>
            </TabsList>
            <TabsContent value="single" className="mt-4">
              <AddDressForm
                onSuccess={() => {
                  setIsAddDialogOpen(false);
                  refetch();
                }}
              />
            </TabsContent>
            <TabsContent value="bulk" className="mt-4">
              <BulkDressImport
                onSuccess={() => {
                  setIsAddDialogOpen(false);
                  refetch();
                }}
              />
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DressInventory;
