import { motion } from 'framer-motion';
import { Layout } from '@/components/Layout';
import { Packages } from '@/components/Packages';
import { CTASection } from '@/components/CTASection';
import heroAnalytics from '@/assets/images/hero-analytics.jpg';

const Pricing = () => (
  <Layout>
    <section className="gf-page-hero">
      <div className="absolute inset-0">
        <img src={heroAnalytics} alt="" className="h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gf-navy/75" />
      </div>
      <div className="gf-container relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl">
          <span className="gf-eyebrow mb-6">Pricing</span>
          <h1 className="mb-6 text-4xl font-semibold tracking-tight text-primary-foreground md:text-5xl">Simple packages, clear prices</h1>
          <p className="text-xl leading-relaxed text-primary-foreground/70">
            Fixed prices for defined outcomes. Start free, and only commit once you’ve seen what’s worth fixing.
          </p>
        </motion.div>
      </div>
    </section>
    <Packages eyebrow="Packages" title="Pick where to start" />
    <CTASection
      title="Not sure which fits?"
      description="Book the free health check. You’ll leave with a one-page report and a clear recommendation."
      primaryCTA="Get a free data health check"
      primaryLink="/health-check"
    />
  </Layout>
);

export default Pricing;
