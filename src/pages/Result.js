import { useLocation, useNavigate, Link } from 'react-router-dom';

function Result() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const { correct, total, percentage, topicId, answerId } = location.state || {};

  if (!location.state) {
    // Nếu user F5 trang result, state sẽ mất, điều hướng về trang chủ
    navigate('/');
    return null;
  }

  const resultStyle = {
    textAlign: 'center',
    padding: '20px',
    margin: '20px auto',
    width: '300px',
    border: '1px solid #ccc',
    borderRadius: '8px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
  };

  const buttonStyle = {
    margin: '0 5px',
    padding: '10px 15px',
    cursor: 'pointer'
  };

  return (
    <div style={resultStyle}>
      <h2>Kết quả làm bài</h2>
      <h3 style={{ fontSize: '2em', color: percentage > 50 ? 'green' : 'red' }}>
        {percentage}%
      </h3>
      <p>Số câu đúng: <strong>{correct} / {total}</strong></p>
      <p>Số câu sai: <strong>{total - correct}</strong></p>

      <div style={{ marginTop: '20px' }}>
        <Link to={`/quiz/${topicId}`}>
          <button style={buttonStyle}>Làm lại</button>
        </Link>
        <Link to={`/history/${answerId}`}>
          <button style={buttonStyle}>Xem chi tiết</button>
        </Link>
        <Link to="/history">
          <button style={buttonStyle}>Lịch sử</button>
        </Link>
      </div>
    </div>
  );
}
export default Result;