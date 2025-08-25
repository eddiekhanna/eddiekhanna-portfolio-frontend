import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const Article = () => {
  const { id } = useParams();

  // Sample article data - you can expand this
  const articles: { [key: string]: any } = {
    '1': {
      title: 'Building Scalable React Applications',
      date: 'March 15, 2024',
      content: `
        React has become the go-to framework for building modern web applications. 
        In this article, I'll share my experience and best practices for building 
        scalable React applications that can grow with your team and requirements.

        ## Key Principles

        1. **Component Architecture**: Design components with single responsibility
        2. **State Management**: Choose the right state management solution
        3. **Performance**: Optimize rendering and bundle size
        4. **Testing**: Write maintainable tests

        ## Conclusion

        Building scalable applications requires careful planning and adherence to 
        proven patterns. These principles have served me well in numerous projects.
      `
    }
  };

  const article = articles[id || '1'];

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl font-light text-gray-800 mb-4">Article Not Found</h1>
          <Link to="/" className="text-[#228B22] hover:underline">
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <Link 
          to="/"
          className="inline-flex items-center text-gray-600 hover:text-[#228B22] transition-colors mb-8"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back
        </Link>

        <article className="bg-white/50 rounded-lg p-8">
          <header className="mb-8">
            <h1 className="text-4xl font-light text-gray-800 mb-4">{article.title}</h1>
            <p className="text-gray-600">{article.date}</p>
          </header>

          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
            {article.content.split('\n').map((paragraph: string, index: number) => {
              if (paragraph.startsWith('## ')) {
                return (
                  <h2 key={index} className="text-2xl font-medium text-gray-800 mt-8 mb-4">
                    {paragraph.replace('## ', '')}
                  </h2>
                );
              }
              if (paragraph.trim() === '') return null;
              return (
                <p key={index} className="mb-4">
                  {paragraph}
                </p>
              );
            })}
          </div>
        </article>
      </div>
    </div>
  );
};

export default Article;