import StepPage from '@/components/StepPage';

export default function ProblemPage() {
  return (
    <StepPage
      step={1}
      title="Problem Statement"
      description="Define the core problem your AI Resume Builder will solve"
      content={`Identify the key pain points in resume creation:

1. Time-consuming manual formatting
2. Difficulty tailoring resumes for different roles
3. Lack of AI-powered content suggestions
4. Inconsistent application tracking

Create a clear problem statement that articulates why this solution is needed.`}
    />
  );
}