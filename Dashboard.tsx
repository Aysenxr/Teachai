import React from 'react';
import type { Lesson, ActiveView, Badge } from '../types';
import { DAILY_CHALLENGE, LESSONS, BADGES } from '../constants';

interface DashboardProps {
  lessons: Lesson[];
  setActiveView: (view: ActiveView) => void;
  unlockedBadgeIds: Set<string>;
  unlockBadge: (id: string) => void;
}

const DailyChallengeCard: React.FC<{ unlockBadge: (id: string) => void }> = ({ unlockBadge }) => (
  <div className="bg-white rounded-xl p-6 border border-slate-200">
    <h3 className="font-bold text-lg text-purple-600">Daily Challenge</h3>
    <p className="text-slate-700 mt-2">{DAILY_CHALLENGE.title}</p>
    <p className="text-sm text-slate-500 mt-2">{DAILY_CHALLENGE.description}</p>
    <button onClick={() => { unlockBadge('challenge-accepted'); alert('Challenge submitted!'); }} className="mt-4 text-sm font-semibold text-slate-700 bg-slate-200 hover:bg-slate-300 px-4 py-2 rounded-lg transition-colors">
      Submit Your Prompt
    </button>
  </div>
);

const NextLessonCard: React.FC<{ lesson: Lesson, setActiveView: (view: ActiveView) => void }> = ({ lesson, setActiveView }) => (
  <div className="bg-white rounded-xl p-6 border border-slate-200">
    <h3 className="font-bold text-lg text-purple-600">Continue Learning</h3>
    <p className="text-slate-700 mt-2">{lesson.title}</p>
    <p className="text-sm text-slate-500 mt-2">{lesson.description}</p>
    <button onClick={() => setActiveView('lessons')} className="mt-4 text-sm font-semibold text-slate-700 bg-slate-200 hover:bg-slate-300 px-4 py-2 rounded-lg transition-colors">
      Start Lesson
    </button>
  </div>
);

const BadgeCard: React.FC<{ badge: Badge, isUnlocked: boolean }> = ({ badge, isUnlocked }) => (
    <div className={`flex items-center p-4 rounded-lg transition-all duration-300 ${isUnlocked ? 'bg-purple-50 border-purple-200' : 'bg-slate-100 border-slate-200'}`} title={badge.description}>
        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${isUnlocked ? 'bg-purple-500 text-white' : 'bg-slate-300 text-slate-500'}`}>
            <badge.icon className="w-6 h-6" />
        </div>
        <div className="ml-4">
            <h4 className={`font-bold ${isUnlocked ? 'text-purple-800' : 'text-slate-600'}`}>{badge.name}</h4>
            <p className={`text-sm ${isUnlocked ? 'text-purple-600' : 'text-slate-400'}`}>{isUnlocked ? badge.description : 'Locked'}</p>
        </div>
    </div>
);


const Dashboard: React.FC<DashboardProps> = ({ lessons, setActiveView, unlockedBadgeIds, unlockBadge }) => {
  const nextLesson = lessons.find(lesson => !lesson.completed);
  const completedCount = lessons.filter(l => l.completed).length;

  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-slate-900">Welcome Back!</h2>
      <p className="text-slate-600 mt-1">Ready to explore the world of AI? Let's get started.</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <DailyChallengeCard unlockBadge={unlockBadge}/>
        {nextLesson && <NextLessonCard lesson={nextLesson} setActiveView={setActiveView}/>}
      </div>
      
      <div className="mt-10">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Your Achievements</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {BADGES.map(badge => (
                <BadgeCard key={badge.id} badge={badge} isUnlocked={unlockedBadgeIds.has(badge.id)} />
            ))}
        </div>
      </div>

      <div className="mt-10">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Your Progress</h3>
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <div className="flex justify-between items-center mb-2">
            <span className="text-slate-700 font-medium">Lessons Completed</span>
            <span className="text-slate-900 font-bold">{completedCount} / {lessons.length}</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2.5">
            <div 
              className="bg-gradient-to-r from-purple-500 to-indigo-500 h-2.5 rounded-full" 
              style={{ width: `${(completedCount / lessons.length) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
