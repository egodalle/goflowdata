import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { offers, offerNote } from '@/lib/offers';

interface PackagesProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  compact?: boolean;
  className?: string;
}

export const Packages = ({
  eyebrow = 'Packages',
  title = 'Simple packages, clear prices',
  description = 'Start with a free health check. If there’s a fit, you get a fixed-price proposal — no open-ended hourly billing.',
  compact = false,
  className = 'gf-section bg-background',
}: PackagesProps) => (
  <section id="packages" className={className}>
    <div className="gf-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto mb-12 max-w-2xl text-center"
      >
        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-gf-teal">{eyebrow}</p>
        <h2 className="mb-4 text-3xl font-semibold tracking-tight text-foreground text-balance md:text-5xl">{title}</h2>
        <p className="text-muted-foreground">{description}</p>
      </motion.div>

      <div className="grid gap-5 md:grid-cols-3">
        {offers.map((offer, index) => (
          <motion.article
            key={offer.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
            className={`relative flex flex-col rounded-3xl border p-7 ${
              offer.highlight
                ? 'border-gf-teal/60 bg-gf-navy text-white shadow-[0_20px_60px_rgba(20,184,166,0.18)]'
                : 'border-border bg-card text-foreground'
            }`}
          >
            {offer.highlight && (
              <span className="absolute -top-3 left-7 rounded-full gf-gradient-bg px-3 py-1 text-xs font-semibold text-slate-950">
                Most popular
              </span>
            )}
            <h3 className="mb-2 text-xl font-semibold tracking-tight">{offer.name}</h3>
            <p className={`mb-5 text-sm ${offer.highlight ? 'text-white/70' : 'text-muted-foreground'}`}>{offer.summary}</p>
            <div className="mb-6 flex items-baseline gap-2">
              <span className="text-3xl font-semibold tracking-tight">{offer.price}</span>
              <span className={`text-sm ${offer.highlight ? 'text-white/60' : 'text-muted-foreground'}`}>{offer.priceNote}</span>
            </div>
            {!compact && (
              <ul className="mb-7 space-y-3">
                {offer.features.map((feature) => (
                  <li key={feature} className={`flex gap-2 text-sm ${offer.highlight ? 'text-white/85' : 'text-foreground/80'}`}>
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gf-teal" />
                    {feature}
                  </li>
                ))}
              </ul>
            )}
            <Button variant={offer.highlight ? 'hero' : 'outline'} className="mt-auto rounded-full" asChild>
              <Link to={offer.href}>{offer.cta}</Link>
            </Button>
          </motion.article>
        ))}
      </div>

      <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-muted-foreground">{offerNote}</p>
    </div>
  </section>
);
