import React, { useState } from "react";
import { CheckCircle2, Calendar, ShieldCheck, Clock } from "lucide-react";
import { SectionWrapper } from "../components/SectionWrapper";
import { Card } from "../components/Card";
import { Button } from "../components/Button";

interface FormData {
  name: string;
  email: string;
  company: string;
  role: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  company?: string;
}

export const LeadForm = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    role: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid business email";
    }
    
    if (!formData.company.trim()) {
      newErrors.company = "Company name is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Clear error when user types
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    setIsLoading(true);
    
    try {
      // Prepare for API integration: POST /api/leads
      // const response = await fetch('/api/leads', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData),
      // });
      
      // Simulating network request
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      setIsSuccess(true);
      setFormData({ name: "", email: "", company: "", role: "", message: "" });
    } catch (error) {
      console.error("Submission failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SectionWrapper
      id="lead-form"
      badge="Private Demo"
      title="Request a Technical Consultation"
      subtitle="Speak with an enterprise solutions engineer to explore custom workflows and see Accredian in action."
      bgVariant="subtle"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start max-w-6xl mx-auto">
        {/* Left Column - Benefits & Information */}
        <div className="lg:col-span-5 space-y-8 flex flex-col text-left">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
            What to expect from your consultation:
          </h3>
          
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="bg-indigo-50 dark:bg-indigo-950/50 p-2.5 rounded-xl text-indigo-600 dark:text-indigo-400 mt-1 flex-shrink-0">
                <Calendar size={20} />
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">
                  Tailored Platform Walkthrough
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  A 30-minute deep dive showing how Accredian can automate specific use cases within your current technology stack.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-indigo-50 dark:bg-indigo-950/50 p-2.5 rounded-xl text-indigo-600 dark:text-indigo-400 mt-1 flex-shrink-0">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">
                  Security & Architecture Review
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  Learn about our zero-trust infrastructure, data governance, and compliance certifications (SOC2, GDPR, HIPAA).
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-indigo-50 dark:bg-indigo-950/50 p-2.5 rounded-xl text-indigo-600 dark:text-indigo-400 mt-1 flex-shrink-0">
                <Clock size={20} />
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">
                  Integration Roadmap & Timeline
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                  Receive a preliminary deployment roadmap, from secure gateway connection to full autonomous orchestration.
                </p>
              </div>
            </div>
          </div>

          {/* Social Proof Quote */}
          <div className="border-l-4 border-indigo-500 bg-white dark:bg-slate-900 p-6 rounded-r-2xl shadow-sm border-y border-r border-slate-100 dark:border-slate-800 pt-6">
            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed italic">
              "The technical consultation wasn't a sales pitch—it was an engineering session. They had answers for our SecOps and DBAs immediately."
            </p>
            <div className="mt-4 flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-xs">
                TW
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">Thomas Wright</div>
                <div className="text-[11px] text-slate-500">Principal Architect, DevCore Systems</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Form Card */}
        <div className="lg:col-span-7">
          <Card className="p-8 md:p-10 border-slate-100 dark:border-slate-800 shadow-xl relative overflow-hidden bg-white dark:bg-slate-900">
            {/* Form Background Pattern */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-indigo-500/5 to-purple-500/5 rounded-bl-full -z-10" />

            {isSuccess ? (
              /* Success Message */
              <div className="py-12 flex flex-col items-center text-center animate-[fadeIn_0.5s_ease-out]">
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-6 shadow-sm">
                  <CheckCircle2 size={36} className="stroke-[2.5]" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                  Request Received Successfully
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-base max-w-md leading-relaxed mb-8">
                  Thank you for your interest. A solutions engineer will review your details and reach out within 1 business day to schedule your consultation.
                </p>
                <div className="w-full border-t border-slate-100 dark:border-slate-800 pt-6 flex flex-col items-center">
                  <span className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-3">
                    What happens next?
                  </span>
                  <div className="flex items-center space-x-6 text-sm text-slate-500 dark:text-slate-400">
                    <div className="flex items-center space-x-1.5">
                      <div className="w-5 h-5 rounded-full bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-xs">1</div>
                      <span>Review</span>
                    </div>
                    <div className="h-[1px] w-6 bg-slate-200 dark:bg-slate-800" />
                    <div className="flex items-center space-x-1.5">
                      <div className="w-5 h-5 rounded-full bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-xs">2</div>
                      <span>Contact</span>
                    </div>
                    <div className="h-[1px] w-6 bg-slate-200 dark:bg-slate-800" />
                    <div className="flex items-center space-x-1.5">
                      <div className="w-5 h-5 rounded-full bg-indigo-50 dark:bg-indigo-950 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-xs">3</div>
                      <span>Schedule</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* The Form */
              <form onSubmit={handleSubmit} className="space-y-6 flex flex-col text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name Field */}
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="name" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className={`h-12 px-4 rounded-xl border bg-slate-50/50 focus:bg-white dark:bg-slate-950/50 dark:focus:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 ${
                        errors.name ? "border-red-300 focus:ring-red-500/10 focus:border-red-500 bg-red-50/10" : ""
                      }`}
                    />
                    {errors.name && (
                      <span className="text-xs font-medium text-red-500 mt-1">{errors.name}</span>
                    )}
                  </div>

                  {/* Email Field */}
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Business Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@company.com"
                      className={`h-12 px-4 rounded-xl border bg-slate-50/50 focus:bg-white dark:bg-slate-950/50 dark:focus:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 ${
                        errors.email ? "border-red-300 focus:ring-red-500/10 focus:border-red-500 bg-red-50/10" : ""
                      }`}
                    />
                    {errors.email && (
                      <span className="text-xs font-medium text-red-500 mt-1">{errors.email}</span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Company Field */}
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="company" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Company Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Acme Corporation"
                      className={`h-12 px-4 rounded-xl border bg-slate-50/50 focus:bg-white dark:bg-slate-950/50 dark:focus:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 ${
                        errors.company ? "border-red-300 focus:ring-red-500/10 focus:border-red-500 bg-red-50/10" : ""
                      }`}
                    />
                    {errors.company && (
                      <span className="text-xs font-medium text-red-500 mt-1">{errors.company}</span>
                    )}
                  </div>

                  {/* Role/Title Field */}
                  <div className="flex flex-col space-y-2">
                    <label htmlFor="role" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                      Job Title
                    </label>
                    <select
                      id="role"
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      className="h-12 px-4 rounded-xl border bg-slate-50/50 focus:bg-white dark:bg-slate-950/50 dark:focus:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                    >
                      <option value="" disabled>Select your role</option>
                      <option value="c-level">C-Level Executive (CIO, CTO, COO)</option>
                      <option value="vp">VP or Director</option>
                      <option value="manager">Engineering/Operations Manager</option>
                      <option value="architect">Principal Architect</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                {/* Message Field */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Tell us about your automation goals
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Briefly describe your existing systems (ERP, DBs, APIs) and the workflows you wish to automate..."
                    rows={4}
                    className="p-4 rounded-xl border bg-slate-50/50 focus:bg-white dark:bg-slate-950/50 dark:focus:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 resize-none"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="secondary"
                  size="lg"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-lg shadow-indigo-500/20 mt-2"
                  isLoading={isLoading}
                >
                  Submit Request
                </Button>

                {/* Privacy disclaimer */}
                <p className="text-center text-xs text-slate-400 mt-2 leading-relaxed">
                  By submitting this form, you agree to our privacy policy. We protect your data with bank-grade security and will never sell or share your contact information.
                </p>
              </form>
            )}
          </Card>
        </div>
      </div>
    </SectionWrapper>
  );
};
