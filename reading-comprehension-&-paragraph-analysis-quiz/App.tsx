
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { QUESTIONS, PARAGRAPHS } from './constants';
import { UserAnswer, Question } from './types';
import { gradeAnswer } from './geminiService';
import { Button } from './components/Button';
import { QuestionCard } from './components/QuestionCard';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<'home' | 'quiz' | 'result'>('home');
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [isGrading, setIsGrading] = useState(false);
  const [totalScore, setTotalScore] = useState(0);

  const initializeQuiz = () => {
    setAnswers(QUESTIONS.map(q => ({ questionId: q.id, answer: '', isCorrect: null })));
    setCurrentStep('quiz');
    setTotalScore(0);
    setIsGrading(false);
  };

  const handleAnswerChange = (questionId: number, value: string) => {
    setAnswers(prev => prev.map(a => a.questionId === questionId ? { ...a, answer: value } : a));
  };

  const submitQuiz = async () => {
    setIsGrading(true);
    let correctCount = 0;
    const gradedAnswers = [...answers];

    for (let i = 0; i < gradedAnswers.length; i++) {
      const q = QUESTIONS.find(question => question.id === gradedAnswers[i].questionId)!;
      const context = PARAGRAPHS.find(p => p.id === q.contextId)?.content || "";
      
      const result = await gradeAnswer(q, context, gradedAnswers[i].answer);
      gradedAnswers[i] = {
        ...gradedAnswers[i],
        isCorrect: result.isCorrect,
        feedback: result.explanation
      };
      if (result.isCorrect) correctCount++;
    }

    setAnswers(gradedAnswers);
    const calculatedScore = (10 * correctCount) / QUESTIONS.length;
    setTotalScore(Number(calculatedScore.toFixed(1)));
    setIsGrading(false);
    setCurrentStep('result');
  };

  // Group questions by context for better UI layout
  const groupedQuestions = useMemo(() => {
    const groups: Record<string, Question[]> = {};
    QUESTIONS.forEach(q => {
      if (!groups[q.contextId]) groups[q.contextId] = [];
      groups[q.contextId].push(q);
    });
    return groups;
  }, []);

  if (currentStep === 'home') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-blue-50 to-slate-100">
        <div className="max-w-2xl w-full text-center space-y-8 bg-white p-12 rounded-3xl shadow-xl">
          <div className="inline-block p-4 bg-blue-50 rounded-2xl mb-4">
            <svg className="w-16 h-16 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 leading-tight">
            Reading Comprehension Quiz
          </h1>
          <p className="text-lg text-slate-600">
            Thử thách kỹ năng phân tích đoạn văn và tư duy phản biện. Bạn sẽ được chấm điểm trên thang điểm 10 dựa trên 12 câu hỏi logic.
          </p>
          <div className="flex flex-col gap-4 items-center">
            <Button size="lg" onClick={initializeQuiz} className="w-full sm:w-auto px-12">
              Bắt đầu làm bài
            </Button>
            <p className="text-xs text-slate-400">Được hỗ trợ bởi Gemini AI</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          <h2 className="font-bold text-slate-800">Reading Assessment</h2>
          {currentStep === 'quiz' ? (
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-slate-500">Progress: {answers.filter(a => a.answer !== '').length}/{QUESTIONS.length}</span>
              <Button size="sm" variant="outline" onClick={() => setCurrentStep('home')}>Hủy</Button>
            </div>
          ) : (
             <Button size="sm" variant="primary" onClick={initializeQuiz}>Làm lại</Button>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-10 space-y-12">
        {Object.entries(groupedQuestions).map(([contextId, qs]) => {
          const context = PARAGRAPHS.find(p => p.id === contextId);
          return (
            <section key={contextId} className="space-y-6">
              <div className="bg-blue-600 text-white rounded-2xl p-8 shadow-lg">
                <h3 className="text-xl font-bold mb-4">{context?.title}</h3>
                <div className="bg-blue-700/50 p-6 rounded-xl text-blue-50 leading-relaxed font-medium whitespace-pre-wrap">
                  {context?.content}
                </div>
              </div>

              <div className="space-y-6">
                {(qs as Question[]).map(q => {
                  const userAnswer = answers.find(a => a.questionId === q.id);
                  return (
                    <QuestionCard
                      key={q.id}
                      question={q}
                      value={userAnswer?.answer || ''}
                      onChange={(val) => handleAnswerChange(q.id, val)}
                      isLocked={currentStep === 'result' || isGrading}
                      status={
                        currentStep === 'result'
                          ? (userAnswer?.isCorrect ? 'correct' : 'incorrect')
                          : (isGrading ? 'pending' : 'none')
                      }
                    />
                  );
                })}
              </div>
            </section>
          );
        })}

        {currentStep === 'quiz' && (
          <div className="flex justify-center pt-8 border-t border-slate-200">
            <Button 
              size="lg" 
              className="w-full max-w-sm" 
              onClick={submitQuiz}
              isLoading={isGrading}
              disabled={answers.some(a => a.answer === '')}
            >
              {isGrading ? 'Đang chấm điểm...' : 'Nộp bài và Chấm điểm'}
            </Button>
          </div>
        )}

        {currentStep === 'result' && (
          <div className="bg-white rounded-3xl p-10 shadow-xl text-center border-4 border-blue-500 space-y-6">
            <h3 className="text-2xl font-bold text-slate-800">Kết Quả Của Bạn</h3>
            <div className="flex items-center justify-center gap-4">
              <div className="text-7xl font-black text-blue-600">{totalScore}</div>
              <div className="text-2xl font-bold text-slate-400">/ 10</div>
            </div>
            <p className="text-slate-600 max-w-md mx-auto">
              {totalScore >= 8 ? 'Tuyệt vời! Bạn có khả năng phân tích ngôn ngữ rất tốt.' :
               totalScore >= 5 ? 'Khá tốt! Hãy đọc kỹ hơn để cải thiện độ chính xác.' :
               'Cần cố gắng thêm. Hãy chú ý hơn vào các từ khóa trong đoạn văn.'}
            </p>
            <Button size="lg" variant="secondary" onClick={initializeQuiz}>Làm bài mới</Button>
          </div>
        )}
      </main>
      
      {/* Mobile Sticky Footer Progress */}
      {currentStep === 'quiz' && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 flex justify-between items-center px-8 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
           <div className="flex-1 mr-4">
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-blue-500 transition-all duration-300" 
                  style={{ width: `${(answers.filter(a => a.answer !== '').length / QUESTIONS.length) * 100}%` }}
                />
              </div>
           </div>
           <Button size="sm" onClick={submitQuiz} isLoading={isGrading} disabled={answers.some(a => a.answer === '')}>
             Nộp bài
           </Button>
        </div>
      )}
    </div>
  );
};

export default App;
