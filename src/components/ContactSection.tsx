import { Button } from "@/components/ui/button";

export const ContactSection = () => {
  return (
    <section className="py-24 px-6 bg-background relative overflow-hidden">
      {/* Retro terminal border effect */}
      <div className="absolute inset-4 border-2 border-retro-green opacity-20"></div>
      <div className="absolute inset-8 border border-retro-green opacity-10"></div>
      
      <div className="max-w-4xl mx-auto text-center z-10 relative">
        <div className="bg-background border-2 border-retro-red p-8 mb-8 shadow-crt">
          <h2 className="text-3xl md:text-4xl font-bold text-retro-red font-pixel uppercase tracking-wider mb-6">
            &gt; LET'S CONNECT_
          </h2>
          
          <div className="space-y-4 font-mono text-left">
            <p className="text-lg text-muted-foreground">
              &gt; Got a question you can't shake?
            </p>
            <p className="text-lg text-muted-foreground">
              &gt; A problem you want to solve?
            </p>
            <p className="text-lg text-muted-foreground">
              &gt; A dinner to cook?
            </p>
          </div>
        </div>
        
        <div className="bg-card/90 border-2 border-retro-cyan p-6 mb-12 shadow-pixel">
          <p className="text-lg text-retro-cyan font-pixel font-bold uppercase tracking-wider">
            I'm all in. Reach out — especially if you believe in people too.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          <Button variant="pixel" size="lg" className="text-lg px-8 py-6">
            [ START CONVERSATION ]
          </Button>
          <Button variant="terminal" size="lg" className="text-lg px-8 py-6">
            [ SEE MY SOCIALS ]
          </Button>
        </div>
        
        <div className="bg-background/80 border border-retro-green p-4">
          <p className="text-sm text-retro-green font-mono animate-blink">
            &gt; Built with curiosity, caffeine, and 8-bit magic ✨_
          </p>
        </div>
      </div>
    </section>
  );
};