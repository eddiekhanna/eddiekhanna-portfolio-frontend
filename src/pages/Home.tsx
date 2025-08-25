import React from 'react';
import AIAssistant from '../components/AIAssistant';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="text-center mb-8">
        <h1 className="text-6xl md:text-8xl font-light text-gray-800 mb-4">
          Hi, I'm{' '}
          <span className="text-[#228B22]">Eddie</span>
        </h1>
      </div>
      
      <AIAssistant />
    </div>
  );
};

export default Home;