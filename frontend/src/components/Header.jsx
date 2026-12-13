
import { CheckSquare, CalendarDays } from "lucide-react";

function Header() {
    const today = new Date().toLocaleDateString("en-ZA", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    return (
        <header className="flex flex-col gap-3 border-b border-slate-200 bg-white px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
                <div className="rounded-xl bg-indigo-600 p-2.5 text-white">
                    <CheckSquare size={24} />
                </div>

                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                        TaskFlow
                    </h1>
                    <p className="text-sm text-slate-500">
                        Manage your day, one task at a time.
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-2 text-sm text-slate-500">
                <CalendarDays size={18} className="text-indigo-600" />
                <span>{today}</span>
            </div>
        </header>
    );
}

export default Header;
