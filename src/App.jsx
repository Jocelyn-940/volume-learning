import { useState } from 'react'
import Level1 from './levels/Level1'
import Level2 from './levels/Level2'
import Level3 from './levels/Level3'

const levels = [
  { id: 1, label: '認識體積', emoji: '🧊', component: Level1 },
  { id: 2, label: '發現公式', emoji: '🔍', component: Level2 },
  { id: 3, label: '挑戰練習', emoji: '🏆', component: Level3 },
]

export default function App() {
  const [currentLevel, setCurrentLevel] = useState(1)

  const ActiveLevel = levels.find((l) => l.id === currentLevel).component

  return (
    <div className="min-h-screen pb-8">
      {/* Header */}
      <header className="text-center pt-6 pb-4">
        <h1 className="text-4xl font-bold text-white drop-shadow-lg">
          體積學習樂園
        </h1>
        <p className="text-blue-200 mt-1">小五數學 - 立方體體積</p>
      </header>

      {/* Level Navigation */}
      <nav className="flex justify-center gap-3 mb-6 px-4">
        {levels.map((level) => (
          <button
            key={level.id}
            onClick={() => setCurrentLevel(level.id)}
            className={`
              px-5 py-3 rounded-2xl font-bold text-lg transition-all shadow-md
              ${currentLevel === level.id
                ? 'bg-white text-purple-700 scale-105 shadow-xl'
                : 'bg-white/20 text-white hover:bg-white/30'
              }
            `}
          >
            <span className="mr-1">{level.emoji}</span>
            {level.label}
          </button>
        ))}
      </nav>

      {/* Active Level */}
      <main className="max-w-3xl mx-auto px-4">
        <ActiveLevel />
      </main>
    </div>
  )
}
