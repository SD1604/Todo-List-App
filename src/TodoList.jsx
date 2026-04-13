import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function TodoList() {
  const [newTodo, setNewTodo] = useState("");
  const [filter, setFilter] = useState("all"); // all | active | done

  const updateNewTodo = (e) => setNewTodo(e.target.value);

  const [todos, setTodos] = useState([
    {
      task: "Sample task — mark done or delete me",
      id: uuidv4(),
      isDone: false,
    },
  ]);

  const addNewTodo = () => {
    const trimmed = newTodo.trim();
    if (!trimmed) return;
    setTodos((prev) => [
      ...prev,
      { task: trimmed, id: uuidv4(), isDone: false },
    ]);
    setNewTodo("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") addNewTodo();
  };

  const deleteTask = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const markAsDone = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isDone: true } : t)),
    );
  };

  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.isDone;
    if (filter === "done") return t.isDone;
    return true;
  });

  const doneCount = todos.filter((t) => t.isDone).length;
  const totalCount = todos.length;

  return (
    <div className="todo-wrapper">
      <div className="todo-card">
        {/* Header */}
        <header className="todo-header">
          <div className="todo-title-row">
            <span className="todo-icon">✦</span>
            <h1 className="todo-title">My Tasks</h1>
          </div>
          {totalCount > 0 && (
            <p className="todo-subtitle">
              {doneCount} of {totalCount} completed
            </p>
          )}
        </header>

        {/* Progress bar */}
        {totalCount > 0 && (
          <div className="progress-bar-track">
            <div
              className="progress-bar-fill"
              style={{ width: `${(doneCount / totalCount) * 100}%` }}
            />
          </div>
        )}

        {/* Input */}
        <div className="todo-input-row">
          <input
            className="todo-input"
            placeholder="What needs to be done?"
            value={newTodo}
            onChange={updateNewTodo}
            onKeyDown={handleKeyDown}
          />
          <button className="todo-add-btn" onClick={addNewTodo}>
            Add
          </button>
        </div>

        {/* Filter tabs */}
        <div className="todo-filters">
          {["all", "active", "done"].map((f) => (
            <button
              key={f}
              className={`filter-btn${filter === f ? " filter-btn--active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* List */}
        <ul className="todo-list">
          {filtered.length === 0 && (
            <li className="todo-empty">
              {filter === "done" ? "Nothing completed yet." : "All clear here!"}
            </li>
          )}
          {filtered.map((todo) => (
            <li
              key={todo.id}
              className={`todo-item${todo.isDone ? " todo-item--done" : ""}`}
            >
              <button
                className={`todo-check${todo.isDone ? " todo-check--done" : ""}`}
                onClick={() => markAsDone(todo.id)}
                aria-label="Mark as done"
                disabled={todo.isDone}
              >
                {todo.isDone && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M2 6l3 3 5-5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
              <span className="todo-task">{todo.task}</span>
              <button
                className="todo-delete-btn"
                onClick={() => deleteTask(todo.id)}
                aria-label="Delete task"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M2 2l10 10M12 2L2 12"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
