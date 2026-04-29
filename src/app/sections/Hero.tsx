import { ArrowRight, Play, CheckCircle, BarChart2, Activity, Shield } from "lucide-react";
import { Button } from "../components/Button";
import { HERO_CONTENT } from "../constants/content";

export const Hero = () => {
  const handleScrollTo = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      const navHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Background abstract elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1500px] h-[800px] bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.08),transparent_60%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.05),transparent_60%)]" />
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-indigo-200/20 blur-3xl dark:bg-indigo-900/10 animate-pulse duration-[8s]" />
        <div className="absolute top-[10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-purple-200/20 blur-3xl dark:bg-purple-900/10 animate-pulse duration-[10s]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column - Content */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm rounded-full mb-6">
            <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-ping" />
            <span className="flex h-2 w-2 rounded-full bg-indigo-500 absolute" />
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 ml-2">
              {HERO_CONTENT.badge}
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
            Orchestrate Enterprise Operations with{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-500 bg-clip-text text-transparent">
              Autonomous AI
            </span>
          </h1>

          {/* Subheading */}
          <p className="mt-6 text-xl text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
            {HERO_CONTENT.subtitle}
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Button
              variant="secondary"
              size="lg"
              className="group shadow-lg shadow-indigo-500/20"
              onClick={(e: any) => handleScrollTo(e, "#lead-form")}
            >
              {HERO_CONTENT.ctaPrimary}
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="bg-white dark:bg-slate-900"
              onClick={(e: any) => handleScrollTo(e, "#how-it-works")}
            >
              <Play className="mr-2 h-4 w-4 text-indigo-600 dark:text-indigo-400 fill-indigo-600 dark:fill-indigo-400" />
              {HERO_CONTENT.ctaSecondary}
            </Button>
          </div>

          {/* Trust markers */}
          <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 pt-8 border-t border-slate-200 dark:border-slate-800 w-full">
            <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400 font-medium">
              <CheckCircle size={16} className="text-indigo-600 dark:text-indigo-400" />
              <span>SOC2 Type II Certified</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400 font-medium">
              <CheckCircle size={16} className="text-indigo-600 dark:text-indigo-400" />
              <span>99.99% SLA Guarantee</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-400 font-medium">
              <CheckCircle size={16} className="text-indigo-600 dark:text-indigo-400" />
              <span>Zero-Trust Architecture</span>
            </div>
          </div>
        </div>

        {/* Right Column - Premium UI Mockup */}
        <div className="lg:col-span-6 mt-12 lg:mt-0 relative">
          <div className="relative mx-auto max-w-[550px] lg:max-w-none">
            {/* Main Mockup Card */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/70 dark:border-slate-800 shadow-2xl shadow-slate-200/80 dark:shadow-none p-6 relative z-10 backdrop-blur-sm">
              {/* Mockup Header */}
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-6">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-slate-200 dark:bg-slate-800" />
                  <div className="w-3 h-3 rounded-full bg-slate-200 dark:bg-slate-800" />
                  <div className="w-3 h-3 rounded-full bg-slate-200 dark:bg-slate-800" />
                  <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 ml-4 font-mono">
                    accredian-core_v3.0.0
                  </span>
                </div>
                <div className="flex items-center space-x-1.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 px-2.5 py-1 rounded-md text-xs font-semibold">
                  <Activity size={14} className="animate-pulse" />
                  <span>SYSTEM OPERATIONAL</span>
                </div>
              </div>

              {/* Grid Content */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-medium text-slate-400 dark:text-slate-500 block mb-1">
                      ORCHESTRATION RATE
                    </span>
                    <span className="text-2xl font-bold text-slate-900 dark:text-white font-mono">
                      84,129<span className="text-sm font-sans text-slate-400 ml-1">/min</span>
                    </span>
                  </div>
                  <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg text-indigo-600 dark:text-indigo-400">
                    <BarChart2 size={20} />
                  </div>
                </div>

                <div className="border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-medium text-slate-400 dark:text-slate-500 block mb-1">
                      AUTOMATION LEVEL
                    </span>
                    <span className="text-2xl font-bold text-emerald-500 font-mono">
                      94.8%
                    </span>
                  </div>
                  <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg text-emerald-500">
                    <Shield size={20} />
                  </div>
                </div>
              </div>

              {/* Chart Visualization */}
              <div className="border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    AUTONOMOUS PIPELINE LOAD
                  </span>
                  <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400">
                    LIVE UPDATE
                  </span>
                </div>
                <div className="h-28 flex items-end gap-1.5 px-2">
                  {[35, 45, 30, 55, 70, 65, 80, 50, 60, 45, 55, 75, 90, 85, 95, 70].map((h, i) => (
                    <div
                      key={i}
                      style={{ height: `${h}%` }}
                      className={`w-full rounded-t-sm transition-all duration-1000 bg-indigo-200 dark:bg-indigo-900/50 ${
                        i === 14 ? 'bg-indigo-600 dark:bg-indigo-500 animate-pulse' : ''
                      } ${i > 11 ? 'bg-indigo-500 dark:bg-indigo-600' : ''}`}
                    />
                  ))}
                </div>
              </div>

              {/* Live Activity Feed */}
              <div className="space-y-3 font-mono text-xs text-slate-500 dark:text-slate-400 bg-slate-900 rounded-xl p-4 border border-slate-800 shadow-inner">
                <div className="flex items-center text-emerald-400">
                  <span className="text-slate-600 mr-2">14:02:22</span>
                  <span className="text-emerald-500 font-bold mr-2">✓</span>
                  <span>[SAP-Sync] 1,480 orders synchronized. Integrity: 100%</span>
                </div>
                <div className="flex items-center text-indigo-400">
                  <span className="text-slate-600 mr-2">14:02:23</span>
                  <span className="text-indigo-400 font-bold mr-2">ℹ</span>
                  <span>[Workflow-Agent] Optimizing route 88C - latency reduced 14ms</span>
                </div>
                <div className="flex items-center text-amber-400">
                  <span className="text-slate-600 mr-2">14:02:25</span>
                  <span className="text-amber-500 font-bold mr-2">⚠</span>
                  <span>[AWS-Orchestrator] Capacity alert - spinning up node_7A</span>
                </div>
                <div className="flex items-center text-indigo-400">
                  <span className="text-slate-600 mr-2">14:02:26</span>
                  <span className="text-indigo-400 font-bold mr-2">ℹ</span>
                  <span>[AI-Core] Executing predictive re-allocation. Status: Active</span>
                </div>
              </div>
            </div>

            {/* Floating Decorative Elements */}
            <div className="absolute -top-6 -right-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl p-4 shadow-xl z-20 flex items-center space-x-3 max-w-[180px]">
              <div className="bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 p-2 rounded-lg flex-shrink-0">
                <Activity size={18} />
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400">EFFICIENCY</div>
                <div className="text-base font-bold text-slate-800 dark:text-white">+42.5%</div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl p-4 shadow-xl z-20 flex items-center space-x-3 max-w-[200px]">
              <div className="bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 p-2 rounded-lg flex-shrink-0">
                <BarChart2 size={18} />
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400">MONTHLY ROI</div>
                <div className="text-base font-bold text-slate-800 dark:text-white">$142,500</div>
              </div>
            </div>

            {/* Background glowing rings */}
            <div className="absolute inset-0 border-2 border-indigo-500/20 rounded-2xl -m-4 z-0 scale-95 opacity-50 border-dashed animate-[spin_60s_linear_infinite]" />
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-purple-500/10 rounded-2xl -z-10 blur-xl scale-105" />
          </div>
        </div>
      </div>
    </section>
  );
};
