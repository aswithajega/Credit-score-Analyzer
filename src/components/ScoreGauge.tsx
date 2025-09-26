import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { motion, useSpring, useTransform } from 'framer-motion';
interface ScoreGaugeProps {
  score: number;
}
const MIN_SCORE = 300;
const MAX_SCORE = 850;
const getScoreColor = (score: number) => {
  if (score >= 800) return '#10b981'; // Excellent (Green)
  if (score >= 740) return '#84cc16'; // Very Good
  if (score >= 670) return '#facc15'; // Good (Yellow)
  if (score >= 580) return '#f97316'; // Fair (Orange)
  if (score >= 300) return '#ef4444'; // Poor (Red)
  return '#ef4444';
};
const getScoreTier = (score: number) => {
    if (score >= 800) return 'Excellent';
    if (score >= 740) return 'Very Good';
    if (score >= 670) return 'Good';
    if (score >= 580) return 'Fair';
    return 'Poor';
}
export const ScoreGauge: React.FC<ScoreGaugeProps> = ({ score }) => {
  const scorePercentage = ((score - MIN_SCORE) / (MAX_SCORE - MIN_SCORE)) * 100;
  const data = [
    { name: 'Score', value: scorePercentage },
    { name: 'Remaining', value: 100 - scorePercentage },
  ];
  const color = getScoreColor(score);
  const tier = getScoreTier(score);
  const animatedScore = useSpring(score, { damping: 20, stiffness: 100 });
  const roundedScore = useTransform(animatedScore, (val) => Math.round(val));
  return (
    <div className="relative w-64 h-64 md:w-80 md:h-80">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            startAngle={180}
            endAngle={-180}
            innerRadius="70%"
            outerRadius="100%"
            fill="#8884d8"
            paddingAngle={0}
            dataKey="value"
            cornerRadius={20}
          >
            <Cell key="cell-0" fill={color} className="transition-colors duration-500" />
            <Cell key="cell-1" fill="hsl(var(--muted))" />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-sm text-muted-foreground">Estimated Score</span>
        <motion.div className="text-6xl md:text-7xl font-bold font-display" style={{ color }}>
          {roundedScore}
        </motion.div>
        <span className="font-semibold text-lg" style={{ color }}>{tier}</span>
      </div>
    </div>
  );
};