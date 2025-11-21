import { Database, Cloud, Cpu, Network, Activity, GitBranch } from "lucide-react";

const architectureNodes = [
  { name: "Web Dashboard", icon: Activity, color: "primary", position: "top" },
  { name: "Cloud Controller", icon: Cpu, color: "accent", position: "middle-left" },
  { name: "AI Engine", icon: GitBranch, color: "aws", position: "middle-right" },
  { name: "Multi-Cloud Monitor", icon: Cloud, color: "gcp", position: "bottom-left" },
  { name: "Migration Orchestrator", icon: Network, color: "azure", position: "bottom-center" },
  { name: "Kubernetes Clusters", icon: Database, color: "primary", position: "bottom-right" },
];

export const Architecture = () => {
  return (
    <section className="py-24 px-6 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Enterprise-Grade
            <span className="bg-clip-text text-transparent bg-gradient-primary"> Architecture</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Built on modern microservices with intelligent orchestration and real-time decision making
          </p>
        </div>

        {/* Architecture Diagram */}
        <div className="relative max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Top Layer - Dashboard */}
            <div className="md:col-span-3 flex justify-center animate-fade-in-up">
              <div className="p-6 rounded-2xl bg-card border-2 border-primary/50 shadow-glow w-full md:w-2/3 hover:scale-105 transition-transform duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Activity className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Web Dashboard</h3>
                    <p className="text-sm text-muted-foreground">Next.js • Real-time Monitoring</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Middle Layer - Controller & AI */}
            <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in-up" style={{ animationDelay: "200ms" }}>
              <div className="p-6 rounded-2xl bg-card border border-accent/50 hover:border-accent hover:shadow-card transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                    <Cpu className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-semibold text-lg">Cloud Controller</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-3">Node.js/Go • gRPC • Kubernetes API</p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs px-2 py-1 rounded-full bg-accent/10 text-accent">Event-Driven</span>
                  <span className="text-xs px-2 py-1 rounded-full bg-accent/10 text-accent">Microservices</span>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-card border border-aws/50 hover:border-aws hover:shadow-card transition-all duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-aws/20 flex items-center justify-center">
                    <GitBranch className="w-6 h-6 text-aws" />
                  </div>
                  <h3 className="font-semibold text-lg">AI Engine</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-3">Python ML • Prophet • LSTM</p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs px-2 py-1 rounded-full bg-aws/10 text-aws">Forecasting</span>
                  <span className="text-xs px-2 py-1 rounded-full bg-aws/10 text-aws">Anomaly Detection</span>
                </div>
              </div>
            </div>

            {/* Bottom Layer - Services */}
            <div className="animate-fade-in-up" style={{ animationDelay: "400ms" }}>
              <div className="p-6 rounded-2xl bg-card border border-gcp/50 hover:border-gcp hover:shadow-card transition-all duration-300 h-full">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gcp/20 flex items-center justify-center">
                    <Cloud className="w-6 h-6 text-gcp" />
                  </div>
                  <h3 className="font-semibold">Multi-Cloud Monitor</h3>
                </div>
                <p className="text-sm text-muted-foreground">Cost & Health Tracking</p>
              </div>
            </div>

            <div className="animate-fade-in-up" style={{ animationDelay: "500ms" }}>
              <div className="p-6 rounded-2xl bg-card border border-azure/50 hover:border-azure hover:shadow-card transition-all duration-300 h-full">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-azure/20 flex items-center justify-center">
                    <Network className="w-6 h-6 text-azure" />
                  </div>
                  <h3 className="font-semibold">Migration Orchestrator</h3>
                </div>
                <p className="text-sm text-muted-foreground">Terraform • Velero</p>
              </div>
            </div>

            <div className="animate-fade-in-up" style={{ animationDelay: "600ms" }}>
              <div className="p-6 rounded-2xl bg-card border border-primary/50 hover:border-primary hover:shadow-card transition-all duration-300 h-full">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                    <Database className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold">Kubernetes Clusters</h3>
                </div>
                <p className="text-sm text-muted-foreground">AWS • GCP • Azure</p>
              </div>
            </div>
          </div>

          {/* Connecting Lines */}
          <div className="absolute inset-0 pointer-events-none">
            <svg className="w-full h-full opacity-30">
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="hsl(var(--primary))" />
                  <stop offset="100%" stopColor="hsl(var(--accent))" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};
