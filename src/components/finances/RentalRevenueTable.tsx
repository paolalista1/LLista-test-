
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { CheckCircle, Edit, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { supabase } from '@/integrations/supabase/client';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import EditRentalDialog from '../rental-tracking/EditRentalDialog';

interface RentalRevenueTableProps {
  rentals: any[];
  rentalIdMap: Record<string, number>;
}

const RentalRevenueTable = ({ rentals, rentalIdMap }: RentalRevenueTableProps) => {
  const [editingRental, setEditingRental] = useState<any>(null);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const queryClient = useQueryClient();

  // Sort rentals by creation date (newest first) but maintain sequential ID ordering
  const sortedRentals = [...rentals].sort((a, b) => 
    new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  // Format date with proper timezone handling
  const formatRentalDate = (dateString: string) => {
    // Parse the date as a local date to avoid timezone shifts
    const [year, month, day] = dateString.split('-').map(Number);
    const localDate = new Date(year, month - 1, day);
    return format(localDate, 'MMM d, yyyy');
  };

  const handleDeleteRental = async (rentalId: string) => {
    setIsDeleting(rentalId);
    try {
      const { error } = await supabase
        .from('rentals')
        .delete()
        .eq('id', rentalId);

      if (error) throw error;

      toast.success('Rental deleted successfully');
      queryClient.invalidateQueries({ queryKey: ['finances'] });
      queryClient.invalidateQueries({ queryKey: ['founder-profits'] });
    } catch (error) {
      console.error('Error deleting rental:', error);
      toast.error('Failed to delete rental');
    } finally {
      setIsDeleting(null);
    }
  };

  const handleEditSuccess = () => {
    setEditingRental(null);
    queryClient.invalidateQueries({ queryKey: ['finances'] });
    queryClient.invalidateQueries({ queryKey: ['founder-profits'] });
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Revenue Breakdown by Rental</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Date of Rental</TableHead>
                <TableHead>Renter</TableHead>
                <TableHead>Dress</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Rental Price</TableHead>
                <TableHead>Your 30%</TableHead>
                <TableHead>Owner 70%</TableHead>
                <TableHead>Owner Paid</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedRentals.map((rental) => {
                const price = rental.dresses?.price || 0;
                const companyShare = price * 0.3;
                const ownerShare = price * 0.7;
                const rentalId = rentalIdMap[rental.id];
                
                return (
                  <TableRow key={rental.id}>
                    <TableCell className="font-medium">#{rentalId}</TableCell>
                    <TableCell>{formatRentalDate(rental.rental_start_date)}</TableCell>
                    <TableCell className="font-medium">{rental.renter_name}</TableCell>
                    <TableCell>{rental.dresses?.name}</TableCell>
                    <TableCell>{rental.dresses?.owner_name}</TableCell>
                    <TableCell>${price.toFixed(2)}</TableCell>
                    <TableCell className="text-green-600 font-medium">${companyShare.toFixed(2)}</TableCell>
                    <TableCell className="text-blue-600 font-medium">${ownerShare.toFixed(2)}</TableCell>
                    <TableCell className="text-center">
                      {rental.paid_owner ? (
                        <div className="flex items-center justify-center">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span className="ml-1 text-green-600 text-xs font-medium">Paid</span>
                        </div>
                      ) : (
                        <span className="text-gray-400 text-xs">Pending</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setEditingRental(rental)}
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-red-600 hover:text-red-700 border-red-200 hover:border-red-300"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete Rental</AlertDialogTitle>
                              <AlertDialogDescription>
                                Are you sure you want to delete this rental for {rental.renter_name}? 
                                This action cannot be undone and will also remove any associated profit records.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => handleDeleteRental(rental.id)}
                                disabled={isDeleting === rental.id}
                                className="bg-red-600 hover:bg-red-700"
                              >
                                {isDeleting === rental.id ? 'Deleting...' : 'Delete'}
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {editingRental && (
        <EditRentalDialog
          rental={editingRental}
          isOpen={!!editingRental}
          onClose={() => setEditingRental(null)}
          onUpdate={handleEditSuccess}
        />
      )}
    </>
  );
};

export default RentalRevenueTable;
