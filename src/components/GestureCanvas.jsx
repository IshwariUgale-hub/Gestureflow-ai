
import { useEffect, useRef } from 'react'

function GestureCanvas({ gesture }) {
    const canvasRef = useRef(null)
    const isDrawingRef = useRef(false)
    const lastPointRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')

        ctx.lineWidth = 4
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        ctx.strokeStyle = '#a78bfa'

        if (gesture === 'Fist') {
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            isDrawingRef.current = false
            lastPointRef.current = null
        }

        if (gesture !== 'Pinch') {
            isDrawingRef.current = false
            lastPointRef.current = null
        }
    }, [gesture])

    function handlePointerDown(event) {
        const canvas = canvasRef.current
        const rect = canvas.getBoundingClientRect()

        isDrawingRef.current = true
        lastPointRef.current = {
            x: (event.clientX - rect.left) * (canvas.width / rect.width),
            y: (event.clientY - rect.top) * (canvas.height / rect.height),
        }
    }

    function handlePointerMove(event) {
        if (!isDrawingRef.current || gesture !== 'Pinch') return

        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        const rect = canvas.getBoundingClientRect()

        const currentPoint = {
            x: (event.clientX - rect.left) * (canvas.width / rect.width),
            y: (event.clientY - rect.top) * (canvas.height / rect.height),
        }

        if (lastPointRef.current) {
            ctx.beginPath()
            ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y)
            ctx.lineTo(currentPoint.x, currentPoint.y)
            ctx.stroke()
        }

        lastPointRef.current = currentPoint
    }

    function handlePointerUp() {
        isDrawingRef.current = false
        lastPointRef.current = null
    }

    return (
        <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
            <div className="mb-4 flex items-center justify-between">
                <div>
                    <h3 className="font-semibold text-white">Gesture Drawing Canvas</h3>
                    <p className="mt-1 text-xs text-slate-500">
                        Pinch to draw · Fist to clear
                    </p>
                </div>

                <span className="rounded-lg bg-violet-500/10 px-3 py-1.5 text-xs text-violet-400">
          {gesture}
        </span>
            </div>

            <canvas
                ref={canvasRef}
                width={900}
                height={400}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                className="w-full touch-none rounded-xl border border-white/10 bg-slate-950"
            />

            <p className="mt-3 text-xs text-slate-500">
                You can also test drawing with your mouse while Pinch is active.
            </p>
        </div>
    )
}

export default GestureCanvas
