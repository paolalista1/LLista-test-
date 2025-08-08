
import { supabase } from '@/integrations/supabase/client';

export const consolidateFounderProfits = async () => {
  console.log('Starting founder profit consolidation...');
  
  try {
    // Fetch all existing founder profits
    const { data: existingProfits, error: fetchError } = await supabase
      .from('founder_profits')
      .select('*')
      .order('profit_date', { ascending: true });

    if (fetchError) {
      console.error('Error fetching existing profits:', fetchError);
      throw fetchError;
    }

    console.log('Existing profits:', existingProfits);

    // Group by founder name and calculate totals
    const founderTotals = existingProfits.reduce((acc, profit) => {
      const founderName = profit.founder_name;
      if (!acc[founderName]) {
        acc[founderName] = {
          total: 0,
          count: 0,
          earliestDate: profit.profit_date,
          latestDate: profit.profit_date
        };
      }
      
      acc[founderName].total += Number(profit.profit_amount) || 0;
      acc[founderName].count += 1;
      
      // Track date range
      if (profit.profit_date < acc[founderName].earliestDate) {
        acc[founderName].earliestDate = profit.profit_date;
      }
      if (profit.profit_date > acc[founderName].latestDate) {
        acc[founderName].latestDate = profit.profit_date;
      }
      
      return acc;
    }, {} as Record<string, { total: number; count: number; earliestDate: string; latestDate: string }>);

    console.log('Founder totals:', founderTotals);

    // Delete all existing profit entries
    const { error: deleteError } = await supabase
      .from('founder_profits')
      .delete()
      .neq('id', '00000000-0000-0000-0000-000000000000'); // Delete all rows

    if (deleteError) {
      console.error('Error deleting existing profits:', deleteError);
      throw deleteError;
    }

    console.log('Deleted all existing profit entries');

    // Create consolidated entries
    const consolidatedEntries = Object.entries(founderTotals).map(([founderName, data]) => ({
      founder_name: founderName,
      rental_id: null, // null for consolidated historical entries
      profit_amount: data.total,
      profit_date: '2025-04-01', // Set consolidated date to April 2025
    }));

    console.log('Creating consolidated entries:', consolidatedEntries);

    // Insert consolidated entries
    const { error: insertError } = await supabase
      .from('founder_profits')
      .insert(consolidatedEntries);

    if (insertError) {
      console.error('Error inserting consolidated profits:', insertError);
      throw insertError;
    }

    console.log('Successfully consolidated founder profits');
    return {
      success: true,
      message: 'Founder profits have been successfully consolidated',
      consolidatedEntries
    };

  } catch (error) {
    console.error('Error in consolidation process:', error);
    throw error;
  }
};
