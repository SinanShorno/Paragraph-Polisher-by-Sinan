
import React, { useState } from 'react';
import { ParagraphType } from '../types';
import { PARAGRAPH_TYPE_OPTIONS } from '../constants';
import Spinner from './Spinner';

interface TopicStepProps {
  onGenerate: (type: ParagraphType, topic: string) => void;
  isLoading: boolean;
  loadingMessage: string;
  error: string | null;
}

const TopicStep: React.FC<TopicStepProps> = ({ onGenerate, isLoading, loadingMessage, error }) => {
  const [selectedType, setSelectedType] = useState<ParagraphType | null>(null);
  const [topic, setTopic] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  const handleGenerate = () => {
    if (!selectedType) {
      setLocalError('Please select a paragraph type.');
      return;
    }
    if (!topic.trim()) {
      setLocalError('Please enter a topic.');
      return;
    }
    setLocalError(null);
    onGenerate(selectedType, topic);
  };
  
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200 animate-fade-in-up w-full">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Step 2: Define Your New Paragraph</h2>
        <p className="text-slate-600 mt-2">Your style has been analyzed. Now, choose what you want to write about.</p>
      </div>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Select Paragraph Type</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {PARAGRAPH_TYPE_OPTIONS.map(type => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-4 py-2 text-sm font-medium rounded-full border-2 transition-all duration-200 ${
                  selectedType === type
                    ? 'bg-sky-600 border-sky-600 text-white shadow-md'
                    : 'bg-white border-slate-300 text-slate-700 hover:border-sky-500 hover:text-sky-600'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="topic" className="block text-sm font-medium text-slate-700 mb-2">
            Enter Topic Name
          </label>
          <input
            type="text"
            id="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., The future of renewable energy"
            className="block w-full px-4 py-2 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm"
          />
        </div>

        {(localError || error) && (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md" role="alert">
                <p className="font-bold">Error</p>
                <p>{localError || error}</p>
            </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={isLoading}
          className="w-full flex items-center justify-center px-6 py-3 bg-sky-600 text-white font-semibold rounded-md shadow-sm hover:bg-sky-700 disabled:bg-slate-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-all duration-300"
        >
          {isLoading ? (
            <>
              <Spinner />
              <span className="ml-2">{loadingMessage}</span>
            </>
          ) : (
            'Generate Paragraph'
          )}
        </button>
      </div>
    </div>
  );
};

export default TopicStep;
