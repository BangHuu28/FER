// Bước 1: Import useReducer từ React
import React, { useReducer } from 'react';

// Bước 2: Định nghĩa đối tượng initialState lưu trữ các biến trạng thái ban đầu của ứng dụng Quiz
const initialState = {
  questions: [
    {
      id: 1,
      question: 'What is the capital of Australia?',
      options: ['Sydney', 'Canberra', 'Melbourne', 'Perth'],
      answer: 'Canberra',
    },
    {
      id: 2,
      question: 'Which planet is known as the Red Planet?',
      options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
      answer: 'Mars',
    },
    {
      id: 3,
      question: 'What is the largest ocean on Earth?',
      options: ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean', 'Pacific Ocean'],
      answer: 'Pacific Ocean',
    }
  ],
  currentQuestion: 0,
  selectedOption: '',
  score: 0,
  showScore: false,
};

// Bước 3: Định nghĩa hàm reducer để xử lý các hành động (actions) chọn đáp án, sang câu tiếp theo, reset bài kiểm tra
const quizReducer = (state, action) => {
  switch (action.type) {
    // Hành động 1: Chọn một tùy chọn (lựa chọn câu trả lời)
    case 'SELECT_OPTION':
      return {
        ...state,
        selectedOption: action.payload
      };

    // Hành động 2: Chuyển sang câu hỏi tiếp theo
    case 'NEXT_QUESTION': {
      // Kiểm tra câu trả lời có đúng với đáp án không
      const currentQ = state.questions[state.currentQuestion];
      const isCorrect = state.selectedOption === currentQ.answer;
      const updatedScore = isCorrect ? state.score + 1 : state.score;

      const nextQuestionIndex = state.currentQuestion + 1;
      const hasMoreQuestions = nextQuestionIndex < state.questions.length;

      if (hasMoreQuestions) {
        return {
          ...state,
          score: updatedScore,
          currentQuestion: nextQuestionIndex,
          selectedOption: '' // Reset lựa chọn cho câu mới
        };
      } else {
        // Đã hết câu hỏi, hiển thị bảng điểm
        return {
          ...state,
          score: updatedScore,
          showScore: true
        };
      }
    }

    // Hành động 3: Chơi lại bài trắc nghiệm (Restart Quiz)
    case 'RESTART_QUIZ':
      return {
        ...initialState,
        questions: state.questions
      };

    default:
      return state;
  }
};

function QuestionBank() {
  // Bước 4: Sử dụng hook useReducer khởi tạo state và dispatch từ quizReducer và initialState
  const [state, dispatch] = useReducer(quizReducer, initialState);

  // Lấy các biến từ state
  const { questions, currentQuestion, selectedOption, score, showScore } = state;
  const currentQData = questions[currentQuestion];

  // Các hàm xử lý dispatch action
  const handleOptionSelect = (option) => {
    dispatch({ type: 'SELECT_OPTION', payload: option });
  };

  const handleNextQuestion = () => {
    dispatch({ type: 'NEXT_QUESTION' });
  };

  const handleRestartQuiz = () => {
    dispatch({ type: 'RESTART_QUIZ' });
  };

  // Bước 5: Render giao diện trắc nghiệm hoặc kết quả điểm số
  return (
    <div className="exercise-box">
      <h2>2. Question Bank (Quiz App with useReducer)</h2>

      <div className="quiz-container">
        {showScore ? (
          /* Màn hình kết quả khi kết thúc quiz */
          <div className="score-box">
            <h3>Quiz Completed!</h3>
            <p style={{ fontSize: '18px' }}>
              Your Score: <strong>{score}</strong> / {questions.length}
            </p>
            <button className="btn-warning" onClick={handleRestartQuiz}>
              Restart Quiz
            </button>
          </div>
        ) : (
          /* Màn hình câu hỏi trắc nghiệm */
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span style={{ fontWeight: 'bold', color: '#007bff' }}>
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span>Score: {score}</span>
            </div>

            <h3 style={{ margin: '10px 0' }}>{currentQData.question}</h3>

            {/* Danh sách các phương án lựa chọn */}
            <div className="options-list">
              {currentQData.options.map((option, index) => (
                <div
                  key={index}
                  className={`option-item ${selectedOption === option ? 'selected' : ''}`}
                  onClick={() => handleOptionSelect(option)}
                >
                  {option}
                </div>
              ))}
            </div>

            {/* Nút Next Question (Chỉ kích hoạt nếu đã chọn 1 phương án) */}
            <button
              onClick={handleNextQuestion}
              disabled={!selectedOption}
              style={{
                opacity: selectedOption ? 1 : 0.6,
                cursor: selectedOption ? 'pointer' : 'not-allowed',
                marginTop: '10px'
              }}
            >
              {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next Question'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default QuestionBank;
