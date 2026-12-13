import React from "react";

function TodoItem({ todo, onToggleTodo, onDeleteTodo }) {
  return (
    <li className={`todo-item${todo.completed ? " is-completed" : ""}`}>
      <label className="todo-label">
        <input
          className="todo-checkbox"
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggleTodo(todo.id)}
        />
        <span className="custom-checkbox" aria-hidden="true">
          <svg viewBox="0 0 16 16" focusable="false">
            <path d="m3.5 8.2 3 3 6-6.4" />
          </svg>
        </span>
        <span className="todo-text">{todo.text}</span>
      </label>
      <button
        className="delete-button"
        type="button"
        aria-label={`Hapus tugas: ${todo.text}`}
        onClick={() => onDeleteTodo(todo.id)}
      >
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M4.5 6h11m-9.5 0 .6 9h5.8l.6-9M8 6V4.5h4V6m-3 2.2v4.4m2-4.4v4.4" />
        </svg>
      </button>
    </li>
  );
}

export default TodoItem;
