export const IkigaiSection = () => {
  const ikigaiItems = [
    {
      title: "What I can't stop doing:",
      content: "Solving problems. Asking better questions. Figuring out how stuff really works.",
      gradient: "bg-gradient-primary",
      glowClass: "shadow-glow-primary"
    },
    {
      title: "What I bring to people:",
      content: "I push their thinking. I make them laugh. I leave them more alive than I found them.",
      gradient: "bg-gradient-secondary",
      glowClass: "shadow-glow-secondary"
    },
    {
      title: "What I believe deep down:",
      content: "That humans are amazing — even the messy parts. Especially the messy parts.",
      gradient: "bg-gradient-accent",
      glowClass: "shadow-glow-accent"
    },
    {
      title: "What lights me up:",
      content: "Physical motion. Cooking without a recipe. Flow. Risk. Fire.",
      gradient: "bg-gradient-primary",
      glowClass: "shadow-glow-primary"
    }
  ];

  return (
    <section className="py-24 px-6 bg-muted/10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center bg-gradient-accent bg-clip-text text-transparent">
          What Moves Me
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ikigaiItems.map((item, index) => (
            <div 
              key={index}
              className={`p-8 rounded-2xl border border-border/50 backdrop-blur-sm hover:${item.glowClass} transition-all duration-500 hover:scale-105 bg-card/50`}
            >
              <h3 className={`text-xl font-semibold mb-4 ${item.gradient} bg-clip-text text-transparent`}>
                {item.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {item.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};