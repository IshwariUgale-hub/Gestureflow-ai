
import { Activity, Hand, CircleDot } from 'lucide-react'

function GestureStatus({ isActive }) {
    return (
        <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
            <div className="mb-4 flex items-center justify-between">
                <h3 className="font-semibold text-white">Gesture Detection</h3>
                <Activity size={19} className="text-violet-400" />
            </div>

            <div className="flex items-center gap-3">
                <div className={`rounded-xl p-3 ${isActive ? 'bg-emerald-500/10' : 'bg-slate-800'}`}>
                    <Hand size={24} className={isActive ? 'text-emerald-400' : 'text-slate-500'} />
                </div>

                <div>
                    <p className="text-sm font-medium text-white">
                        {isActive ? 'System Active' : 'System Inactive'}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                        {isActive ? 'Ready for gesture input' : 'Start interaction to begin'}
                    </p>
                </div>
            </div>

            <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4">
                <CircleDot
                    size={13}
                    className={isActive ? 'text-emerald-400' : 'text-slate-500'}
                />
                <span className="text-xs text-slate-400">
          {isActive ? 'Waiting for hand detection' : 'Detection paused'}
        </span>
            </div>
        </div>
    )
}

export default GestureStatus
