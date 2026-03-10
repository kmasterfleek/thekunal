export const ProjectsSection = () => {
  const projects = [
    {
      title: "DIGITAL SOVEREIGNTY",
      description: "Omega School for perceptual learning, $LOVELB for community abundance.",
      status: "BUILDING",
      statusColor: "retro-green",
      link: "https://omega-school.lovable.app",
    },
    {
      title: "AI PARENTOLOGY",
      description: "We are all parenting AI into this world.",
      status: "EXPLORING",
      statusColor: "retro-purple",
      link: "https://aiparentology.com",
    },
    {
      title: "SUPERLEADERS.IO",
      description: "Creating cohorts of agentic leaders.",
      status: "BUILDING",
      statusColor: "retro-blue",
      link: "https://superleaders.io",
    },
    {
      title: "BUILDING COUNTER MOMENTUM",
      description: "Big tech had its moment, now it's ours.",
      status: "IGNITING",
      statusColor: "retro-orange",
      link: undefined,
    },
  ];

  return (
    <section className="py-24 px-6 bg-muted/20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 bg-background border-2 border-retro-yellow p-6 shadow-pixel">
          <h2 className="text-3xl md:text-4xl font-bold text-retro-yellow font-pixel uppercase tracking-wider mb-2">
            &gt; WORK IN PROGRESS_
          </h2>
          <p className="text-muted-foreground font-mono">(JUST LIKE ME)</p>
        </div>

        <div className="space-y-6">
          {projects.map((project, index) => {
            const Wrapper = project.link ? 'a' : 'div';
            const wrapperProps = project.link ? { href: project.link, target: "_blank", rel: "noopener noreferrer" } : {};
            return (
              <Wrapper
                key={index}
                {...wrapperProps}
                className={`block bg-card/90 border-2 border-border p-6 shadow-pixel hover:animate-glitch transition-all duration-100 font-mono ${project.link ? 'cursor-pointer hover:border-retro-green' : ''}`}
              >
                <div className="flex justify-between items-start mb-3 flex-wrap gap-2">
                  <h3 className="text-lg font-bold text-foreground font-pixel">&gt; {project.title.toUpperCase()}</h3>
                  <span
                    className={`text-sm font-bold text-${project.statusColor} font-pixel uppercase tracking-wider px-3 py-1 border border-${project.statusColor} animate-blink`}
                  >
                    [{project.status}]
                  </span>
                </div>
                <p className="text-muted-foreground leading-relaxed pl-4">{project.description}</p>
              </Wrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
};
