import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ChatPage from './pages/ChatPage';
import HistoryPage from './pages/HistoryPage';
import './App.css';

function App() {
  return (
    <><nav>
      <a href="/chat">Chat</a> | <a href="/history">History</a>
    </nav>
    <Router>
        <div className="app">
          <h1>AI Chat App</h1>
          <Routes>
            <Route path="/" element={<Navigate to="/chat" />} />
            <Route path="/chat" element={<ChatPage />} />
            <Route path="/history" element={<HistoryPage />} />
          </Routes>
        </div>
      </Router></>
  );
}

export default App;
