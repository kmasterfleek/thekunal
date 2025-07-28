export const ProjectsSection = () => {
  const projects = [
    {
      title: "A zine of \"unsolvable\" questions",
      description: "Collection of the questions that keep me awake at night",
      status: "brewing"
    },
    {
      title: "A short video essay on how laughter unlocks learning",
      description: "Exploring the neuroscience of joy and curiosity",
      status: "scripting"
    },
    {
      title: "A recipe series based on emotional states",
      description: "What to cook when you're feeling... everything",
      status: "testing"
    },
    {
      title: "A problem-solving playground",
      description: "Frameworks + weird tools for thinking differently",
      status: "building"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "brewing": return "text-neon-purple";
      case "scripting": return "text-neon-blue";
      case "testing": return "text-neon-orange";
      case "building": return "text-neon-pink";
      default: return "text-muted-foreground";
    }
  };

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center bg-gradient-primary bg-clip-text text-transparent">
          Work in Progress
        </h2>
        <p className="text-center text-muted-foreground mb-16 text-lg">
          (Just Like Me)
        </p>
        
        <div className="space-y-6">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="p-6 rounded-xl border border-border/30 bg-card/30 backdrop-blur-sm hover:bg-card/50 transition-all duration-300 hover:scale-[1.02]"
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-xl font-semibold text-foreground">
                  {project.title}
                </h3>
                <span className={`text-sm font-medium ${getStatusColor(project.status)} uppercase tracking-wider`}>
                  {project.status}
                </span>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};