import { configureStore } from '@reduxjs/toolkit';
import userReducer from '../reducers/userSlice';

const STORAGE_KEY = 'petvet_state_v1'; // version key to manage future updates

const loadState = () => {
  try {
    const serializedState = localStorage.getItem(STORAGE_KEY);
    if (!serializedState) return undefined;
    return JSON.parse(serializedState);
  } catch (err) {
    console.error('Failed to load state:', err);
    return undefined;
  }
};

const saveState = (state) => {
  try {
    const serializedState = JSON.stringify({ auth: state.auth });
    localStorage.setItem(STORAGE_KEY, serializedState);
  } catch (err) {
    console.error('Failed to save state:', err);
  }
};

const persistedState = loadState();

export const store = configureStore({
  reducer: {
    auth: userReducer,
  },
  preloadedState: persistedState,
});

let saveTimeout;
store.subscribe(() => {
  clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => {
    saveState(store.getState());
  }, 500); 
});
