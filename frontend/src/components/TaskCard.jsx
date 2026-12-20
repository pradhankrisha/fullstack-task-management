
const TaskCard = ({ task, onToggle, onEdit, onDelete }) => {
    return (
        <div className={`task-card ${task.isCompleted ? "completed" : ""}`}>

            <div className="task-top">
                <span className={`status ${task.isCompleted ? "done" : "pending"}`}>
                    {task.isCompleted ? "Completed" : "Pending"}
                </span>

                <button
                    className="delete-btn"
                    onClick={() => onDelete(task._id)}
                >
                    ✕
                </button>
            </div>

            <h3>{task.title}</h3>

            <p className="task-description">
                {task.description || "No description provided."}
            </p>

            <p className="due-date">
                Due: {task.dueDate
                    ? new Date(task.dueDate).toLocaleDateString()
                    : "No due date"}
            </p>

            <div className="task-actions">
                <button
                    className="edit-btn"
                    onClick={() => onEdit(task)}
                >
                    Edit
                </button>

                <button
                    className="complete-btn"
                    onClick={() => onToggle(task)}
                >
                    {task.isCompleted ? "Mark Pending" : "Complete"}
                </button>
            </div>

        </div>
    );
};

export default TaskCard;
