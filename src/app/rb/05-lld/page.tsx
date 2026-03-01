import StepPage from '@/components/StepPage';

export default function LLDPage() {
  return (
    <StepPage
      step={5}
      title="Low-Level Design"
      description="Specify detailed implementation design"
      content={`Create detailed technical specifications:

1. Database table schemas with relationships
2. API endpoint specifications (REST/GraphQL)
3. Component breakdown and responsibilities
4. State management strategy
5. UI component hierarchy
6. Error handling implementation details
7. Testing strategy and coverage targets

This serves as your implementation blueprint.`}
    />
  );
}