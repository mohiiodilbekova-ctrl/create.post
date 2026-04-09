import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  posts: []
};

const postSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    addPost: (state, action) => {
      console.log('Adding post:', action.payload); // Debug uchun
      state.posts.push(action.payload);
    },
    
    likePost: (state, action) => {
      const post = state.posts.find(p => p.id === action.payload);
      if (post) {
        post.likes += 1;
        console.log('Liked post:', post.id); // Debug uchun
      }
    },
    
    deletePost: (state, action) => {
      console.log('Deleting post:', action.payload); // Debug uchun
      state.posts = state.posts.filter(p => p.id !== action.payload);
    },
    
    updatePost: (state, action) => {
      const { id, title, content } = action.payload;
      const post = state.posts.find(p => p.id === id);
      
      if (post) {
        post.title = title;
        post.content = content;
        console.log('Updated post:', id); // Debug uchun
      }
    }
  }
});

export const { addPost, likePost, deletePost, updatePost } = postSlice.actions;
export default postSlice.reducer;