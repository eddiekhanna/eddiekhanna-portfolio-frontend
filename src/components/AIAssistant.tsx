import { useState, useRef, useEffect, useCallback } from 'react';
import { Send } from 'lucide-react';

const COLORS = ['#228B22', '#556B2F'] as const;

interface Particle {
  nx: number;
  ny: number;
  size: number;
  opacity: number;
  color: string;
  phase: number;
  drift: number;
  burstDx: number;
  burstDy: number;
}

function createParticles(count: number): Particle[] {
  return Array.from({ length: count }, () => {
    const phi = Math.acos(2 * Math.random() - 1);
    const theta = 2 * Math.PI * Math.random();
    const radius = Math.random() * 0.45 + 0.05;

    // Match original DOM layout: 50% center + spherical spread * 100
    const x = 50 + radius * Math.sin(phi) * Math.cos(theta) * 100;
    const y = 50 + radius * Math.sin(phi) * Math.sin(theta) * 100;
    const animationDuration = Math.random() * 8 + 3;

    return {
      nx: Math.max(0.02, Math.min(0.98, x / 100)),
      ny: Math.max(0.02, Math.min(0.98, y / 100)),
      size: Math.random() * 3 + 1,
      opacity: Math.random() * 0.7 + 0.2,
      color: COLORS[Math.random() > 0.5 ? 0 : 1],
      phase: Math.random() * Math.PI * 2,
      drift: (2 * Math.PI) / animationDuration,
      // Subtle scatter during pulse — kept small so pixels stay in the pane
      burstDx: (Math.random() - 0.5) * 0.04,
      burstDy: (Math.random() - 0.5) * 0.04,
    };
  });
}

function getParticleCount(): number {
  if (typeof window === 'undefined') return 450;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 150;
  if (window.matchMedia('(max-width: 768px)').matches) return 300;
  return 450;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInCubic(t: number): number {
  return t * t * t;
}

const AIAssistant = () => {
  const [isListening, setIsListening] = useState(false);
  const [isResponding, setIsResponding] = useState(false);
  const [message, setMessage] = useState('');
  const [showChat, setShowChat] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [currentResponse, setCurrentResponse] = useState('');

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>(createParticles(getParticleCount()));
  const pulseStartRef = useRef<number | null>(null);
  const rafRef = useRef<number>();

  const API_BASE_URL = 'https://eddiekhanna-portfolio-42ed03953b3b.herokuapp.com/api/ai';

  const parseResponseWithLinks = (text: string) => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const parts = text.split(urlRegex);

    return parts.map((part, index) => {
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
      return part;
    });
  };

  const triggerAnimation = useCallback(() => {
    pulseStartRef.current = performance.now();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const draw = (time: number) => {
      const t = time * 0.001;
      const particles = particlesRef.current;
      const cx = width * 0.5;
      const cy = height * 0.5;

      // Smooth 2s pulse: expand ~0.8s, return ~1.2s (matches original timing)
      let pulse = 0;
      const pulseStart = pulseStartRef.current;
      if (pulseStart !== null) {
        const elapsed = time - pulseStart;
        if (elapsed >= 2000) {
          pulseStartRef.current = null;
        } else if (elapsed < 800) {
          pulse = easeOutCubic(elapsed / 800);
        } else {
          pulse = 1 - easeInCubic((elapsed - 800) / 1200);
        }
      }

      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, width, height);
      ctx.clip();

      for (const p of particles) {
        const baseX = p.nx * width;
        const baseY = p.ny * height;

        const driftX = reducedMotion ? 0 : Math.sin(t * p.drift + p.phase) * 3;
        const driftY = reducedMotion
          ? 0
          : Math.sin(t * p.drift * 1.15 + p.phase + Math.PI / 2) * 6;

        const toCenterX = baseX - cx;
        const toCenterY = baseY - cy;
        const radialScale = 1 + pulse * 0.035;

        let x =
          cx +
          toCenterX * radialScale +
          p.burstDx * width * pulse +
          driftX;
        let y =
          cy +
          toCenterY * radialScale +
          p.burstDy * height * pulse +
          driftY;

        const margin = p.size;
        x = Math.max(margin, Math.min(width - margin, x));
        y = Math.max(margin, Math.min(height - margin, y));

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
      }

      ctx.restore();
      ctx.globalAlpha = 1;
      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      resizeObserver.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const initializeAI = async () => {
    try {
      setIsListening(true);
      triggerAnimation();
      const response = await fetch(`${API_BASE_URL}/initialize`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt_type: 'portfolio',
        }),
      });

      if (response.ok) {
        setIsInitialized(true);
        setCurrentResponse(
          'What would you like to know about me today?\nExample: "What do you like to do for fun?"'
        );
      } else {
        const error = await response.json();
        setCurrentResponse(`Error initializing AI: ${error.error}`);
      }
    } catch {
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
      triggerAnimation();

      const response = await fetch(`${API_BASE_URL}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: message,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setCurrentResponse(data.response);
        triggerAnimation();
      } else {
        const error = await response.json();
        setCurrentResponse(`Error: ${error.error}`);
      }
    } catch {
      setCurrentResponse('Error connecting to AI service. Please try again.');
    } finally {
      setIsResponding(false);
      setMessage('');
    }
  };

  const handleAskMeAnything = () => {
    if (!showChat) {
      setShowChat(true);
      triggerAnimation();
      if (!isInitialized) {
        initializeAI();
      }
    } else {
      setShowChat(false);
      setCurrentResponse('');
      triggerAnimation();
    }
  };

  return (
    <div className="relative flex flex-col items-center">
      <div
        className="relative w-80 h-80 md:w-96 md:h-96 overflow-hidden"
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          aria-hidden
        />
      </div>

      {currentResponse && (
        <div className="mt-4 text-center text-gray-700 text-sm max-w-md">
          {parseResponseWithLinks(currentResponse)}
        </div>
      )}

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
