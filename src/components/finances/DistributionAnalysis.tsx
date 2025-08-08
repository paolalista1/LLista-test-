
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';

interface DistributionCalculation {
  founder1Received: number;
  founder2Received: number;
  totalRevenue: number;
  companyShare: number;
  eachFounderShare: number;
  founder1Balance: number;
  founder2Balance: number;
  transferAmount: number;
  transferDirection: string;
  founder1ActualCompanyShare: number;
  founder2ActualCompanyShare: number;
}

interface DistributionAnalysisProps {
  calculation: DistributionCalculation;
  paymentConfirmed: boolean;
  onConfirmPayment: () => void;
}

const DistributionAnalysis = ({ calculation, paymentConfirmed, onConfirmPayment }: DistributionAnalysisProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Distribution Analysis
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-semibold">Current Collection</h4>
            <div className="text-sm">
              <div>Paola received: ${calculation.founder1Received.toFixed(2)}</div>
              <div>Bean received: ${calculation.founder2Received.toFixed(2)}</div>
              <div className="font-semibold border-t pt-1">
                Total: ${calculation.totalRevenue.toFixed(2)}
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold">Company Share Distribution (30%)</h4>
            <div className="text-sm">
              <div>Total company share: ${calculation.companyShare.toFixed(2)}</div>
              <div>Each founder should get: ${calculation.eachFounderShare.toFixed(2)}</div>
            </div>
          </div>
        </div>

        <div className="border-t pt-4">
          <h4 className="font-semibold mb-2">Current Company Share Status</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <div>Paola's company share: ${calculation.founder1ActualCompanyShare.toFixed(2)}</div>
              <div className={`font-medium ${calculation.founder1Balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                Balance: {calculation.founder1Balance >= 0 ? '+' : ''}${calculation.founder1Balance.toFixed(2)}
              </div>
            </div>
            <div>
              <div>Bean's company share: ${calculation.founder2ActualCompanyShare.toFixed(2)}</div>
              <div className={`font-medium ${calculation.founder2Balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                Balance: {calculation.founder2Balance >= 0 ? '+' : ''}${calculation.founder2Balance.toFixed(2)}
              </div>
            </div>
          </div>
        </div>

        {calculation.transferAmount > 0 && (
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h4 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
              <ArrowRight className="h-4 w-4" />
              Recommended Transfer
            </h4>
            <div className="text-blue-700">
              {calculation.transferDirection === 'founder1-to-founder2' ? (
                <span>Paola should transfer <strong>${calculation.transferAmount.toFixed(2)}</strong> to Bean</span>
              ) : (
                <span>Bean should transfer <strong>${calculation.transferAmount.toFixed(2)}</strong> to Paola</span>
              )}
            </div>
          </div>
        )}

        {calculation.transferAmount === 0 && (
          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <div className="text-green-700 font-medium">✅ Payments are perfectly balanced!</div>
          </div>
        )}

        <div className="flex justify-center pt-4">
          {!paymentConfirmed ? (
            <Button onClick={onConfirmPayment} className="bg-green-600 hover:bg-green-700">
              Confirm Distribution Complete
            </Button>
          ) : (
            <div className="flex items-center gap-2 text-green-600 font-medium">
              <CheckCircle className="h-5 w-5" />
              Distribution Confirmed!
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default DistributionAnalysis;
