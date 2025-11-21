import { Button } from "@/components/ui/button";
import { ArrowRight, Github, Mail } from "lucide-react";

export const CTA = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-primary opacity-10" />
      
      <div className="container mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="p-12 rounded-3xl bg-card/50 backdrop-blur-sm border-2 border-primary/30 hover:border-primary/50 transition-all duration-500 shadow-glow animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Optimize Your
              <span className="bg-clip-text text-transparent bg-gradient-primary"> Cloud Infrastructure?</span>
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join organizations leveraging AI-powered multi-cloud optimization for cost savings and zero-downtime reliability.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button variant="hero" size="lg" className="group">
                Get Started Today
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                Schedule Demo
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Github className="w-4 h-4" />
                <span>Open Source on GitHub</span>
              </div>
              <div className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground" />
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>Enterprise Support Available</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
