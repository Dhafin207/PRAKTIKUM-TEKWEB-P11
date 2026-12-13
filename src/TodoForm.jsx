import React, { useState } from "react";

function TodoForm({ onAddTodo }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedText = text.trim();

    if (!trimmedText) {
      setError("Tulis tugas terlebih dahulu.");
      return;
    }

    onAddTodo(trimmedText);
    setText("");
    setError("");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit} noValidate>
      <label className="sr-only" htmlFor="new-todo">
        Tugas baru
      </label>
      <div className="input-wrap">
        <span className="input-plus" aria-hidden="true">
          +
        </span>
        <input
          id="new-todo"
          type="text"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            if (error) setError("");
          }}
          placeholder="Contoh: Selesaikan tugas praktikum"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "todo-error" : undefined}
        />
      </div>
      <button className="add-button" type="submit">
        Tambah <span aria-hidden="true">↗</span>
      </button>
      {error && (
        <p className="form-error" id="todo-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}

export default TodoForm;
