
import {
    getDistance,
    getPalmWidth,
    isFingerExtended,
} from './landmarkMath'

export function classifyGesture(landmarks) {
    if (!landmarks || landmarks.length !== 21) {
        return 'None'
    }

    const palmWidth = getPalmWidth(landmarks)

    if (palmWidth < 0.001) {
        return 'None'
    }

    // 1. Pinch: thumb tip close to index fingertip
    const pinchDistance = getDistance(
        landmarks[4],
        landmarks[8]
    )

    const pinchRatio = pinchDistance / palmWidth

    if (pinchRatio < 0.22) {
        return 'Pinch'
    }

    // 2. Check finger extension
    const fingers = [
        isFingerExtended(landmarks, 8, 6),
        isFingerExtended(landmarks, 12, 10),
        isFingerExtended(landmarks, 16, 14),
        isFingerExtended(landmarks, 20, 18),
    ]

    const extendedCount = fingers.filter(Boolean).length

    // 3. Fist: all four fingers folded
    if (extendedCount === 0) {
        return 'Fist'
    }

    // 4. Open palm: all four fingers extended
    if (extendedCount === 4) {
        return 'Open Palm'
    }

    return 'None'
}
