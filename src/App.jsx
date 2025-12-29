import { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Học React", isDone: false },
    { id: 2, text: "Đi siêu thị", isDone: false },
  ]);
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (text.trim() === "") return;
    const newTodo = { id: Date.now(), text: text, isDone: false };
    setTodos([...todos, newTodo]);
    setText("");
  };

  const handleDelete = (indexDelete) => {
    const newTodos = todos.filter((todo) => todo.id !== indexDelete);
    setTodos(newTodos);
  };

  const handleEdit = (indexEdit) => {
    const newText = prompt("Sửa công việc: ");
    if (newText) {
      const newTodos = todos.map((todo) => {
        if (todo.id === indexEdit) {
          return { ...todo, text: newText };
        }
        return todo;
      });
      setTodos(newTodos);
    }
  };

  const handleToggle = (indexToggle) => {
    const newTodos = todos.map((todo) =>
      todo.id === indexToggle ? { ...todo, isDone: !todo.isDone } : todo
    );
    setTodos(newTodos);
  };

  return (
    <>
      <div style={{ padding: 20 }}>
        <h1>Todo List</h1>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Nhập việc cần làm..."
        />
        <button onClick={handleAdd}>Thêm</button>
        <ul>
          {todos.map((todo) => (
            <li
              key={todo.id}
              style={{
                marginTop: 10,
                display: "flex",
                alignItems: "center",
              }}
            >
              <input
                type="checkbox"
                checked={todo.isDone}
                onChange={() => handleToggle(todo.id)}
                style={{
                  marginRight: 10,
                }}
              />
              <span
                style={{
                  margin: "0 10px",
                  textDecoration: todo.isDone ? "line-through" : "none",
                }}
              >
                {todo.text}
              </span>
              <button onClick={() => handleEdit(todo.id)}>Sửa</button>
              <button
                onClick={() => handleDelete(todo.id)}
                style={{ marginLeft: 10, color: "red" }}
              >
                Xóa
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
