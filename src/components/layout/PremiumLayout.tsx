'use client';

import { useState } from 'react';
import TopBar from './TopBar';
import ContextHeader from './ContextHeader';
import Workspace from './Workspace';
import BuildPanel from './BuildPanel';
import ProofFooter from './ProofFooter';

interface PremiumLayoutProps {
  children: React.ReactNode;
  step: number;
  title: string;
  description: string;
  onNext: () => void;
  onPrev: () => void;
  canNavigateNext: boolean;
  canNavigatePrev: boolean;
}

export default function PremiumLayout({
  children,
  step,
  title,
  description,
  onNext,
  onPrev,
  canNavigateNext,
  canNavigatePrev
}: PremiumLayoutProps) {
  const [artifact, setArtifact] = useState<string | null>(null);

  const handleArtifactUpload = (artifactUrl: string) => {
    setArtifact(artifactUrl);
  };

  const getStatus = () => {
    if (step === 8) return 'completed';
    if (step > 1) return 'in-progress';
    return 'not-started';
  };

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar
        projectName="AI Resume Builder"
        currentStep={step}
        totalSteps={8}
        status={getStatus()}
      />
      
      <ContextHeader
        title={title}
        description={description}
        step={step}
      />
      
      <div className="flex flex-1 overflow-hidden">
        <Workspace>
          {children}
        </Workspace>
        
        <BuildPanel
          step={step}
          onArtifactUpload={handleArtifactUpload}
          artifact={artifact}
        />
      </div>
      
      <ProofFooter
        currentStep={step}
        totalSteps={8}
        onNext={onNext}
        onPrev={onPrev}
        canNavigateNext={canNavigateNext}
        canNavigatePrev={canNavigatePrev}
      />
    </div>
  );
}