
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import confetti from 'canvas-confetti';
import PaymentOptimizerForm from './PaymentOptimizerForm';
import PaymentSummaryCard from './PaymentSummaryCard';
import DistributionAnalysis from './DistributionAnalysis';

interface PaymentEntry {
  id: string;
  amount: number;
  receivedBy: 'founder1' | 'founder2';
  date: string;
  renterName: string;
}

interface DailyPaymentSummary {
  date: string;
  paolaTotal: number;
  beanTotal: number;
  payments: PaymentEntry[];
}

const PaymentOptimizer = () => {
  const [payments, setPayments] = useState<PaymentEntry[]>([]);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [newPayment, setNewPayment] = useState({
    amount: '',
    receivedBy: 'founder1' as 'founder1' | 'founder2',
    renterName: ''
  });

  // Generate a unique session key based on current payments
  const getSessionKey = (payments: PaymentEntry[]) => {
    if (payments.length === 0) return '';
    const sortedPayments = [...payments].sort((a, b) => a.id.localeCompare(b.id));
    return `session_${sortedPayments.map(p => p.id).join('_')}`;
  };

  // Load payments from localStorage on component mount
  useEffect(() => {
    const savedPayments = localStorage.getItem('paymentOptimizer_payments');
    
    if (savedPayments) {
      try {
        const parsedPayments = JSON.parse(savedPayments);
        setPayments(parsedPayments);
      } catch (error) {
        console.error('Error parsing saved payments:', error);
      }
    }
  }, []);

  // Load payment confirmation status based on current session
  useEffect(() => {
    if (payments.length > 0) {
      const sessionKey = getSessionKey(payments);
      const savedConfirmation = localStorage.getItem(`paymentConfirmed_${sessionKey}`);
      if (savedConfirmation) {
        setPaymentConfirmed(JSON.parse(savedConfirmation));
      } else {
        setPaymentConfirmed(false);
      }
    } else {
      setPaymentConfirmed(false);
    }
  }, [payments]);

  // Save payments to localStorage whenever payments change
  useEffect(() => {
    localStorage.setItem('paymentOptimizer_payments', JSON.stringify(payments));
  }, [payments]);

  // Save confirmation state to localStorage with session key
  useEffect(() => {
    if (payments.length > 0) {
      const sessionKey = getSessionKey(payments);
      localStorage.setItem(`paymentConfirmed_${sessionKey}`, JSON.stringify(paymentConfirmed));
    }
  }, [paymentConfirmed, payments]);

  const addPayment = () => {
    if (!newPayment.amount || !newPayment.renterName) return;
    
    const payment: PaymentEntry = {
      id: Date.now().toString(),
      amount: parseFloat(newPayment.amount),
      receivedBy: newPayment.receivedBy,
      date: new Date().toISOString(),
      renterName: newPayment.renterName
    };
    
    setPayments([...payments, payment]);
    setNewPayment({ amount: '', receivedBy: 'founder1', renterName: '' });
  };

  const groupPaymentsByDate = (): DailyPaymentSummary[] => {
    const groupedPayments: { [key: string]: PaymentEntry[] } = {};
    
    payments.forEach(payment => {
      const dateKey = format(parseISO(payment.date), 'yyyy-MM-dd');
      if (!groupedPayments[dateKey]) {
        groupedPayments[dateKey] = [];
      }
      groupedPayments[dateKey].push(payment);
    });

    return Object.entries(groupedPayments).map(([date, dayPayments]) => {
      const pTotal = dayPayments
        .filter(p => p.receivedBy === 'founder1')
        .reduce((sum, p) => sum + p.amount, 0);
      
      const beanTotal = dayPayments
        .filter(p => p.receivedBy === 'founder2')
        .reduce((sum, p) => sum + p.amount, 0);

      return {
        date,
        paolaTotal: pTotal,
        beanTotal,
        payments: dayPayments.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      };
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  };

  const calculateOptimalDistribution = () => {
    const founder1Received = payments
      .filter(p => p.receivedBy === 'founder1')
      .reduce((sum, p) => sum + p.amount, 0);
    
    const founder2Received = payments
      .filter(p => p.receivedBy === 'founder2')
      .reduce((sum, p) => sum + p.amount, 0);
    
    const totalRevenue = founder1Received + founder2Received;
    const companyShare = totalRevenue * 0.3;
    const eachFounderShare = companyShare / 2;
    
    // What each founder should have after taking their company share
    const founder1ShouldHave = eachFounderShare;
    const founder2ShouldHave = eachFounderShare;
    
    // What they actually have (their company share from what they received)
    const founder1ActualCompanyShare = founder1Received * 0.3;
    const founder2ActualCompanyShare = founder2Received * 0.3;
    
    // Calculate the difference
    const founder1Balance = founder1ActualCompanyShare - founder1ShouldHave;
    const founder2Balance = founder2ActualCompanyShare - founder2ShouldHave;
    
    // Determine optimal transfer
    let transferAmount = 0;
    let transferDirection = '';
    
    if (founder1Balance > 0 && founder2Balance < 0) {
      transferAmount = Math.min(Math.abs(founder1Balance), Math.abs(founder2Balance));
      transferDirection = 'founder1-to-founder2';
    } else if (founder2Balance > 0 && founder1Balance < 0) {
      transferAmount = Math.min(Math.abs(founder2Balance), Math.abs(founder1Balance));
      transferDirection = 'founder2-to-founder1';
    }
    
    return {
      founder1Received,
      founder2Received,
      totalRevenue,
      companyShare,
      eachFounderShare,
      founder1Balance,
      founder2Balance,
      transferAmount,
      transferDirection,
      founder1ActualCompanyShare,
      founder2ActualCompanyShare
    };
  };

  const clearPayments = () => {
    // Clear all related localStorage entries
    const sessionKey = getSessionKey(payments);
    if (sessionKey) {
      localStorage.removeItem(`paymentConfirmed_${sessionKey}`);
    }
    
    setPayments([]);
    setPaymentConfirmed(false);
    localStorage.removeItem('paymentOptimizer_payments');
  };

  const removePayment = (id: string) => {
    setPayments(payments.filter(p => p.id !== id));
  };

  const confirmPayment = () => {
    // Trigger confetti animation
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#22c55e', '#16a34a', '#15803d', '#fbbf24', '#f59e0b']
    });

    setPaymentConfirmed(true);
  };

  const calculation = calculateOptimalDistribution();
  const dailyPaymentSummaries = groupPaymentsByDate();

  return (
    <div className="space-y-6">
      <PaymentOptimizerForm 
        newPayment={newPayment}
        setNewPayment={setNewPayment}
        onAddPayment={addPayment}
      />

      {payments.length > 0 && (
        <>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Daily Payment Summary
              </CardTitle>
              <Button variant="outline" size="sm" onClick={clearPayments}>
                Clear All
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {dailyPaymentSummaries.map((summary) => (
                  <PaymentSummaryCard 
                    key={summary.date}
                    summary={summary}
                    onRemovePayment={removePayment}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          <DistributionAnalysis 
            calculation={calculation}
            paymentConfirmed={paymentConfirmed}
            onConfirmPayment={confirmPayment}
          />
        </>
      )}
    </div>
  );
};

export default PaymentOptimizer;
