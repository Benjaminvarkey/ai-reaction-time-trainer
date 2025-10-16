interface Point {
  x: number;
  y: number;
}

export const calculateLinearRegression = (data: number[]): { prediction: number; slope: number } => {
  if (data.length < 2) {
    return { prediction: data[0] || 0, slope: 0 };
  }

  // Convert reaction times to points with x being the trial number
  const points: Point[] = data.map((y, i) => ({ x: i + 1, y }));

  // Calculate means
  const meanX = points.reduce((sum, p) => sum + p.x, 0) / points.length;
  const meanY = points.reduce((sum, p) => sum + p.y, 0) / points.length;

  // Calculate slope (m) and y-intercept (b)
  let numerator = 0;
  let denominator = 0;

  for (const point of points) {
    const xDiff = point.x - meanX;
    numerator += xDiff * (point.y - meanY);
    denominator += xDiff * xDiff;
  }

  const slope = denominator !== 0 ? numerator / denominator : 0;
  const yIntercept = meanY - slope * meanX;

  // Predict next value
  const nextX = points.length + 1;
  const prediction = slope * nextX + yIntercept;

  return {
    prediction: Math.max(0, Math.round(prediction)), // Ensure prediction is not negative
    slope
  };
};

export const getTrendDescription = (slope: number): string => {
  if (Math.abs(slope) < 1) {
    return "Your reaction times are staying consistent";
  } else if (slope < 0) {
    return "Your reaction times are improving!";
  } else {
    return "Your reaction times are getting slower";
  }
};