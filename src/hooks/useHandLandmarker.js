
import { useEffect, useState } from 'react'
import {
    FilesetResolver,
    HandLandmarker,
} from '@mediapipe/tasks-vision'

function useHandLandmarker(videoRef, enabled) {
    const [landmarks, setLandmarks] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        if (!enabled) {
            setLandmarks([])
            return
        }

        let cancelled = false
        let animationFrameId
        let landmarker = null
        let lastVideoTime = -1

        const initialize = async () => {
            try {
                setLoading(true)
                setError('')

                const vision = await FilesetResolver.forVisionTasks(
                    'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.3.0/wasm'
                )

                if (cancelled) return

                landmarker = await HandLandmarker.createFromOptions(vision, {
                    baseOptions: {
                        modelAssetPath:
                            'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
                    },
                    runningMode: 'VIDEO',
                    numHands: 2,
                    minHandDetectionConfidence: 0.5,
                    minHandPresenceConfidence: 0.5,
                    minTrackingConfidence: 0.5,
                })

                if (cancelled) {
                    landmarker.close()
                    return
                }

                setLoading(false)

                const detectHands = () => {
                    if (cancelled) return

                    const video = videoRef.current

                    if (
                        video &&
                        video.readyState >= 2 &&
                        video.currentTime !== lastVideoTime
                    ) {
                        lastVideoTime = video.currentTime

                        const result = landmarker.detectForVideo(
                            video,
                            performance.now()
                        )

                        setLandmarks(result.landmarks || [])
                    }

                    animationFrameId = requestAnimationFrame(detectHands)
                }

                detectHands()
            } catch (err) {
                console.error('MediaPipe initialization error:', err)

                if (!cancelled) {
                    setError('Unable to initialize hand detection. Please try again.')
                    setLoading(false)
                }
            }
        }

        initialize()

        return () => {
            cancelled = true
            cancelAnimationFrame(animationFrameId)
            landmarker?.close()
        }
    }, [videoRef, enabled])

    return {
        landmarks,
        loading,
        error,
        handDetected: landmarks.length > 0,
    }
}

export default useHandLandmarker
