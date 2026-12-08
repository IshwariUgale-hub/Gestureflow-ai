
import { Camera, CameraOff, LoaderCircle } from 'lucide-react'
import useCamera from '../hooks/useCamera'

function CameraPanel() {
    const {
        videoRef,
        status,
        error,
        startCamera,
        stopCamera,
    } = useCamera()

    const isConnected = status === 'connected'
    const isConnecting = status === 'connecting'

    return (
        <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h3 className="font-semibold text-white">
                        Live Camera Preview
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                        Your hand tracking workspace
                    </p>
                </div>

                <span
                    className={`rounded-lg px-3 py-1.5 text-xs ${
                        isConnected
                            ? 'bg-emerald-400/10 text-emerald-400'
                            : 'bg-amber-400/10 text-amber-400'
                    }`}
                >
          {isConnected ? 'CAMERA ON' : status.toUpperCase()}
        </span>
            </div>

            <div className="relative flex aspect-video min-h-64 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-slate-950">

                <video
                    ref={videoRef}
                    autoPlay
                    muted
                    playsInline
                    className={`h-full w-full object-cover ${
                        isConnected ? 'block' : 'hidden'
                    }`}
                />

                {!isConnected && (
                    <div className="flex flex-col items-center px-5 text-center">
                        <CameraOff size={38} className="mb-4 text-slate-600" />

                        <h4 className="font-medium text-white">
                            {isConnecting
                                ? 'Connecting camera...'
                                : 'Camera not connected'}
                        </h4>

                        <p className="mt-2 max-w-sm text-xs leading-5 text-slate-500">
                            {error || 'Start your camera to begin the hand tracking experience.'}
                        </p>
                    </div>
                )}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-500">
                    {isConnected ? 'Live video is processed in your browser.' : 'Camera access requires your permission.'}
                </p>

                {isConnected ? (
                    <button
                        onClick={stopCamera}
                        className="flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-2.5 text-sm font-medium text-red-400 transition hover:bg-red-500/20"
                    >
                        <CameraOff size={16} />
                        Stop Camera
                    </button>
                ) : (
                    <button
                        onClick={startCamera}
                        disabled={isConnecting}
                        className="flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {isConnecting ? (
                            <LoaderCircle size={16} className="animate-spin" />
                        ) : (
                            <Camera size={16} />
                        )}

                        {isConnecting ? 'Connecting...' : 'Start Camera'}
                    </button>
                )}
            </div>
        </div>
    )
}

export default CameraPanel
