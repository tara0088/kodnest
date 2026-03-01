import StepPage from '@/components/StepPage';

export default function ArchitecturePage() {
  return (
    <StepPage
      step={3}
      title="System Architecture"
      description="Design the high-level system architecture"
      content={`Define your technical architecture:

1. Choose your tech stack (Next.js, React, Node.js, etc.)
2. Design database schema (user profiles, resumes, templates)
3. Plan API structure and endpoints
4. Consider authentication and authorization
5. Plan for scalability and performance
6. Define deployment strategy

Create architecture diagrams and documentation.`}
    />
  );
}