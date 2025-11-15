import { GitBranch, Cpu, Database, Zap } from "lucide-react";

const AIWorkflows = () => {
  const workflows = [
    {
      step: "01",
      title: "Data Collection & Analysis",
      description: "Gather and analyze relevant data from multiple sources to understand your business needs and challenges.",
      icon: Database,
    },
    {
      step: "02",
      title: "AI Model Development",
      description: "Design and train custom AI models optimized for your specific use case with state-of-the-art algorithms.",
      icon: Cpu,
    },
    {
      step: "03",
      title: "Integration & Automation",
      description: "Seamlessly integrate AI solutions into your existing systems and automate repetitive workflows.",
      icon: GitBranch,
    },
    {
      step: "04",
      title: "Optimization & Scaling",
      description: "Continuously monitor, optimize performance, and scale your AI solutions as your business grows.",
      icon: Zap,
    },
  ];

  return (
    <section id="ai-workflows" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/30 to-background -z-10"></div>

      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            AI <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Workflows</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Our proven four-step process ensures successful AI implementation from concept to deployment.
          </p>
        </div>

        {/* Workflow Steps */}
        <div className="relative max-w-6xl mx-auto">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-primary opacity-30 -translate-y-1/2"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {workflows.map((workflow, index) => (
              <div
                key={index}
                className="relative animate-fade-in-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Step Card */}
                <div className="bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 rounded-2xl p-6 transition-all duration-500 hover:shadow-xl hover:shadow-primary/20 group hover:-translate-y-2">
                  {/* Step Number */}
                  <div className="text-6xl font-bold bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent mb-4 opacity-20 group-hover:opacity-40 transition-opacity">
                    {workflow.step}
                  </div>

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <workflow.icon className="w-7 h-7 text-primary-foreground" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                    {workflow.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed">
                    {workflow.description}
                  </p>
                </div>

                {/* Arrow (hidden on mobile) */}
                {index < workflows.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-8 -translate-y-1/2 z-10">
                    <div className="w-3 h-3 border-t-2 border-r-2 border-primary rotate-45"></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center animate-fade-in">
          <div className="inline-block bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 rounded-2xl p-8 border border-primary/30 backdrop-blur-sm">
            <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Business?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl">
              Let our AI experts guide you through the journey of digital transformation with cutting-edge solutions.
            </p>
            <button
              onClick={() => {
                const element = document.querySelector("#contact");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-3 bg-gradient-to-r from-primary to-secondary rounded-lg text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              Get Started Today
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIWorkflows;
