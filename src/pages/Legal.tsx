import { Layout } from '@/components/Layout';
import { CONTACT_EMAIL } from '@/lib/offers';

const LegalPage = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <Layout>
    <section className="bg-background px-4 pb-20 pt-36 md:px-6">
      <div className="gf-container max-w-3xl">
        <h1 className="mb-2 text-4xl font-semibold tracking-tight text-foreground">{title}</h1>
        <p className="mb-10 text-sm text-muted-foreground">Last updated: November 30, 2026</p>
        <div className="space-y-6 leading-relaxed text-foreground/85 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground">
          {children}
        </div>
      </div>
    </section>
  </Layout>
);

export const Privacy = () => (
  <LegalPage title="Privacy Policy">
    <p>This policy explains how GoFlow Data (“we”) handles information you share through goflowdata.com.</p>
    <h2>What we collect</h2>
    <p>When you use the contact form or email us, we receive the details you provide: your name, email address, company and message. Our hosting provider may also record standard technical logs (such as IP address and browser type) to keep the site running and secure.</p>
    <h2>How we use it</h2>
    <p>We use your details only to reply to you, prepare proposals you ask for, and deliver services you engage us for. We do not sell your information or share it for advertising.</p>
    <h2>Service providers</h2>
    <p>We use third-party services to host this website and to deliver contact-form messages to our inbox. They process data on our behalf only to provide those services.</p>
    <h2>How long we keep it</h2>
    <p>We keep correspondence for as long as needed to respond and to maintain business records, then delete it.</p>
    <h2>Your choices</h2>
    <p>You can ask us to access, correct or delete your information, or to stop contacting you, at any time by emailing <a className="text-gf-teal hover:underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
  </LegalPage>
);

export const Terms = () => (
  <LegalPage title="Terms of Service">
    <p>By using goflowdata.com you agree to these terms.</p>
    <h2>Website content</h2>
    <p>Content on this site is for general information only. Case studies are generalized examples; details are changed or omitted to protect client confidentiality. Prices shown are starting prices; the final scope and price of any engagement are set out in a written proposal.</p>
    <h2>Engagements</h2>
    <p>Paid work is governed by the proposal or agreement we sign with you, which takes precedence over anything on this website.</p>
    <h2>Free health check</h2>
    <p>The free data health check is offered without obligation. Recommendations are based on the information you share and are provided as-is.</p>
    <h2>Intellectual property</h2>
    <p>The site’s text, design and graphics belong to GoFlow Data unless stated otherwise. Third-party names and logos belong to their owners and are used only to describe the tools we work with.</p>
    <h2>Contact</h2>
    <p>Questions about these terms: <a className="text-gf-teal hover:underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
  </LegalPage>
);
