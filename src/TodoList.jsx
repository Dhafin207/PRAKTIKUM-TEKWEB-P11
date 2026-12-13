import React from "react";
import TodoItem from "./TodoItem.jsx";

function TodoList({ todos, hasTodos, filter, onToggleTodo, onDeleteTodo }) {
  if (todos.length === 0) {
    const message = hasTodos
      ? filter === "active"
        ? "Tidak ada tugas aktif."
        : "Belum ada tugas yang selesai."
      : "Belum ada tugas";

    return (
      <div className="empty-state" role="status">
        <span className="empty-icon" aria-hidden="true">
          {hasTodos ? "✓" : "○"}
        </span>
        <p>{message}</p>
        {!hasTodos && <span>Tugas yang kamu tambahkan akan muncul di sini.</span>}
      </div>
    );
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleTodo={onToggleTodo}
          onDeleteTodo={onDeleteTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;
