
export interface RentalFinancials {
  dressPrice: number;
  ownerAmount: number;
  companyProfit: number;
  founderAmount: number;
}

export const calculateRentalFinancials = (dressPrice: number): RentalFinancials => {
  const ownerAmount = dressPrice * 0.7;
  const companyProfit = dressPrice * 0.3;
  const founderAmount = companyProfit / 2;

  return {
    dressPrice,
    ownerAmount,
    companyProfit,
    founderAmount,
  };
};
