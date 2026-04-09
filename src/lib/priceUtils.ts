import { GoldRates } from '../hooks/useGoldRates';
import { Product } from '../types';

export interface PriceBreakup {
  goldPrice: number;
  makingCharges: number;
  diamondAmount: number;
  gst: number;
  total: number;
  netGoldWeight: number;
  purity: string;
}

export function calculateProductPriceBreakup(product: Product, rates: GoldRates): PriceBreakup {
  let goldPrice = 0;
  let netGoldWeight = product.weight || 0;
  let purity = product.purity || 'N/A';

  if (netGoldWeight > 0 && product.purity) {
    let ratePerGram = 0;
    switch (product.purity) {
      case '24K': ratePerGram = rates.gold24k; break;
      case '22K': ratePerGram = rates.gold22k; break;
      case '18K': ratePerGram = rates.gold18k; break;
      default: ratePerGram = rates.gold22k;
    }
    goldPrice = netGoldWeight * ratePerGram;
  }

  const makingCharges = product.makingCharges;
  const diamondAmount = product.diamondAmount || 0;
  
  const subtotal = goldPrice + makingCharges + diamondAmount;
  const gst = Math.round(subtotal * 0.03); // 3% GST
  const total = Math.round(subtotal + gst);

  return {
    goldPrice: Math.round(goldPrice),
    makingCharges,
    diamondAmount,
    gst,
    total,
    netGoldWeight,
    purity
  };
}

export function calculateProductPrice(product: Product, rates: GoldRates): number {
  return calculateProductPriceBreakup(product, rates).total;
}
