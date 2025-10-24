// Fix: Add React import to resolve 'Cannot find namespace React' error for SVG props types.
import React from 'react';

export type Task = {
  id: string;
  title: string;
  completed: boolean;
  answer?: string;
  feedback?: string;
  isSubmitting?: boolean;
};

export type Lesson = {
  id: string;
  title: string;
  description: string;
  content: string;
  completed: boolean;
  tasks: Task[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
};

export type Challenge = {
  id: string;
  title: string;
  description: string;
  completed: boolean;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  tags: string[];
};

export type ChatMessage = {
  role: 'user' | 'model';
  text: string;
};

export type ActiveView = 'dashboard' | 'lessons' | 'projects' | 'mentor';

export type Badge = {
  id: string;
  name: string;
  description: string;
  icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactElement;
  secret?: boolean;
};