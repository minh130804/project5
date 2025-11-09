import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function Register() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Hàm tạo token ngẫu nhiên
  const generateToken = () => {
    return Math.random().toString(36).substr(2) + Math.random().toString(36).substr(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      // 1. Kiểm tra xem email đã tồn tại chưa
      const checkEmail = await axios.get(`http://localhost:3001/users?email=${email}`);
      if (checkEmail.data.length > 0) {
        setError('Email này đã được sử dụng.');
        return;
      }

      // 2. Tạo user mới
      const newUser = {
        fullName,
        email,
        password, // Lưu ý: thực tế không bao giờ lưu password dạng text
        token: generateToken()
      };

      await axios.post('http://localhost:3001/users', newUser);
      
      // Đăng ký thành công, chuyển hướng đến trang đăng nhập
      navigate('/login');

    } catch (err) {
      setError('Đã xảy ra lỗi. Vui lòng thử lại.');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Đăng ký</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>Họ tên: </label>
          <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Email: </label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <label>Password: </label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit">Đăng ký</button>
      </form>
      <p>Đã có tài khoản? <Link to="/login">Đăng nhập</Link></p>
    </div>
  );
}
export default Register;