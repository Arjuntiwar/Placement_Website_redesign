import { MapPin } from "lucide-react";

const stats = [
  { value: "300+", label: "Councils Declared Emergency" },
  { value: "30", label: "Years of Experience" },
  { value: "UK", label: "Wide Network" },
  { value: "1992", label: "Started After Rio Summit" },
];

export function NetworkSection() {
  return (
    <section id="network" className="py-24 lg:py-32 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <p className="text-sm font-medium uppercase tracking-wider opacity-80">
              Our Network
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-tight text-balance">
              Connected Across the UK for Greater Impact
            </h2>
            <p className="text-lg opacity-80 leading-relaxed">
              Over 300 Councils in the UK have declared a climate emergency.
              Local communities can come together to set up self-funding Climate
              Emergency Centres that meet local needs in a sustainable way,
              supported by our nationwide network.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="border-l-2 border-primary-foreground/30 pl-4">
                  <p className="text-3xl font-bold">{stat.value}</p>
                  <p className="text-sm opacity-70">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square bg-primary-foreground/10 rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <svg
                  viewBox="0 0 400 400"
                  className="w-full h-full"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                >
                  <ellipse cx="200" cy="200" rx="180" ry="120" />
                  <ellipse cx="200" cy="200" rx="140" ry="90" />
                  <ellipse cx="200" cy="200" rx="100" ry="60" />
                  <line x1="20" y1="200" x2="380" y2="200" />
                  <line x1="200" y1="80" x2="200" y2="320" />
                </svg>
              </div>
              <div className="relative z-10 h-full flex flex-col justify-center items-center text-center">
                <MapPin className="h-16 w-16 mb-6 opacity-80" />
                <h3 className="text-2xl font-semibold mb-2">UK Network Map</h3>
                <p className="opacity-70 max-w-xs">
                  Climate Emergency Centres are being established across the
                  country, creating a connected network of community hubs.
                </p>
              </div>
              <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-accent rounded-full animate-pulse" />
              <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-accent rounded-full animate-pulse delay-300" />
              <div className="absolute bottom-1/3 left-1/2 w-3 h-3 bg-accent rounded-full animate-pulse delay-500" />
              <div className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-accent rounded-full animate-pulse delay-700" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
