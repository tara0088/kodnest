import StepPage from '@/components/StepPage';

export default function BuildPage() {
  return (
    <StepPage
      step={6}
      title="Build Implementation"
      description="Implement the core features and functionality"
      content={`Start building your AI Resume Builder:

1. Set up project structure and dependencies
2. Implement user authentication system
3. Build resume creation and editing interface
4. Develop template management system
5. Integrate AI-powered content suggestions
6. Implement file export functionality (PDF, Word)
7. Add user profile management
8. Create dashboard and analytics

Focus on building a functional MVP.`}
    />
  );
}