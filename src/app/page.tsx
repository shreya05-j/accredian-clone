import { Navbar } from "./components/Navbar";
import { Hero } from "./sections/Hero";
import { Features } from "./sections/Features";
import { HowItWorks } from "./sections/HowItWorks";
import { Testimonials } from "./sections/Testimonials";
import { CTA } from "./sections/CTA";
import { LeadForm } from "./sections/LeadForm";
import { Footer } from "./sections/Footer";

export default function Page() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex flex-col font-sans antialiased selection:bg-indigo-500 selection:text-white">
      {/* Sticky Top Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <Hero />
        <Features />
        <HowItWorks />
        <Testimonials />
        <CTA />
        <LeadForm />
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
}
