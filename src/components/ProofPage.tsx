'use client';

import { useState, useEffect } from 'react';
import TopBar from '@/components/layout/TopBar';
import ContextHeader from '@/components/layout/ContextHeader';

interface ProofPageProps {
  step: number;
  title: string;
  description: string;
  status: 'not-started' | 'in-progress' | 'completed';
}

export default function ProofPage({ step, title, description, status }: ProofPageProps) {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [lovableLink, setLovableLink] = useState('');
  const [githubLink, setGithubLink] = useState('');
  const [deployLink, setDeployLink] = useState('');
  const [artifacts, setArtifacts] = useState<Record<number, string>>({});

  // Load saved state from localStorage
  useEffect(() => {
    const savedCompleted = localStorage.getItem('rb_completed_steps');
    const savedArtifacts = localStorage.getItem('rb_artifacts');
    
    if (savedCompleted) {
      setCompletedSteps(JSON.parse(savedCompleted));
    }
    if (savedArtifacts) {
      setArtifacts(JSON.parse(savedArtifacts));
    }
  }, []);

  const getStepStatus = (stepNum: number) => {
    if (completedSteps.includes(stepNum)) return 'completed';
    if (artifacts[stepNum]) return 'in-progress';
    return 'not-started';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return '✓';
      case 'in-progress': return '●';
      default: return '○';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600';
      case 'in-progress': return 'text-yellow-600';
      default: return 'text-gray-400';
    }
  };

  const stepNames = [
    'Problem Statement',
    'Market Research', 
    'System Architecture',
    'High-Level Design',
    'Low-Level Design',
    'Build Implementation',
    'Testing',
    'Deployment & Launch'
  ];

  const handleCopySubmission = () => {
    const submissionData = {
      projectName: 'AI Resume Builder',
      stepsCompleted: completedSteps.length,
      totalSteps: 8,
      lovableLink,
      githubLink,
      deployLink,
      completedSteps: completedSteps,
      timestamp: new Date().toISOString()
    };

    const submissionText = `Project 3: AI Resume Builder - Build Track Submission

Steps Completed: ${completedSteps.length}/8
Completed Steps: ${completedSteps.map(step => stepNames[step-1]).join(', ')}

Links:
- Lovable: ${lovableLink || 'Not provided'}
- GitHub: ${githubLink || 'Not provided'}
- Deploy: ${deployLink || 'Not provided'}

Submission Date: ${new Date().toLocaleString()}`;

    navigator.clipboard.writeText(submissionText);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar
        projectName="AI Resume Builder"
        currentStep={8}
        totalSteps={8}
        status={status}
      />
      
      <ContextHeader
        title={title}
        description={description}
        step={step}
      />
      
      <div className="flex-1 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Project Completion Status</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {stepNames.map((stepName, index) => {
                const stepNum = index + 1;
                const stepStatus = getStepStatus(stepNum);
                return (
                  <div 
                    key={stepNum}
                    className="flex items-center p-4 border border-gray-200 rounded-lg"
                  >
                    <span className={`text-xl mr-3 ${getStatusColor(stepStatus)}`}>
                      {getStatusIcon(stepStatus)}
                    </span>
                    <div>
                      <div className="font-medium text-gray-900">Step {stepNum}</div>
                      <div className="text-sm text-gray-600">{stepName}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-800 mb-2">
                  {completedSteps.length}/8
                </div>
                <div className="text-blue-700 font-medium">Steps Completed</div>
                <div className="text-sm text-blue-600 mt-1">
                  {Math.round((completedSteps.length / 8) * 100)}% Complete
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Final Submission</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Lovable Project Link
                </label>
                <input
                  type="url"
                  value={lovableLink}
                  onChange={(e) => setLovableLink(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="https://lovable.dev/your-project"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  GitHub Repository Link
                </label>
                <input
                  type="url"
                  value={githubLink}
                  onChange={(e) => setGithubLink(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="https://github.com/yourusername/your-repo"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Deployed Application Link
                </label>
                <input
                  type="url"
                  value={deployLink}
                  onChange={(e) => setDeployLink(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="https://your-app.vercel.app"
                />
              </div>
              
              <button
                onClick={handleCopySubmission}
                className="w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 transition-colors font-medium"
              >
                Copy Final Submission
              </button>
              
              <div className="text-center text-sm text-gray-500">
                Copy the submission text and paste it in your project submission form
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}