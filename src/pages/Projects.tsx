import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Projects = () => {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);

  const projects = [
    {
      id: 1,
      title: 'Whiteboard Productivity',
      description: 'Time management web and mobile app with data visualization.',
      tech: 'Flask, PostgreSQL, React Native, Chart.js, Heroku',
      link: '/project/1'
    },
    {
      id: 2,
      title: 'CalenderGPT', 
      description: 'AI agent for Google Calendar and Google Tasks.',
      tech: 'Supabase, Flask, React',
      link: '/project/2'
    },
    {
      id: 3,
      title: 'This website!',
      description: 'Interactive AI chatbot for personal portfolio with natural language processing.',
      tech: 'React, Flask, OpenAI API',
      link: '/project/3'
    }
  ];

  useEffect(() => {
    // Animate cards in sequence with a delay
    const timer = setTimeout(() => {
      projects.forEach((_, index) => {
        setTimeout(() => {
          setVisibleCards(prev => [...prev, index]);
        }, index * 200); // 200ms delay between each card
      });
    }, 300); // Initial delay

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-2xl w-full">
        <h1 className="text-4xl font-light text-gray-800 mb-12 text-center">Projects</h1>
        <div className="space-y-8">
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className={`bg-white/50 p-6 rounded-lg transform transition-all duration-700 ease-out ${
                visibleCards.includes(index) 
                  ? 'translate-x-0 opacity-100' 
                  : 'translate-x-full opacity-0'
              } hover:bg-white/70 hover:shadow-lg transition-all duration-300 cursor-pointer`}
              onClick={() => window.location.href = project.link}
            >
              <h3 className="text-xl font-medium text-gray-800 mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-2">{project.description}</p>
              <p className="text-sm text-[#228B22]">{project.tech}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;