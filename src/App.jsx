import './App.css';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Provider } from 'react-redux';
import store from './utils/store';
import Todo from './assignment1/ToDo';
import UserPage from './assignment2/userPage';
import UserDetailPage from './assignment2/userDetailPage';
import Dashboard from './assignment3/dashboard';

function App() {
  return (
    <>
      <Provider store={store}>
        <BrowserRouter>
          <h1>React Assignment</h1>
          <nav>
            <ul>
              <li><Link to="/assignment1">Redux Delete ToDo</Link></li>
              <li><Link to="/assignment2">API fetching (SSR & Context)</Link></li>
              <li><Link to="/assignment3">User search & Dashboard</Link></li>
            </ul>
          </nav>
          <Routes>
            <Route path="/assignment1" element={<Todo />} />
            <Route path="/assignment2" element={<UserPage />} />
            <Route path="/assignment2/:id" element={<UserDetailPage />} />
            <Route path="/assignment3" element={<Dashboard />} />
          </Routes>
        </BrowserRouter>
      </Provider>
    </>
  )
}

export default App
