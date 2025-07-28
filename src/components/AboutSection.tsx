export const AboutSection = () => {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-secondary bg-clip-text text-transparent">
          I can't stop thinking.
        </h2>
        
        <div className="space-y-8 text-lg md:text-xl leading-relaxed text-muted-foreground">
          <p>
            Even as a kid, I was the one asking "why?" and then actually trying to figure it out. I don't collect facts — I collect meaning.
          </p>
          
          <p>
            My brain is a problem-solving engine. But not the cold kind. It's more like a kitchen in the middle of dinner — loud, creative, full of motion and flavor.
          </p>
          
          <p>
            When people are around me, they tend to think bigger, laugh harder, and see themselves a little clearer. That's not an accident. I believe humans are wildly beautiful and brilliant — we just forget sometimes.
          </p>
          
          <p className="text-center text-neon-pink text-2xl font-semibold">
            So I build spaces, tools, and moments that remind us.
          </p>
        </div>
      </div>
    </section>
  );
};