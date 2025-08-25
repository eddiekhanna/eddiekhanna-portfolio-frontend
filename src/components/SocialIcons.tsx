import React from 'react';
import { Linkedin, Github, Mail } from 'lucide-react';

const SocialIcons = () => {
  const copyEmailToClipboard = () => {
    const email = 'edward.a.khanna@vanderbilt.edu';
    navigator.clipboard.writeText(email).then(() => {
      // You could add a toast notification here if desired
      console.log('Email copied to clipboard');
    });
  };

  return (
    <div className="fixed top-1/2 left-8 z-50 transform -translate-y-1/2">
      <div className="flex flex-col space-y-4">
        <a
          href="https://www.linkedin.com/in/eddie-khanna/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 hover:text-[#228B22] transition-colors"
        >
          <Linkedin size={24} />
        </a>
        <a
          href="https://github.com/eddiekhanna"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-600 hover:text-[#228B22] transition-colors"
        >
          <Github size={24} />
        </a>
        <button
          onClick={copyEmailToClipboard}
          className="text-gray-600 hover:text-[#228B22] transition-colors"
        >
          <Mail size={24} />
        </button>
      </div>
    </div>
  );
};

export default SocialIcons;