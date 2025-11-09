import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios';

function Quiz() {
  const { topicId } = useParams();
  const navigate = useNavigate();
  const user = useSelector(state => state.auth.user);
  
  const [topic, setTopic] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]); // Lưu [{ questionId, answer }]

  useEffect(() => {
    const fetchData = async () => {
      // Lấy thông tin chủ đề
      const topicRes = await axios.get(`http://localhost:3001/topics/${topicId}`);
      setTopic(topicRes.data);

      // Lấy câu hỏi
      const questionsRes = await axios.get(`http://localhost:3001/questions?topicId=${topicId}`);
      setQuestions(questionsRes.data);
      
      // Khởi tạo mảng câu trả lời
      setUserAnswers(questionsRes.data.map(q => ({ questionId: q.id, answer: null })));
    };
    fetchData();
  }, [topicId]);

  const handleSelectAnswer = (questionId, answerIndex) => {
    const updatedAnswers = userAnswers.map(ans =>
      ans.questionId === questionId ? { ...ans, answer: answerIndex } : ans
    );
    setUserAnswers(updatedAnswers);
  };

  const handleSubmit = async () => {
    let correctCount = 0;
    const resultAnswers = [];

    for (const q of questions) {
      const userAnswer = userAnswers.find(a => a.questionId === q.id);
      if (userAnswer && userAnswer.answer === q.correctAnswer) {
        correctCount++;
      }
      resultAnswers.push({
        questionId: q.id,
        answer: userAnswer ? userAnswer.answer : null
      });
    }
    
    const totalQuestions = questions.length;
    const percentage = ((correctCount / totalQuestions) * 100).toFixed(0);

    // Gửi kết quả lên API
    const resultData = {
      userId: user.id,
      topicId: parseInt(topicId),
      answers: resultAnswers,
      createdAt: new Date().toISOString() // Thêm thời gian làm bài
    };

    const postedAnswer = await axios.post('http://localhost:3001/answers', resultData);

    // Chuyển hướng đến trang Kết quả và truyền state
    navigate('/result', {
      state: {
        correct: correctCount,
        total: totalQuestions,
        percentage: percentage,
        topicId: topicId,
        answerId: postedAnswer.data.id // ID của lần làm bài này
      }
    });
  };

  if (questions.length === 0 || !topic) {
    return <div>Đang tải câu hỏi...</div>;
  }

  const currentQuestion = questions[currentQuestionIndex];
  const selectedAnswer = userAnswers.find(a => a.questionId === currentQuestion.id)?.answer;

  return (
    <div style={{ padding: '20px' }}>
      <h2>Chủ đề: {topic.name}</h2>
      <div style={{ background: '#f9f9f9', border: '1px solid #eee', padding: '20px', borderRadius: '8px' }}>
        <h3>Câu {currentQuestionIndex + 1}/{questions.length}</h3>
        <p style={{ fontSize: '1.2em', fontWeight: 'bold' }}>{currentQuestion.question}</p>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {currentQuestion.answers.map((ans, index) => (
            <label key={index} style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '5px', cursor: 'pointer' }}>
              <input
                type="radio"
                name={`question-${currentQuestion.id}`}
                checked={selectedAnswer === index}
                onChange={() => handleSelectAnswer(currentQuestion.id, index)}
                style={{ marginRight: '10px' }}
              />
              {ans}
            </label>
          ))}
        </div>
      </div>

      <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between' }}>
        <button 
          onClick={() => setCurrentQuestionIndex(currentQuestionIndex - 1)} 
          disabled={currentQuestionIndex === 0}
        >
          Câu trước
        </button>
        
        {currentQuestionIndex < questions.length - 1 ? (
          <button onClick={() => setCurrentQuestionIndex(currentQuestionIndex + 1)}>Câu tiếp theo</button>
        ) : (
          <button onClick={handleSubmit} style={{ background: 'green', color: 'white' }}>Nộp bài</button>
        )}
      </div>
    </div>
  );
}
export default Quiz;