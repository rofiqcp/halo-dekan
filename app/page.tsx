import { HeroSection } from "@/components/hero-section";
import { ServicesSection } from "@/components/services-section";
import { StatsCounter } from "@/components/stats-counter";
import { WorkflowSteps } from "@/components/workflow-steps";
import { TestimonialSection } from "@/components/testimonial-section";
import { FAQAccordion } from "@/components/faq-accordion";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <StatsCounter />
      <ServicesSection />
      <WorkflowSteps />
      <TestimonialSection />
      <FAQAccordion />
    </div>
  );
}
