import { Button } from "@/components/ui/button";
import { ArrowRight, Globe, Heart } from "lucide-react";

interface HeroSectionProps {
  onGetStarted: () => void;
}

export const HeroSection = ({ onGetStarted }: HeroSectionProps) => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-white/20 animate-pulse"></div>
        <div className="absolute bottom-32 right-16 w-24 h-24 rounded-full bg-white/15 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 right-1/4 w-16 h-16 rounded-full bg-white/20 animate-pulse delay-500"></div>
      </div>
      
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Globe className="w-8 h-8 text-white/90 animate-pulse" />
          <Heart className="w-6 h-6 text-white/80" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Understand the planet 
          <span className="block text-white/90">in minutes</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Short, plain-English explainers and actions you can take today to help our environment
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            variant="secondary"
            onClick={onGetStarted}
            className="group text-lg px-8 py-4 bg-white/95 hover:bg-white text-primary hover:scale-105 transition-all duration-300 shadow-strong"
          >
            Show me 3 actions
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          
          <Button 
            size="lg" 
            variant="outline"
            className="text-lg px-8 py-4 border-white/30 text-white hover:bg-white/10 hover:scale-105 transition-all duration-300"
          >
            Teach me in 2 minutes
          </Button>
        </div>
        
        <div className="mt-12 flex items-center justify-center gap-8 text-white/70 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-success"></div>
            <span>3-5 min read</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-secondary"></div>
            <span>Science-backed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-accent/70"></div>
            <span>Action-focused</span>
          </div>
        </div>
      </div>
    </section>
  );
};