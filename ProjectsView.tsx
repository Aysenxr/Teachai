import React from 'react';
import type { Project } from '../types';
import { PROJECTS } from '../constants';

const difficultyColorMap = {
  Beginner: 'bg-green-100 text-green-700',
  Intermediate: 'bg-yellow-100 text-yellow-700',
  Advanced: 'bg-red-100 text-red-700',
};

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
  <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col h-full group hover:border-purple-400 transition-colors duration-200">
    <div className="flex-grow">
      <div className="flex justify-between items-start">
        <h3 className="font-bold text-lg text-slate-800 group-hover:text-purple-600 transition-colors duration-200">{project.title}</h3>
        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${difficultyColorMap[project.difficulty]}`}>
          {project.difficulty}
        </span>
      </div>
      <p className="text-sm text-slate-500 mt-2">{project.description}</p>
    </div>
    <div className="mt-4 flex flex-wrap gap-2">
      {project.tags.map(tag => (
        <span key={tag} className="bg-slate-200 text-slate-700 text-xs font-medium px-2 py-1 rounded-md">
          {tag}
        </span>
      ))}
    </div>
  </div>
);

const ProjectsView: React.FC = () => {
  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-slate-900">Hands-on Projects</h2>
      <p className="text-slate-600 mt-1">Apply your knowledge and build real-world AI applications.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
        {PROJECTS.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default ProjectsView;