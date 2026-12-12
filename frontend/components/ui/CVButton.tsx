'use client';

import { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { downloadCV } from '@/lib/cv';

interface CVButtonProps {
  className?: string;
  label?: string;
}

export default function CVButton({ className = '', label = 'Download CV' }: CVButtonProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleClick = async () => {
    try {
      setHasError(false);
      setIsGenerating(true);
      await downloadCV();
    } catch (error) {
      console.error('CV generation failed:', error);
      setHasError(true);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isGenerating}
      className={className}
      aria-label="Download CV as PDF"
    >
      {isGenerating ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
      {isGenerating ? 'Generating CV...' : hasError ? 'Try again' : label}
    </button>
  );
}
