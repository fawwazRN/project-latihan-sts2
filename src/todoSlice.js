import { createSlice } from "@reduxjs/toolkit";

export const todoSlice = createSlice({
  name: "todo",
  initialState: [],
  reducers: {
    addTodo: (state, action) => {
      state.push(action.payload);
    },
    removeAllTodo: (state) => {
      return [];
    },
  },
});

export const { addTodo, removeAllTodo } = todoSlice.actions;
