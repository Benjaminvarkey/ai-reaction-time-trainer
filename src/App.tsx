import { type FC } from 'react'
import ReactionGame from './components/ReactionGame'
import PredictionDisplay from './components/PredictionDisplay'
import ThemeToggle from './components/ThemeToggle'
import { useTheme } from './hooks/useTheme'
import { useReactionTimes } from './hooks/useReactionTimes'
import './App.css'

const App: FC = () => {
  const { theme, setTheme } = useTheme();
  const { stats, addReactionTime, getFeedbackMessage } = useReactionTimes();

  return (
    <div className={`min-h-screen transition-colors duration-200 
      ${theme === 'dark' ? 'bg-gray-900' : 'bg-gray-50'} py-12`}
    >
      <ThemeToggle theme={theme} onChange={setTheme} />
      
      <div className="container mx-auto px-4">
        <h1 className={`text-4xl font-bold text-center mb-8 
          ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}
        >
          AI Reaction Time Trainer
        </h1>
        
        <div className="max-w-3xl mx-auto">
          <ReactionGame onReactionTimeRecorded={addReactionTime} />
          <PredictionDisplay 
            reactionTimes={stats.times}
            average={stats.average}
            prediction={stats.prediction}
            bestTime={stats.bestTime}
            feedbackMessage={getFeedbackMessage()}
          />
        </div>
      </div>
    </div>
  )
}

export default App
