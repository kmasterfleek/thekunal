export const IkigaiSection = () => {
  const ikigaiItems = [
    {
      title: "> WHAT I CAN'T STOP DOING:",
      content: "Solving problems. Asking better questions. Figuring out how stuff really works.",
      color: "retro-green",
      borderColor: "border-retro-green"
    },
    {
      title: "> WHAT I BRING TO PEOPLE:",
      content: "I push their thinking. I make them laugh. I leave them more alive than I found them.",
      color: "retro-blue",
      borderColor: "border-retro-blue"
    },
    {
      title: "> WHAT I BELIEVE DEEP DOWN:",
      content: "That humans are amazing — even the messy parts. Especially the messy parts.",
      color: "retro-purple",
      borderColor: "border-retro-purple"
    },
    {
      title: "> WHAT LIGHTS ME UP:",
      content: "Physical motion. Cooking without a recipe. Flow. Risk. Fire.",
      color: "retro-orange",
      borderColor: "border-retro-orange"
    }
  ];

  return (
    <section className="py-24 px-6 bg-background relative overflow-hidden">
      {/* ASCII art background pattern */}
      <div className="absolute inset-0 opacity-5 font-mono text-xs leading-none">
        <div className="grid grid-cols-20 gap-1 h-full">
          {Array.from({length: 400}).map((_, i) => (
            <span key={i} className="text-retro-green">
              {Math.random() > 0.5 ? '█' : Math.random() > 0.5 ? '▓' : '░'}
            </span>
          ))}
        </div>
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16 bg-background border-2 border-retro-cyan p-6 shadow-pixel">
          <h2 className="text-3xl md:text-4xl font-bold text-retro-cyan font-pixel uppercase tracking-wider">
            &gt; WHAT MOVES ME_
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ikigaiItems.map((item, index) => (
            <div 
              key={index}
              className={`p-6 bg-card/90 border-2 ${item.borderColor} shadow-pixel hover:animate-glitch transition-all duration-100 font-mono`}
            >
              <h3 className={`text-lg font-bold mb-4 text-${item.color} font-pixel uppercase tracking-wider`}>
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