import React, { useState } from "react";
import TodoForm from "./TodoForm.jsx";
import TodoList from "./TodoList.jsx";

const filters = [
  { label: "Semua", value: "all" },
  { label: "Aktif", value: "active" },
  { label: "Selesai", value: "completed" },
];

function App() {
  const [todos, setTodos] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");

  const completedCount = todos.filter((todo) => todo.completed).length;
  const progress = todos.length === 0 ? 0 : Math.round((completedCount / todos.length) * 100);
  const visibleTodos = todos.filter((todo) => {
    if (activeFilter === "active") return !todo.completed;
    if (activeFilter === "completed") return todo.completed;
    return true;
  });

  function addTodo(text) {
    setTodos((currentTodos) => [
      ...currentTodos,
      { id: crypto.randomUUID(), text, completed: false },
    ]);
  }

  function toggleTodo(id) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  function deleteTodo(id) {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Rencana, halaman utama">
          <span className="brand-mark" aria-hidden="true">
            r.
          </span>
          <span>rencana</span>
        </a>
        <span className="topbar-note">Ruang kecil untuk hal besar</span>
      </header>

      <section className="todo-card" aria-labelledby="page-title">
        <aside className="hero-panel">
          <div className="hero-copy">
            <p className="eyebrow">RUANG FOKUS HARI INI</p>
            <h1 id="page-title">
              Satu langkah
              <br />
              <span>lebih dekat.</span>
            </h1>
            <p className="subtitle">
              Tuangkan rencana kecilmu. Biar hari ini terasa lebih ringan.
            </p>
          </div>

          <div className="hero-art" aria-hidden="true">
            <span className="art-orbit" />
            <span className="art-spark art-spark-one">✦</span>
            <span className="art-spark art-spark-two">✳</span>
            <div className="art-note">
              <div className="art-note-heading">
                <span className="art-note-dot" />
                <span>Rencana hari ini</span>
                <span className="art-note-menu">•••</span>
              </div>
              <div className="art-task-row">
                <span className="art-check">✓</span>
                <span className="art-line art-line-done" />
              </div>
              <div className="art-task-row">
                <span className="art-check art-check-empty" />
                <span className="art-line art-line-long" />
              </div>
              <div className="art-task-row">
                <span className="art-check art-check-empty" />
                <span className="art-line art-line-short" />
              </div>
            </div>
            <span className="art-bubble">fokus dulu ✨</span>
          </div>

          <div className="progress-card">
            <div className="progress-top">
              <div>
                <span className="progress-label">PROGRES HARI INI</span>
                <p className="progress-count">
                  {completedCount}
                  <span> / {todos.length} selesai</span>
                </p>
              </div>
              <span className="progress-percent">{progress}%</span>
            </div>
            <div
              className="progress-track"
              role="progressbar"
              aria-label="Progres tugas selesai"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
            >
              <span style={{ width: `${progress}%` }} />
            </div>
            <p className="progress-hint">
              {todos.length === 0
                ? "Tambahkan tugas pertamamu untuk mulai."
                : progress === 100
                  ? "Semua beres. Kamu keren!"
                  : "Pelan-pelan, kamu pasti bisa."}
            </p>
          </div>
        </aside>

        <div className="workspace-panel">
          <div className="workspace-topline">
            <span className="workspace-kicker">DAFTAR TUGAS</span>
            <span className="today-chip">
              <span aria-hidden="true">✦</span> Hari ini
            </span>
          </div>

          <TodoForm onAddTodo={addTodo} />

          <section className="tasks-section" aria-label="Daftar tugas">
            <div className="list-heading">
              <div>
                <h2>Tugasmu</h2>
                <p className="task-count" aria-live="polite">
                  {todos.length} tugas <span aria-hidden="true">·</span>{" "}
                  {completedCount} selesai
                </p>
              </div>
              <div className="filters" aria-label="Filter tugas">
                {filters.map((filter) => (
                  <button
                    className={`filter-button${activeFilter === filter.value ? " is-active" : ""}`}
                    key={filter.value}
                    type="button"
                    aria-pressed={activeFilter === filter.value}
                    onClick={() => setActiveFilter(filter.value)}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            <TodoList
              todos={visibleTodos}
              hasTodos={todos.length > 0}
              filter={activeFilter}
              onToggleTodo={toggleTodo}
              onDeleteTodo={deleteTodo}
            />
          </section>

          <footer className="card-footer">
            <span className="footer-sparkle" aria-hidden="true">
              ✳
            </span>
            Sedikit demi sedikit, lama-lama selesai.
          </footer>
        </div>
      </section>

      <p className="page-caption">Sederhana, supaya fokus tetap terjaga.</p>
    </main>
  );
}

export default App;
