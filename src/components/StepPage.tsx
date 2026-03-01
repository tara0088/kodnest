'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import PremiumLayout from '@/components/layout/PremiumLayout';

interface StepPageProps {
  step: number;
  title: string;
  description: string;
  content: string;
}

export default function StepPage({ step, title, description, content }: StepPageProps) {
  const router = useRouter();
  const [artifacts, setArtifacts] = useState<Record<number, string>>({});
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  // Load saved state from localStorage
  useEffect(() => {
    const savedArtifacts = localStorage.getItem('rb_artifacts');
    const savedCompleted = localStorage.getItem('rb_completed_steps');
    
    if (savedArtifacts) {
      setArtifacts(JSON.parse(savedArtifacts));
    }
    if (savedCompleted) {
      setCompletedSteps(JSON.parse(savedCompleted));
    }
  }, []);

  // Save state to localStorage
  const saveState = (newArtifacts: Record<number, string>, newCompleted: number[]) => {
    localStorage.setItem('rb_artifacts', JSON.stringify(newArtifacts));
    localStorage.setItem('rb_completed_steps', JSON.stringify(newCompleted));
    setArtifacts(newArtifacts);
    setCompletedSteps(newCompleted);
  };

  const handleNext = () => {
    if (step < 8) {
      // Mark current step as completed if it has an artifact
      if (artifacts[step] && !completedSteps.includes(step)) {
        const newCompleted = [...completedSteps, step];
        saveState(artifacts, newCompleted);
      }
      router.push(`/rb/${String(step + 1).padStart(2, '0')}-${getStepName(step + 1)}`);
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      router.push(`/rb/${String(step - 1).padStart(2, '0')}-${getStepName(step - 1)}`);
    }
  };

  const getStepName = (stepNum: number) => {
    const stepNames = [
      '', 'problem', 'market', 'architecture', 'hld', 'lld', 'build', 'test', 'ship'
    ];
    return stepNames[stepNum] || '';
  };

  const canNavigateNext = step === 1 || (artifacts[step] !== undefined && completedSteps.includes(step));
  const canNavigatePrev = step > 1;

  return (
    <PremiumLayout
      step={step}
      title={title}
      description={description}
      onNext={handleNext}
      onPrev={handlePrev}
      canNavigateNext={canNavigateNext}
      canNavigatePrev={canNavigatePrev}
    >
      <div className="prose max-w-none">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Instructions</h2>
          <div className="text-gray-700 whitespace-pre-line">
            {content}
          </div>
          
          {!artifacts[step] && (
            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-md">
              <p className="text-yellow-800 font-medium">
               ⚠ Next button is disabled until you upload an artifact in the build panel
              </p>
            </div>
          )}
          
          {artifacts[step] && !completedSteps.includes(step) && (
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
              <p className="text-blue-800 font-medium">
                ✓ Artifact uploaded! Click "It Worked" or "Error" in the build panel to complete this step
              </p>
            </div>
          )}
          
          {completedSteps.includes(step) && (
            <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-md">
              <p className="text-green-800 font-medium">
                ✓ Step completed successfully!
              </p>
            </div>
          )}
        </div>
      </div>
    </PremiumLayout>
  );
}