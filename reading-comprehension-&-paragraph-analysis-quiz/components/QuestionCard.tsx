
import React from 'react';
import { Question, QuestionType } from '../types';

interface QuestionCardProps {
  question: Question;
  value: string;
  onChange: (value: string) => void;
  isLocked: boolean;
  status: 'correct' | 'incorrect' | 'pending' | 'none';
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  value,
  onChange,
  isLocked,
  status
}) => {
  const renderInput = () => {
    switch (question.type) {
      case QuestionType.YES_NO:
      case QuestionType.MULTIPLE_CHOICE:
      case QuestionType.PARAGRAPH_SELECT:
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
            {question.options?.map((opt) => (
              <button
                key={opt}
                disabled={isLocked}
                onClick={() => onChange(opt)}
                className={`p-4 text-left rounded-xl border-2 transition-all ${
                  value === opt
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-slate-100 bg-white hover:border-slate-300'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        );
      case QuestionType.TEXT_INPUT:
        return (
          <textarea
            disabled={isLocked}
            className="w-full mt-4 p-4 rounded-xl border-2 border-slate-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none min-h-[100px]"
            placeholder={question.placeholder || "Type your answer here..."}
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
        );
      default:
        return null;
    }
  };

  const getStatusColor = () => {
    if (status === 'correct') return 'bg-green-100 text-green-700 border-green-200';
    if (status === 'incorrect') return 'bg-red-100 text-red-700 border-red-200';
    return '';
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 transition-all">
      <div className="flex items-start justify-between">
        <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
          Câu hỏi {question.id}
        </span>
        {status !== 'none' && status !== 'pending' && (
          <div className={`px-4 py-1 rounded-full text-sm font-semibold border ${getStatusColor()}`}>
            {status === 'correct' ? 'Đúng ✓' : 'Sai ✗'}
          </div>
        )}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-800 leading-snug">
        {question.text}
      </h3>
      {question.hint && (
        <p className="mt-2 text-sm text-slate-500 italic">{question.hint}</p>
      )}
      {renderInput()}
    </div>
  );
};
