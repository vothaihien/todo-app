import { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState(["Học React", "Đi siêu thị"]);
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (text.trim() === "") return;
    setTodos([...todos, text]);
    setText("");
  };
  const handleDelete = (indexDelete) => {
    const newTodos = todos.filter((_, index) => index !== indexDelete);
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
          {todos.map((task, index) => (
            <li key={index}>
              {task}{" "}
              <button
                onClick={() => handleDelete(index)}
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
