import { createSlice } from "@reduxjs/toolkit";

const expenseSlice = createSlice({
  name: "expenses",
  initialState: {
    input: {
      description: "",
      amount: "",
      category: "",
    },
    categories: ["Food", "Transport", "Entertainment", "Other"],
    expenses: [],
    filterCategory: "All categories",
  },
  reducers: {
    changeInput: (state, action) => {
      const { field, value } = action.payload;
      state.input[field] = value;
    },
    addExpense: (state, action) => {
      const { description, amount, category } = state.input;
      if (description.trim() && amount && category) {
        const id = Date.now();
        state.expenses.push({
          id,
          description: description.trim(),
          amount: parseFloat(amount),
          category,
          date: new Date().toISOString(),
        });
        state.input = { description: "", amount: "", category: "" };
      }
    },
    editExpenseSave: (state, action) => {
      const { id, description, amount, category } = action.payload;
      const expenseIndex = state.expenses.find((item) => item.id === id);
      if (expenseIndex && description.trim() && amount && category) {
        expenseIndex.description = description.trim();
        expenseIndex.amount = parseFloat(amount);
        expenseIndex.category = category;
      }
    },
    deleteExpense: (state, action) => {
      state.expenses = state.expenses.filter(
        (item) => item.id !== action.payload
      );
    },
    setFilterCategory: (state, action) => {
      state.filterCategory = action.payload;
    },
  },
});

export const {
  changeInput,
  addExpense,
  editExpenseSave,
  deleteExpense,
  setFilterCategory,
} = expenseSlice.actions;
export const expenseReducer = expenseSlice.reducer;
