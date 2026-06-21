function TaskItem({ task, toggleTask, deleteTask, editTask }) {
  return (
    <li className="task-item">

      <span
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          color: task.completed ? "gray" : "white",
        }}
      >
        {task.text}
      </span>

      <div className="buttons">

        <button className="edit-btn" onClick={() => editTask(task.id)}>
          Edit
        </button>

        <button className="toggle-btn" onClick={() => toggleTask(task.id)}>
          {task.completed ? "Undo" : "Complete"}
        </button>

        <button className="delete-btn" onClick={() => deleteTask(task.id)}>
          Delete
        </button>

      </div>

    </li>
  );
}

export default TaskItem;