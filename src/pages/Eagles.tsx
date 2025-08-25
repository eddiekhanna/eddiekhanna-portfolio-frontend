import React, { useEffect, useRef } from 'react';

const Eagles = () => {
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  const eaglesContent = [
    {
      text: "A picture of me and my brother at our first game. I am the one hidden by all the face paint.",
      image: "/images/eagles/me_brother_first_game.JPG",
      imageAlt: "Me and my brother at our first Eagles game"
    },
    {
      text: "Outside the stadium at my first game. I was a huge Carson Wentz fan back when he was on the team.",
      image: "/images/eagles/first-game.JPG",
      imageAlt: "My first Eagles game"
    },
    {
      text: "Standing in the Sproles jersey, this was the Eagles vs. Raiders game on Christmas Day, 2017 when they clinched the NFC title this game.",
      image: "/images/eagles/third-game.JPG",
      imageAlt: "My first Eagles game"
    },
    {
      text: "On my way to the 2024-2025 Super Bowl parade, here is a picture of me on waiting at the trolley stop.",
      image: "/images/eagles/at_trolley.jpg",
      imageAlt: "On the trolley to the Super Bowl parade"
    },
    {
      text: "I was fortunate enough to be able to get a good view of the parade, you can see the Art Musuem, where they had the speech, in the background.",
      image: "/images/eagles/at_parade.png",
      imageAlt: "Super Bowl parade celebration"
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-slide-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="h-screen overflow-y-scroll">
      <div className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-light text-gray-800 mb-12 text-center">Philadelphia Eagles</h1>
          
          {/* Introduction */}
          <div className="text-center mb-16">
            <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
              With my entire family being Eagles fans, it has been only natural that I would become a fan as well. I have been to many games, almost all of which were at the Linc, including two games during their first Super Bowl run in 2017.
            </p>
          </div>
          
          {/* Animated Sections */}
          <div className="space-y-16">
            {eaglesContent.map((section, index) => (
              <div 
                key={index} 
                ref={(el) => (sectionRefs.current[index] = el)}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 opacity-0 transform transition-all duration-1000 ease-out ${
                  index % 2 === 0 ? 'translate-x-[-100px]' : 'translate-x-[100px]'
                }`}
              >
                {/* Text Section */}
                <div className="flex-1">
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {section.text}
                  </p>
                </div>
                
                {/* Image Section */}
                <div className="flex-1">
                  <div className="relative rounded-lg overflow-hidden h-[600px] w-96 mx-auto">
                    <img 
                      src={section.image} 
                      alt={section.imageAlt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/10"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Eagles; 