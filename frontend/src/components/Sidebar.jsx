
import {
    LayoutDashboard,
    ListTodo,
    CheckCircle2,
    Clock,
    Settings,
    PanelLeftClose
} from "lucide-react";

function Sidebar({ activeView, onViewChange }) {
    const menuItems = [
        {
            label: "Dashboard",
            icon: LayoutDashboard,
            value: "all"
        },
        {
            label: "All Tasks",
            icon: ListTodo,
            value: "all"
        },
        {
            label: "Pending",
            icon: Clock,
            value: "pending"
        },
        {
            label: "Completed",
            icon: CheckCircle2,
            value: "completed"
        }
    ];

    return (
        <aside className="flex min-h-screen w-64 flex-col bg-slate-950 px-5 py-6 text-white">
            <div className="mb-10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-indigo-600 p-2">
                        <ListTodo size={22} />
                    </div>

                    <span className="text-xl font-bold">TaskFlow</span>
                </div>

                <PanelLeftClose size={19} className="text-slate-400" />
            </div>

            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Workspace
            </p>

            <nav className="flex flex-col gap-2">
                {menuItems.map((item, index) => {
                    const Icon = item.icon;
                    const isActive = activeView === item.value &&
                        (item.label === "Dashboard" || item.label !== "Dashboard");

                    return (
                        <button
                            key={`${item.label}-${index}`}
                            onClick={() => onViewChange(item.value)}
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
    );
}

export default Sidebar;
