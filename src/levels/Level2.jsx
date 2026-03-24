import { useState } from 'react'
import CubeScene from '../components/CubeScene'
import Slider from '../components/Slider'

export default function Level2() {
  const [length, setLength] = useState(4)
  const [width, setWidth] = useState(3)
  const [height, setHeight] = useState(2)
  const [step, setStep] = useState(0)

  const oneLayer = length * width
  const volume = oneLayer * height

  const steps = [
    {
      text: `先看最底下一層，長 = ${length}，寬 = ${width}`,
      highlight: 0,
    },
    {
      text: `一層有 ${length} x ${width} = ${oneLayer} 個小方塊`,
      highlight: 0,
    },
    {
      text: `總共有 ${height} 層`,
      highlight: -1,
    },
    {
      text: `所以全部 = ${oneLayer} x ${height} = ${volume} 個`,
      highlight: -1,
    },
    {
      text: `也就是：體積 = 長 x 寬 x 高 = ${length} x ${width} x ${height} = ${volume}`,
      highlight: -1,
    },
  ]

  const currentStep = steps[step]

  function nextStep() {
    if (step < steps.length - 1) setStep(step + 1)
  }

  function prevStep() {
    if (step > 0) setStep(step - 1)
  }

  function resetSteps() {
    setStep(0)
  }

  return (
    <div className="flex flex-col items-center gap-6 p-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">
          Level 2：發現公式
        </h2>
        <p className="text-blue-200 text-lg">
          一步一步來，看看體積的公式是怎麼來的！
        </p>
      </div>

      <CubeScene
        length={length}
        width={width}
        height={height}
        highlightLayer={currentStep.highlight}
      />

      <div className="flex flex-wrap justify-center gap-8">
        <Slider label="長" value={length} onChange={(v) => { setLength(v); resetSteps() }} color="blue" />
        <Slider label="寬" value={width} onChange={(v) => { setWidth(v); resetSteps() }} color="green" />
        <Slider label="高" value={height} onChange={(v) => { setHeight(v); resetSteps() }} color="purple" />
      </div>

      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center max-w-lg w-full">
        <div className="flex items-center justify-between mb-4">
          <span className="text-white/50 text-sm">
            步驟 {step + 1} / {steps.length}
          </span>
          <div className="flex gap-1">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full ${
                  i <= step ? 'bg-yellow-400' : 'bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>

        <p className="text-white text-xl font-medium min-h-[60px] flex items-center justify-center">
          {currentStep.text}
        </p>

        <div className="flex justify-center gap-4 mt-4">
          <button
            onClick={prevStep}
            disabled={step === 0}
            className="px-6 py-3 bg-white/20 hover:bg-white/30 disabled:opacity-30 disabled:cursor-not-allowed text-white rounded-xl font-bold text-lg transition-all"
          >
            上一步
          </button>
          <button
            onClick={nextStep}
            disabled={step === steps.length - 1}
            className="px-6 py-3 bg-yellow-500 hover:bg-yellow-400 disabled:opacity-30 disabled:cursor-not-allowed text-white rounded-xl font-bold text-lg transition-all shadow-lg"
          >
            下一步
          </button>
        </div>
      </div>
    </div>
  )
}
