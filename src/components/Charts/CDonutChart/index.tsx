'use client';

import { PieChart, Pie, Cell } from 'recharts';

import { DonutChartDataType } from '@/models';

interface CDonutChartProps {
  data: DonutChartDataType[];
}

const COLORS = ['#00C17E', '#6938EF', '#D0D5DD', '#026AA2', '#F79009'];

const CDonutChart = ({ data }: CDonutChartProps) => {
  return (
    <div>
      <PieChart width={170} height={170}>
        <Pie
          data={data}
          innerRadius={60}
          outerRadius={80}
          cornerRadius={3}
          paddingAngle={3}
          dataKey="value"
        >
          {data.map(({ name }, index) => (
            <Cell key={name} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
      </PieChart>
    </div>
  );
};

export default CDonutChart;
