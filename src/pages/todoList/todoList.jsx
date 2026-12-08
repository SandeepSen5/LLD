import { useState } from "react";

let nextId = 3; // simple unique id for each new task

export default function TodoListPage() {
  const [tasks, setTasks] = useState([
    { id: 1, label: "Walk the dog" },
    { id: 2, label: "Water the plants" },
  ]);
  const [input, setInput] = useState("");

  const addTask = (e) => {
    e.preventDefault(); // form submit: works for both the button and Enter key
    const label = input.trim();
    if (!label) return; // ignore empty tasks
    setTasks([...tasks, { id: nextId++, label }]);
    setInput("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Todo List</h2>

      <form onSubmit={addTask}>
        <input
          aria-label="Add new task"
          placeholder="Add new task"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <span>{task.label}</span>{" "}
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
