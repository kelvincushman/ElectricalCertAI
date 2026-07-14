
import React, { useState, useCallback } from 'react';
import type { CircuitBreaker } from '../types';
import { analyzePhotoForBreakers } from '../services/geminiService';
import { Spinner } from './Spinner';
import { Icon } from './common/Icon';

interface PhotoProcessorProps {
  onAnalysisComplete: (breakers: CircuitBreaker[]) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

export const PhotoProcessor: React.FC<PhotoProcessorProps> = ({ onAnalysisComplete, isLoading, setIsLoading }) => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      onAnalysisComplete([]); // Clear previous results
      setError(null);
    }
  };

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const result = (reader.result as string).split(',')[1];
            resolve(result);
        };
        reader.onerror = error => reject(error);
    });
  };

  const handleAnalyze = useCallback(async () => {
    if (!imageFile) return;

    setIsLoading(true);
    setError(null);

    try {
      const base64Image = await fileToBase64(imageFile);
      const result = await analyzePhotoForBreakers(base64Image);
      onAnalysisComplete(result.breakers);
    } catch (err) {
      console.error(err);
      setError('Failed to analyze the image. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [imageFile, onAnalysisComplete, setIsLoading]);

  return (
    <div className="bg-brand-surface p-6 rounded-lg shadow-lg flex flex-col items-center justify-center space-y-4">
        {!imagePreview ? (
            <div className="w-full text-center">
                <label htmlFor="photo-upload" className="cursor-pointer">
                    <div className="p-8 border-2 border-dashed border-gray-600 rounded-lg hover:bg-gray-700 transition-colors">
                        <Icon icon="upload" className="w-16 h-16 mx-auto mb-4 text-brand-text-dim" />
                        <p className="text-xl font-semibold">Click to upload a photo</p>
                        <p className="text-sm text-brand-text-dim">PNG, JPG, or WEBP</p>
                    </div>
                </label>
                <input id="photo-upload" type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
            </div>
        ) : (
             <div className="w-full space-y-4">
                <img src={imagePreview} alt="Distribution board preview" className="w-full h-auto max-h-[400px] object-contain rounded-lg" />
                 {error && (
                    <div className="text-red-400 p-2 bg-red-900/20 rounded-md text-center">
                        <p>{error}</p>
                    </div>
                )}
                <button 
                    onClick={handleAnalyze} 
                    disabled={isLoading || !imageFile}
                    className="w-full flex items-center justify-center py-3 px-4 bg-brand-primary hover:bg-blue-500 rounded-md transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed"
                >
                    {isLoading ? <Spinner text="Analyzing..." /> : <span className="font-bold">Analyze Photo</span>}
                </button>
             </div>
        )}
    </div>
  );
};