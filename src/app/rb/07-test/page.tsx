import StepPage from '@/components/StepPage';

export default function TestPage() {
  return (
    <StepPage
      step={7}
      title="Testing and Quality Assurance"
      description="Comprehensive testing and validation"
      content={`Thoroughly test your implementation:

1. Unit testing for individual components
2. Integration testing for API endpoints
3. End-to-end testing of user flows
4. Performance testing and optimization
5. Security testing and vulnerability assessment
6. Cross-browser and device compatibility
7. User acceptance testing with real users
8. Accessibility compliance (WCAG standards)

Document all test results and fixes.`}
    />
  );
}