const technologies = [
  { category: "Frontend", items: ["Next.js", "Tailwind CSS", "Recharts", "TypeScript"] },
  { category: "Backend", items: ["Node.js", "Go", "Python", "gRPC"] },
  { category: "AI/ML", items: ["Prophet", "LSTM", "TensorFlow", "Scikit-learn"] },
  { category: "Cloud/DevOps", items: ["Kubernetes", "Terraform", "Velero", "Docker"] },
  { category: "Monitoring", items: ["Prometheus", "Grafana", "Kafka", "Redis"] },
  { category: "Cloud Providers", items: ["AWS", "Google Cloud", "Microsoft Azure"] },
];

export const TechStack = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Powered by
            <span className="bg-clip-text text-transparent bg-gradient-primary"> Cutting-Edge Tech</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Built with industry-leading technologies for maximum performance and reliability
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-500 hover:shadow-card animate-fade-in-up group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h3 className="text-lg font-semibold mb-4 text-primary group-hover:scale-105 transition-transform">
                {tech.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {tech.items.map((item, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 text-sm rounded-full bg-secondary border border-border hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Cloud Provider Logos Section */}
        <div className="mt-20 pt-12 border-t border-border">
          <p className="text-center text-muted-foreground mb-8">Seamlessly integrates with</p>
          <div className="flex flex-wrap justify-center items-center gap-12">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-aws/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-2xl font-bold text-aws">AWS</span>
              </div>
              <span className="font-semibold text-muted-foreground group-hover:text-aws transition-colors">Amazon Web Services</span>
            </div>
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-gcp/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-2xl font-bold text-gcp">GCP</span>
              </div>
              <span className="font-semibold text-muted-foreground group-hover:text-gcp transition-colors">Google Cloud Platform</span>
            </div>
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-azure/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <span className="text-2xl font-bold text-azure">Azure</span>
              </div>
              <span className="font-semibold text-muted-foreground group-hover:text-azure transition-colors">Microsoft Azure</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
