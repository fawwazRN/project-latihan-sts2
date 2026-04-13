import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Provider } from "react-redux";
import { BrowserRouter, Routes, Route } from "react-router";
import { store } from "./store";
import TodoApp from "./TodoApp";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<TodoApp />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);
