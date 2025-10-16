import { useState } from 'react'
import ReactionGame from './components/ReactionGame'
import PredictionDisplay from './components/PredictionDisplay'
import './App.css'

function App() {
  const [reactionTimes, setReactionTimes] = useState<number[]>([])

  const handleReactionTime = (time: number) => {
    setReactionTimes((prev) => [...prev, time])
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8">AI Reaction Time Trainer</h1>
        
        <div className="max-w-2xl mx-auto">
          <ReactionGame onReactionTimeRecorded={handleReactionTime} />
          <PredictionDisplay reactionTimes={reactionTimes} />
        </div>
      </div>
    </div>
  )
}

export default App
