
import { useEffect, useRef } from 'react'

const HAND_CONNECTIONS = [
    [0, 1], [1, 2], [2, 3], [3, 4],
    [0, 5], [5, 6], [6, 7], [7, 8],
    [5, 9], [9, 10], [10, 11], [11, 12],
    [9, 13], [13, 14], [14, 15], [15, 16],
    [13, 17], [17, 18], [18, 19], [19, 20],
    [0, 17],
]

function HandLandmarkOverlay({ landmarks, videoRef }) {
    const canvasRef = useRef(null)

    useEffect(() => {
        const canvas = canvasRef.current
        const video = videoRef.current

        if (!canvas || !video) return

        const ctx = canvas.getContext('2d')

        const width = video.videoWidth
        const height = video.videoHeight

        if (!width || !height) return

        canvas.width = width
        canvas.height = height

        ctx.clearRect(0, 0, width, height)

        landmarks.forEach((hand) => {
            // Draw connections between landmarks
            ctx.lineWidth = Math.max(3, width / 250)
            ctx.strokeStyle = '#A78BFA'
            ctx.lineCap = 'round'

            HAND_CONNECTIONS.forEach(([start, end]) => {
                const pointA = hand[start]
                const pointB = hand[end]

                if (!pointA || !pointB) return

                ctx.beginPath()
                ctx.moveTo(pointA.x * width, pointA.y * height)
                ctx.lineTo(pointB.x * width, pointB.y * height)
                ctx.stroke()
            })

            // Draw all 21 landmark points
            hand.forEach((point, index) => {
                const x = point.x * width
                const y = point.y * height

                ctx.beginPath()
                ctx.arc(x, y, Math.max(4, width / 100), 0, Math.PI * 2)

                ctx.fillStyle = index === 0 ? '#FACC15' : '#34D399'
                ctx.fill()

                ctx.strokeStyle = '#FFFFFF'
                ctx.lineWidth = 2
                ctx.stroke()
            })
        })
    }, [landmarks, videoRef])

    return (
        <canvas
            ref={canvasRef}
            className="pointer-events-none absolute inset-0 h-full w-full"
        />
    )
}

export default HandLandmarkOverlay
