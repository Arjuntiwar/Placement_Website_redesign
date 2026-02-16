import { Building2, Handshake, Sprout, Users } from "lucide-react";

const steps = [
  {
    icon: Users,
    title: "Form Your Team",
    description:
      "Local communities create a team of passionate individuals ready to drive positive change in their area.",
  },
  {
    icon: Building2,
    title: "Identify a Property",
    description:
      "Find a vacant building owned by the Council or private developer that can be transformed into a community hub.",
  },
  {
    icon: Handshake,
    title: "Meanwhile Lease",
    description:
      "Property owners reduce Business Rates by up to 100% through leasing to your not-for-profit CEC.",
  },
  {
    icon: Sprout,
    title: "Launch & Grow",
    description:
      "Open your centre, connect with the network, and start building community resilience through sustainable activities.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-4">
            How It Works
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-foreground leading-tight text-balance mb-6">
            From Vacant Property to Thriving Community Hub
          </h2>
          <p className="text-lg text-muted-foreground">
            Our self-funding model transforms empty buildings into vibrant
            spaces for climate action and community connection.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-full w-full h-0.5 bg-border -z-10">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              )}
              <div className="bg-card p-8 rounded-2xl border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300 h-full">
                <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center mb-6">
                  <step.icon className="h-6 w-6 text-accent-foreground" />
                </div>
                <div className="text-xs font-bold text-primary mb-2">
                  Step {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-primary/5 rounded-2xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-serif text-2xl lg:text-3xl text-foreground mb-4">
                The Self-Funding Model
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Property owners can reduce their Business Rates payments by up
                to 100% through meanwhile leasing to a not-for-profit CEC. This
                enables the project to acquire vacant properties and generate
                income through activities that meet local community needs in a
                sustainable way.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card p-6 rounded-xl text-center">
                <p className="text-3xl font-bold text-primary">100%</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Business Rates Reduction
                </p>
              </div>
              <div className="bg-card p-6 rounded-xl text-center">
                <p className="text-3xl font-bold text-primary">Win-Win</p>
                <p className="text-sm text-muted-foreground mt-1">
                  For Owners & Community
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
