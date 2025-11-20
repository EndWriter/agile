// redux/store.ts
import { configureStore } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage"; // Utilise localStorage par défaut
import editorReducer from "./editorSlice"; // Importez votre slice

// Configuration pour redux-persist
const persistConfig = {
  key: "editor", // La clé pour le stockage
  storage,
};

// Application de la persistance au reducer
const persistedReducer = persistReducer(persistConfig, editorReducer);

// Configuration du store
export const store = configureStore({
  reducer: {
    editor: persistedReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // Nécessaire pour redux-persist
    }),
});

// Création du persistor
export const persistor = persistStore(store);

// Types pour TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
