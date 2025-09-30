
import React from 'react';
import { FeedbackItem, ParagraphType } from '../types';
import Spinner from './Spinner';
import { RefreshCwIcon, CheckCircleIcon, AlertTriangleIcon, LightbulbIcon } from './icons';

interface ResultStepProps {
  generatedParagraph: string;
  feedback: FeedbackItem[];
  summary: string;
  keywords: string[];
  onReset: () => void;
  isLoading: boolean;
  loadingMessage: string;
  originalImages: string[];
  topic: string;
  paragraphType: ParagraphType | null;
}

const ResultStep: React.FC<ResultStepProps> = ({
  generatedParagraph,
  feedback,
  summary,
  keywords,
  onReset,
  isLoading,
  loadingMessage,
  originalImages,
  topic,
  paragraphType,
}) => {

  if (isLoading) {
    return (
        <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200 animate-fade-in-up w-full text-center">
            <div className="flex justify-center items-center">
                <Spinner />
                <span className="ml-4 text-lg text-slate-700 font-medium">{loadingMessage}</span>
            </div>
            <p className="mt-4 text-slate-500">Just a moment while we polish your paragraph...</p>
        </div>
    )
  }

  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* Generated Paragraph Section */}
      <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-1">Your Generated Paragraph</h2>
        <div className="flex items-center space-x-2 text-sm text-slate-500 mb-4">
            <span className="font-semibold text-sky-700 bg-sky-100 px-2.5 py-0.5 rounded-full">{topic}</span>
            <span>&bull;</span>
            <span className="font-semibold text-indigo-700 bg-indigo-100 px-2.5 py-0.5 rounded-full">{paragraphType}</span>
        </div>
        <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">{generatedParagraph}</p>
      </section>

      {/* Comparison and Feedback Section */}
      <section className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Feedback on Your Original Sample</h2>
        <div className="flex flex-col md:flex-row gap-6">
            <div className="md:w-1/3 flex-shrink-0">
                <h3 className="text-lg font-semibold text-slate-700 mb-2">Your Uploaded Image(s)</h3>
                <div className="grid grid-cols-2 gap-2">
                    {originalImages.map((src, index) => (
                        <img key={index} src={src} alt={`Original sample ${index + 1}`} className="rounded-md object-cover w-full h-full shadow-sm border"/>
                    ))}
                </div>
            </div>
            <div className="md:w-2/3 space-y-4">
                 {feedback.length > 0 ? feedback.map((item, index) => (
                    <div key={index} className="bg-slate-50 border border-slate-200 p-4 rounded-lg">
                        <blockquote className="border-l-4 border-red-400 pl-4 text-slate-600 italic">"{item.original}"</blockquote>
                        <div className="mt-3 flex items-start space-x-3">
                            <CheckCircleIcon className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5"/>
                            <div>
                                <p className="text-slate-800 font-medium">{item.suggestion}</p>
                                <p className="text-sm text-slate-500 mt-1">{item.explanation}</p>
                            </div>
                        </div>
                    </div>
                 )) : (
                    <div className="bg-green-50 border-l-4 border-green-500 text-green-800 p-4 rounded-md flex items-center">
                        <CheckCircleIcon className="h-6 w-6 mr-3"/>
                        <div>
                            <p className="font-bold">Great Job!</p>
                            <p>We couldn't find any major issues in your original text.</p>
                        </div>
                    </div>
                 )}
            </div>
        </div>
      </section>

      {/* Summary and Keywords */}
       <section className="bg-sky-50 border-l-4 border-sky-500 p-6 rounded-r-lg">
        <div className="flex items-start">
            <LightbulbIcon className="h-6 w-6 text-sky-600 mr-4 flex-shrink-0"/>
            <div>
                <h3 className="text-xl font-bold text-sky-900 mb-2">Summary & Keywords</h3>
                <p className="text-sky-800 mb-4 font-medium">{summary}</p>
                <div className="flex flex-wrap gap-2">
                    {keywords.map((keyword, index) => (
                        <span key={index} className="bg-white text-sky-700 text-sm font-semibold px-3 py-1 rounded-full border border-sky-200 shadow-sm">
                            {keyword}
                        </span>
                    ))}
                </div>
            </div>
        </div>
      </section>

      <div className="text-center pt-4">
        <button
          onClick={onReset}
          className="inline-flex items-center justify-center px-8 py-3 bg-slate-700 text-white font-semibold rounded-full shadow-md hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-all duration-300"
        >
          <RefreshCwIcon className="mr-2 h-5 w-5" />
          Start a New Analysis
        </button>
      </div>
    </div>
  );
};

export default ResultStep;
