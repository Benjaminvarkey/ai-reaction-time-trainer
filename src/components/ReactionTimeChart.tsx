import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

interface ReactionTimeChartProps {
  data: number[];
}

const ReactionTimeChart: React.FC<ReactionTimeChartProps> = ({ data }) => {
  const chartData = data.map((time, index) => ({
    trial: index + 1,
    time
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full h-64 mt-8"
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
          <XAxis 
            dataKey="trial" 
            stroke="currentColor"
            label={{ value: 'Trial', position: 'bottom', offset: 0 }}
          />
          <YAxis
            stroke="currentColor"
            label={{ value: 'Time (ms)', angle: -90, position: 'left' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              border: 'none',
              borderRadius: '8px',
              color: 'white'
            }}
          />
          <Line
            type="monotone"
            dataKey="time"
            stroke="#6366f1"
            strokeWidth={2}
            dot={{ fill: '#6366f1', r: 4 }}
            activeDot={{ r: 6, fill: '#4f46e5' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default ReactionTimeChart;