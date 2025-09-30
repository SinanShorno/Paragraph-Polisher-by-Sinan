import React, { useState, useCallback, ChangeEvent } from 'react';
import { MAX_FILE_SIZE_BYTES, MAX_FILES, ALLOWED_FILE_TYPES } from '../constants';
import Spinner from './Spinner';
import { UploadCloudIcon, FileImageIcon, XIcon } from './icons';

interface UploadStepProps {
  onUploadAndAnalyze: (images: string[]) => void;
  isLoading: boolean;
  loadingMessage: string;
  error: string | null;
}

const UploadStep: React.FC<UploadStepProps> = ({ onUploadAndAnalyze, isLoading, loadingMessage, error }) => {
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const [localError, setLocalError] = useState<string | null>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    setLocalError(null);
    if (event.target.files) {
      // FIX: Explicitly type `selectedFiles` as `File[]` to resolve errors where properties on `file` were inaccessible.
      const selectedFiles: File[] = Array.from(event.target.files);
      const newFiles = [...files, ...selectedFiles].slice(0, MAX_FILES);
      
      let validationError = null;
      for (const file of selectedFiles) {
        if (!ALLOWED_FILE_TYPES.includes(file.type)) {
          validationError = `Invalid file type: ${file.name}. Only JPG, PNG, WEBP are allowed.`;
          break;
        }
        if (file.size > MAX_FILE_SIZE_BYTES) {
          validationError = `File too large: ${file.name}. Max size is ${MAX_FILE_SIZE_BYTES / 1024 / 1024}MB.`;
          break;
        }
      }

      if (validationError) {
        setLocalError(validationError);
        return;
      }
      
      setFiles(newFiles);
      updatePreviews(newFiles);
    }
  };

  const updatePreviews = (filesToPreview: File[]) => {
    const previewUrls: string[] = [];
    let processed = 0;
    if (filesToPreview.length === 0) {
        setPreviews([]);
        return;
    }
    filesToPreview.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        previewUrls.push(reader.result as string);
        processed++;
        if (processed === filesToPreview.length) {
          setPreviews(previewUrls);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removeFile = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index);
    const newPreviews = previews.filter((_, i) => i !== index);
    setFiles(newFiles);
    setPreviews(newPreviews);
  };
  
  const handleAnalyzeClick = () => {
    if (files.length === 0) {
        setLocalError('Please upload at least one image.');
        return;
    }
    onUploadAndAnalyze(previews);
  }

  const onDragOver = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const onDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    handleFileChange({ target: { files: e.dataTransfer.files } } as ChangeEvent<HTMLInputElement>);
  }, [files]);


  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200 animate-fade-in-up w-full">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Step 1: Submit Your Writing Sample</h2>
        <p className="text-slate-600 mt-2">Upload up to {MAX_FILES} pages of your handwritten paragraph. Clear, scanned images work best.</p>
      </div>
      
      <div className="space-y-4">
        <label 
          htmlFor="file-upload" 
          onDragOver={onDragOver}
          onDrop={onDrop}
          className="relative block w-full rounded-lg border-2 border-dashed border-slate-300 p-12 text-center hover:border-sky-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-colors cursor-pointer"
        >
          <UploadCloudIcon className="mx-auto h-12 w-12 text-slate-400" />
          <span className="mt-2 block text-sm font-medium text-slate-900">
            Drag & drop files or <span className="text-sky-600">click to browse</span>
          </span>
          <span className="mt-1 block text-xs text-slate-500">PNG, JPG, WEBP up to 10MB</span>
          <input id="file-upload" name="file-upload" type="file" multiple className="sr-only" onChange={handleFileChange} accept={ALLOWED_FILE_TYPES.join(',')} />
        </label>
        
        {previews.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {previews.map((src, index) => (
              <div key={index} className="relative group aspect-w-1 aspect-h-1">
                <img src={src} alt={`Preview ${index + 1}`} className="object-cover rounded-md shadow-sm w-full h-full" />
                <button
                  onClick={() => removeFile(index)}
                  className="absolute top-1 right-1 bg-black bg-opacity-50 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label="Remove file"
                >
                  <XIcon className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {(localError || error) && (
            <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md" role="alert">
                <p className="font-bold">Error</p>
                <p>{localError || error}</p>
            </div>
        )}

        <button
          onClick={handleAnalyzeClick}
          disabled={isLoading || files.length === 0}
          className="w-full flex items-center justify-center px-6 py-3 bg-sky-600 text-white font-semibold rounded-md shadow-sm hover:bg-sky-700 disabled:bg-slate-400 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-all duration-300"
        >
          {isLoading ? (
            <>
              <Spinner />
              <span className="ml-2">{loadingMessage}</span>
            </>
          ) : (
            'Analyze Writing Style'
          )}
        </button>
      </div>
    </div>
  );
};

export default UploadStep;