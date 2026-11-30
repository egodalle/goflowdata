import { Layout } from '@/components/Layout';
import { Hero } from '@/components/Hero';
import { ServicesSection } from '@/components/ServicesSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { Packages } from '@/components/Packages';
import { TechStackSection } from '@/components/TechStackSection';
import { CTASection } from '@/components/CTASection';

const Index = () => {
  return (
    <Layout>
      <Hero />
      <ServicesSection />
      <Packages compact className="gf-section bg-background pt-0" />
      <ProjectsSection />
      <TechStackSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
