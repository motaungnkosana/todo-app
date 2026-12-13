
import { ListTodo, Inbox } from "lucide-react";
import TaskItem from "./TaskItem";

function TaskList({
    tasks,
    filter,
    onFilterChange,
    onToggleTask,
    onEditTask,
    onDeleteTask
}) {
    const filteredTasks = tasks.filter((task) => {
        if (filter === "pending") return !task.completed;
        if (filter === "completed") return task.completed;

        return true;
    });

    const filters = [
        { label: "All Tasks", value: "all" },
        { label: "Pending", value: "pending" },
        { label: "Completed", value: "completed" }
    ];

    return (
        <section className="space-y-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex items-center gap-2">
                        <ListTodo size={21} className="text-indigo-600" />
                        <h2 className="text-xl font-bold text-slate-900">
                            My Tasks
                        </h2>
                    </div>

                    <p className="mt-1 text-sm text-slate-500">
                        You have {filteredTasks.length} tasks in this view.
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    {filters.map((item) => (
                        <button
                            key={item.value}
                            onClick={() => onFilterChange(item.value)}
                            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                                filter === item.value
                                    ? "bg-indigo-600 text-white shadow-sm"
                                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            </div>

            {filteredTasks.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                        <Inbox size={27} />
                    </div>

                    <h3 className="mt-4 font-semibold text-slate-800">
                        No tasks found
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                        {filter === "completed"
                            ? "You haven't completed any tasks yet."
                            : filter === "pending"
                                ? "You're all caught up!"
                                : "Start by adding your first task above."}
                    </p>
                </div>
            ) : (
                <div className="space-y-3">
                    {filteredTasks.map((task) => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onToggleTask={onToggleTask}
                            onEditTask={onEditTask}
                            onDeleteTask={onDeleteTask}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}

export default TaskList;
