import { Button } from "@/components/ui/button";

export const ContactSection = () => {
  return (
    <section className="py-24 px-6 bg-gradient-background relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-neon-green rounded-full blur-[150px] animate-pulse"></div>
      </div>
      
      <div className="max-w-4xl mx-auto text-center z-10 relative">
        <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-accent bg-clip-text text-transparent">
          Let's Connect
        </h2>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
          Got a question you can't shake? A problem you want to solve? A dinner to cook?
        </p>
        
        <p className="text-lg text-foreground mb-12">
          I'm all in. Reach out — especially if you believe in people too.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button variant="neon" size="lg" className="text-lg px-8 py-6">
            Start a conversation
          </Button>
          <Button variant="ghost-neon" size="lg" className="text-lg px-8 py-6">
            See my socials
          </Button>
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground">
            Built with curiosity, caffeine, and a little bit of technicolor magic ✨
          </p>
        </div>
      </div>
    </section>
  );
};