import React, { useState } from 'react';
import { CertificateBase } from '../types/certificates';
import { FillWithAIModal } from './FillWithAIModal';
import { cssVar } from '../styles/theme';

interface FillWithAIButtonProps {
  certificateType: string;
  certificateData: CertificateBase;
  onFieldUpdate: (updates: Record<string, any>) => void;
  currentSection?: string;
}

export const FillWithAIButton: React.FC<FillWithAIButtonProps> = ({
  certificateType,
  certificateData,
  onFieldUpdate,
  currentSection
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className="fill-with-ai-btn"
        style={{
          padding: '10px 20px',
          backgroundColor: cssVar.primary,
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          fontSize: '16px',
          fontWeight: '600',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          transition: 'all 0.2s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = cssVar.primaryDark;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = cssVar.primary;
        }}
      >
        <svg 
          width="20" 
          height="20" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2"
        >
          <path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0" />
          <path d="M12.02 21.485a1.996 1.996 0 0 1 -1.433 -.585l-4.244 -4.243a8 8 0 1 1 13.403 -3.651" />
          <path d="M16 22l5 -5" />
          <path d="M21 21.5v-4.5h-4.5" />
        </svg>
        Fill With AI
      </button>

      {isModalOpen && (
        <FillWithAIModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          certificateType={certificateType}
          certificateData={certificateData}
          onFieldUpdate={onFieldUpdate}
          currentSection={currentSection}
        />
      )}
    </>
  );
};