import React from 'react';
import { useCreditStore, CreditData } from '@/hooks/use-credit-store';
import { ScoreGauge } from './ScoreGauge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { AlertCircle, TrendingUp, History, Users, Briefcase } from 'lucide-react';
import { FactorName } from '@/lib/credit-score-calculator';
import { useShallow } from 'zustand/react/shallow';
const factorDetails: Record<FactorName, { title: string; description: string; icon: React.ElementType }> = {
  paymentHistory: { title: 'Payment History', description: 'Consistency of on-time payments.', icon: History },
  creditUtilization: { title: 'Credit Utilization', description: 'Percentage of available credit you use.', icon: TrendingUp },
  creditAge: { title: 'Credit Age', description: 'Average age of your credit accounts.', icon: Briefcase },
  hardInquiries: { title: 'Hard Inquiries', description: 'Number of times you\'ve applied for new credit.', icon: AlertCircle },
  creditMix: { title: 'Credit Mix', description: 'Variety of your credit account types.', icon: Users },
};
const FactorCard: React.FC<{ factor: FactorName }> = ({ factor }) => {
  const { score, rating } = useCreditStore(useShallow(s => s.factorAnalysis[factor]));
  const { title, icon: Icon } = factorDetails[factor];
  const getRatingColor = (r: string) => {
    if (r === 'Excellent') return 'text-green-600';
    if (r === 'Good') return 'text-green-500';
    if (r === 'Fair') return 'text-yellow-500';
    if (r === 'Poor') return 'text-orange-500';
    return 'text-red-500';
  };
  return (
    <Card className="transition-all hover:shadow-lg hover:-translate-y-1">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{score.toFixed(0)}<span className="text-sm font-normal text-muted-foreground">/100</span></div>
        <p className={`text-xs font-semibold ${getRatingColor(rating)}`}>{rating}</p>
        <Progress value={score} className="mt-4 h-2" />
      </CardContent>
    </Card>
  );
};
interface SimulatorControlProps {
  label: string;
  value: number;
  unit: string;
  max: number;
  step: number;
  dataKey: keyof CreditData;
  setData: (data: Partial<CreditData>) => void;
}
const SimulatorControl: React.FC<SimulatorControlProps> = ({ label, value, unit, max, step, dataKey, setData }) => {
  const handleSliderChange = (value: number[]) => {
    setData({ [dataKey]: value[0] });
  };
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const numValue = e.target.value === '' ? 0 : parseInt(e.target.value, 10);
    if (!isNaN(numValue) && numValue >= 0 && numValue <= max) {
      setData({ [dataKey]: numValue });
    }
  };
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <Label htmlFor={dataKey} className="text-sm font-medium">{label}</Label>
        <div className="flex items-center gap-2">
          <Input
            id={dataKey}
            type="number"
            value={value}
            onChange={handleInputChange}
            className="h-8 w-20 text-right"
            max={max}
            min={0}
          />
          <span className="text-sm text-muted-foreground">{unit}</span>
        </div>
      </div>
      <Slider value={[value]} onValueChange={handleSliderChange} max={max} step={step} />
    </div>
  );
};
export const CrediLensDashboard: React.FC = () => {
  const { data, score, setData } = useCreditStore(useShallow(s => ({ data: s.data, score: s.score, setData: s.setData })));
  return (
    <section id="dashboard" className="w-full max-w-7xl mx-auto py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-display">Your Credit Analysis Dashboard</h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          Interact with the simulator to see how changes can impact your estimated score in real-time.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
        <Card className="lg:col-span-1 p-6 space-y-6">
          <h3 className="text-xl font-semibold font-display">Score Simulator</h3>
          <SimulatorControl label="On-Time Payments" value={data.paymentHistory} unit="%" max={100} step={1} dataKey="paymentHistory" setData={setData} />
          <SimulatorControl label="Credit Utilization" value={data.creditUtilization} unit="%" max={100} step={1} dataKey="creditUtilization" setData={setData} />
          <SimulatorControl label="Oldest Account Age" value={data.creditAge} unit="yrs" max={40} step={1} dataKey="creditAge" setData={setData} />
          <SimulatorControl label="Hard Inquiries" value={data.hardInquiries} unit="" max={10} step={1} dataKey="hardInquiries" setData={setData} />
          <SimulatorControl label="Account Types" value={data.creditMix} unit="" max={10} step={1} dataKey="creditMix" setData={setData} />
        </Card>
        <div className="lg:col-span-2">
          <Card className="flex flex-col md:flex-row items-center justify-around p-6 h-full">
            <ScoreGauge score={score} />
            <div className="mt-8 md:mt-0 md:ml-8 text-center md:text-left">
              <h3 className="text-2xl font-bold">Score Analysis</h3>
              <p className="text-muted-foreground mt-2 max-w-xs">
                Your estimated score is based on a simplified model. This is not an official FICO or VantageScore.
              </p>
            </div>
          </Card>
        </div>
      </div>
      <div className="mt-12">
        <h3 className="text-2xl font-bold font-display text-center mb-8">Credit Factor Breakdown</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <FactorCard factor="paymentHistory" />
          <FactorCard factor="creditUtilization" />
          <FactorCard factor="creditAge" />
          <FactorCard factor="hardInquiries" />
          <FactorCard factor="creditMix" />
        </div>
      </div>
    </section>
  );
};