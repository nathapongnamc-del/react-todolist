import React, { useState } from "react";

// 1. กำหนด Type Structure
interface Todo {
  id: number;
  title: string;
  isDone: boolean;
}

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputText, setInputText] = useState("");

  // C - Create: เพิ่มข้อมูลใหม่
  const addTodo = () => {
    if (!inputText.trim()) return;
    const newTodo: Todo = {
      id: Date.now(), // ใช้ timestamp เป็น id ชั่วคราว
      title: inputText,
      isDone: false,
    };
    setTodos([...todos, newTodo]);
    setInputText("");
  };

  // U - Update: สลับสถานะ isDone
  const toggleDone = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isDone: !todo.isDone } : todo,
      ),
    );
  };

  // U - Update: แก้ไข title
  const editTitle = (id: number) => {
    const newTitle = prompt("ระบุข้อความใหม่:");
    if (newTitle && newTitle.trim()) {
      setTodos(
        todos.map((todo) =>
          todo.id === id ? { ...todo, title: newTitle } : todo,
        ),
      );
    }
  };

  // D - Delete: ลบข้อมูล
  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // R - Read: แสดงผลข้อมูลใน JSX
  return (
    <div style={{ padding: "20px", maxWidth: "400px" }}>
      <h2>Todo List (CRUD)</h2>

      {/* ส่วนสร้าง (Create) */}
      <input
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="เพิ่มรายการใหม่..."
      />
      <button onClick={addTodo}>เพิ่ม</button>

      {/* ส่วนแสดงผล (Read) */}
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} style={{ margin: "8px 0" }}>
            <span
              onClick={() => toggleDone(todo.id)}
              style={{
                textDecoration: todo.isDone ? "line-through" : "none",
                cursor: "pointer",
                marginRight: "10px",
              }}
            >
              {todo.title}
            </span>
            <button onClick={() => editTitle(todo.id)}>แก้ไข</button>
            <button onClick={() => deleteTodo(todo.id)}>ลบ</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
