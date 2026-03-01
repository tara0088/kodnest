'use client';

interface ProofFooterProps {
  currentStep: number;
  totalSteps: number;
  onNext: () => void;
  onPrev: () => void;
  canNavigateNext: boolean;
  canNavigatePrev: boolean;
}

export default function ProofFooter({
  currentStep,
  totalSteps,
  onNext,
  onPrev,
  canNavigateNext,
  canNavigatePrev
}: ProofFooterProps) {
  return (
    <div className="bg-white border-t border-gray-200 px-6 py-4 flex items-center justify-between">
      <button
        onClick={onPrev}
        disabled={!canNavigatePrev}
        className={`px-6 py-2 rounded-md font-medium transition-colors ${
          canNavigatePrev
            ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            : 'bg-gray-50 text-gray-400 cursor-not-allowed'
        }`}
      >
        Previous
      </button>
      
      <div className="text-sm text-gray-500">
        Step {currentStep} of {totalSteps}
      </div>
      
      <button
        onClick={onNext}
        disabled={!canNavigateNext}
        className={`px-6 py-2 rounded-md font-medium transition-colors ${
          canNavigateNext
            ? 'bg-blue-600 text-white hover:bg-blue-700'
            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
        }`}
      >
        {currentStep === totalSteps ? 'Complete Project' : 'Next'}
      </button>
    </div>
  );
}