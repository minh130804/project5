import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Login from './pages/Login';
import Register from './pages/Register';
import TopicList from './pages/TopicList';
import Quiz from './pages/Quiz';
import Result from './pages/Result';
import History from './pages/History';
import HistoryDetail from './pages/HistoryDetail';
import Header from './components/Header'; // Thêm Header


// Component bảo vệ Route
function PrivateRoute({ children }) {
  const { token } = useSelector(state => state.auth);
  return token ? children : <Navigate to="/login" />;
}

// Component cho các trang công khai (Đăng nhập, Đăng ký)
function PublicRoute({ children }) {
  const { token } = useSelector(state => state.auth);
  return !token ? children : <Navigate to="/" />;
}

function App() {
  return (
    <>
      <Header /> {/* Header sẽ hiển thị ở mọi trang */}
      <Routes>
        <Route path="/login" element={
          <PublicRoute><Login /></PublicRoute>
        } />
        <Route path="/register" element={
          <PublicRoute><Register /></PublicRoute>
        } />
        
        <Route path="/" element={
          <PrivateRoute><TopicList /></PrivateRoute>
        } />
        <Route path="/quiz/:topicId" element={
          <PrivateRoute><Quiz /></PrivateRoute>
        } />
        <Route path="/result" element={
          <PrivateRoute><Result /></PrivateRoute>
        } />
        <Route path="/history" element={
          <PrivateRoute><History /></PrivateRoute>
        } />
        <Route path="/history/:answerId" element={
          <PrivateRoute><HistoryDetail /></PrivateRoute>
        } />
      </Routes>
    </>
  );
}
export default App;