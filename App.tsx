
import React, { useState } from 'react';
import { AppStep, ParagraphType, AnalysisResult, FeedbackItem } from './types';
import WelcomeStep from './components/WelcomeStep';
import UploadStep from './components/UploadStep';
import TopicStep from './components/TopicStep';
import ResultStep from './components/ResultStep';
import { analyzeStyleAndContent, generateImprovedParagraph, provideFeedback, generateSummaryAndKeywords } from './services/geminiService';
import { PenRulerIcon } from './components/icons';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.Welcome);
  const [handwrittenImages, setHandwrittenImages] = useState<string[]>([]);
  const [paragraphType, setParagraphType] = useState<ParagraphType | null>(null);
  const [topic, setTopic] = useState<string>('');
  
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [generatedParagraph, setGeneratedParagraph] = useState<string>('');
  const [feedback, setFeedback] = useState<FeedbackItem[]>([]);
  const [summary, setSummary] = useState<string>('');
  const [keywords, setKeywords] = useState<string[]>([]);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleStart = () => setStep(AppStep.Upload);

  const handleUploadAndAnalyze = async (images: string[]) => {
    setIsLoading(true);
    setLoadingMessage('Analyzing your writing style...');
    setError(null);
    setHandwrittenImages(images);

    try {
      const result = await analyzeStyleAndContent(images);
      setAnalysisResult(result);
      setStep(AppStep.Topic);
    } catch (err) {
      setError('Failed to analyze the images. Please try again with a clearer picture.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleGenerate = async (selectedType: ParagraphType, inputTopic: string) => {
    if (!analysisResult) {
      setError('Analysis data is missing. Please start over.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setParagraphType(selectedType);
    setTopic(inputTopic);
    setStep(AppStep.Result);

    try {
      setLoadingMessage('Generating your new paragraph...');
      const paragraph = await generateImprovedParagraph(analysisResult.styleAnalysis, selectedType, inputTopic);
      setGeneratedParagraph(paragraph);
      
      setLoadingMessage('Preparing feedback on your original text...');
      const feedbackItems = await provideFeedback(analysisResult.transcribedText);
      setFeedback(feedbackItems);

      setLoadingMessage('Creating summary and keywords...');
      const summaryAndKeywords = await generateSummaryAndKeywords(paragraph);
      setSummary(summaryAndKeywords.summary);
      setKeywords(summaryAndKeywords.keywords);

    } catch (err) {
      setError('An error occurred during generation. Please try again.');
      console.error(err);
      setStep(AppStep.Topic); // Go back to the previous step on error
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  };

  const handleReset = () => {
    setStep(AppStep.Welcome);
    setHandwrittenImages([]);
    setParagraphType(null);
    setTopic('');
    setAnalysisResult(null);
    setGeneratedParagraph('');
    setFeedback([]);
    setSummary('');
    setKeywords([]);
    setIsLoading(false);
    setError(null);
  };
  
  const renderStep = () => {
    switch (step) {
      case AppStep.Welcome:
        return <WelcomeStep onStart={handleStart} />;
      case AppStep.Upload:
        return <UploadStep onUploadAndAnalyze={handleUploadAndAnalyze} isLoading={isLoading} loadingMessage={loadingMessage} error={error} />;
      case AppStep.Topic:
        return <TopicStep onGenerate={handleGenerate} isLoading={isLoading} loadingMessage={loadingMessage} error={error} />;
      case AppStep.Result:
        return <ResultStep 
          generatedParagraph={generatedParagraph}
          feedback={feedback}
          summary={summary}
          keywords={keywords}
          onReset={handleReset}
          isLoading={isLoading}
          loadingMessage={loadingMessage}
          originalImages={handwrittenImages}
          topic={topic}
          paragraphType={paragraphType}
        />;
      default:
        return <WelcomeStep onStart={handleStart} />;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <header className="w-full max-w-5xl mb-8 flex items-center justify-center sm:justify-start">
        <PenRulerIcon className="h-8 w-8 text-sky-600 mr-3" />
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Paragraph Polisher <span className="text-sky-600">GPT</span></h1>
      </header>
      <main className="w-full max-w-5xl">
        {renderStep()}
      </main>
      <footer className="w-full max-w-5xl mt-12 text-center text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Paragraph Polisher GPT. Enhance your writing with AI.</p>
      </footer>
    </div>
  );
};

export default App;
