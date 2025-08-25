import React, { useEffect, useRef } from 'react';

const Hiking = () => {
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  const hikingContent = [
    {
      text: "The view entering Yosemite National Park. By far my favorite experience in nature.",
      image: "/images/hiking/yosemite.jpg",
      imageAlt: "Yosemite National Park"
    },
    {
      text: "The top of Angels Landing in Zion National Park.",
      image: "/images/hiking/zion.jpg",
      imageAlt: "Mountain trail"
    },
    {
      text: "Mt. Pinos, a hike less than an hour away from Bakersfield.",
      image: "/images/hiking/mtpinos.jpg",
      imageAlt: "Mt. Pinos"
    },
    {
      text: "Rocky Mountain National Park. It was my dream to hike here!",
      image: "/images/hiking/rockymountains.jpg",
      imageAlt: "Rocky Mountain National Park"
    },
    {
      text: "The Manitou Incline, a 2011 ft climb in less than a mile in Colorado Springs.",
      image: "/images/hiking/manitouincline.jpg",
      imageAlt: "Manitou Incline"
    },
    {
      text: "Just a cool hotspring we found off the highway on our way to Colorado.",
      image: "/images/hiking/hotspring.jpg",
      imageAlt: "Hotspring In Colorado"
    }
  ];

  const hikingPlaces = [
    'Sequoia National Park, CA',
    'Red Rock National Park, CA',
    'Mount Pinos, CA',
    'Yosemite National Park, CA',
    'Redwood National Park, CA',
    'Joshua Tree National Park, CA',
    'Zion National Park, UT',
    'Rocky Mountain National Park, CO'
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
          <h1 className="text-4xl font-light text-gray-800 mb-12 text-center">Hiking Adventures</h1>
          
          {/* Introduction */}
          <div className="text-center mb-16">
            <p className="text-lg text-gray-700 leading-relaxed max-w-3xl mx-auto">
              I've always been a fan of being outside, it is one reason why I ran track & cross country in high school. As I got older, I began to explore by hiking with my friends. Including a road trip from California to Colorado!
            </p>
          </div>

          {/* Hiking Places List */}
          <div className="text-center mb-24">
            <h2 className="text-2xl font-light text-gray-800 mb-6">Places I've Hiked</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
              <ul className="text-center space-y-1">
                {hikingPlaces.slice(0, 4).map((place, index) => (
                  <li key={index} className="text-gray-700 leading-relaxed">
                    {place}
                  </li>
                ))}
              </ul>
              <ul className="text-center space-y-1">
                {hikingPlaces.slice(4, 8).map((place, index) => (
                  <li key={index} className="text-gray-700 leading-relaxed">
                    {place}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Animated Sections */}
          <div className="space-y-16 mb-16">
            {hikingContent.map((section, index) => (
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
                  <div className="overflow-hidden">
                    <img 
                      src={section.image} 
                      alt={section.imageAlt}
                      className={`w-full h-auto object-contain rounded-lg ${
                        section.imageAlt === "Mountain trail" || section.imageAlt === "Mt. Pinos" 
                          ? 'max-w-md h-64 object-cover' 
                          : ''
                      }`}
                    />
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

export default Hiking; 