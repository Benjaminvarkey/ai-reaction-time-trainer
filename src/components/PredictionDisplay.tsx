import { motion } from 'framer-motion';
import { type FC } from 'react';
import ReactionTimeChart from './ReactionTimeChart';

interface PredictionDisplayProps {
  reactionTimes: number[];
  average: number;
  prediction: number | null;
  bestTime: number;
  feedbackMessage: string;
}

const StatCard: FC<{ title: string; value: number | string; unit?: string; color?: string }> = 
  ({ title, value, unit = 'ms', color = 'blue' }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className={`p-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg`}
  >
    <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400">{title}</h3>
    <p className={`text-2xl font-bold mt-1 text-${color}-600 dark:text-${color}-400`}>
      {typeof value === 'number' ? `${value}${unit}` : value}
    </p>
  </motion.div>
);

const PredictionDisplay: FC<PredictionDisplayProps> = ({
  reactionTimes,
  average,
  prediction,
  bestTime,
  feedbackMessage
}) => {
  if (reactionTimes.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mt-8 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold dark:text-white">Statistics</h2>
        <motion.div
          className="px-4 py-2 bg-indigo-100 dark:bg-indigo-900 rounded-full text-indigo-600 dark:text-indigo-300 font-medium"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        >
          {feedbackMessage}
        </motion.div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <StatCard title="Average Time" value={average} color="blue" />
        <StatCard title="Best Time" value={bestTime === Infinity ? '--' : bestTime} color="green" />
        {prediction && (
          <StatCard title="Predicted Next" value={prediction} color="purple" />
        )}
      </div>

      <ReactionTimeChart data={reactionTimes} />

      <motion.div 
        className="mt-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3">History</h3>
        <div className="flex gap-2 flex-wrap">
          {reactionTimes.map((time, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm dark:text-gray-300"
            >
              {time}ms
            </motion.span>
          ))}
        </div>
      </motion.div>
      
      <motion.div
        className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <span className="inline-flex items-center">
          Powered by AI
          <motion.span
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="ml-2 w-2 h-2 bg-blue-500 rounded-full"
          />
        </span>
      </motion.div>
    </motion.div>
  );
};

export default PredictionDisplay;