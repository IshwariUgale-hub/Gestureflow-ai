import {
    getDistance,
    getPalmWidth,
    isFingerExtended,
} from './landmarkMath'

// Returns the detected gesture
export function classifyGesture(landmarks) {
    if (!landmarks || landmarks.length !== 21) {
        return 'None'
    }

    const palmWidth = getPalmWidth(landmarks)

    if (palmWidth === 0) {
        return 'None'
    }

    // 1. Pinch detection
    const pinchDistance = getDistance(
        landmarks[4],
        landmarks[8]
    )

    if (pinchDistance / palmWidth < 0.30) {
        return 'Pinch'
    }

    // 2. Finger extension
    const indexExtended = isFingerExtended(landmarks, 8, 6)
    const middleExtended = isFingerExtended(landmarks, 12, 10)
    const ringExtended = isFingerExtended(landmarks, 16, 14)
    const pinkyExtended = isFingerExtended(landmarks, 20, 18)

    const extendedCount = [
        indexExtended,
        middleExtended,
        ringExtended,
        pinkyExtended,
    ].filter(Boolean).length

    // 3. Open palm
    if (extendedCount === 4) {
        return 'Open Palm'
    }

    // 4. Fist
    if (extendedCount === 0) {
        return 'Fist'
    }

    return 'None'
}