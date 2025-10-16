import { useState, useEffect, useCallback } from 'react';
import { calculateLinearRegression } from '../utils/linearRegression';

interface ReactionTimeStats {
  times: number[];
  bestTime: number;
  average: number;
  prediction: number | null;
  trend: 'improving' | 'consistent' | 'slowing' | null;
}

const STORAGE_KEY = 'reactionTimeData';

export const useReactionTimes = () => {
  const [stats, setStats] = useState<ReactionTimeStats>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...parsed,
        prediction: null // Recalculate prediction on load
      };
    }
    return {
      times: [],
      bestTime: Infinity,
      average: 0,
      prediction: null,
      trend: null
    };
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  }, [stats]);

  const addReactionTime = useCallback((time: number) => {
    setStats(prev => {
      const newTimes = [...prev.times, time];
      const average = Math.round(newTimes.reduce((a, b) => a + b, 0) / newTimes.length);
      const bestTime = Math.min(time, prev.bestTime);
      
      // Calculate trend and prediction
      const { prediction, slope } = calculateLinearRegression(newTimes);
      let trend: ReactionTimeStats['trend'] = null;
      
      if (newTimes.length >= 3) {
        if (Math.abs(slope) < 1) {
          trend = 'consistent';
        } else if (slope < 0) {
          trend = 'improving';
        } else {
          trend = 'slowing';
        }
      }

      return {
        times: newTimes,
        bestTime,
        average,
        prediction,
        trend
      };
    });
  }, []);

  const resetStats = useCallback(() => {
    setStats({
      times: [],
      bestTime: Infinity,
      average: 0,
      prediction: null,
      trend: null
    });
  }, []);

  const getFeedbackMessage = useCallback(() => {
    if (!stats.trend) return "Ready to start! 🎮";
    
    switch (stats.trend) {
      case 'improving':
        return "🔥 You're getting faster!";
      case 'consistent':
        return "⚖️ Staying consistent.";
      case 'slowing':
        return "🐢 Slowing down a bit.";
      default:
        return "Keep going! 🎯";
    }
  }, [stats.trend]);

  return {
    stats,
    addReactionTime,
    resetStats,
    getFeedbackMessage
  };
};