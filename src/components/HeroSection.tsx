import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
      {/* Retro CRT scan lines effect */}
      <div className="absolute inset-0 bg-scan-lines opacity-10"></div>
      
      {/* Animated 8-bit background elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-16 h-16 bg-retro-orange animate-pixel-bounce" style={{clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'}}></div>
        <div className="absolute bottom-1/4 right-1/4 w-20 h-20 bg-retro-blue animate-pixel-bounce" style={{animationDelay: '1s', clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-retro-purple animate-pixel-bounce" style={{animationDelay: '2s'}}></div>
      </div>
      
      <div className="text-center z-10 max-w-6xl mx-auto px-6 font-pixel">
        <h1 className="text-4xl md:text-6xl font-bold mb-8 text-retro-green leading-tight tracking-wider uppercase">
          &gt; I ask questions, solve problems, and laugh through it all._
        </h1>
        
        <div className="bg-background/80 border-2 border-retro-green p-6 mb-12 shadow-crt">
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-mono">
            I'm here to understand things deeply — people, systems, dinner recipes, snowpack layers — and help others think better, feel more, and maybe smile a little too.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button variant="pixel" size="lg" className="text-lg px-8 py-6">
            [ SEE WHAT I'M BUILDING ]
          </Button>
          <Button variant="pixel-outline" size="lg" className="text-lg px-8 py-6">
            [ TALK TO ME ]
          </Button>
        </div>
      </div>
    </section>
  );
};