"use client";

import { useMemo, useState } from "react";

type Todo = {
  id: number;
  title: string;
  done: boolean;
};

type Filter = "all" | "active" | "done";

export default function Home() {
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, title: "Підготувати структуру проєкту", done: true },
    { id: 2, title: "Налаштувати ESLint та Prettier", done: false },
    { id: 3, title: "Зробити першу TODO-апку", done: false },
  ]);

  const filteredTodos = useMemo(() => {
    if (filter === "active") {
      return todos.filter((todo) => !todo.done);
    }
    if (filter === "done") {
      return todos.filter((todo) => todo.done);
    }
    return todos;
  }, [filter, todos]);

  const activeCount = useMemo(
    () => todos.filter((todo) => !todo.done).length,
    [todos],
  );

  const addTodo = () => {
    const title = input.trim();
    if (!title) {
      return;
    }

    setTodos((prev) => [
      { id: Date.now(), title, done: false },
      ...prev,
    ]);
    setInput("");
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  };

  const removeTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const clearDone = () => {
    setTodos((prev) => prev.filter((todo) => !todo.done));
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#f5efe4_0%,#e6ecf6_50%,#dbe7d4_100%)] px-4 py-10 text-zinc-900">
      <main className="mx-auto w-full max-w-2xl rounded-3xl border border-zinc-900/10 bg-white/85 p-6 shadow-[0_20px_80px_-30px_rgba(0,0,0,0.35)] backdrop-blur sm:p-8">
        <header className="mb-6 flex flex-col gap-2">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Todo Planner
          </p>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-emerald-700">
            Preview branch: feature-test
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Список завдань на сьогодні
          </h1>
          <p className="text-zinc-600">
            Активних задач: <span className="font-semibold">{activeCount}</span>
          </p>
        </header>

        <section className="mb-6 flex gap-2">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                addTodo();
              }
            }}
            placeholder="Додайте нове завдання..."
            className="w-full rounded-2xl border border-zinc-300 bg-white px-4 py-3 outline-none transition focus:border-zinc-700"
          />
          <button
            onClick={addTodo}
            className="rounded-2xl bg-zinc-900 px-5 py-3 font-medium text-white transition hover:bg-zinc-700"
          >
            Додати
          </button>
        </section>

        <section className="mb-4 flex flex-wrap gap-2">
          {(["all", "active", "done"] as const).map((value) => (
            <button
              key={value}
              onClick={() => setFilter(value)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                filter === value
                  ? "bg-zinc-900 text-white"
                  : "bg-zinc-200/70 text-zinc-700 hover:bg-zinc-300"
              }`}
            >
              {value === "all" && "Усі"}
              {value === "active" && "Активні"}
              {value === "done" && "Виконані"}
            </button>
          ))}
          <button
            onClick={clearDone}
            className="ml-auto rounded-full border border-zinc-300 px-4 py-1.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-100"
          >
            Очистити виконані
          </button>
        </section>

        <ul className="space-y-3">
          {filteredTodos.length === 0 && (
            <li className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 px-4 py-8 text-center text-zinc-500">
              Немає завдань у цьому фільтрі.
            </li>
          )}

          {filteredTodos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3"
            >
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
                className="h-5 w-5 cursor-pointer accent-zinc-900"
              />
              <span
                className={`flex-1 ${todo.done ? "text-zinc-400 line-through" : "text-zinc-800"}`}
              >
                {todo.title}
              </span>
              <button
                onClick={() => removeTodo(todo.id)}
                className="rounded-lg px-3 py-1.5 text-sm text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-800"
              >
                Видалити
              </button>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
