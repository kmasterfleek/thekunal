export const ProjectsSection = () => {
  const projects = [
    {
      title: "A zine of \"unsolvable\" questions",
      description: "Collection of the questions that keep me awake at night",
      status: "BREWING",
      statusColor: "retro-purple"
    },
    {
      title: "A short video essay on how laughter unlocks learning",
      description: "Exploring the neuroscience of joy and curiosity", 
      status: "SCRIPTING",
      statusColor: "retro-blue"
    },
    {
      title: "A recipe series based on emotional states",
      description: "What to cook when you're feeling... everything",
      status: "TESTING",
      statusColor: "retro-orange"
    },
    {
      title: "A problem-solving playground",
      description: "Frameworks + weird tools for thinking differently",
      status: "BUILDING", 
      statusColor: "retro-green"
    }
  ];

  return (
    <section className="py-24 px-6 bg-muted/20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 bg-background border-2 border-retro-yellow p-6 shadow-pixel">
          <h2 className="text-3xl md:text-4xl font-bold text-retro-yellow font-pixel uppercase tracking-wider mb-2">
            &gt; WORK IN PROGRESS_
          </h2>
          <p className="text-muted-foreground font-mono">
            (JUST LIKE ME)
          </p>
        </div>
        
        <div className="space-y-6">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="bg-card/90 border-2 border-border p-6 shadow-pixel hover:animate-glitch transition-all duration-100 font-mono"
            >
              <div className="flex justify-between items-start mb-3 flex-wrap gap-2">
                <h3 className="text-lg font-bold text-foreground font-pixel">
                  &gt; {project.title.toUpperCase()}
                </h3>
                <span className={`text-sm font-bold text-${project.statusColor} font-pixel uppercase tracking-wider px-3 py-1 border border-${project.statusColor} animate-blink`}>
                  [{project.status}]
                </span>
              </div>
              <p className="text-muted-foreground leading-relaxed pl-4">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};