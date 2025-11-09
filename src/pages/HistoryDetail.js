import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

function HistoryDetail() {
  const { answerId } = useParams();
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState(null); // Kết quả của lần làm bài
  const [questions, setQuestions] = useState([]); // Danh sách câu hỏi
  const [topic, setTopic] = useState(null); // Thông tin chủ đề

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // 1. Lấy chi tiết lần làm bài
        const resultRes = await axios.get(`http://localhost:3001/answers/${answerId}`);
        const resultData = resultRes.data;
        setResult(resultData);

        // 2. Lấy thông tin chủ đề
        const topicRes = await axios.get(`http://localhost:3001/topics/${resultData.topicId}`);
        setTopic(topicRes.data);

        // 3. Lấy tất cả câu hỏi của chủ đề đó
        const questionsRes = await axios.get(`http://localhost:3001/questions?topicId=${resultData.topicId}`);
        
        // Map câu hỏi với câu trả lời của user để dễ hiển thị
        const detailedQuestions = questionsRes.data.map(q => {
          const userAnswer = resultData.answers.find(a => a.questionId === q.id);
          return {
            ...q,
            userAnswerIndex: userAnswer ? userAnswer.answer : null, // index user chọn
            isCorrect: userAnswer ? userAnswer.answer === q.correctAnswer : false
          };
        });
        setQuestions(detailedQuestions);

      } catch (error) {
        console.error("Lỗi tải chi tiết:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [answerId]);

  if (loading) {
    return <div style={{ padding: '20px' }}>Đang tải chi tiết...</div>;
  }

  if (!result || !topic) {
    return <div style={{ padding: '20px' }}>Không tìm thấy kết quả.</div>;
  }

  const correctCount = questions.filter(q => q.isCorrect).length;

  return (
    <div style={{ padding: '20px' }}>
      <h2>Chi tiết: {topic.name}</h2>
      <h3>Tổng kết: {correctCount} / {questions.length} câu đúng</h3>
      <Link to={`/quiz/${topic.id}`}>Làm lại</Link>
      <hr />

      {questions.map((q, index) => {
        const resultColor = q.isCorrect ? 'green' : 'red';
        const resultStyle = {
          border: `2px solid ${resultColor}`,
          padding: '15px',
          margin: '15px 0',
          borderRadius: '8px',
          background: q.isCorrect ? '#f0fff0' : '#fff0f0'
        };

        return (
          <div key={q.id} style={resultStyle}>
            <h4>Câu {index + 1}: {q.question}</h4>
            <ul>
              {q.answers.map((ans, ansIndex) => {
                let style = {};
                if (ansIndex === q.correctAnswer) {
                  style = { fontWeight: 'bold', color: 'green' };
                }
                if (ansIndex === q.userAnswerIndex && !q.isCorrect) {
                  style = { color: 'red', textDecoration: 'line-through' };
                }
                return <li key={ansIndex} style={style}>{ans}</li>;
              })}
            </ul>
            {q.isCorrect ? (
              <p style={{ color: 'green' }}>Bạn đã trả lời đúng.</p>
            ) : (
              <p style={{ color: 'red' }}>
                Bạn đã chọn: {q.userAnswerIndex !== null ? q.answers[q.userAnswerIndex] : 'Không trả lời'}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
export default HistoryDetail;