import {
    Camera,
    Hand,
    Activity,
    Zap,
    ArrowUpRight,
    CircleDot,
    Monitor,
} from 'lucide-react'

import CameraPanel from './CameraPanel'


const stats = [
    {
        title: 'Camera Status',
        value: 'Not Connected',
        description: 'Waiting for camera permission',
        icon: Camera,
        color: 'text-amber-400',
        bg: 'bg-amber-400/10',
    },
    {
        title: 'Hand Detection',
        value: 'Inactive',
        description: 'No hand detected yet',
        icon: Hand,
        color: 'text-violet-400',
        bg: 'bg-violet-400/10',
    },
    {
        title: 'Gestures Detected',
        value: '0',
        description: 'Total recognized gestures',
        icon: Activity,
        color: 'text-emerald-400',
        bg: 'bg-emerald-400/10',
    },
]

const gestures = [
    { name: 'Open Palm', action: 'Activate interaction', icon: Hand },
    { name: 'Pinch', action: 'Draw on canvas', icon: CircleDot },
    { name: 'Fist', action: 'Clear canvas', icon: Zap },
    { name: 'Swipe Right', action: 'Next slide', icon: ArrowUpRight },
]

function Dashboard() {
    return (
        <main className="min-w-0 flex-1 overflow-y-auto bg-slate-950 p-6 text-white md:p-8">

            {/* Header */}
            <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="mb-2 text-sm text-violet-400">
                        WORKSPACE / OVERVIEW
                    </p>

                    <h2 className="text-3xl font-bold tracking-tight">
                        Dashboard
                    </h2>

                    <p className="mt-2 text-sm text-slate-400">
                        Monitor your hand gestures and touchless interactions.
                    </p>
                </div>

                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2">
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    <span className="text-xs text-slate-300">
            System Offline
          </span>
                </div>
            </header>

            {/* Statistics */}
            <section className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {stats.map(({ title, value, description, icon: Icon, color, bg }) => (
                    <div
                        key={title}
                        className="rounded-2xl border border-white/10 bg-slate-900 p-5"
                    >
                        <div className="mb-5 flex items-center justify-between">
                            <p className="text-sm text-slate-400">{title}</p>

                            <div className={`rounded-xl p-2 ${bg}`}>
                                <Icon size={20} className={color} />
                            </div>
                        </div>

                        <h3 className="text-2xl font-semibold">{value}</h3>

                        <p className="mt-2 text-xs text-slate-500">
                            {description}
                        </p>
                    </div>
                ))}
            </section>

            {/* Main Workspace */}
            <section className="mb-8 grid gap-5 xl:grid-cols-3">


                {/* Camera Preview */}
                <div className="xl:col-span-2">
                    <CameraPanel />
                </div>

                {/* Active Gesture */}
                <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
                    <h3 className="font-semibold">Active Gesture</h3>

                    <p className="mt-1 text-xs text-slate-500">
                        Currently recognized gesture
                    </p>

                    <div className="flex min-h-64 flex-col items-center justify-center text-center">
                        <div className="mb-4 rounded-2xl bg-violet-500/10 p-5">
                            <Hand size={42} className="text-violet-400" />
                        </div>

                        <h4 className="font-semibold">Waiting for input</h4>

                        <p className="mt-2 text-xs text-slate-500">
                            Show your hand to the camera to begin.
                        </p>
                    </div>
                </div>
            </section>

            {/* Gesture Controls */}
            <section className="rounded-2xl border border-white/10 bg-slate-900 p-5">
                <div className="mb-5 flex items-center justify-between">
                    <div>
                        <h3 className="font-semibold">Gesture Controls</h3>
                        <p className="mt-1 text-xs text-slate-500">
                            Available gestures and their assigned actions
                        </p>
                    </div>

                    <Monitor size={20} className="text-slate-500" />
                </div>

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    {gestures.map(({ name, action, icon: Icon }) => (
                        <div
                            key={name}
                            className="rounded-xl border border-white/10 bg-slate-950 p-4"
                        >
                            <Icon size={22} className="mb-4 text-violet-400" />

                            <h4 className="text-sm font-semibold">{name}</h4>

                            <p className="mt-2 text-xs text-slate-500">
                                {action}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

        </main>
    )
}

export default Dashboard
