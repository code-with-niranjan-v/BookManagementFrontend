import { createSlice } from "@reduxjs/toolkit";

const bookSlice = createSlice({
  name: "books",

  initialState: {
    books: [],
  },

  reducers: {
    setBooks: (state, action) => {
      state.books = action.payload;
    },

    addBook: (state, action) => {
      state.books.push(action.payload);
    },

    removeBook: (state, action) => {
      state.books = state.books.filter((book) => book.id !== action.payload);
    },
    updateBookState: (state, action) => {
      console.log("From Redux ", action.payload);
      state.books = state.books.map((book) =>
        book.id === action.payload.id ? action.payload : book,
      );
    },
  },
});

export const { setBooks, addBook, removeBook, updateBookState } =
  bookSlice.actions;

export default bookSlice.reducer;
