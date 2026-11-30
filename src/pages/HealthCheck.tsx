import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ClipboardList, PhoneCall, TrendingUp } from 'lucide-react';
import { Layout } from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { BOOKING_URL } from '@/lib/offers';
import serviceCommerce from '@/assets/images/service-commerce.jpg';

const steps = [
  {
    icon: PhoneCall,
    title: '30-minute call',
    text: 'We walk through your stores, channels, ad accounts and the reports you use today.',
  },
  {
    icon: ClipboardList,
    title: 'One-page report in 48 hours',
    text: 'Where your Shopify, Amazon and ad numbers disagree, and what true profit by channel likely looks like.',
  },
  {
    icon: TrendingUp,
    title: '3 fixes, ranked by impact',
    text: 'The changes worth the most money first — whether or not you work with us.',
  },
];

const fit = [
  'You sell on Shopify plus Amazon, TikTok Shop, Walmart or wholesale',
  'Roughly $1M–$50M in annual revenue',
  'No in-house data engineer (or one who is stretched thin)',
  'Reporting lives in spreadsheets that take days to update',
];

const faqs = [
  {
    q: 'Is it really free?',
    a: 'Yes. There is no cost and no obligation. You keep the report either way.',
  },
  {
    q: 'What do I need to prepare?',
    a: 'Nothing. It helps to know which sales channels and ad platforms you use. Read-only access to reports is optional and never required.',
  },
  {
    q: 'What happens after the call?',
    a: 'If there is a clear fit, you get a fixed-price proposal — usually the Profit Dashboard in 14 Days. If not, you keep the report and the recommendations.',
  },
  {
    q: 'Who will I talk to?',
    a: 'Ed Godalle, the data engineer who would build your solution — not a salesperson.',
  },
];

const HealthCheck = () => {
  const primaryHref = BOOKING_URL || '/contact?topic=health-check';
  const isExternal = Boolean(BOOKING_URL);

  const PrimaryButton = ({ label }: { label: string }) =>
    isExternal ? (
      <Button variant="hero" size="lg" asChild>
        <a href={primaryHref} target="_blank" rel="noopener noreferrer">
          {label} <ArrowRight className="h-5 w-5" />
        </a>
      </Button>
    ) : (
      <Button variant="hero" size="lg" asChild>
        <Link to={primaryHref}>
          {label} <ArrowRight className="h-5 w-5" />
        </Link>
      </Button>
    );

  return (
    <Layout>
      <section className="gf-page-hero">
        <div className="absolute inset-0">
          <img src={serviceCommerce} alt="" className="h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gf-navy/75" />
          <div className="absolute right-10 top-10 h-72 w-72 rounded-full bg-gf-teal/40 blur-[110px]" />
        </div>
        <div className="gf-container relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl">
            <span className="gf-eyebrow mb-6">Free E-commerce Data Health Check</span>
            <h1 className="mb-6 text-4xl font-semibold tracking-tight text-primary-foreground text-balance md:text-5xl">
              Find out where your e-commerce numbers break — free.
            </h1>
            <p className="mb-9 text-xl leading-relaxed text-primary-foreground/70">
              A 30-minute call and a one-page report: where your Shopify, Amazon and ad data disagree, what true profit by channel likely looks like, and the 3 fixes worth the most money.
            </p>
            <PrimaryButton label="Book my free health check" />
            <p className="mt-5 text-sm text-white/45">No cost · No obligation · Report within 48 hours</p>
          </motion.div>
        </div>
      </section>

      <section className="gf-section bg-background">
        <div className="gf-container">
          <h2 className="mb-10 text-center text-3xl font-semibold tracking-tight text-foreground md:text-4xl">What you get</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }) => (
              <div key={title} className="gf-card p-7">
                <div className="mb-5 inline-flex rounded-2xl bg-gf-teal/10 p-3 text-gf-teal">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gf-section bg-secondary/40">
        <div className="gf-container grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">Who it’s for</h2>
            <ul className="space-y-4">
              {fit.map((item) => (
                <li key={item} className="flex gap-3 text-foreground/85">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gf-teal" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-6 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">Questions</h2>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map(({ q, a }) => (
                <AccordionItem key={q} value={q}>
                  <AccordionTrigger className="text-left">{q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-20 md:px-6">
        <div className="gf-container text-center">
          <h2 className="mb-4 text-3xl font-semibold tracking-tight text-foreground md:text-4xl">Ready to see your real numbers?</h2>
          <p className="mx-auto mb-8 max-w-xl text-muted-foreground">
            The usual next step after the check is the{' '}
            <Link to="/pricing" className="font-medium text-gf-teal hover:underline">Profit Dashboard in 14 Days</Link>.
          </p>
          <PrimaryButton label="Book my free health check" />
        </div>
      </section>
    </Layout>
  );
};

export default HealthCheck;
