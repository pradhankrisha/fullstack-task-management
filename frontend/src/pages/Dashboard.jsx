
import { useEffect, useState } from "react";
import api from "../services/api";

import Navbar from "../components/Navbar";
import TaskCard from "../components/TaskCard";

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [dueDate, setDueDate] = useState("");

    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [notification, setNotification] = useState("");

    const notify = (message) => {
        setNotification(message);

        setTimeout(() => {
            setNotification("");
        }, 3000);
    };

    // Fetch tasks
    const fetchTasks = async () => {
        setLoading(true);

        try {
            const response = await api.get("/tasks");
            setTasks(response.data);
        } catch (error) {
            notify(
                error.response?.data?.message ||
                "Unable to load tasks."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Reset form
    const resetForm = () => {
        setTitle("");
        setDescription("");
        setDueDate("");
        setEditingId(null);
    };

    // Create or update task
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim()) {
            notify("Task title is required.");
            return;
        }

        setSaving(true);

        const taskData = {
            title: title.trim(),
            description: description.trim(),
            dueDate: dueDate || null
        };

        try {
            if (editingId) {
                const response = await api.put(
                    `/tasks/${editingId}`,
                    taskData
                );

                setTasks((previous) =>
                    previous.map((task) =>
                        task._id === editingId
                            ? response.data
                            : task
                    )
                );

                notify("Task updated successfully!");

            } else {
                const response = await api.post(
                    "/tasks",
                    taskData
                );

                setTasks((previous) => [
                    response.data,
                    ...previous
                ]);

                notify("Task added successfully!");
            }

            resetForm();

        } catch (error) {
            notify(
                error.response?.data?.message ||
                "Unable to save task."
            );
        } finally {
            setSaving(false);
        }
    };

    // Edit task
    const handleEdit = (task) => {
        setEditingId(task._id);
        setTitle(task.title);
        setDescription(task.description || "");

        setDueDate(
            task.dueDate
                ? new Date(task.dueDate)
                    .toISOString()
                    .split("T")[0]
                : ""
        );

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    // Toggle completion
    const handleToggle = async (task) => {
        try {
            const response = await api.put(
                `/tasks/${task._id}`,
                {
                    isCompleted: !task.isCompleted
                }
            );

            setTasks((previous) =>
                previous.map((item) =>
                    item._id === task._id
                        ? response.data
                        : item
                )
            );

            notify("Task status updated!");

        } catch (error) {
            notify(
                error.response?.data?.message ||
                "Unable to update task status."
            );
        }
    };

    // Delete task
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) return;

        try {
            await api.delete(`/tasks/${id}`);

            setTasks((previous) =>
                previous.filter((task) => task._id !== id)
            );

            if (editingId === id) {
                resetForm();
            }

            notify("Task deleted successfully!");

        } catch (error) {
            notify(
                error.response?.data?.message ||
                "Unable to delete task."
            );
        }
    };

    const completedTasks = tasks.filter(
        (task) => task.isCompleted
    ).length;

    const pendingTasks = tasks.length - completedTasks;

    return (
        <div className="dashboard">

            <Navbar />

            {notification && (
                <div className="notification" role="status">
                    {notification}
                </div>
            )}

            <main className="dashboard-container">

                <section className="dashboard-heading">
                    <div>
                        <p className="eyebrow">
                            YOUR PRODUCTIVITY SPACE
                        </p>

                        <h1>My Tasks</h1>

                        <p>
                            Organize your work and achieve your goals.
                        </p>
                    </div>
                </section>

                {/* Statistics */}

                <section className="stats-grid">

                    <div className="stat-card">
                        <span>Total Tasks</span>
                        <h2>{tasks.length}</h2>
                    </div>

                    <div className="stat-card">
                        <span>Completed</span>
                        <h2>{completedTasks}</h2>
                    </div>

                    <div className="stat-card">
                        <span>Pending</span>
                        <h2>{pendingTasks}</h2>
                    </div>

                </section>

                {/* Task Form */}

                <section className="form-card">

                    <h2>
                        {editingId ? "Edit Task" : "Create New Task"}
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <label>Task Title</label>

                        <input
                            type="text"
                            placeholder="What needs to be done?"
                            value={title}
                            onChange={(e) =>
                                setTitle(e.target.value)
                            }
                            maxLength={100}
                            required
                        />

                        <label>Description</label>

                        <textarea
                            placeholder="Add more details..."
                            value={description}
                            onChange={(e) =>
                                setDescription(e.target.value)
                            }
                            maxLength={1000}
                            rows={3}
                        />

                        <label>Due Date</label>

                        <input
                            type="date"
                            value={dueDate}
                            onChange={(e) =>
                                setDueDate(e.target.value)
                            }
                        />

                        <div className="form-actions">

                            <button
                                type="submit"
                                className="primary-btn"
                                disabled={saving}
                            >
                                {saving
                                    ? "Saving..."
                                    : editingId
                                        ? "Update Task"
                                        : "+ Add Task"}
                            </button>

                            {editingId && (
                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={resetForm}
                                >
                                    Cancel
                                </button>
                            )}

                        </div>

                    </form>

                </section>

                {/* Task List */}

                <section className="task-section">

                    <div className="section-heading">
                        <h2>All Tasks</h2>
                        <span>{tasks.length} tasks</span>
                    </div>

                    {loading ? (

                        <div className="task-grid">
                            {[1, 2, 3].map((item) => (
                                <div
                                    className="skeleton"
                                    key={item}
                                ></div>
                            ))}
                        </div>

                    ) : tasks.length === 0 ? (

                        <div className="empty-state">
                            <div className="empty-icon">📝</div>
                            <h3>No tasks yet!</h3>
                            <p>
                                Create your first task to get started.
                            </p>
                        </div>

                    ) : (

                        <div className="task-grid">

                            {tasks.map((task) => (
                                <TaskCard
                                    key={task._id}
                                    task={task}
                                    onToggle={handleToggle}
                                    onEdit={handleEdit}
                                    onDelete={handleDelete}
                                />
                            ))}

                        </div>

                    )}

                </section>

            </main>

        </div>
    );
};

export default Dashboard;
