import React, { useState, useEffect } from 'react';

const Reading = () => {
  const [displayedBooks, setDisplayedBooks] = useState<string[]>([]);
  const [currentBookIndex, setCurrentBookIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);

  const readingList = [
    'The Razor\'s Edge - W. Somerset Maugham',
    'Man\'s Search for Meaning - Viktor E. Frankl',
    'The Death of Ivan Ilyich - Leo Tolstoy',
    'From Blossoms by Li-Young Lee',
    'The Denial of Death - Ernest Becker',
    'On The Road - Jack Kerouac',
    'Wherever You Go, There You Are - Jon Kabat-Zinn',
    'Meditations - Marcus Aurelius',
    'Awareness - Anthony De Mello'
  ];

  useEffect(() => {
    if (currentBookIndex >= readingList.length) return;

    const currentBook = readingList[currentBookIndex];
    
    if (currentCharIndex < currentBook.length) {
      const timer = setTimeout(() => {
        setCurrentCharIndex(prev => prev + 1);
      }, 35); // Faster typing speed

      return () => clearTimeout(timer);
    } else {
      // Book is complete, move to next book
      const timer = setTimeout(() => {
        setDisplayedBooks(prev => [...prev, currentBook]);
        setCurrentBookIndex(prev => prev + 1);
        setCurrentCharIndex(0);
      }, 200); // Shorter pause between books

      return () => clearTimeout(timer);
    }
  }, [currentBookIndex, currentCharIndex, readingList]);

  const getCurrentBookText = () => {
    if (currentBookIndex >= readingList.length) return '';
    return readingList[currentBookIndex].substring(0, currentCharIndex);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-2xl w-full">
        <h1 className="text-4xl font-light text-gray-800 mb-12 text-center">Reading List</h1>
        
        <div className="text-center">
          <ul className="text-lg text-gray-700 leading-relaxed list-none space-y-2">
            {displayedBooks.map((book, index) => (
              <li key={index}>{book}</li>
            ))}
            {currentBookIndex < readingList.length && (
              <li className="text-lg text-gray-700 leading-relaxed">
                {getCurrentBookText()}
                <span className="animate-pulse">|</span>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Reading; 