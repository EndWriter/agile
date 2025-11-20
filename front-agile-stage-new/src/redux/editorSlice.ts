// redux/slices/editorSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { persistor } from "./store";

interface EditorState {
  pdfData: any; // Remplacez `any` par un type précis si possible
}

const initialState: EditorState = {
  pdfData: null,
};

export const clearPersistedData = () => {
  persistor.purge(); // Efface les données persistées
};

const editorSlice = createSlice({
  name: "editor",
  initialState,
  reducers: {
    setPdfData: (state, action: PayloadAction<any>) => {
      state.pdfData = action.payload;
    },
    clearPdfData: (state) => {
      state.pdfData = null;
    },
  },
});

export const { setPdfData, clearPdfData } = editorSlice.actions;
export default editorSlice.reducer;
