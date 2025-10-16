import { calculateLinearRegression, getTrendDescription } from '../utils/linearRegression';

interface PredictionDisplayProps {
  reactionTimes: number[];
}

const PredictionDisplay: React.FC<PredictionDisplayProps> = ({ reactionTimes }) => {
  if (reactionTimes.length === 0) {
    return null;
  }

  const { prediction, slope } = calculateLinearRegression(reactionTimes);
  const trendDescription = getTrendDescription(slope);
  const average = Math.round(
    reactionTimes.reduce((sum, time) => sum + time, 0) / reactionTimes.length
  );

  return (
    <div className="mt-8 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Statistics</h2>
      
      <div className="grid gap-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-700">Average Reaction Time</h3>
          <p className="text-3xl font-bold text-blue-600">{average}ms</p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-700">Predicted Next Reaction Time</h3>
          <p className="text-3xl font-bold text-green-600">{prediction}ms</p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-700">Trend Analysis</h3>
          <p className="text-lg text-gray-600">{trendDescription}</p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-700">History</h3>
          <div className="flex gap-2 flex-wrap mt-2">
            {reactionTimes.map((time, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 rounded-full text-sm"
              >
                {time}ms
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictionDisplay;