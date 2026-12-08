// Calculate distance between two hand landmarks
export function getDistance(pointA, pointB) {
    const dx = pointA.x - pointB.x
    const dy = pointA.y - pointB.y

    return Math.sqrt(dx * dx + dy * dy)
}

// Calculate palm width for scale-independent thresholds
export function getPalmWidth(landmarks) {
    return getDistance(landmarks[5], landmarks[17])
}

// Check whether a finger is extended
export function isFingerExtended(landmarks, tipIndex, pipIndex) {
    const wrist = landmarks[0]
    const tip = landmarks[tipIndex]
    const pip = landmarks[pipIndex]

    return (
        getDistance(wrist, tip) >
        getDistance(wrist, pip) * 1.12
    )
}