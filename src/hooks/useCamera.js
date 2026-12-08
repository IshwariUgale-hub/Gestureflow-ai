
import { useCallback, useEffect, useRef, useState } from 'react'

function useCamera() {
    const videoRef = useRef(null)
    const streamRef = useRef(null)

    const [stream, setStream] = useState(null)
    const [status, setStatus] = useState('disconnected')
    const [error, setError] = useState('')

    const startCamera = useCallback(async () => {
        setError('')

        if (!navigator.mediaDevices?.getUserMedia) {
            setStatus('error')
            setError('Camera access is unavailable. Use localhost or HTTPS.')
            return
        }

        try {
            setStatus('connecting')

            const mediaStream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: 'user',
                    width: { ideal: 1280 },
                    height: { ideal: 720 },
                },
                audio: false,
            })

            streamRef.current = mediaStream
            setStream(mediaStream)
            setStatus('connected')
        } catch (err) {
            setStatus('error')

            if (err.name === 'NotAllowedError') {
                setError('Camera permission was denied. Allow camera access in your browser.')
            } else if (err.name === 'NotFoundError') {
                setError('No camera was found on this device.')
            } else {
                setError('Unable to start the camera. Check your camera connection.')
            }

            console.error('Camera error:', err)
        }
    }, [])

    const stopCamera = useCallback(() => {
        streamRef.current?.getTracks().forEach((track) => track.stop())

        streamRef.current = null
        setStream(null)
        setStatus('disconnected')
        setError('')
    }, [])

    useEffect(() => {
        const video = videoRef.current

        if (video && stream) {
            video.srcObject = stream
            video.play().catch((err) => {
                console.error('Video playback error:', err)
            })
        }

        return () => {
            if (video) {
                video.srcObject = null
            }
        }
    }, [stream])

    useEffect(() => {
        return () => {
            streamRef.current?.getTracks().forEach((track) => track.stop())
        }
    }, [])

    return {
        videoRef,
        status,
        error,
        startCamera,
        stopCamera,
    }
}

export default useCamera
