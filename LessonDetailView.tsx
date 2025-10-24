import React, { useState } from 'react';
import type { Lesson, Task } from '../types';

interface LessonDetailViewProps {
  lesson: Lesson;
  onBack: () => void;
  onTaskToggle: (lessonId: string, taskId: string) => void;
  onTaskSubmit: (lessonId: string, taskId: string, taskTitle: string, answer: string) => Promise<void>;
}

const ArrowLeftIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
    </svg>
);

const CheckboxIcon: React.FC<{ checked: boolean }> = ({ checked }) => (
    <div className={`w-5 h-5 rounded border-2 flex-shrink-0 flex items-center justify-center transition-colors ${checked ? 'bg-purple-500 border-purple-500' : 'border-slate-400 bg-white'}`}>
        {checked && (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-white">
                <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.052-.143Z" clipRule="evenodd" />
            </svg>
        )}
    </div>
);

const Spinner = () => (
    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

const TaskItem: React.FC<{
    task: Task;
    lessonId: string;
    onTaskToggle: (lessonId: string, taskId: string) => void;
    onTaskSubmit: (lessonId: string, taskId: string, taskTitle: string, answer: string) => Promise<void>;
}> = ({ task, lessonId, onTaskToggle, onTaskSubmit }) => {
    const [answer, setAnswer] = useState(task.answer || '');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!answer.trim() || task.isSubmitting) return;
        onTaskSubmit(lessonId, task.id, task.title, answer);
    };

    return (
        <div className="bg-slate-100 p-4 rounded-lg">
            <div className="flex items-start">
                <button onClick={() => onTaskToggle(lessonId, task.id)} className="mt-1 flex-shrink-0" aria-label={`Mark task as ${task.completed ? 'incomplete' : 'complete'}`}>
                    <CheckboxIcon checked={task.completed} />
                </button>
                <div className="ml-4 w-full">
                    <p className={`text-sm ${task.completed ? 'line-through text-slate-500' : 'text-slate-800 font-medium'}`}>
                        {task.title}
                    </p>
                    
                    {task.answer && (
                        <div className="mt-3 p-3 bg-white rounded-md border border-slate-200">
                           <p className="text-xs font-semibold text-slate-500 mb-1">Your Answer</p>
                           <p className="text-sm text-slate-700 whitespace-pre-wrap">{task.answer}</p>
                        </div>
                    )}

                    {task.isSubmitting && !task.feedback && (
                        <div className="mt-3 p-3 bg-purple-50 rounded-md border border-purple-200">
                            <p className="text-sm text-purple-800 flex items-center">
                                <Spinner /> Thinking...
                            </p>
                        </div>
                    )}
                    
                    {task.feedback && (
                         <div className="mt-3 p-3 bg-purple-50 rounded-md border border-purple-200">
                           <p className="text-xs font-semibold text-purple-600 mb-1">Mentor Feedback</p>
                           <p className="text-sm text-purple-800 whitespace-pre-wrap">{task.feedback}</p>
                        </div>
                    )}

                    {!task.answer && (
                        <form onSubmit={handleSubmit} className="mt-3">
                            <textarea
                                value={answer}
                                onChange={(e) => setAnswer(e.target.value)}
                                placeholder="Type your answer here..."
                                className="w-full p-2 text-sm border border-slate-300 rounded-md focus:ring-purple-500 focus:border-purple-500 transition"
                                rows={3}
                                disabled={task.isSubmitting}
                                aria-label={`Answer for: ${task.title}`}
                            />
                            <button
                                type="submit"
                                disabled={!answer.trim() || task.isSubmitting}
                                className="mt-2 px-3 py-1.5 text-xs font-semibold text-white bg-purple-600 rounded-md hover:bg-purple-700 disabled:bg-slate-400 disabled:cursor-not-allowed flex items-center transition-colors"
                            >
                                {task.isSubmitting ? 'Getting Feedback...' : 'Submit for Feedback'}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};


const LessonDetailView: React.FC<LessonDetailViewProps> = ({ lesson, onBack, onTaskToggle, onTaskSubmit }) => {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <button onClick={onBack} className="flex items-center text-sm font-semibold text-slate-500 hover:text-slate-800 mb-6 transition-colors">
        <ArrowLeftIcon className="w-4 h-4 mr-2" />
        Back to Lessons
      </button>
      
      <h2 className="text-3xl font-bold text-slate-900">{lesson.title}</h2>
      <p className="text-slate-600 mt-2">{lesson.description}</p>
      
      <div className="mt-8 prose prose-slate prose-strong:text-slate-900 max-w-none text-slate-700"
         dangerouslySetInnerHTML={{ __html: lesson.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} 
      />

      <div className="mt-10">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Tasks to Complete</h3>
        <div className="space-y-4">
          {lesson.tasks.map(task => (
             <TaskItem 
              key={task.id} 
              task={task}
              lessonId={lesson.id}
              onTaskToggle={onTaskToggle}
              onTaskSubmit={onTaskSubmit}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LessonDetailView;