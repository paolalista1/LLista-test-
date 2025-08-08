
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Calendar, Search, Edit, CheckCircle } from 'lucide-react';
import { format, parseISO, isToday, isTomorrow } from 'date-fns';
import { RentalWithDressName } from '@/hooks/useRentals';

interface CalendarEntry {
  id?: string;
  date: string;
  content: string;
}

interface AppointmentSidebarProps {
  rentals: RentalWithDressName[] | undefined;
  calendarEntries: Record<string, CalendarEntry>;
}

const AppointmentSidebar: React.FC<AppointmentSidebarProps> = ({ 
  rentals, 
  calendarEntries 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDate, setFilterDate] = useState('all');

  // Combine all appointments
  const allAppointments = React.useMemo(() => {
    const appointments: Array<{
      id: string;
      type: 'rental' | 'calendar';
      date: string;
      time?: string;
      title: string;
      participant: string;
      status: string;
    }> = [];

    // Add rental appointments
    rentals?.forEach(rental => {
      appointments.push({
        id: `rental-${rental.id}`,
        type: 'rental',
        date: rental.rental_start_date,
        title: `Dress #${rental.dresses?.dress_number} - Rental Event`,
        participant: rental.renter_name,
        status: rental.status
      });

      if (rental.pickup_time) {
        appointments.push({
          id: `rental-pickup-${rental.id}`,
          type: 'rental',
          date: format(parseISO(rental.pickup_time), 'yyyy-MM-dd'),
          time: format(parseISO(rental.pickup_time), 'h:mm a'),
          title: `Dress #${rental.dresses?.dress_number} - Owner Drop-off`,
          participant: rental.dresses?.dress_owner || 'Owner',
          status: 'scheduled'
        });
      }
    });

    // Add calendar appointments
    Object.values(calendarEntries).forEach(entry => {
      try {
        const parsed = JSON.parse(entry.content);
        const entries = Array.isArray(parsed) ? parsed : [parsed];
        
        entries.forEach((entryData, index) => {
          const hasContent = Object.values(entryData).some(v => v && v !== '');
          if (hasContent) {
            appointments.push({
              id: `calendar-${entry.id}-${index}`,
              type: 'calendar',
              date: entry.date,
              time: entryData.time,
              title: `${entryData.dress} - ${entryData.activity}`,
              participant: entryData.person || 'Unknown',
              status: 'scheduled'
            });
          }
        });
      } catch {
        if (entry.content.trim()) {
          appointments.push({
            id: `calendar-${entry.id}`,
            type: 'calendar',
            date: entry.date,
            title: 'Note',
            participant: '',
            status: 'scheduled'
          });
        }
      }
    });

    return appointments.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [rentals, calendarEntries]);

  // Filter appointments
  const filteredAppointments = allAppointments.filter(appt => {
    const matchesSearch = !searchTerm || 
      appt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appt.participant.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDate = filterDate === 'all' || 
      (filterDate === 'today' && isToday(parseISO(appt.date))) ||
      (filterDate === 'tomorrow' && isTomorrow(parseISO(appt.date))) ||
      (filterDate === 'week' && new Date(appt.date) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000));

    return matchesSearch && matchesDate;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'scheduled': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getDateLabel = (date: string) => {
    const apptDate = parseISO(date);
    if (isToday(apptDate)) return 'Today';
    if (isTomorrow(apptDate)) return 'Tomorrow';
    return format(apptDate, 'MMM d');
  };

  return (
    <Card className="h-[600px] flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Appointments ({filteredAppointments.length})
        </CardTitle>
        
        <div className="space-y-2">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search appointments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-8"
            />
          </div>
          
          <Select value={filterDate} onValueChange={setFilterDate}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Dates</SelectItem>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="tomorrow">Tomorrow</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 overflow-y-auto space-y-2 pt-0">
        {filteredAppointments.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            No appointments found
          </div>
        ) : (
          filteredAppointments.map((appt) => (
            <Card key={appt.id} className="p-3 border border-gray-200 hover:border-gray-300 transition-colors">
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm truncate">{appt.title}</div>
                    <div className="text-xs text-gray-600 flex items-center gap-2">
                      <span>{getDateLabel(appt.date)}</span>
                      {appt.time && (
                        <>
                          <span>•</span>
                          <span>{appt.time}</span>
                        </>
                      )}
                    </div>
                    {appt.participant && (
                      <div className="text-xs text-gray-500 truncate">
                        {appt.participant}
                      </div>
                    )}
                  </div>
                  <Badge className={`text-xs ${getStatusColor(appt.status)}`}>
                    {appt.status}
                  </Badge>
                </div>
              </div>
            </Card>
          ))
        )}
      </CardContent>
    </Card>
  );
};

export default AppointmentSidebar;
