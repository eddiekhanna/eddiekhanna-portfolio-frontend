import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'https://eddiekhanna-portfolio-42ed03953b3b.herokuapp.com/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [visibleElements, setVisibleElements] = useState<number[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  useEffect(() => {
    // Animate form elements in sequence with a delay
    const timer = setTimeout(() => {
      // Animate form elements only (skip title)
      setTimeout(() => setVisibleElements(prev => [...prev, 0]), 200); // Name input
      setTimeout(() => setVisibleElements(prev => [...prev, 1]), 400); // Email input
      setTimeout(() => setVisibleElements(prev => [...prev, 2]), 600); // Message textarea
      setTimeout(() => setVisibleElements(prev => [...prev, 3]), 800); // Submit button
    }, 300); // Initial delay

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setSubmitMessage('Please fill in all fields.');
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitMessage(data.message);
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitMessage(data.error || 'Failed to send message. Please try again.');
      }
    } catch (error) {
      setSubmitMessage('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <h1 className="text-4xl font-light text-gray-800 mb-8 text-center">
          Contact
        </h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            required
            className={`w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#228B22] transform transition-all duration-700 ease-out ${
              visibleElements.includes(0) 
                ? 'translate-x-0 opacity-100' 
                : 'translate-x-full opacity-0'
            }`}
          />
          
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            required
            className={`w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#228B22] transform transition-all duration-700 ease-out ${
              visibleElements.includes(1) 
                ? 'translate-x-0 opacity-100' 
                : 'translate-x-full opacity-0'
            }`}
          />
          
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Message"
            required
            rows={4}
            className={`w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#228B22] resize-none transform transition-all duration-700 ease-out ${
              visibleElements.includes(2) 
                ? 'translate-x-0 opacity-100' 
                : 'translate-x-full opacity-0'
            }`}
          ></textarea>
          
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full bg-[#228B22] text-white py-3 rounded-lg hover:bg-[#556B2F] transition-all duration-300 transform ${
              visibleElements.includes(3) 
                ? 'translate-x-0 opacity-100' 
                : 'translate-x-full opacity-0'
            } ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isSubmitting ? 'Sending...' : 'Send'}
          </button>

          {submitMessage && (
            <div className={`mt-4 p-3 rounded-lg text-center text-sm ${
              submitMessage.includes('successfully') 
                ? 'bg-green-100 text-green-700' 
                : 'bg-red-100 text-red-700'
            }`}>
              {submitMessage}
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Contact;