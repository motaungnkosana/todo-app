
import { useEffect, useState } from "react";
import EditTaskModal from "./components/EditTaskModal";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

import taskService from "./services/taskService";

function App() {
    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState("all");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editingTask, setEditingTask] = useState(null);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await taskService.getAllTasks();
            setTasks(data);
        } catch (err) {
            console.error("Error fetching tasks:", err);
            setError("Unable to load tasks. Please check your backend.");
        } finally {
            setLoading(false);
        }
    };

    const handleAddTask = async (task) => {
        try {
            const newTask = await taskService.createTask(task);
            setTasks((previousTasks) => [...previousTasks, newTask]);
        } catch (err) {
            console.error("Error adding task:", err);
            setError("Unable to add task.");
        }
    };

    const handleToggleTask = async (task) => {
        try {
            const updatedTask = {
                ...task,
                completed: !task.completed
            };

            const savedTask = await taskService.updateTask(task.id, updatedTask);

            setTasks((previousTasks) =>
                previousTasks.map((item) =>
                    item.id === task.id ? savedTask : item
                )
            );
        } catch (err) {
            console.error("Error updating task:", err);
            setError("Unable to update task.");
        }
    };

    const handleEditTask = (task) => {
        setEditingTask(task);
    };

    const handleSaveTask = async (updatedTask) => {
        try {
            setError("");

            const savedTask = await taskService.updateTask(
                updatedTask.id,
                updatedTask
            );

            setTasks((previousTasks) =>
                previousTasks.map((item) =>
                    item.id === updatedTask.id ? savedTask : item
                )
            );
        } catch (err) {
            console.error("Error editing task:", err);
            setError("Unable to save task changes.");
            throw err;
        }
    };

    const handleDeleteTask = async (id) => {
        const confirmed = window.confirm("Are you sure you want to delete this task?");

        if (!confirmed) return;

        try {
            await taskService.deleteTask(id);
            setTasks((previousTasks) =>
                previousTasks.filter((task) => task.id !== id)
            );
        } catch (err) {
            console.error("Error deleting task:", err);
            setError("Unable to delete task.");
        }
    };

    return (
        <div className="flex min-h-screen bg-slate-50">
            <Sidebar
                activeView={filter}
                onViewChange={setFilter}
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="min-w-0 flex-1">
                <Header onMenuClick={() => setSidebarOpen(true)} />

                <main className="mx-auto w-full max-w-7xl space-y-6 p-4 sm:p-6 lg:p-10">
                    <section>
                        <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
                            Dashboard
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Here's an overview of your productivity.
                        </p>
                    </section>

                    <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <StatCard
                            title="Total Tasks"
                            value={tasks.length}
                            color="indigo"
                        />

                        <StatCard
                            title="Pending Tasks"
                            value={tasks.filter((task) => !task.completed).length}
                            color="amber"
                        />

                        <StatCard
                            title="Completed Tasks"
                            value={tasks.filter((task) => task.completed).length}
                            color="emerald"
                        />
                    </section>

                    <TaskForm onAddTask={handleAddTask} />

                    {error && (
                        <p className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    {loading ? (
                        <p className="text-slate-500">Loading tasks...</p>
                    ) : (
                        <TaskList
                            tasks={tasks}
                            filter={filter}
                            onFilterChange={setFilter}
                            onToggleTask={handleToggleTask}
                            onEditTask={handleEditTask}
                            onDeleteTask={handleDeleteTask}
                        />
                    )}
                </main>
            </div>
            {editingTask && (
    <EditTaskModal
        task={editingTask}
        onClose={() => setEditingTask(null)}
        onSave={handleSaveTask}
    />
)}
        </div>
    );
}

function StatCard({ title, value, color }) {
    const colors = {
        indigo: "bg-indigo-50 text-indigo-600",
        amber: "bg-amber-50 text-amber-600",
        emerald: "bg-emerald-50 text-emerald-600",
    };

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <h3 className="mt-2 text-3xl font-bold text-slate-900 sm:mt-3">{value}</h3>
            <span className={`mt-2 inline-block rounded-lg px-3 py-1 text-xs font-semibold sm:mt-3 ${colors[color]}`}>
                Current overview
            </span>
        </div>
    );
}

export default App;
