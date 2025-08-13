import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { expenseReducer } from "./slices/expense.slice";
import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";

const persistConfig = {
  key: "root",
  version: 1,
  storage,
  blacklist: [],
};

const rootReducer = combineReducers({
  expense: expenseReducer,
});

// const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: rootReducer,
});

// let persistor = persistStore(store);

// export { store, persistor };
