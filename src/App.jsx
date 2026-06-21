import { useState, useEffect } from "react";
import Header from './components/Header'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

function App() {

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskText) => {

    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false
    }

    setTasks([...tasks, newTask])
  }

  const editTask = (id) => {
    const newText = prompt("Edit Task");

    if (!newText) return;

    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, text: newText }
          : task
      )
    );
  };

  const toggleTask = (id) => {

    setTasks(
      tasks.map(task =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed
            }
          : task
      )
    )
  }

  const deleteTask = (id) => {

    setTasks(
      tasks.filter(task => task.id !== id)
    )
  }

  const completedTasks =
    tasks.filter(task => task.completed).length

  return (
    <div className="task-container">

      <Header />

      <TaskForm addTask={addTask} />

      <div className="stats">
        <h3>Total Tasks: {tasks.length}</h3>
        <h3>Completed Tasks: {completedTasks}</h3>
      </div>

      <TaskList
        tasks={tasks}
        toggleTask={toggleTask}
        deleteTask={deleteTask}
        editTask={editTask}
      />

    </div>
  )
}

export default App