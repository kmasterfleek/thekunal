export const AboutSection = () => {
  return (
    <section className="py-24 px-6 bg-muted/20 relative">
      {/* Retro grid background */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'linear-gradient(hsl(var(--retro-green)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--retro-green)) 1px, transparent 1px)',
        backgroundSize: '20px 20px'
      }}></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12 bg-background/90 border-2 border-retro-orange p-6 shadow-pixel">
          <h2 className="text-3xl md:text-4xl font-bold text-retro-orange font-pixel uppercase tracking-wider">
            &gt; I CAN'T STOP THINKING._
          </h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Column */}
          <div className="order-2 lg:order-1">
            <div className="bg-background border-4 border-retro-blue p-4 shadow-pixel hover:animate-glitch transition-all duration-100">
              <img 
                src="/lovable-uploads/05a288e4-9f0d-4acc-a8f1-417ab1dbf31d.png" 
                alt="Me snowboarding with fire effects - embodying physical motion, risk, and fire"
                className="w-full h-auto pixelated"
                style={{imageRendering: 'pixelated'}}
              />
              <div className="bg-retro-blue text-background p-2 mt-2 font-pixel text-sm uppercase tracking-wider text-center">
                &gt; PHYSICAL MOTION • RISK • FIRE_
              </div>
            </div>
          </div>
          
          {/* Text Column */}
          <div className="order-1 lg:order-2 space-y-8 text-lg leading-relaxed font-mono">
            <div className="bg-card/80 border-l-4 border-retro-green p-6">
              <p className="text-muted-foreground">
                Even as a kid, I was the one asking "why?" and then actually trying to figure it out. I don't collect facts — I collect meaning.
              </p>
            </div>
            
            <div className="bg-card/80 border-l-4 border-retro-blue p-6">
              <p className="text-muted-foreground">
                My brain is a problem-solving engine. But not the cold kind. It's more like a kitchen in the middle of dinner — loud, creative, full of motion and flavor.
              </p>
            </div>
            
            <div className="bg-card/80 border-l-4 border-retro-purple p-6">
              <p className="text-muted-foreground">
                When people are around me, they tend to think bigger, laugh harder, and see themselves a little clearer. That's not an accident. I believe humans are wildly beautiful and brilliant — we just forget sometimes.
              </p>
            </div>
            
            <div className="text-center bg-background border-2 border-retro-orange p-8 shadow-pixel">
              <p className="text-retro-orange text-xl font-pixel font-bold uppercase tracking-wider animate-blink">
                &gt; So I build spaces, tools, and moments that remind us._
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};