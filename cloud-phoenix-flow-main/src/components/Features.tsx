import { Cloud, TrendingDown, Zap, Shield, BarChart3, RefreshCw } from "lucide-react";

const features = [
  {
    icon: Cloud,
    title: "Multi-Cloud Monitoring",
    description: "Real-time monitoring of compute, storage, and network usage across AWS, GCP, and Azure with unified metrics.",
    gradient: "from-aws/20 to-gcp/20"
  },
  {
    icon: TrendingDown,
    title: "AI Cost Optimization",
    description: "Machine learning algorithms predict pricing trends and automatically migrate workloads to the most cost-efficient provider.",
    gradient: "from-primary/20 to-accent/20"
  },
  {
    icon: Zap,
    title: "Live Auto-Migration",
    description: "Seamless migration of containers, workloads, and storage between cloud providers with zero downtime.",
    gradient: "from-accent/20 to-primary/20"
  },
  {
    icon: Shield,
    title: "Self-Healing Recovery",
    description: "Instant disaster recovery with automatic detection of failures and intelligent workload redistribution.",
    gradient: "from-azure/20 to-primary/20"
  },
  {
    icon: BarChart3,
    title: "Real-Time Dashboard",
    description: "Interactive visualizations showing cost savings, migration history, and predictive analytics in one unified interface.",
    gradient: "from-primary/20 to-aws/20"
  },
  {
    icon: RefreshCw,
    title: "Kubernetes Federation",
    description: "Advanced orchestration with Kubernetes federation and Velero for backup, restore, and seamless cluster management.",
    gradient: "from-gcp/20 to-accent/20"
  }
];

export const Features = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-accent opacity-50" />
      
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Powerful Features for
            <span className="bg-clip-text text-transparent bg-gradient-primary"> Cloud Excellence</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Enterprise-grade capabilities designed to revolutionize your multi-cloud strategy
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-card hover:-translate-y-2 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              
              <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
