import { CheckSquare, CalendarDays, Menu } from "lucide-react";

function Header({ onMenuClick }) {
    const today = new Date().toLocaleDateString("en-ZA", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    return (
        <header className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-4 sm:px-6">
            {/* Left: hamburger (mobile only) + logo */}
            <div className="flex items-center gap-3">
                <button
                    onClick={onMenuClick}
                    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 lg:hidden"
                    aria-label="Open menu"
                >
                    <Menu size={22} />
                </button>

                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-indigo-600 p-2 text-white sm:p-2.5">
                        <CheckSquare size={20} className="sm:size-6" />
                    </div>

                    <div>
                        <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-2xl">
                            TaskFlow
                        </h1>
                        <p className="hidden text-sm text-slate-500 sm:block">
                            Manage your day, one task at a time.
                        </p>
                    </div>
                </div>
            </div>

            {/* Right: date */}
            <div className="flex items-center gap-2 text-xs text-slate-500 sm:text-sm">
                <CalendarDays size={16} className="shrink-0 text-indigo-600 sm:size-[18px]" />
                <span className="hidden sm:inline">{today}</span>
                {/* Compact date on tiny screens */}
                <span className="sm:hidden">
                    {new Date().toLocaleDateString("en-ZA", { day: "numeric", month: "short" })}
                </span>
            </div>
        </header>
    );
}

export default Header;
