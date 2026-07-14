
import React, { useState, useRef } from 'react';
import { Icon } from './Icon';

interface ImageUploadProps {
  onUpload: (base64: string) => void;
  onRemove: () => void;
  initialImageUrl: string | null;
  label: string;
}

const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const result = reader.result as string;
            resolve(result);
        };
        reader.onerror = error => reject(error);
    });
};

export const ImageUpload: React.FC<ImageUploadProps> = ({ onUpload, onRemove, initialImageUrl, label }) => {
    const [imageUrl, setImageUrl] = useState<string | null>(initialImageUrl);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const base64 = await fileToBase64(file);
            setImageUrl(base64);
            onUpload(base64);
        }
    };

    const handleRemove = () => {
        setImageUrl(null);
        onRemove();
        if(fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const triggerFileInput = () => {
        fileInputRef.current?.click();
    };

    return (
        <div>
            <label className="block text-sm font-medium text-brand-text-dim mb-2">{label}</label>
            <div className="w-full h-40 border-2 border-dashed border-gray-600 rounded-lg flex items-center justify-center relative bg-gray-900/50 hover:bg-gray-900/70 transition-colors">
                {!imageUrl ? (
                    <div className="text-center cursor-pointer p-4" onClick={triggerFileInput}>
                        <Icon icon="upload" className="w-10 h-10 mx-auto mb-2 text-brand-text-dim" />
                        <p className="text-sm font-semibold">Click to upload</p>
                        <p className="text-xs text-brand-text-dim">PNG or JPG</p>
                    </div>
                ) : (
                    <>
                        <img src={imageUrl} alt="Upload preview" className="w-full h-full object-contain rounded-lg p-2" />
                        <button 
                            onClick={handleRemove} 
                            className="absolute top-2 right-2 p-1.5 bg-red-600/80 hover:bg-red-500 rounded-full text-white backdrop-blur-sm"
                            aria-label="Remove image"
                        >
                            <Icon icon="trash" className="w-4 h-4" />
                        </button>
                    </>
                )}
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png, image/jpeg"
                    className="hidden"
                    onChange={handleFileChange}
                />
            </div>
        </div>
    );
};
