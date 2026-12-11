import { useEffect, useRef, useState } from 'react'

function Sketch({ src, width, height }: {
  src: string
  width: number
  height: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.5)

  const frameWidth = width + 20
  const frameHeight = height + 100

  useEffect(() => {
    function resize() {
      setScale(Math.min(
        Math.max(1, window.innerWidth - 90) * 0.6 / frameWidth,
        Math.max(1, window.innerHeight - 180) / frameHeight,
        1
      ))
    }

    resize()
    window.addEventListener('resize', resize)

    return () => window.removeEventListener('resize', resize)
  }, [frameWidth, frameHeight])

  return (
    <div
      className="sketch"
      ref={ref}
      style={{
        width: frameWidth * scale,
        height: frameHeight * scale
      }}
    >
      <iframe
        src={src}
        style={{
          width: frameWidth,
          height: frameHeight,
          transform: `scale(${scale})`
        }}
      />
    </div>
  )
}

export default Sketch