
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Users, CheckCircle, Clock } from 'lucide-react';
import { format } from 'date-fns';
import confetti from 'canvas-confetti';

interface OwnerPaymentTrackerProps {
  rentals: any[];
}

const OwnerPaymentTracker = ({ rentals }: OwnerPaymentTrackerProps) => {
  const [paidOwners, setPaidOwners] = useState<Set<string>>(new Set());

  // Load payment status from localStorage on component mount
  useEffect(() => {
    const savedPayments = localStorage.getItem('ownerPayments');
    if (savedPayments) {
      try {
        const payments = JSON.parse(savedPayments);
        setPaidOwners(new Set(payments));
      } catch (error) {
        console.error('Error loading payment status:', error);
      }
    }
  }, []);

  // Save payment status to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('ownerPayments', JSON.stringify(Array.from(paidOwners)));
  }, [paidOwners]);

  const toggleOwnerPaid = (rentalId: string) => {
    setPaidOwners(prev => {
      const newSet = new Set(prev);
      if (newSet.has(rentalId)) {
        newSet.delete(rentalId);
      } else {
        newSet.add(rentalId);
        // Trigger confetti when marking as paid
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#10B981', '#059669', '#047857', '#065F46']
        });
      }
      return newSet;
    });
  };

  const confirmedRentals = rentals.filter(rental => rental.status === 'confirmed');

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          Owner Payment Tracking
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Rental Date</TableHead>
              <TableHead>Renter</TableHead>
              <TableHead>Dress</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Amount Due to Owner</TableHead>
              <TableHead>Payment Status</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {confirmedRentals.map((rental) => {
              const ownerShare = (rental.dresses?.price || 0) * 0.7;
              const isPaid = paidOwners.has(rental.id);
              
              return (
                <TableRow key={rental.id} className={isPaid ? 'bg-green-50' : ''}>
                  <TableCell>{format(new Date(rental.rental_start_date), 'MMM d, yyyy')}</TableCell>
                  <TableCell className="font-medium">{rental.renter_name}</TableCell>
                  <TableCell>{rental.dresses?.name}</TableCell>
                  <TableCell>{rental.dresses?.owner_name}</TableCell>
                  <TableCell className="text-blue-600 font-medium">${ownerShare.toFixed(2)}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {isPaid ? (
                        <CheckCircle className="h-4 w-4 text-green-500" />
                      ) : (
                        <Clock className="h-4 w-4 text-orange-500" />
                      )}
                      <Badge variant={isPaid ? 'default' : 'secondary'} className={isPaid ? 'bg-green-100 text-green-800' : ''}>
                        {isPaid ? 'Paid' : 'Pending'}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant={isPaid ? 'outline' : 'default'}
                      size="sm"
                      onClick={() => toggleOwnerPaid(rental.id)}
                      className={isPaid ? 'border-green-500 text-green-700' : 'bg-green-600 hover:bg-green-700'}
                    >
                      {isPaid ? 'Mark Unpaid' : 'Mark Paid'}
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export default OwnerPaymentTracker;
