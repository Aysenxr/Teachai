import React, { useState } from 'react';
import type { Lesson } from '../types';
import LessonDetailView from './LessonDetailView';

interface LessonsViewProps {
  lessons: Lesson[];
  onTaskToggle: (lessonId: string, taskId: string) => void;
  onTaskSubmit: (lessonId: string, taskId: string, taskTitle: string, answer: string) => Promise<void>;
}

const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" {...props}>
        <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.06 0l4-5.5Z" clipRule="evenodd" />
    </svg>
);

const LessonCard: React.FC<{ lesson: Lesson, onClick: () => void }> = ({ lesson, onClick }) => (
  <div onClick={onClick} className="bg-white border border-slate-200 rounded-xl p-6 flex items-start space-x-4 hover:bg-slate-50 hover:border-purple-400 transition-all duration-200 cursor-pointer">
    <div>
      {lesson.completed ? (
        <CheckIcon className="w-8 h-8 text-green-500" />
      ) : (
        <div className="w-8 h-8 rounded-full border-2 border-slate-300 flex-shrink-0"></div>
      )}
    </div>
    <div>
      <h3 className="font-bold text-lg text-slate-800">{lesson.title}</h3>
      <p className="text-sm text-slate-500 mt-1">{lesson.description}</p>
    </div>
  </div>
);

const LessonsView: React.FC<LessonsViewProps> = ({ lessons, onTaskToggle, onTaskSubmit }) => {
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);

  const handleSelectLesson = (lesson: Lesson) => {
    setSelectedLessonId(lesson.id);
  }

  const handleBack = () => {
    setSelectedLessonId(null);
  };
  
  const selectedLesson = lessons.find(l => l.id === selectedLessonId);

  if (selectedLessonId && selectedLesson) {
    return (
      <LessonDetailView
        lesson={selectedLesson}
        onBack={handleBack}
        onTaskToggle={onTaskToggle}
        onTaskSubmit={onTaskSubmit}
      />
    );
  }
  
  const beginnerLessons = lessons.filter(l => l.difficulty === 'Beginner');
  const intermediateLessons = lessons.filter(l => l.difficulty === 'Intermediate');
  const advancedLessons = lessons.filter(l => l.difficulty === 'Advanced');

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-slate-900">Your Learning Path</h2>
      <p className="text-slate-600 mt-1">Follow these lessons to build a strong foundation in AI.</p>
      
      <div className="mt-8">
        <h3 className="text-xl font-bold text-purple-600 mb-4">Beginner</h3>
        <div className="space-y-4">
            {beginnerLessons.map(lesson => (
            <LessonCard key={lesson.id} lesson={lesson} onClick={() => handleSelectLesson(lesson)} />
            ))}
        </div>
        
        <h3 className="text-xl font-bold text-purple-600 mb-4 mt-10">Intermediate</h3>
         <div className="space-y-4">
            {intermediateLessons.map(lesson => (
            <LessonCard key={lesson.id} lesson={lesson} onClick={() => handleSelectLesson(lesson)} />
            ))}
        </div>

        <h3 className="text-xl font-bold text-purple-600 mb-4 mt-10">Advanced</h3>
         <div className="space-y-4">
            {advancedLessons.map(lesson => (
            <LessonCard key={lesson.id} lesson={lesson} onClick={() => handleSelectLesson(lesson)} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default LessonsView;