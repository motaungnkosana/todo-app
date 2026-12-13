import {
    LayoutDashboard,
    ListTodo,
    CheckCircle2,
    Clock,
    Settings,
    X
} from "lucide-react";

function Sidebar({ activeView, onViewChange, isOpen, onClose }) {
    const menuItems = [
        { label: "Dashboard",  icon: LayoutDashboard, value: "all" },
        { label: "All Tasks",  icon: ListTodo,         value: "all" },
        { label: "Pending",    icon: Clock,            value: "pending" },
        { label: "Completed",  icon: CheckCircle2,     value: "completed" },
    ];

    const handleNav = (value) => {
        onViewChange(value);
        onClose();          // close drawer on mobile after picking
    };

    return (
        <>
            {/* ── Mobile backdrop ── */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-20 bg-slate-950/60 lg:hidden"
                    onClick={onClose}
                />
            )}

            {/* ── Sidebar panel ── */}
            <aside
                className={`
                    fixed inset-y-0 left-0 z-30 flex w-64 flex-col
                    bg-slate-950 px-5 py-6 text-white
                    transform transition-transform duration-200 ease-in-out
                    ${isOpen ? "translate-x-0" : "-translate-x-full"}
                    lg:relative lg:translate-x-0 lg:z-auto
                `}
            >
                {/* Logo row */}
                <div className="mb-10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-indigo-600 p-2">
                            <ListTodo size={22} />
                        </div>
                        <span className="text-xl font-bold">TaskFlow</span>
                    </div>

                    {/* Close button — only visible on mobile */}
                    <button
                        onClick={onClose}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
                        aria-label="Close menu"
                    >
                        <X size={20} />
                    </button>
                </div>

                <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Workspace
                </p>

                <nav className="flex flex-col gap-2">
                    {menuItems.map((item, index) => {
                        const Icon = item.icon;
                        const isActive = activeView === item.value;

                        return (
                            <button
                                key={`${item.label}-${index}`}
                                onClick={() => handleNav(item.value)}
                                className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                                    isActive
                                        ? "bg-indigo-600 text-white"
                                        : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                }`}
                            >
                                <Icon size={19} />
                                {item.label}
                            </button>
                        );
                    })}
                </nav>

                <div className="mt-auto border-t border-slate-800 pt-5">
                    <button className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-400 hover:bg-slate-800 hover:text-white">
                        <Settings size={19} />
                        Settings
                    </button>

                    <div className="mt-5 rounded-xl bg-slate-900 p-4">
                        <p className="text-sm font-semibold">Stay productive!</p>
                        <p className="mt-1 text-xs leading-5 text-slate-400">
                            Small steps every day lead to big results.
                        </p>
                    </div>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;
