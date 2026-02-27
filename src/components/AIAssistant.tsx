import React, { useState, useMemo } from 'react';
import { Send } from 'lucide-react';

const AIAssistant = () => {
  const [isListening, setIsListening] = useState(false);
  const [isResponding, setIsResponding] = useState(false);
  const [message, setMessage] = useState('');
  const [showChat, setShowChat] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [currentResponse, setCurrentResponse] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);

  // const API_BASE_URL = 'http://127.0.0.1:5001/api/ai';
  const API_BASE_URL = 'https://eddiekhanna-portfolio-42ed03953b3b.herokuapp.com/api/ai';

  // Function to parse URLs and convert them to clickable links
  const parseResponseWithLinks = (text: string) => {
    // URL regex pattern - matches http/https URLs
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    
    // Split text by URLs and map to JSX elements
    const parts = text.split(urlRegex);
    
    return parts.map((part, index) => {
      // Check if this part is a URL
      if (urlRegex.test(part)) {
        return (
          <a
            key={index}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#228B22] hover:text-[#556B2F] underline"
          >
            here
          </a>
        );
      }
      // Return regular text
      return part;
    });
  };

  // Function to trigger animation for a short duration
  const triggerAnimation = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 2000); // 2 second animation
  };

  const initializeAI = async () => {
    try {
      setIsListening(true);
      triggerAnimation(); // Trigger animation when initializing
      const response = await fetch(`${API_BASE_URL}/initialize`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt_type: 'portfolio'
        }),
      });

      if (response.ok) {
        setIsInitialized(true);
        setCurrentResponse('What would you like to know about me today?\nExample: "What do you like to do for fun?"');
      } else {
        const error = await response.json();
        setCurrentResponse(`Error initializing AI: ${error.error}`);
      }
    } catch (error) {
      setCurrentResponse('Error connecting to AI service. Please try again.');
    } finally {
      setIsListening(false);
    }
  };

  const handleSendMessage = async () => {
    if (!message.trim()) return;

    if (!isInitialized) {
      await initializeAI();
      return;
    }

    try {
      setIsResponding(true);
      setCurrentResponse('');
      triggerAnimation(); // Trigger animation when sending message

      const response = await fetch(`${API_BASE_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: message
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setCurrentResponse(data.response);
        triggerAnimation(); // Trigger animation when receiving response
      } else {
        const error = await response.json();
        setCurrentResponse(`Error: ${error.error}`);
      }
    } catch (error) {
      setCurrentResponse('Error connecting to AI service. Please try again.');
    } finally {
      setIsResponding(false);
      setMessage('');
    }
  };

  const handleAskMeAnything = () => {
    if (!showChat) {
      setShowChat(true);
      triggerAnimation(); // Trigger animation when opening chat
      if (!isInitialized) {
        initializeAI();
      }
    } else {
      setShowChat(false);
      setCurrentResponse('');
      triggerAnimation(); // Trigger animation when closing chat
    }
  };

  // Generate 450 particles (3x more than 150)
  const generateSphereParticles = (count: number) => {
    return Array.from({ length: count }, (_, i) => {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = 2 * Math.PI * Math.random();
      const radius = Math.random() * 0.45 + 0.05;
      
      const x = 50 + (radius * Math.sin(phi) * Math.cos(theta) * 100);
      const y = 50 + (radius * Math.sin(phi) * Math.sin(theta) * 100);
      
      const size = Math.random() * 3 + 1;
      const opacity = Math.random() * 0.7 + 0.2;
      const animationDelay = Math.random() * 10;
      const animationDuration = Math.random() * 8 + 3;
      const greenShade = Math.random() > 0.5 ? '#228B22' : '#556B2F';
      
      return {
        id: i,
        size,
        x: Math.max(2, Math.min(98, x)),
        y: Math.max(2, Math.min(98, y)),
        opacity,
        animationDelay,
        animationDuration,
        color: greenShade,
        baseX: x,
        baseY: y
      };
    });
  };

  const particles = generateSphereParticles(450);

  // Memoize particle styles to prevent recalculation on every render
  const particleStyles = useMemo(() => {
    return particles.map((particle) => {
      let transform = '';
      let transition = 'all 0.8s ease-in-out';
      
      if (isAnimating) {
        const randomX = particle.baseX + (Math.random() - 0.5) * 80;
        const randomY = particle.baseY + (Math.random() - 0.5) * 80;
        transform = `translate(${randomX - particle.x}px, ${randomY - particle.y}px)`;
      } else {
        transform = 'translate(0, 0)';
      }
      
      return {
        id: particle.id,
        style: {
          width: `${particle.size}px`,
          height: `${particle.size}px`,
          left: `${particle.x}%`,
          top: `${particle.y}%`,
          backgroundColor: particle.color,
          opacity: particle.opacity,
          transform,
          transition,
          animationDelay: `${particle.animationDelay}s`,
          animationDuration: `${particle.animationDuration}s`,
        }
      };
    });
  }, [isAnimating]); // Only recalculate when isAnimating changes

  const nebulaContainerClass = `
    relative w-80 h-80 md:w-96 md:h-96
    ${isAnimating ? 'scale-110' : ''}
    transition-all duration-800 ease-in-out
  `;

  return (
    <div className="relative flex flex-col items-center">
      {/* Dense Spherical Nebula - No background */}
      <div className={nebulaContainerClass}>
        {/* 450 particles in spherical distribution */}
        {particleStyles.map(({ id, style }) => (
          <div
            key={id}
            className="absolute rounded-full animate-float-slow"
            style={style}
          />
        ))}
      </div>

      {/* AI Response as simple text */}
      {currentResponse && (
        <div className="mt-4 text-center text-gray-700 text-sm max-w-md">
          {parseResponseWithLinks(currentResponse)}
        </div>
      )}

      {/* Minimal Chat Interface */}
      <div className="mt-8 w-full max-w-sm">
        <button
          onClick={handleAskMeAnything}
          className="w-full bg-[#228B22] text-white px-6 py-2 rounded-lg hover:bg-[#556B2F] transition-colors text-sm"
        >
          {showChat ? 'Hide' : 'Ask me anything'}
        </button>

        {showChat && (
          <div className="mt-4 bg-white/80 backdrop-blur-sm rounded-lg p-4">
            <div className="flex space-x-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask about Eddie..."
                className="flex-1 px-3 py-2 border border-gray-200 rounded text-sm focus:outline-none focus:ring-1 focus:ring-[#228B22]"
              />
              <button
                onClick={handleSendMessage}
                disabled={!message.trim() || isResponding}
                className="bg-[#228B22] text-white px-3 py-2 rounded hover:bg-[#556B2F] transition-colors disabled:opacity-50"
              >
                <Send size={16} />
              </button>
            </div>
            
            {(isListening || isResponding) && (
              <div className="mt-3 p-2 bg-gray-50 rounded text-xs text-gray-600">
                {isListening ? 'Initializing AI...' : 'Thinking...'}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAssistant;