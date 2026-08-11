import { useState } from "react";

export default function Task() {
  const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState([]);
  const [editId, setEditId] = useState(null);

  const handleAddTask = () => {
    const trimmedTask = task.trim();
    if (!trimmedTask) return;

    if (editId !== null) {
      // Update existing task
      const updatedList = [...taskList];
      updatedList[editId] = trimmedTask;
      setTaskList(updatedList);
      setEditId(null);
    } else {
      // Add new task
      setTaskList([...taskList, trimmedTask]);
    }

    setTask("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleAddTask();
    }
  };

  const handleDeleteTask = (index) => {
    const updatedList = [...taskList];
    updatedList.splice(index, 1);
    setTaskList(updatedList);
  };

  const handleEditTask = (index) => {
    setTask(taskList[index]);
    setEditId(index);
  };

  return (
    <div className="todo-app">
      <h1>To-Do List</h1>

      <div className="todo-input-row">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter a task"
        />
        <button onClick={handleAddTask}>
          {editId !== null ? "Update" : "Add"}
        </button>
      </div>

      <ul className="todo-list">
        {taskList.length === 0 ? (
          <li>No tasks yet.</li>
        ) : (
          taskList.map((item, index) => (
            <li key={index}>
              {item}
              <button onClick={() => handleEditTask(index)}>Edit</button>
              <button onClick={() => handleDeleteTask(index)}>Delete</button>
            </li>
          ))
        )}
      </ul>

      <button onClick={() => setTaskList([])}>
        Mark all tasks as done
      </button>

      <p>Total tasks: {taskList.length}</p>
    </div>
  );
}