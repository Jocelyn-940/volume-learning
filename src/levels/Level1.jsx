import { useState } from 'react'
import CubeScene from '../components/CubeScene'
import Slider from '../components/Slider'

export default function Level1() {
  const [length, setLength] = useState(3)
  const [width, setWidth] = useState(2)
  const [height, setHeight] = useState(2)

  const volume = length * width * height

  return (
    <div className="flex flex-col items-center gap-6 p-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">
          Level 1：認識體積
        </h2>
        <p className="text-blue-200 text-lg">
          體積就是「裡面有幾個小方塊」！拖動下方滑桿，看看方塊怎麼變化
        </p>
      </div>

      <CubeScene length={length} width={width} height={height} />

      <p className="text-white/60 text-sm">可以用滑鼠拖動旋轉 3D 模型</p>

      <div className="flex flex-wrap justify-center gap-8">
        <Slider label="長" value={length} onChange={setLength} color="blue" />
        <Slider label="寬" value={width} onChange={setWidth} color="green" />
        <Slider label="高" value={height} onChange={setHeight} color="purple" />
      </div>

      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center max-w-md">
        <p className="text-blue-200 text-lg mb-2">小方塊總共有</p>
        <p className="text-6xl font-bold text-yellow-300 mb-2">{volume}</p>
        <p className="text-blue-200 text-lg">個</p>
        <p className="text-white/70 text-base mt-3">
          所以這個形狀的體積 = {volume} 立方單位
        </p>
      </div>
    </div>
  )
}
