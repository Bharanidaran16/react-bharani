import { configureStore } from '@reduxjs/toolkit'
import todoReducer from '../assignment1/todoSlice';

const appStore = configureStore({
    reducer: {
        todo: todoReducer
    }
});

export default appStore;