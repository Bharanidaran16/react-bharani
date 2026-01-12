import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Provider } from 'react-redux';
import store from './utils/store';
import Todo from './components/ToDo';

function App() {
  return (
    <>
      <Provider store={store}>
        <BrowserRouter>
          <h1>My ToDo Application</h1>
          <Routes>
            <Route path="/todo" element={<Todo />} />
          </Routes>
        </BrowserRouter>
      </Provider>
    </>
  )
}

export default App
