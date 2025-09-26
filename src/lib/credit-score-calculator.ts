export interface CreditFactors {
  paymentHistory: number; // 0-100%
  creditUtilization: number; // 0-100%
  creditAge: number; // years
  hardInquiries: number; // count
  creditMix: number; // count of account types
}
export type FactorName = keyof CreditFactors;
export interface FactorAnalysis {
  paymentHistory: { score: number; rating: string; weight: number };
  creditUtilization: { score: number; rating: string; weight: number };
  creditAge: { score: number; rating: string; weight: number };
  hardInquiries: { score: number; rating: string; weight: number };
  creditMix: { score: number; rating: string; weight: number };
}
const WEIGHTS = {
  paymentHistory: 0.35,
  creditUtilization: 0.30,
  creditAge: 0.15,
  hardInquiries: 0.10,
  creditMix: 0.10,
};
const BASE_SCORE = 300;
const MAX_SCORE_RANGE = 550; // 850 - 300
const getRating = (score: number): string => {
  if (score >= 90) return 'Excellent';
  if (score >= 75) return 'Good';
  if (score >= 60) return 'Fair';
  if (score >= 40) return 'Poor';
  return 'Very Poor';
};
export const calculateCreditScore = (factors: CreditFactors): { score: number; analysis: FactorAnalysis } => {
  // 1. Payment History (0-100%) -> Score (0-100)
  const paymentHistoryScore = Math.max(0, Math.min(100, factors.paymentHistory));
  // 2. Credit Utilization (0-100%) -> Score (0-100)
  // Ideal is < 10%, bad is > 30%. We'll use a curve.
  let utilizationScore;
  if (factors.creditUtilization <= 10) utilizationScore = 100;
  else if (factors.creditUtilization <= 30) utilizationScore = 100 - (factors.creditUtilization - 10) * 2.5; // 100 -> 50
  else if (factors.creditUtilization <= 50) utilizationScore = 50 - (factors.creditUtilization - 30); // 50 -> 30
  else utilizationScore = Math.max(0, 30 - (factors.creditUtilization - 50) * 0.6); // 30 -> 0
  // 3. Credit Age (years) -> Score (0-100)
  const creditAgeScore = Math.min(100, (factors.creditAge / 15) * 100); // Max score at 15 years
  // 4. Hard Inquiries -> Score (0-100)
  let hardInquiriesScore;
  if (factors.hardInquiries === 0) hardInquiriesScore = 100;
  else if (factors.hardInquiries <= 2) hardInquiriesScore = 85;
  else if (factors.hardInquiries <= 4) hardInquiriesScore = 60;
  else if (factors.hardInquiries <= 6) hardInquiriesScore = 40;
  else hardInquiriesScore = 20;
  // 5. Credit Mix -> Score (0-100)
  const creditMixScore = Math.min(100, (factors.creditMix / 5) * 100); // Max score at 5+ account types
  const analysis: FactorAnalysis = {
    paymentHistory: { score: paymentHistoryScore, rating: getRating(paymentHistoryScore), weight: WEIGHTS.paymentHistory },
    creditUtilization: { score: utilizationScore, rating: getRating(utilizationScore), weight: WEIGHTS.creditUtilization },
    creditAge: { score: creditAgeScore, rating: getRating(creditAgeScore), weight: WEIGHTS.creditAge },
    hardInquiries: { score: hardInquiriesScore, rating: getRating(hardInquiriesScore), weight: WEIGHTS.hardInquiries },
    creditMix: { score: creditMixScore, rating: getRating(creditMixScore), weight: WEIGHTS.creditMix },
  };
  const weightedScore =
    analysis.paymentHistory.score * WEIGHTS.paymentHistory +
    analysis.creditUtilization.score * WEIGHTS.creditUtilization +
    analysis.creditAge.score * WEIGHTS.creditAge +
    analysis.hardInquiries.score * WEIGHTS.hardInquiries +
    analysis.creditMix.score * WEIGHTS.creditMix;
  const finalScore = Math.round(BASE_SCORE + (weightedScore / 100) * MAX_SCORE_RANGE);
  return { score: finalScore, analysis };
};