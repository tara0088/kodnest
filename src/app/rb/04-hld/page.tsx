import StepPage from '@/components/StepPage';

export default function HLDPage() {
  return (
    <StepPage
      step={4}
      title="High-Level Design"
      description="Create detailed high-level system design"
      content={`Develop comprehensive HLD documentation:

1. Component architecture diagrams
2. Data flow diagrams
3. User interaction flows
4. Security considerations
5. Performance requirements
6. Error handling strategies
7. Monitoring and logging plans

This will guide your development implementation.`}
    />
  );
}