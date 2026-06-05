import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { QUIZZES } from '../data/quizzes';

export const QuizOverlay = ({ storyTitle, onComplete, onClose, playCorrectSound, playWrongSound }) => {
  const { awardBadge } = useContext(AppContext);
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null); // index of selected option
  const [isAnswered, setIsAnswered] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  // Load quiz questions
  useEffect(() => {
    // Attempt to match the exact story title, otherwise use Default
    const quizData = QUIZZES[storyTitle] || QUIZZES['Default'] || [];
    setQuestions(quizData);
  }, [storyTitle]);

  if (questions.length === 0) return null;

  const currentQuestion = questions[currentIdx];

  const handleSelectOption = (optIdx) => {
    if (isAnswered) return;
    
    setSelectedOpt(optIdx);
    setIsAnswered(true);

    if (optIdx === currentQuestion.c) {
      playCorrectSound();
    } else {
      playWrongSound();
    }
  };

  const handleNext = () => {
    // Reset state for next question
    setSelectedOpt(null);
    setIsAnswered(false);

    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      // Award gold badge to context & localStorage
      awardBadge(storyTitle);
      setQuizFinished(true);
    }
  };

  if (quizFinished) {
    return (
      <div className="quiz-overlay">
        <div className="quiz-card" style={{ padding: '35px 25px' }}>
          <div style={{ fontSize: '70px', animation: 'flanim 3s ease-in-out infinite' }}>🏆</div>
          <div className="quiz-title" style={{ marginTop: '16px', fontSize: '28px' }}>Maju Terus!</div>
          <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)', margin: '14px 0 24px 0', lineHeight: 1.6 }}>
            Subhanallah! Kamu berhasil menjawab semua pertanyaan tentang <strong>{storyTitle}</strong> dengan hebat! Lencana emas telah ditambahkan ke lemarimu. 🌟
          </div>
          <button 
            className="quiz-next-btn" 
            onClick={onComplete}
            style={{ width: '100%', marginTop: 0 }}
          >
            🌟 Buka Lemari Lencana
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-overlay">
      <div className="quiz-card">
        <button 
          onClick={onClose} 
          style={{
            position: 'absolute',
            top: '15px',
            right: '15px',
            background: 'rgba(255,255,255,0.06)',
            border: 'none',
            color: 'rgba(255,255,255,0.5)',
            fontSize: '14px',
            fontWeight: 800,
            borderRadius: '50%',
            width: '28px',
            height: '28px',
            cursor: 'pointer'
          }}
        >
          ✕
        </button>

        <div className="quiz-title">✨ Kuis Pintar ✨</div>
        <div className="quiz-progress">Pertanyaan {currentIdx + 1} dari {questions.length}</div>
        
        <div className="quiz-question">{currentQuestion.q}</div>

        <div className="quiz-options">
          {currentQuestion.a.map((optionText, idx) => {
            let btnClass = '';
            let inlineStyle = {};

            if (isAnswered) {
              if (idx === currentQuestion.c) {
                // Correct option
                inlineStyle = {
                  background: 'linear-gradient(135deg, #10B981, #059669)',
                  borderColor: '#10B981',
                  boxShadow: '0 0 20px rgba(16,185,129,0.4)',
                  color: 'white'
                };
              } else if (idx === selectedOpt) {
                // Selected wrong option
                inlineStyle = {
                  background: 'linear-gradient(135deg, #EF4444, #DC2626)',
                  borderColor: '#EF4444',
                  boxShadow: '0 0 20px rgba(239,68,68,0.4)',
                  color: 'white'
                };
              } else {
                // Untouched option after answer
                inlineStyle = {
                  opacity: 0.5,
                  cursor: 'not-allowed'
                };
              }
            }

            return (
              <button
                key={idx}
                className={`quiz-opt-btn ${btnClass}`}
                style={inlineStyle}
                onClick={() => handleSelectOption(idx)}
                disabled={isAnswered}
              >
                {idx === currentQuestion.c && isAnswered && '✅ '}
                {idx === selectedOpt && idx !== currentQuestion.c && isAnswered && '❌ '}
                {optionText}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div style={{ animation: 'qBounceIn 0.3s ease' }}>
            {selectedOpt === currentQuestion.c ? (
              <div className="quiz-hint" style={{ color: '#10B981', background: 'rgba(16,185,129,0.1)', borderColor: 'rgba(16,185,129,0.3)' }}>
                🎉 Hebat! Jawabanmu benar sekali!
              </div>
            ) : (
              <div className="quiz-hint">
                💡 <strong>Petunjuk Pintar:</strong> {currentQuestion.hint}
              </div>
            )}
            
            <button className="quiz-next-btn" onClick={handleNext}>
              {currentIdx + 1 < questions.length ? 'Pertanyaan Selanjutnya ➡️' : 'Selesaikan Kuis 🏆'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
