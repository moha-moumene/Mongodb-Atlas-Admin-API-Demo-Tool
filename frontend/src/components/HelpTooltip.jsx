import React, { useState } from 'react';

export default function HelpTooltip({ title, content, docLink }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-6 h-6 rounded-full bg-mongodb-gray-200 hover:bg-mongodb-green hover:text-mongodb-forest text-mongodb-gray-500 flex items-center justify-center transition-colors duration-200 text-xs font-bold"
        title="Help & Information"
      >
        ℹ
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          ></div>
          
          {/* Tooltip */}
          <div className="absolute z-50 top-8 right-0 w-80 bg-white rounded-xl shadow-xl border border-mongodb-gray-200 animate-fadeIn">
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-mongodb-gray-900 text-sm">{title}</h4>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-mongodb-gray-400 hover:text-mongodb-gray-700"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <p className="text-mongodb-gray-500 text-sm leading-relaxed">{content}</p>
              {docLink && (
                <a
                  href={docLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-mongodb-darkGreen hover:text-mongodb-green text-sm font-medium transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  View MongoDB Documentation
                </a>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
