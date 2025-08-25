import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Github, ExternalLink } from 'lucide-react';

const Project = () => {
  const { id } = useParams();

  // Sample project data - you can expand this
  const projects: { [key: string]: any } = {
    '1': {
      title: 'Whiteboard Productivity',
      description: 'A comprehensive time management solution with web and mobile applications. Please note that the demo does not include most recent version of the project.',
      videoId: 'AmSgWIhPhxY', // Whiteboard Productivity demo video
      tech: ['Flask', 'PostgreSQL', 'React Native', 'Chart.js', 'Heroku'],
      github: null,
      live: null,
      longDescription: `
        Whiteboard Productivity is a full-stack time management platform designed to help users track their productivity 
        and improve time awareness. The project consists of two applications: a web application and a mobile companion app. This project was my final project
        for Harvard's CS50 and was my first ever project.

        Web Application

        The web application serves as the core platform, providing users with comprehensive time tracking capabilities. 
        Built with a Flask API backend and PostgreSQL database, it supports multiple users and offers a robust 
        foundation for productivity management. The application was successfully deployed via Heroku, ensuring 
        reliable access for users worldwide.

        Utilizing Chart.js, the platform generates comprehensive visualizations of user productivity data. 
        With over 700+ charts generated per year, users gain valuable insights into their time management patterns. 
        This data-driven approach allows for increased productivity and enhanced time awareness among users, 
        helping them make more informed decisions about their daily routines and long-term goals.

        Mobile Application

        To extend the platform's accessibility, I developed a companion mobile application using React Native. 
        The mobile app connects to the existing PostgreSQL database through a RESTful API built with Flask, 
        allowing pre-existing web users to access their productivity data on mobile devices. The minimalist 
        frontend design prioritizes usability while maintaining the core functionality of the web platform.
      `
    },
    '2': {
      title: 'CalenderGPT',
      description: 'An AI assistant for Google Calendar and Google Tasks management',
      videoId: null,
      tech: ['React', 'Flask', 'Supabase', 'OpenAI API'],
      github: 'https://github.com/eddiekhanna/CalendarGPT',
      live: null,
      longDescription: `
        CalenderGPT is an AI-powered calendar management system that helps users organize their 
        schedule and tasks through natural language processing. The system provides 
        automation for calendar management and task prioritization.

        Core Features

        The application offers natural language calendar event creation, allowing users to 
        simply type their intentions or upload screenshots of events they want to add. The AI 
        parses user input and uses OCR technology to extract event details from 
        uploaded images, creating structured calendar events with appropriate timing, duration, 
        and location.

        Technical Implementation

        Built with React frontend for a responsive user interface, Flask backend for robust 
        API handling, and Supabase for efficient database management. The system integrates 
        OpenAI's GPT models for advanced natural language understanding and processing, 
        enabling sophisticated conversation capabilities.

        Biggest Challenge

        The biggest challenge I faced was understanding how Supabase integrated with my application, 
        the Google API, and how to ensure that I had the proper access to each users' Google 
        Calendar and tasks. This required careful management of authentication flows, proper 
        OAuth implementation, and ensuring secure access to user-specific calendar data while 
        maintaining data integrity across the system.
      `
    },
    '3': {
      title: 'Portfolio',
      description: 'My portfoltio with an interactive AI chatbot and natural language processing',
      videoId: null, // Replace with actual YouTube video ID
      tech: ['React', 'Flask', 'OpenAI API', 'TypeScript'],
      github: 'https://github.com/eddiekhanna/eddiekhanna-portfolio',
      live: null,
      longDescription: `
        An AI assistant integrated into a personal portfolio that redirects visitors across my 
        website so that they can learn more about me and my work.

        Implementation

        Visitors can ask questions about my background, projects, or technical skills in natural language, and the AI 
        responds with relevant information while suggesting links to specific sections of my portfolio. 
        The system uses React with TypeScript for the frontend, a Flask backend with OpenAI's API for 
        natural language processing. I focused on creating a responsive interface that felt natural 
        while maintaining good performance through efficient state management and optimized API calls.

        Biggest Challenge

        The biggest challenge I faced was taking the site from development and eventually deploying it 
        using Heroku and Vercel. This involved setting up proper environment variables, configuring 
        the build processes for both the React frontend and Flask backend, and ensuring the AI 
        assistant would work properly in a production environment.
      `
    }
  };

  const project = projects[id || '1'];

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl font-light text-gray-800 mb-4">Project Not Found</h1>
          <Link to="/projects" className="text-[#228B22] hover:underline">
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <Link 
          to="/projects"
          className="inline-flex items-center text-gray-600 hover:text-[#228B22] transition-colors mb-8"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Projects
        </Link>

        {/* Project Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-light text-gray-800 mb-4">{project.title}</h1>
          <p className="text-xl text-gray-600 mb-6">{project.description}</p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((tech: string, index: number) => (
              <span 
                key={index}
                className="bg-[#F0EDE9] text-[#556B2F] px-3 py-1 rounded-full text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Project Links */}
          {(project.github || project.live) && (
            <div className="flex space-x-4">
              {project.github && (
                <a 
                  href={project.github}
                  className="inline-flex items-center space-x-2 text-gray-600 hover:text-[#228B22] transition-colors"
                >
                  <Github size={20} />
                  <span>View Code</span>
                </a>
              )}
              {project.live && (
                <a 
                  href={project.live}
                  className="inline-flex items-center space-x-2 text-gray-600 hover:text-[#228B22] transition-colors"
                >
                  <ExternalLink size={20} />
                  <span>Live Demo</span>
                </a>
              )}
            </div>
          )}
        </header>

        {/* YouTube Video */}
        {project.videoId && (
          <div className="mb-12">
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-lg"
                src={`https://www.youtube.com/embed/${project.videoId}`}
                title={project.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        )}

        {/* Project Details */}
        <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
          {project.longDescription.split('\n').map((paragraph: string, index: number) => {
            if (paragraph.startsWith('## ')) {
              return (
                <h2 key={index} className="text-2xl font-medium text-gray-800 mt-8 mb-4">
                  {paragraph.replace('## ', '')}
                </h2>
              );
            }
            if (paragraph.trim() === 'Web Application' || paragraph.trim() === 'Mobile Application' || 
                paragraph.trim() === 'Core Features' || paragraph.trim() === 'Technical Implementation' || 
                paragraph.trim() === 'Integration & Impact' || paragraph.trim() === 'Core Functionality' || 
                paragraph.trim() === 'User Experience' || paragraph.trim() === 'Biggest Challenge' || 
                paragraph.trim() === 'Implementation') {
              return (
                <h3 key={index} className="text-xl font-bold text-gray-800 mt-6 mb-3">
                  {paragraph}
                </h3>
              );
            }
            if (paragraph.trim() === '') return null;
            
            // Check if this paragraph follows a section header
            const prevParagraph = project.longDescription.split('\n')[index - 1];
            const isAfterHeader = prevParagraph && (prevParagraph.trim() === 'Web Application' || prevParagraph.trim() === 'Mobile Application' ||
                prevParagraph.trim() === 'Core Features' || prevParagraph.trim() === 'Technical Implementation' || 
                prevParagraph.trim() === 'Integration & Impact' || prevParagraph.trim() === 'Core Functionality' || 
                prevParagraph.trim() === 'User Experience' || prevParagraph.trim() === 'Biggest Challenge' || 
                prevParagraph.trim() === 'Implementation');
            
            return (
              <p key={index} className={`mb-3 ${isAfterHeader ? 'ml-6' : ''}`}>
                {paragraph}
              </p>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Project;