import { useState, useCallback, useMemo } from 'react'
import CubeScene from '../components/CubeScene'

// ─── Helper: random int in [min, max] ───
function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

// ─── Question generators ───

function genSimple() {
  const l = randInt(2, 7), w = randInt(2, 6), h = randInt(2, 5)
  return {
    type: 'simple',
    answer: l * w * h,
    sceneProps: { length: l, width: w, height: h },
    desc: `一個長方體：長 = ${l}，寬 = ${w}，高 = ${h}`,
    hint: [
      `一層有 ${l} x ${w} = ${l * w} 個方塊`,
      `有 ${h} 層`,
      `全部 = ${l * w} x ${h} = ${l * w * h}`,
    ],
  }
}

// Two cuboids side by side (L-shape or stacked)
function genComposite() {
  // Part A: base
  const aL = randInt(3, 6), aW = randInt(2, 5), aH = randInt(2, 4)
  // Part B: attached on top-right, smaller
  const bL = randInt(2, Math.min(aL, 4)), bW = randInt(2, Math.min(aW, 4)), bH = randInt(2, 4)

  const blocks = new Set()
  const colorMap = {}

  // Part A sits at origin
  for (let x = 0; x < aL; x++)
    for (let y = 0; y < aH; y++)
      for (let z = 0; z < aW; z++) {
        const key = `${x},${y},${z}`
        blocks.add(key)
        colorMap[key] = '#4fc3f7' // blue
      }

  // Part B sits on top of Part A (stacked on y-axis)
  for (let x = 0; x < bL; x++)
    for (let y = aH; y < aH + bH; y++)
      for (let z = 0; z < bW; z++) {
        const key = `${x},${y},${z}`
        blocks.add(key)
        colorMap[key] = '#81c784' // green
      }

  const volA = aL * aW * aH
  const volB = bL * bW * bH
  const answer = volA + volB

  const colorFn = (x, y, z) => colorMap[`${x},${y},${z}`] || '#4fc3f7'

  return {
    type: 'composite',
    answer,
    sceneProps: { blocks, colorFn },
    desc: `兩個長方體組合在一起（藍色 + 綠色）`,
    detail: `藍色：${aL} x ${aW} x ${aH}　　綠色：${bL} x ${bW} x ${bH}`,
    hint: [
      `藍色部分體積 = ${aL} x ${aW} x ${aH} = ${volA}`,
      `綠色部分體積 = ${bL} x ${bW} x ${bH} = ${volB}`,
      `全部加起來 = ${volA} + ${volB} = ${answer}`,
    ],
  }
}

// Big cuboid with a rectangular cutout removed
function genCutout() {
  const bigL = randInt(4, 7), bigW = randInt(4, 6), bigH = randInt(4, 6)
  // cutout is smaller and at a corner
  const cL = randInt(1, Math.max(1, bigL - 2))
  const cW = randInt(1, Math.max(1, bigW - 2))
  const cH = randInt(1, Math.max(1, bigH - 2))

  const blocks = new Set()
  const cutSet = new Set()

  // cutout region: top-right-back corner
  const cutStartX = bigL - cL
  const cutStartZ = bigW - cW
  const cutStartY = bigH - cH

  for (let x = cutStartX; x < bigL; x++)
    for (let y = cutStartY; y < bigH; y++)
      for (let z = cutStartZ; z < bigW; z++)
        cutSet.add(`${x},${y},${z}`)

  for (let x = 0; x < bigL; x++)
    for (let y = 0; y < bigH; y++)
      for (let z = 0; z < bigW; z++) {
        const key = `${x},${y},${z}`
        if (!cutSet.has(key)) blocks.add(key)
      }

  const volBig = bigL * bigW * bigH
  const volCut = cL * cW * cH
  const answer = volBig - volCut

  const colorFn = (x, y, z) => {
    // color cubes near the cutout edge differently
    if (x >= cutStartX - 1 && y >= cutStartY - 1 && z >= cutStartZ - 1) {
      return '#ffab91' // orange near cut
    }
    return '#4fc3f7'
  }

  return {
    type: 'cutout',
    answer,
    sceneProps: { blocks, colorFn },
    desc: `大長方體挖掉一個缺口`,
    detail: `大長方體：${bigL} x ${bigW} x ${bigH}　　缺口：${cL} x ${cW} x ${cH}`,
    hint: [
      `大長方體體積 = ${bigL} x ${bigW} x ${bigH} = ${volBig}`,
      `被挖掉的部分 = ${cL} x ${cW} x ${cH} = ${volCut}`,
      `剩下的體積 = ${volBig} - ${volCut} = ${answer}`,
    ],
  }
}

function generateQuestion() {
  const types = [genSimple, genComposite, genCutout]
  const gen = types[Math.floor(Math.random() * types.length)]
  return gen()
}

// ─── Component ───

export default function Level3() {
  const [question, setQuestion] = useState(() => generateQuestion())
  const [userAnswer, setUserAnswer] = useState('')
  const [result, setResult] = useState(null)
  const [score, setScore] = useState(0)
  const [total, setTotal] = useState(0)
  const [showHint, setShowHint] = useState(false)

  const checkAnswer = useCallback(() => {
    const num = parseInt(userAnswer, 10)
    setTotal((t) => t + 1)
    if (num === question.answer) {
      setResult('correct')
      setScore((s) => s + 1)
    } else {
      setResult('wrong')
      setShowHint(false)
    }
  }, [userAnswer, question])

  function nextQuestion() {
    setQuestion(generateQuestion())
    setUserAnswer('')
    setResult(null)
    setShowHint(false)
  }

  const { answer, sceneProps, desc, detail, hint } = question

  // Build scene props
  const scene = useMemo(() => {
    if (sceneProps.blocks) {
      return { blocks: sceneProps.blocks, colorFn: sceneProps.colorFn }
    }
    return { length: sceneProps.length, width: sceneProps.width, height: sceneProps.height }
  }, [question])

  return (
    <div className="flex flex-col items-center gap-6 p-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">
          Level 3：挑戰練習
        </h2>
        <p className="text-blue-200 text-lg">
          算算看這個形狀的體積是多少？
        </p>
      </div>

      <div className="bg-white/10 backdrop-blur-sm rounded-xl px-6 py-2 text-yellow-300 font-bold text-lg">
        答對 {score} / {total} 題
      </div>

      <CubeScene {...scene} />

      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center max-w-lg w-full">
        <p className="text-white text-xl mb-1">{desc}</p>
        {detail && (
          <p className="text-white/70 text-base mb-3">{detail}</p>
        )}
        <p className="text-blue-200 text-lg mb-4">體積 = ？</p>

        {result === null && (
          <div className="flex flex-col items-center gap-4">
            <input
              type="number"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && userAnswer) checkAnswer()
              }}
              placeholder="輸入你的答案"
              className="w-48 text-center text-2xl font-bold py-3 px-4 rounded-xl border-2 border-white/30 bg-white/10 text-white placeholder-white/40 focus:outline-none focus:border-yellow-400 transition-all"
              autoFocus
            />
            <button
              onClick={checkAnswer}
              disabled={!userAnswer}
              className="px-8 py-3 bg-yellow-500 hover:bg-yellow-400 disabled:opacity-30 disabled:cursor-not-allowed text-white rounded-xl font-bold text-lg transition-all shadow-lg"
            >
              送出答案
            </button>
          </div>
        )}

        {result === 'correct' && (
          <div className="flex flex-col items-center gap-4">
            <div className="text-6xl">🎉</div>
            <p className="text-green-400 text-2xl font-bold">
              答對了！體積 = {answer}
            </p>
            <button
              onClick={nextQuestion}
              className="px-8 py-3 bg-green-500 hover:bg-green-400 text-white rounded-xl font-bold text-lg transition-all shadow-lg"
            >
              下一題
            </button>
          </div>
        )}

        {result === 'wrong' && (
          <div className="flex flex-col items-center gap-4">
            <div className="text-5xl">🤔</div>
            <p className="text-red-400 text-xl font-bold">
              再想想看！你的答案是 {userAnswer}
            </p>

            {!showHint && (
              <button
                onClick={() => setShowHint(true)}
                className="px-6 py-2 bg-white/20 hover:bg-white/30 text-white rounded-xl font-bold transition-all"
              >
                給我提示
              </button>
            )}

            {showHint && (
              <div className="bg-white/10 rounded-xl p-4 text-left text-white space-y-2">
                <p className="font-bold mb-1">一步一步算：</p>
                {hint.map((line, i) => (
                  <p key={i}>{i + 1}. {line}</p>
                ))}
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => { setResult(null); setUserAnswer('') }}
                className="px-6 py-2 bg-blue-500 hover:bg-blue-400 text-white rounded-xl font-bold transition-all"
              >
                再試一次
              </button>
              <button
                onClick={nextQuestion}
                className="px-6 py-2 bg-white/20 hover:bg-white/30 text-white rounded-xl font-bold transition-all"
              >
                換一題
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
