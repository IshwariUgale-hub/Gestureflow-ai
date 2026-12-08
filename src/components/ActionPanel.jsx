
import {
    Hand,
    MoveRight,
    MoveLeft,
    Pencil,
    Eraser,
} from 'lucide-react'

const gestures = [
    { name: 'Open Palm', action: 'Activate interaction', icon: Hand },
    { name: 'Pinch', action: 'Draw on canvas', icon: Pencil },
    { name: 'Fist', action: 'Clear canvas', icon: Eraser },
    { name: 'Swipe Right', action: 'Next slide', icon: MoveRight },
    { name: 'Swipe Left', action: 'Previous slide', icon: MoveLeft },
]

function ActionPanel() {
    return (
        <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
            <div className="mb-5">
                <h3 className="font-semibold text-white">Gesture Actions</h3>
                <p className="mt-1 text-xs text-slate-400">
                    Available gesture mappings
                </p>
            </div>

            <div className="space-y-3">
                {gestures.map(({ name, action, icon: Icon }) => (
                    <div
                        key={name}
                        className="flex items-center gap-3 rounded-xl bg-slate-800/70 p-3"
                    >
                        <div className="rounded-lg bg-violet-500/10 p-2">
                            <Icon size={18} className="text-violet-400" />
                        </div>

                        <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-white">{name}</p>
                            <p className="text-xs text-slate-400">{action}</p>
                        </div>

                        <span className="h-2 w-2 rounded-full bg-slate-600" />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ActionPanel
