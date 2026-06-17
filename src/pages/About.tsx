import React, { useState, useEffect } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

const About = () => {
  const [currentSection, setCurrentSection] = useState('about');
  const [displayedText, setDisplayedText] = useState<string[]>([]);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);

  // Load directly to about section when component mounts
  useEffect(() => {
    setCurrentSection('about');
  }, []);

  const aboutTexts = [
    "I am studying Computer Science and Philosophy at Vanderbilt University, building HRC Labs, and managing the Agricultural Family Fund.",
    "In my free time I like to workout, read, hike, and cheer for the Philadelphia Eagles."
  ];

  // Typewriter effect for About section
  useEffect(() => {
    if (currentSection !== 'about') return;
    
    if (currentTextIndex >= aboutTexts.length) return;

    const currentText = aboutTexts[currentTextIndex];
    
    if (currentCharIndex < currentText.length) {
      const timer = setTimeout(() => {
        setCurrentCharIndex(prev => prev + 1);
      }, 35);

      return () => clearTimeout(timer);
    } else {
      // Text is complete, move to next text
      const timer = setTimeout(() => {
        setDisplayedText(prev => [...prev, currentText]);
        setCurrentTextIndex(prev => prev + 1);
        setCurrentCharIndex(0);
      }, 200);

      return () => clearTimeout(timer);
    }
  }, [currentSection, currentTextIndex, currentCharIndex, aboutTexts]);

  // Reset typewriter when switching to about section
  useEffect(() => {
    if (currentSection === 'about') {
      setDisplayedText([]);
      setCurrentTextIndex(0);
      setCurrentCharIndex(0);
    }
  }, [currentSection]);

  const getCurrentText = () => {
    if (currentTextIndex >= aboutTexts.length) return '';
    return aboutTexts[currentTextIndex].substring(0, currentCharIndex);
  };

  const renderAboutText = () => {
    return (
      <>
        {displayedText.map((text, index) => {
          if (index === 0) {
            // First paragraph with Agricultural Family Fund link
            return (
              <p key={index} className="text-lg text-gray-700 leading-relaxed mb-6">
                I am studying Computer Science and Philosophy at Vanderbilt University, building{' '}
                <a href="https://www.hrc-digital.com/" target="_blank" rel="noopener noreferrer" className="text-[#228B22] hover:underline">HRC Labs</a>,
                and managing the{' '}
                <a href="https://www.agriculturalfamilyfund.org/" target="_blank" rel="noopener noreferrer" className="text-[#228B22] hover:underline">Agricultural Family Fund</a>.
              </p>
            );
          } else if (index === 1) {
            // Second paragraph with internal links
            return (
              <p key={index} className="text-lg text-gray-700 leading-relaxed">
                In my free time, I like to workout,{' '}
                <a href="/reading" className="text-[#228B22] hover:underline">read</a>,{' '}
                <a href="/hiking" className="text-[#228B22] hover:underline">hike</a>, and cheer for the Philadelphia{' '}
                <a href="/eagles" className="text-[#228B22] hover:underline">Eagles</a>.
              </p>
            );
          }
          return null;
        })}
        {currentTextIndex < aboutTexts.length && (
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            {getCurrentText()}
            <span className="animate-pulse">|</span>
          </p>
        )}
      </>
    );
  };

  const workExperience = [
    {
      company: 'HRC Labs',
      role: 'Co-Founder', 
      period: 'Mar 2025 - Present',
      icon: '/images/logos/hrc-labs.png',
    },
    {
      company: 'Oracle',
      role: 'Software Engineer Intern',
      period: 'May 2026 - Aug 2026',
      icon: '/images/logos/oracle.png',
    },
    {
      company: 'Advanced Health Academy',
      role: 'Software Engineer Intern',
      period: 'Apr 2025 - Aug 2025',
      icon: '/images/logos/aha-logo.png',
    },
  ];

  const skills = [
    { name: 'Java', icon: '/images/logos/java-logo.png', category: 'language' },
    { name: 'JavaScript', icon: '/images/logos/javascript-logo.png', category: 'language' },
    { name: 'TypeScript', icon: '/images/logos/typescript-logo.png', category: 'language' },
    { name: 'Python', icon: '/images/logos/python-logo.png', category: 'language' },
    { name: 'C/C++', icon: '/images/logos/c-logo.png', category: 'language' },
    { name: 'SQL', icon: '/images/logos/sql-logo.png', category: 'language' },
    { name: 'React', icon: '/images/logos/react-logo.png', category: 'framework' },
    { name: 'React Native', icon: '/images/logos/react-logo.png', category: 'framework' },
    { name: 'Node.js', icon: '/images/logos/nodejs-logo.png', category: 'framework' },
    { name: 'Next.js', icon: '/images/logos/nextjs-logo.png', category: 'framework' },
    { name: 'Flask', icon: '/images/logos/flask-logo.png', category: 'framework' },
    { name: 'TailwindCSS', icon: '/images/logos/tailwindcss-logo.png', category: 'framework' },
    { name: 'Git', icon: '/images/logos/git-logo.png', category: 'tool' },
    { name: 'PostgreSQL', icon: '/images/logos/postgresql-logo.png', category: 'database' },
    { name: 'Supabase', icon: '/images/logos/supabase-logo.png', category: 'database' },
    { name: 'Mapbox GL', icon: '/images/logos/mapboxgl-logo.png', category: 'database' },
    { name: 'TensorFlow', icon: '/images/logos/tensorflow-logo.png', category: 'database' },
    { name: 'Pandas', icon: '/images/logos/pandas-logo.png', category: 'database' },
    { name: 'Scikit-learn', icon: '/images/logos/scikit-learn-logo.png', category: 'database' },
    { name: 'Jupyter', icon: '/images/logos/jupyter-logo.png', category: 'database' },
  ];

  const scrollToSection = (section: string) => {
    setCurrentSection(section);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Work Experience Section - TOP */}
      <div className={`min-h-screen flex flex-col px-8 absolute inset-0 transition-transform duration-700 ease-in-out ${
        currentSection === 'work' ? 'translate-y-0' : 
        currentSection === 'about' ? '-translate-y-full' : 
        '-translate-y-[200vh]'
      }`}>
        {/* Title moved up */}
        <h1 className="text-4xl font-light text-gray-800 mt-16 text-center">Work Experience</h1>
        
        {/* Three cards stacked vertically */}
        <div className="flex justify-center px-4 mt-12">
          <div className="max-w-sm w-full">
            <div className="space-y-8">
              {workExperience.map((job, index) => (
                <div key={index} className="bg-white/50 p-6 rounded-lg h-32 flex flex-col justify-center">
                  <div className="flex items-center mb-2">
                    <img src={job.icon} alt={`${job.company} logo`} className="w-8 h-8 mr-3" />
                    <h3 className="text-xl font-medium text-gray-800">{job.role}</h3>
                  </div>
                  <p className="text-[#228B22] font-medium mb-2">{job.company}</p>
                  <p className="text-sm text-gray-600">{job.period}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Down Arrow to About */}
        <button 
          onClick={() => scrollToSection('about')}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-gray-600 hover:text-[#228B22] transition-colors"
        >
          <span className="text-sm mb-2">About</span>
          <ChevronDown size={24} />
        </button>
      </div>

      {/* About Section - CENTER */}
      <div className={`min-h-screen flex flex-col items-center justify-center px-8 absolute inset-0 transition-transform duration-700 ease-in-out ${
        currentSection === 'about' ? 'translate-y-0' : 
        currentSection === 'work' ? 'translate-y-full' : 
        currentSection === 'skills' ? '-translate-y-full' : 'translate-y-0'
      }`}>
        {/* Up Arrow to Work Experience */}
        <button 
          onClick={() => scrollToSection('work')}
          className="absolute top-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-gray-600 hover:text-[#228B22] transition-colors"
        >
          <ChevronUp size={24} />
          <span className="text-sm mt-2">Work Experience</span>
        </button>

        <div className="max-w-3xl text-center">
          <h1 className="text-4xl font-light text-gray-800 mb-12">About</h1>
          {renderAboutText()}
        </div>

        {/* Down Arrow to Skills */}
        <button 
          onClick={() => scrollToSection('skills')}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-gray-600 hover:text-[#228B22] transition-colors"
        >
          <span className="text-sm mb-2">Technical Skills</span>
          <ChevronDown size={24} />
        </button>
      </div>

      {/* Technical Skills Section - BOTTOM */}
      <div className={`min-h-screen flex flex-col items-center justify-center px-8 absolute inset-0 transition-transform duration-700 ease-in-out ${
        currentSection === 'skills' ? 'translate-y-0' : 
        currentSection === 'about' ? 'translate-y-full' : 
        'translate-y-[200vh]'
      }`}>
        {/* Up Arrow to About */}
        <button 
          onClick={() => scrollToSection('about')}
          className="absolute top-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-gray-600 hover:text-[#228B22] transition-colors"
        >
          <ChevronUp size={24} />
          <span className="text-sm mt-2">About</span>
        </button>

        {/* Technical Skills centered with more side space */}
        <div className="max-w-3xl w-full px-16 mt-16">
          <h1 className="text-4xl font-light text-gray-800 mb-16 text-center">Technical Skills</h1>
          
          {/* Smaller rectangular cards with logo on left, text on right */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {skills.map((skill, index) => (
              <div key={index} className="bg-white/60 backdrop-blur-sm p-3 rounded-lg flex items-center space-x-3 hover:shadow-sm transition-shadow border border-[#F0EDE9]/50">
                {/* Logo on left */}
                <img src={skill.icon} alt={`${skill.name} logo`} className="w-10 h-10 rounded flex-shrink-0 object-contain" />
                {/* Text on right */}
                <span className="font-medium text-gray-800 text-sm">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;