
import {
    Check,
    Pencil,
    Trash2,
    Circle,
    CheckCircle2
} from "lucide-react";

function TaskItem({ task, onToggleTask, onEditTask, onDeleteTask }) {
    return (
        <div className={`group flex flex-col gap-4 rounded-xl border p-5 transition hover:shadow-md sm:flex-row sm:items-center sm:justify-between ${
            task.completed
                ? "border-emerald-100 bg-emerald-50/30"
                : "border-slate-200 bg-white"
        }`}>
            <div className="flex min-w-0 items-start gap-4">
                <button
                    onClick={() => onToggleTask(task)}
                    title={task.completed ? "Mark as pending" : "Complete task"}
                    className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition ${
                        task.completed
                            ? "border-emerald-500 bg-emerald-500 text-white"
                            : "border-slate-300 text-transparent hover:border-indigo-500"
                    }`}
                >
                    {task.completed ? (
                        <Check size={15} />
                    ) : (
                        <Circle size={12} className="text-slate-300" />
                    )}
                </button>

                <div className="min-w-0">
                    <h3 className={`font-semibold ${
                        task.completed
                            ? "text-slate-400 line-through"
                            : "text-slate-800"
                    }`}>
                        {task.title}
                    </h3>

                    {task.description && (
                        <p className="mt-1 text-sm leading-6 text-slate-500">
                            {task.description}
                        </p>
                    )}

                    <div className="mt-3">
                        {task.completed ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-700">
                                <CheckCircle2 size={13} />
                                Completed
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-700">
                                <Circle size={11} />
                                Pending
                            </span>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-2 sm:ml-4">
                <button
                    onClick={() => onEditTask(task)}
                    title="Edit task"
                    className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                >
                    <Pencil size={17} />
                </button>

                <button
                    onClick={() => onDeleteTask(task.id)}
                    title="Delete task"
                    className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                >
                    <Trash2 size={17} />
                </button>
            </div>
        </div>
    );
}

export default TaskItem;
