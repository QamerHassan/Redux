import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counter/counterSlice";
import storage from "redux-persist/lib/storage"; // localStorage
import { persistReducer, persistStore } from "redux-persist";

// ------------- Persist Config ----------
const persistConfig = {
  key: "counter", // unique key
  storage,
};

const persistedCounterReducer = persistReducer(persistConfig, counterReducer);

// ------------- Store -------------------
export const store = configureStore({
  reducer: {
    counter: persistedCounterReducer,
  },
});

// ------------- Persistor ---------------
export const persistor = persistStore(store);

// ------------- TypeScript Types --------
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;