import { createSlice } from "@reduxjs/toolkit";

const questionSlice = createSlice({
  name: "questions",
  initialState: {
    list: [""]
  },
  reducers: {
    addQuestion: (state) => {
      if (state.list.length < 6) {
        state.list.push("");
      }
    },
    updateQuestion: (state, action) => {
      const { index, value } = action.payload;
      state.list[index] = value;
    },
    resetQuestions: (state) => {
      state.list = [""];
    },
  },
});

export const { addQuestion, updateQuestion, resetQuestions } = questionSlice.actions;
export default questionSlice.reducer;
