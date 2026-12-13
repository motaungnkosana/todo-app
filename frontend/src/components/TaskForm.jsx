
import { useState } from "react";
import { Plus, ListPlus } from "lucide-react";

function TaskForm({ onAddTask }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim()) return;

        try {
            setSubmitting(true);

            await onAddTask({
                title: title.trim(),
                description: description.trim(),
                completed: false
            });

            setTitle("");
            setDescription("");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-indigo-50 p-2.5 text-indigo-600">
                    <ListPlus size={22} />
                </div>

                <div>
                    <h2 className="text-lg font-bold text-slate-900">
                        Add a New Task
                    </h2>
                    <p className="text-sm text-slate-500">
                        What would you like to accomplish?
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Task Title
                    </label>

                    <input
                        type="text"
                        placeholder="e.g. Complete project documentation"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-medium text-slate-700">
                        Description
                        <span className="ml-2 font-normal text-slate-400">
                            (Optional)
                        </span>
                    </label>

                    <textarea
                        placeholder="Add more details about this task..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={3}
                        className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    />
                </div>

                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={submitting || !title.trim()}
                        className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <Plus size={18} />
                        {submitting ? "Adding..." : "Add Task"}
                    </button>
                </div>
            </form>
        </section>
    );
}

export default TaskForm;
