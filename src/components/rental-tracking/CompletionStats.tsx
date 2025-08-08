
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, Calendar, CheckCircle, TrendingUp } from 'lucide-react';
import { RentalWithDressName } from '@/hooks/useRentals';
import { startOfWeek, startOfMonth, format } from 'date-fns';

interface CompletionStatsProps {
  rentals: RentalWithDressName[];
}

const CompletionStats: React.FC<CompletionStatsProps> = ({ rentals }) => {
  const now = new Date();
  const startOfThisWeek = startOfWeek(now);
  const startOfThisMonth = startOfMonth(now);

  const completedRentals = rentals.filter(rental => rental.status === 'completed');
  
  const weeklyCompleted = completedRentals.filter(rental => 
    new Date(rental.rental_start_date) >= startOfThisWeek
  ).length;

  const monthlyCompleted = completedRentals.filter(rental => 
    new Date(rental.rental_start_date) >= startOfThisMonth
  ).length;

  const totalCompleted = completedRentals.length;
  const activeRentals = rentals.filter(rental => rental.status !== 'completed').length;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      <Card className="bg-gradient-to-br from-secondary-50 to-secondary-100">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-secondary-700">This Week</CardTitle>
          <Calendar className="h-4 w-4 text-secondary-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-secondary-600">{weeklyCompleted}</div>
          <p className="text-xs text-secondary-600">
            Week of {format(startOfThisWeek, 'MMM d')} 🎉
          </p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-secondary-50 to-secondary-100">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-secondary-700">This Month</CardTitle>
          <TrendingUp className="h-4 w-4 text-secondary-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-secondary-600">{monthlyCompleted}</div>
          <p className="text-xs text-secondary-600">
            {format(now, 'MMMM yyyy')} 📊
          </p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-secondary-50 to-secondary-100">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-secondary-700">Total Done</CardTitle>
          <Trophy className="h-4 w-4 text-secondary-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-secondary-600">{totalCompleted}</div>
          <p className="text-xs text-secondary-600">All time 🏆</p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-secondary-50 to-secondary-100">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-secondary-700">Active Now</CardTitle>
          <CheckCircle className="h-4 w-4 text-secondary-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-secondary-600">{activeRentals}</div>
          <p className="text-xs text-secondary-600">In progress 🚀</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default CompletionStats;
