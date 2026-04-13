import { useDispatch, useSelector } from "react-redux";
import { addTodo, removeAllTodo } from "./todoSlice";
import { useState } from "react";

export default function TodoApp() {
  const dispatch = useDispatch();
  const [input, setInput] = useState("");
  const todo = useSelector((state) => state.todo);

  function handleAddTodo() {
    dispatch(addTodo(input));
    setInput("");
  }

  function handleRemoveAllTodo() {
    dispatch(removeAllTodo());
  }

  return (
    <div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleAddTodo}>tambah todo</button>
      <button onClick={handleRemoveAllTodo}>remove all todo</button>

      <h1>Todo list</h1>
      <ul>
        {todo.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
