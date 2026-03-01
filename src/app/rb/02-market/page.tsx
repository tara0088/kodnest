import StepPage from '@/components/StepPage';

export default function MarketPage() {
  return (
    <StepPage
      step={2}
      title="Market Research"
      description="Analyze the competitive landscape and target audience"
      content={`Research the resume builder market:

1. Identify direct competitors (Canva, Resume.io, Zety)
2. Analyze their strengths and weaknesses
3. Define your unique value proposition
4. Profile your target users (job seekers, career changers)
5. Estimate market size and growth potential

Document your findings in a market analysis report.`}
    />
  );
}