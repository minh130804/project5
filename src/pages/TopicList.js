import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function TopicList() {
  const [topics, setTopics] = useState([]);

  useEffect(() => {
    const fetchTopics = async () => {
      const res = await axios.get('http://localhost:3001/topics');
      setTopics(res.data);
    };
    fetchTopics();
  }, []);

  const listStyle = {
    listStyleType: 'none',
    padding: 0
  };

  const itemStyle = {
    background: '#f4f4f4',
    margin: '10px 0',
    padding: '15px',
    border: '1px solid #ddd',
    borderRadius: '5px'
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Danh sách chủ đề</h2>
      <ul style={listStyle}>
        {topics.map(topic => (
          <li key={topic.id} style={itemStyle}>
            <Link to={`/quiz/${topic.id}`} style={{ textDecoration: 'none', color: '#333', fontSize: '1.2em' }}>
              {topic.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default TopicList;