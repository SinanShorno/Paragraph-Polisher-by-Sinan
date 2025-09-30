
import React from 'react';
import { ArrowRightIcon } from './icons';

interface WelcomeStepProps {
  onStart: () => void;
}

const WelcomeStep: React.FC<WelcomeStepProps> = ({ onStart }) => {
  return (
    <div className="text-center bg-white p-8 sm:p-12 rounded-2xl shadow-lg border border-slate-200 animate-fade-in">
      <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-800 mb-4 tracking-tight">
        WELCOME to this site
      </h2>
      <p className="max-w-2xl mx-auto text-lg text-slate-600 mb-8">
        Ready to elevate your writing? Submit a sample of your work, and our AI will analyze your unique style to help you craft perfectly structured and polished paragraphs on any topic.
      </p>
      <button
        onClick={onStart}
        className="inline-flex items-center justify-center px-8 py-4 bg-sky-600 text-white font-semibold rounded-full shadow-md hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-all duration-300 transform hover:scale-105"
      >
        Get Started
        <ArrowRightIcon className="ml-2 h-5 w-5" />
      </button>
    </div>
  );
};

export default WelcomeStep;
