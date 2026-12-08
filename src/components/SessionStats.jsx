
import { Clock3, Hand, Target } from 'lucide-react'

const stats = [
    { label: 'Session Time', value: '00:00', icon: Clock3 },
    { label: 'Gestures Detected', value: '0', icon: Hand },
    { label: 'Recognition Rate', value: '--', icon: Target },
]

function SessionStats() {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map(({ label, value, icon: Icon }) => (
                <div
                    key={label}
                    className="rounded-2xl border border-white/10 bg-slate-900 p-5"
                >
                    <div className="mb-4 flex items-center justify-between">
                        <p className="text-sm text-slate-400">{label}</p>
                        <Icon size={19} className="text-violet-400" />
                    </div>
                    <p className="text-2xl font-bold text-white">{value}</p>
                </div>
            ))}
        </div>
    )
}

export default SessionStats
