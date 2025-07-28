import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-background relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-neon-purple rounded-full blur-[100px] animate-pulse-glow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-pink rounded-full blur-[120px] animate-float"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-neon-blue rounded-full blur-[100px] animate-pulse"></div>
      </div>
      
      <div className="text-center z-10 max-w-6xl mx-auto px-6">
        <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-primary bg-clip-text text-transparent leading-tight">
          I ask questions, solve problems, and laugh through it all.
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed">
          I'm here to understand things deeply — people, systems, dinner recipes, snowpack layers — and help others think better, feel more, and maybe smile a little too.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button variant="neon" size="lg" className="text-lg px-8 py-6">
            See what I'm building
          </Button>
          <Button variant="outline-neon" size="lg" className="text-lg px-8 py-6">
            Talk to me
          </Button>
        </div>
      </div>
    </section>
  );
};