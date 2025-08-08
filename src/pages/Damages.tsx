
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, AlertTriangle, Package, DollarSign } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import DamageReportForm from '@/components/damages/DamageReportForm';
import DamageTrackingButtons from '@/components/damages/DamageTrackingButtons';

interface SimpleDamage {
  id: string;
  dress_id: string;
  rental_id?: string;
  renter_name?: string;
  damage_type: string;
  damage_description?: string;
  cost?: number;
  owner_alerted: boolean;
  taken_to_service: boolean;
  paid_by_renter: boolean;
  picked_up: boolean;
  returned_to_owner: boolean;
  created_at: string;
}

interface DressInfo {
  dress_number: string;
  dress_owner: string;
}

const Damages = () => {
  const [showReportForm, setShowReportForm] = useState(false);

  // Fetch damages without complex relationships
  const { data: damages = [], isLoading, refetch } = useQuery({
    queryKey: ['damages'],
    queryFn: async (): Promise<SimpleDamage[]> => {
      const { data, error } = await supabase
        .from('damages')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    },
  });

  // Fetch dress info separately
  const { data: dressesInfo = {} } = useQuery({
    queryKey: ['dresses-info'],
    queryFn: async (): Promise<Record<string, DressInfo>> => {
      const { data, error } = await supabase
        .from('dresses')
        .select('id, dress_number, dress_owner');

      if (error) throw error;
      
      const dressMap: Record<string, DressInfo> = {};
      data?.forEach(dress => {
        dressMap[dress.id] = {
          dress_number: dress.dress_number,
          dress_owner: dress.dress_owner || 'Unknown'
        };
      });
      return dressMap;
    },
  });

  const activeDamages = damages.filter(damage => !damage.returned_to_owner);
  const resolvedDamages = damages.filter(damage => damage.returned_to_owner);

  const getStatusColor = (damage: SimpleDamage) => {
    if (damage.returned_to_owner) return 'bg-green-100 text-green-800';
    if (damage.picked_up) return 'bg-blue-100 text-blue-800';
    if (damage.taken_to_service) return 'bg-yellow-100 text-yellow-800';
    if (damage.owner_alerted) return 'bg-orange-100 text-orange-800';
    return 'bg-red-100 text-red-800';
  };

  const getStatusText = (damage: SimpleDamage) => {
    if (damage.returned_to_owner) return 'Resolved';
    if (damage.picked_up) return 'Picked Up';
    if (damage.taken_to_service) return 'In Service';
    if (damage.owner_alerted) return 'Owner Alerted';
    return 'Reported';
  };

  if (isLoading) {
    return (
      <div className="w-full py-10 px-8 text-base">
        <p>Loading damages...</p>
      </div>
    );
  }

  const totalCosts = damages.reduce((sum, d) => sum + (d.cost || 0), 0);

  return (
    <div className="w-full py-10 px-8 text-base">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-4xl font-bold">Damage Tracking</h1>
          <p className="text-gray-600 mt-2 text-lg">Track and manage dress damages through the repair process</p>
        </div>
        <Button onClick={() => setShowReportForm(true)} className="text-base px-6 py-3">
          <Plus className="h-5 w-5 mr-2" />
          Report Damage
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <AlertTriangle className="h-10 w-10 text-red-500" />
              <div className="ml-4">
                <p className="text-base font-medium text-gray-600">Active Damages</p>
                <p className="text-3xl font-bold">{activeDamages.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <Package className="h-10 w-10 text-blue-500" />
              <div className="ml-4">
                <p className="text-base font-medium text-gray-600">Resolved</p>
                <p className="text-3xl font-bold">{resolvedDamages.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center">
              <DollarSign className="h-10 w-10 text-green-500" />
              <div className="ml-4">
                <p className="text-base font-medium text-gray-600">Total Costs</p>
                <p className="text-3xl font-bold">
                  ${totalCosts.toFixed(2)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Damages */}
      <div className="mb-8">
        <h2 className="text-3xl font-semibold mb-4 flex items-center gap-2">
          <AlertTriangle className="h-7 w-7 text-red-500" />
          Active Damages ({activeDamages.length})
        </h2>
        
        {activeDamages.length === 0 ? (
          <Card>
            <CardContent className="p-6 text-center text-gray-500 text-lg">
              No active damages to track.
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {activeDamages.map((damage) => {
              const dressInfo = dressesInfo[damage.dress_id];
              return (
                <Card key={damage.id} className="border-l-4 border-l-red-500">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl">
                          Dress #{dressInfo?.dress_number || 'Unknown'} - {damage.damage_type}
                        </CardTitle>
                        <p className="text-base text-gray-600">
                          Owner: {dressInfo?.dress_owner || 'Unknown'}
                        </p>
                        {damage.renter_name && (
                          <p className="text-base text-gray-600">
                            Renter: {damage.renter_name}
                          </p>
                        )}
                      </div>
                      <Badge className={getStatusColor(damage)}>
                        {getStatusText(damage)}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    {damage.damage_description && (
                      <p className="text-base mb-3">
                        <strong>Description:</strong> {damage.damage_description}
                      </p>
                    )}
                    {damage.cost && (
                      <p className="text-base mb-3">
                        <strong>Estimated Cost:</strong> ${damage.cost}
                      </p>
                    )}
                    <DamageTrackingButtons damageId={damage.id} onUpdate={refetch} />
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Resolved Damages */}
      <div>
        <h2 className="text-3xl font-semibold mb-4 flex items-center gap-2">
          <Package className="h-7 w-7 text-green-500" />
          Resolved Damages ({resolvedDamages.length})
        </h2>
        
        {resolvedDamages.length === 0 ? (
          <Card>
            <CardContent className="p-6 text-center text-gray-500 text-lg">
              No resolved damages yet.
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {resolvedDamages.map((damage) => {
              const dressInfo = dressesInfo[damage.dress_id];
              return (
                <Card key={damage.id} className="border-l-4 border-l-green-500">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">
                      Dress #{dressInfo?.dress_number || 'Unknown'}
                    </CardTitle>
                    <p className="text-base text-gray-600">{damage.damage_type}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-1 text-base">
                      <p><strong>Owner:</strong> {dressInfo?.dress_owner || 'Unknown'}</p>
                      {damage.cost && (
                        <p><strong>Cost:</strong> ${damage.cost}</p>
                      )}
                      <Badge className={getStatusColor(damage)}>
                        {getStatusText(damage)}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      {/* Report Form Dialog */}
      {showReportForm && (
        <DamageReportForm
          onSuccess={() => {
            setShowReportForm(false);
            refetch();
          }}
        />
      )}
    </div>
  );
};

export default Damages;
