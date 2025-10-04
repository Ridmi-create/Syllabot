import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getCourses, getCoursesByTeacher } from "../../Services/courseService";

// Thunk for fetching courses by teacher
export const fetchCoursesByTeacher = createAsyncThunk(
  "courses/fetchByTeacher",
  async (teacherId) => {
    const response = await getCoursesByTeacher(teacherId);
    return response;
  }
);

export const fetchCourses = createAsyncThunk(
  "courses",
  async () => {
    const response = await getCourses();
    return response;
  }
);

const courseSlice = createSlice({
  name: "courses",
  initialState: {
    list: [],
    status: "idle",
  },
  reducers: {
    addCourse: (state, action) => {
      state.list.push(action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCoursesByTeacher.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchCoursesByTeacher.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
      })
      .addCase(fetchCoursesByTeacher.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export const { addCourse } = courseSlice.actions;
export default courseSlice.reducer;
