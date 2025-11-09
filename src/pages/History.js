import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import axios from 'axios';

function History() {
  const user = useSelector(state => state.auth.user);
  const [history, setHistory] = useState([]);
  const [topics, setTopics] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;

      // Lấy danh sách topic
      const topicRes = await axios.get('http://localhost:3001/topics');
      const topicMap = topicRes.data.reduce((acc, topic) => {
        acc[topic.id] = topic.name;
        return acc;
      }, {});
      setTopics(topicMap);

      // Lấy lịch sử làm bài, sắp xếp mới nhất lên trước
      const historyRes = await axios.get(`http://localhost:3001/answers?userId=${user.id}&_sort=createdAt&_order=desc`);
      setHistory(historyRes.data);
    };
    fetchData();
  }, [user]);

  if (history.length === 0) {
    return <div style={{ padding: '20px' }}>Bạn chưa làm bài tập nào.</div>;
  }

  return (
    <div style={{ padding: '20px' }}>
      <h2>Lịch sử luyện tập</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f0f0f0' }}>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Chủ đề</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Ngày làm</th>
            <th style={{ border: '1px solid #ddd', padding: '8px' }}>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {history.map(item => (
            <tr key={item.id}>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>{topics[item.topicId] || 'Không rõ'}</td>
              <td style={{ border: '1px solid #ddd', padding: '8px' }}>
                {item.createdAt ? new Date(item.createdAt).toLocaleString() : 'N/A'}
              </td>
              <td style={{ border: '1px solid #ddd', padding: '8px', textAlign: 'center' }}>
                <Link to={`/history/${item.id}`}>Xem chi tiết</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default History;