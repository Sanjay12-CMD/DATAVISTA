import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  blogs: [],
  currentBlog: null,
  loading: false,
  searchQuery: '',
  selectedCategory: '',
  categories: ['Technology', 'Lifestyle', 'Travel', 'Food', 'Health', 'Business', 'Education'],
};

const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    setBlogs: (state, action) => {
      state.blogs = action.payload;
    },
    addBlog: (state, action) => {
      state.blogs.unshift(action.payload);
    },
    updateBlog: (state, action) => {
      const index = state.blogs.findIndex(blog => blog.id === action.payload.id);
      if (index !== -1) {
        state.blogs[index] = action.payload;
      }
    },
    deleteBlog: (state, action) => {
      state.blogs = state.blogs.filter(blog => blog.id !== action.payload);
    },
    setCurrentBlog: (state, action) => {
      state.currentBlog = action.payload;
    },
    toggleLike: (state, action) => {
      const blog = state.blogs.find(b => b.id === action.payload.blogId);
      if (blog) {
        const likeIndex = blog.likes.indexOf(action.payload.userId);
        if (likeIndex > -1) {
          blog.likes.splice(likeIndex, 1);
        } else {
          blog.likes.push(action.payload.userId);
        }
      }
    },
    addComment: (state, action) => {
      const blog = state.blogs.find(b => b.id === action.payload.blogId);
      if (blog) {
        blog.comments.push(action.payload.comment);
      }
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const {
  setBlogs,
  addBlog,
  updateBlog,
  deleteBlog,
  setCurrentBlog,
  toggleLike,
  addComment,
  setSearchQuery,
  setSelectedCategory,
  setLoading,
} = blogSlice.actions;

export default blogSlice.reducer;
