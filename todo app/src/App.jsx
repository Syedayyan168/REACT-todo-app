import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [todoValue, setTodoValue] = useState("");
  const [todos, setTodos] = useState([]);
  const [removingIndex, setRemovingIndex] = useState(null);

  const addTodo = () => {
    if (todoValue.length < 3) {
      alert("Invalid value (min 3 chars)");
      return;
    }
    const newTodo = { text: todoValue, id: Date.now() };
    setTodos([newTodo, ...todos]);
    setTodoValue("");
  };

  const deleteTodo = (index) => {
    setRemovingIndex(index);
    setTimeout(() => {
      const newTodos = [...todos];
      newTodos.splice(index, 1);
      setTodos(newTodos);
      setRemovingIndex(null);
    }, 400); // match CSS animation duration
  };

  const editTodo = (index) => {
    const editValue = prompt("Enter new value", todos[index].text);
    if (editValue && editValue.length >= 3) {
      const newTodos = [...todos];
      newTodos[index].text = editValue;
      setTodos(newTodos);
    } else {
      alert("Invalid value (min 3 chars)");
    }
  };

  const deleteAll = () => {
    if (window.confirm("Are you sure to delete all todos?")) {
      setTodos([]);
    }
  };

  return (
    <div className="App">
      <h1>Todo App</h1>
      <div className="input-container">
        <input
          type="text"
          placeholder="Add a new todo..."
          value={todoValue}
          onChange={(e) => setTodoValue(e.target.value)}
        />
        <button onClick={addTodo}>Add</button>
        <button onClick={deleteAll}>Delete All</button>
      </div>

      <ul>
        {todos.map((todo, index) => (
          <li
            key={todo.id}
            className={removingIndex === index ? "remove" : "add"}
          >
            <span>{todo.text}</span>
            <div>
              <button className="edit-btn" onClick={() => editTodo(index)}>
                Edit
              </button>
              <button onClick={() => deleteTodo(index)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
