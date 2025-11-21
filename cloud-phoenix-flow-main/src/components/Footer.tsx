import { Cloud } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-border bg-secondary/30">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
              <Cloud className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h3 className="font-bold text-xl">PolyCloud</h3>
              <p className="text-xs text-muted-foreground">Multi-Cloud Optimizer</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#architecture" className="hover:text-primary transition-colors">Architecture</a>
            <a href="#technology" className="hover:text-primary transition-colors">Technology</a>
            <a href="#docs" className="hover:text-primary transition-colors">Documentation</a>
          </div>

          <div className="text-sm text-muted-foreground">
            © 2025 PolyCloud. Capstone Project.
          </div>
        </div>
      </div>
    </footer>
  );
};
