import { Users, Globe, Lightbulb } from "lucide-react";

const principles = [
  {
    icon: Lightbulb,
    number: "01",
    title: "Solutions Focus",
    description:
      "Centered on practical solutions for people and planet, addressing both social and environmental challenges.",
  },
  {
    icon: Users,
    number: "02",
    title: "Local & Inclusive",
    description:
      "Focused on meeting community needs with accessible spaces that welcome everyone.",
  },
  {
    icon: Globe,
    number: "03",
    title: "Network Connected",
    description:
      "Part of a wider network for mutual aid, cooperation, and shared learning across the UK.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <p className="text-sm font-medium text-primary uppercase tracking-wider">
              About Us
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-foreground leading-tight text-balance">
              Building Community Resilience Through Shared Spaces
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                The Climate Emergency Centres (CECs) project enables the
                development of self-funding Eco Centres that bring together
                diverse alliances of groups and individuals in local communities
                to build solutions, relationships and resilience in the face of
                the Climate Emergency.
              </p>
              <p>
                Each centre is autonomous but interconnected with a broader
                network of Centres across the UK that support each other,
                sharing skills, resources and knowledge. Growing out of 30 years
                of grassroots environmental community centre projects since the
                Rio Earth Summit.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {principles.map((principle, index) => (
              <div
                key={index}
                className="group flex gap-6 p-6 bg-background rounded-xl border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <principle.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <div>
                  <p className="text-xs font-medium text-primary mb-1">
                    {principle.number}
                  </p>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {principle.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {principle.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
