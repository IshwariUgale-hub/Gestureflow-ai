
import {
    LayoutDashboard,
    Hand,
    Presentation,
    Settings,
    Zap,
} from 'lucide-react'

const navigation = [
    { label: 'Dashboard', icon: LayoutDashboard, active: true },
    { label: 'Gesture Controls', icon: Hand },
    { label: 'Presentation', icon: Presentation },
    { label: 'Settings', icon: Settings },
]

function Sidebar() {
    return (
        <aside className="flex w-64 shrink-0 flex-col border-r border-white/10 bg-slate-950 p-5 max-md:hidden">

            {/* Logo */}
            <div className="mb-10 flex items-center gap-3">
                <div className="rounded-xl bg-violet-600 p-2.5">
                    <Hand size={23} className="text-white" />
                </div>

                <div>
                    <h1 className="text-lg font-bold text-white">
                        GestureFlow
                    </h1>
                    <p className="text-xs text-slate-500">
                        AI Interaction System
                    </p>
                </div>
            </div>

            {/* Navigation */}
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
                Workspace
            </p>

            <nav className="space-y-2">
                {navigation.map(({ label, icon: Icon, active }) => (
                    <div
                        key={label}
                        className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm ${
                            active
                                ? 'bg-violet-600/15 font-medium text-violet-300'
                                : 'text-slate-400'
                        }`}
                    >
                        <Icon size={19} />
                        {label}

                        {active && (
                            <span className="ml-auto h-2 w-2 rounded-full bg-violet-400" />
                        )}
                    </div>
                ))}
            </nav>

            {/* Bottom Section */}
            <div className="mt-auto">
                <div className="mb-5 rounded-xl border border-violet-500/20 bg-violet-500/10 p-4">
                    <Zap size={19} className="mb-2 text-violet-400" />

                    <p className="text-sm font-semibold text-white">
                        Touchless Control
                    </p>

                    <p className="mt-1 text-xs leading-5 text-slate-400">
                        Control your workspace using hand gestures.
                    </p>
                </div>

                <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 text-sm text-slate-400 hover:text-white"
                >
                    GitHub
                    <span className="text-xs">↗</span>
                </a>
            </div>
        </aside>
    )
}

export default Sidebar
