import { configureStore } from '@reduxjs/toolkit';
import postReducer from './postSlice';

// 👇 LOCALSTORAGE dan yuklash
const loadFromLocalStorage = () => {
  try {
    const data = localStorage.getItem('blog_posts');
    if (data) {
      const parsed = JSON.parse(data);
      console.log('Loaded from localStorage:', parsed); // Debug uchun
      return { posts: parsed };
    }
    return { posts: [] };
  } catch (error) {
    console.error('Error loading from localStorage:', error);
    return { posts: [] };
  }
};

// 👇 LOCALSTORAGE ga saqlash
const saveToLocalStorage = (state) => {
  try {
    console.log('Saving to localStorage:', state.posts.posts); // Debug uchun
    localStorage.setItem('blog_posts', JSON.stringify(state.posts.posts));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

// 👇 STORE sozlamalari
export const store = configureStore({
  reducer: {
    posts: postReducer
  },
  preloadedState: {
    posts: loadFromLocalStorage()
  }
});

// 👇 Har qanday o'zgarishda localStorage ga saqlash
store.subscribe(() => {
  const state = store.getState();
  saveToLocalStorage(state);
});