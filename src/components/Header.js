import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logoutSuccess } from '../slices/authSlice';

function Header() {
  const user = useSelector(state => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logoutSuccess());
    navigate('/login');
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 20px',
    background: '#f0f0f0',
    borderBottom: '1px solid #ccc'
  };

  const navStyle = {
    display: 'flex',
    gap: '15px'
  };

  return (
    <header style={headerStyle}>
      <Link to="/"><h2>Quiz App</h2></Link>
      {user ? (
        <div style={navStyle}>
          <span>Chào, {user.fullName}!</span>
          <Link to="/history">Lịch sử</Link>
          <button onClick={handleLogout}>Đăng xuất</button>
        </div>
      ) : (
        <div style={navStyle}>
          <Link to="/login">Đăng nhập</Link>
          <Link to="/register">Đăng ký</Link>
        </div>
      )}
    </header>
  );
}

export default Header;