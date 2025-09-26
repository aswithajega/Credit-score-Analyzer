import { create } from 'zustand';
import { calculateCreditScore, CreditFactors, FactorAnalysis } from '@/lib/credit-score-calculator';
export interface CreditData {
  paymentHistory: number;
  creditUtilization: number;
  creditAge: number;
  hardInquiries: number;
  creditMix: number;
}
interface CreditState {
  data: CreditData;
  score: number;
  factorAnalysis: FactorAnalysis;
  setData: (newData: Partial<CreditData>) => void;
}
const defaultData: CreditData = {
  paymentHistory: 98,
  creditUtilization: 30,
  creditAge: 8,
  hardInquiries: 2,
  creditMix: 4,
};
const { score: initialScore, analysis: initialAnalysis } = calculateCreditScore(defaultData);
export const useCreditStore = create<CreditState>((set) => ({
  data: defaultData,
  score: initialScore,
  factorAnalysis: initialAnalysis,
  setData: (newData) =>
    set((state) => {
      const updatedData = { ...state.data, ...newData };
      const { score, analysis } = calculateCreditScore(updatedData);
      return { data: updatedData, score, factorAnalysis: analysis };
    }),
}));