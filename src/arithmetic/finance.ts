export interface ProfitLoss {
  profit: number;
  loss: number;
  percentage: number;
}

/**
 * Calculates profit or loss from cost and selling prices.
 * @param costPrice - The cost price.
 * @param sellingPrice - The selling price.
 * @throws Error if cost price is zero.
 * @returns Object with profit, loss, and percentage (relative to cost price).
 */
export async function profitLoss(costPrice: number, sellingPrice: number): Promise<ProfitLoss> {
  if (costPrice === 0) throw new Error('Cost price cannot be zero');
  const diff = sellingPrice - costPrice;
  return {
    profit: diff > 0 ? diff : 0,
    loss: diff < 0 ? -diff : 0,
    percentage: Math.abs((diff / costPrice) * 100),
  };
}

export interface Discount {
  discountAmount: number;
  finalPrice: number;
}

/**
 * Applies a percentage discount to a price.
 * @param price - Original price.
 * @param discountPercent - Discount percentage.
 * @returns Discount amount and final price.
 */
export async function discount(price: number, discountPercent: number): Promise<Discount> {
  const discountAmount = price * (discountPercent / 100);
  return { discountAmount, finalPrice: price - discountAmount };
}

export interface Tax {
  taxAmount: number;
  total: number;
}

/**
 * Adds a percentage tax to a price.
 * @param price - Base price.
 * @param taxPercent - Tax percentage.
 * @returns Tax amount and total price.
 */
export async function tax(price: number, taxPercent: number): Promise<Tax> {
  const taxAmount = price * (taxPercent / 100);
  return { taxAmount, total: price + taxAmount };
}

export interface SimpleInterest {
  interest: number;
  total: number;
}

/**
 * Computes simple interest.
 * @param principal - Principal amount.
 * @param ratePercent - Interest rate per period (%).
 * @param time - Number of periods.
 * @returns Interest earned and total amount.
 */
export async function simpleInterest(principal: number, ratePercent: number, time: number): Promise<SimpleInterest> {
  const interest = principal * (ratePercent / 100) * time;
  return { interest, total: principal + interest };
}
