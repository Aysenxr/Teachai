import React, { useState, useEffect } from 'react';
import type { ActiveView, Lesson } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import LessonsView from './components/LessonsView';
import ProjectsView from './components/ProjectsView';
import MentorChat from './components/MentorChat';
import { LESSONS as initialLessons } from './constants';
import { getTaskFeedback } from './services/geminiService';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [lessons, setLessons] = useState<Lesson[]>(() => {
    const savedLessons = localStorage.getItem('lessons');
    return savedLessons ? JSON.parse(savedLessons) : initialLessons;
  });
  const [unlockedBadgeIds, setUnlockedBadgeIds] = useState<Set<string>>(() => {
    const savedBadges = localStorage.getItem('unlockedBadgeIds');
    return savedBadges ? new Set(JSON.parse(savedBadges)) : new Set();
  });

  useEffect(() => {
    localStorage.setItem('lessons', JSON.stringify(lessons));
  }, [lessons]);

  useEffect(() => {
    localStorage.setItem('unlockedBadgeIds', JSON.stringify(Array.from(unlockedBadgeIds)));
  }, [unlockedBadgeIds]);
  
  const unlockBadge = (badgeId: string) => {
    if (unlockedBadgeIds.has(badgeId)) return;
    setUnlockedBadgeIds(prev => new Set(prev).add(badgeId));
  };
  
  const checkAndAwardBadges = (updatedLessons: Lesson[]) => {
    // First lesson
    if (updatedLessons.some(l => l.completed)) {
      unlockBadge('first-lesson');
    }
    // 5 tasks
    const totalCompletedTasks = updatedLessons.flatMap(l => l.tasks).filter(t => t.completed).length;
    if (totalCompletedTasks >= 5) {
        unlockBadge('five-tasks');
    }
    // Completion badges
    const allBeginner = updatedLessons.filter(l=> l.difficulty === 'Beginner').every(l => l.completed);
    if(allBeginner) unlockBadge('beginner-brewer');

    const allIntermediate = updatedLessons.filter(l=> l.difficulty === 'Intermediate').every(l => l.completed);
    if(allIntermediate) unlockBadge('intermediate-infuser');

    const allAdvanced = updatedLessons.filter(l=> l.difficulty === 'Advanced').every(l => l.completed);
    if(allAdvanced) unlockBadge('advanced-artisan');
    
    const allLessons = updatedLessons.every(l => l.completed);
    if(allLessons) unlockBadge('tea-master');
  };

  const handleTaskToggle = (lessonId: string, taskId: string) => {
    const newLessons = lessons.map(lesson => {
      if (lesson.id === lessonId) {
        const updatedTasks = lesson.tasks.map(task => 
          task.id === taskId ? { ...task, completed: !task.completed } : task
        );
        const allTasksCompleted = updatedTasks.every(t => t.completed);
        return { ...lesson, tasks: updatedTasks, completed: allTasksCompleted };
      }
      return lesson;
    });
    setLessons(newLessons);
    checkAndAwardBadges(newLessons);
  };
  
  const handleTaskSubmit = async (lessonId: string, taskId: string, taskTitle: string, answer: string) => {
    // Set loading state and store the user's answer
    setLessons(prevLessons => prevLessons.map(l => {
        if (l.id === lessonId) {
            return {
                ...l,
                tasks: l.tasks.map(t =>
                    t.id === taskId ? { ...t, isSubmitting: true, answer: answer, feedback: undefined } : t
                ),
            };
        }
        return l;
    }));

    try {
        const feedback = await getTaskFeedback(taskTitle, answer);
        // Update state with the feedback from the AI
        setLessons(prevLessons => prevLessons.map(l => {
            if (l.id === lessonId) {
                return {
                    ...l,
                    tasks: l.tasks.map(t =>
                        t.id === taskId ? { ...t, feedback, isSubmitting: false } : t
                    ),
                };
            }
            return l;
        }));
    } catch (error) {
        console.error("Error getting feedback:", error);
        // Update state with an error message
        setLessons(prevLessons => prevLessons.map(l => {
            if (l.id === lessonId) {
                return {
                    ...l,
                    tasks: l.tasks.map(t =>
                        t.id === taskId ? { ...t, isSubmitting: false, feedback: "Sorry, an error occurred while getting feedback. Please try again." } : t
                    ),
                };
            }
            return l;
        }));
    }
  };


  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard lessons={lessons} setActiveView={setActiveView} unlockedBadgeIds={unlockedBadgeIds} unlockBadge={unlockBadge} />;
      case 'lessons':
        return <LessonsView lessons={lessons} onTaskToggle={handleTaskToggle} onTaskSubmit={handleTaskSubmit} />;
      case 'projects':
        return <ProjectsView />;
      case 'mentor':
        return <MentorChat />;
      default:
        return <Dashboard lessons={lessons} setActiveView={setActiveView} unlockedBadgeIds={unlockedBadgeIds} unlockBadge={unlockBadge} />;
    }
  };

  return (
    <div className="bg-slate-100 text-slate-900 min-h-screen flex font-sans">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;