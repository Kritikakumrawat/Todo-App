import { useState } from "react";

function App() 
{
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  // Add Task
  const addTask = () => 
    {
    const trimmedTask = task.trim();

    if (trimmedTask === "") 
      {
      alert("Please enter a task!");
      return;
    }

    const newTodo = 
    {
      id: Date.now(),
      text: trimmedTask,
    };

    setTodos((prevTodos) =>
      [...prevTodos, newTodo].sort((a, b) =>
        a.text.localeCompare(b.text, undefined, {
          sensitivity: "base",
        })
      )
    );

    setTask("");
  };

  // Delete Task
  const deleteTask = (id) => 
    {
    setTodos((prevTodos) =>
      prevTodos.filter((todo) => todo.id !== id)
    );
  };

  // Enter key functionality
  const handleKeyDown = (event) => 
    {
    if (event.key === "Enter") 
      {
      addTask();
    }
  };

  return (
    <div>
      <h1>Todo List</h1>

      <input
        type="text"
        placeholder="Enter your task"
        value={task}
        onChange={(event) => setTask(event.target.value)}
        onKeyDown={handleKeyDown}
      />

      <button onClick={addTask}>Add</button>

      <h2>My Tasks</h2>

      {todos.length === 0 ? (
        <p>No tasks added yet.</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              {todo.text}{" "}
              <button onClick={() => deleteTask(todo.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;

