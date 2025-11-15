import { ExternalLink, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      title: "AI-Powered E-Commerce Platform",
      category: "SaaS Product",
      description: "Intelligent product recommendation engine that increased conversion rates by 45% for a major retail client.",
      tags: ["Machine Learning", "React", "Python", "AWS"],
      metrics: { increase: "45%", metric: "Conversion Rate" },
    },
    {
      title: "Healthcare Chatbot Assistant",
      category: "AI Agent",
      description: "24/7 medical consultation bot serving over 10,000 patients monthly with 95% accuracy rate.",
      tags: ["NLP", "TensorFlow", "Node.js", "Healthcare"],
      metrics: { increase: "10K+", metric: "Monthly Users" },
    },
    {
      title: "Real-Time Analytics Dashboard",
      category: "Web Application",
      description: "Enterprise-grade analytics platform processing millions of data points with real-time insights.",
      tags: ["React", "D3.js", "WebSocket", "PostgreSQL"],
      metrics: { increase: "99.9%", metric: "Uptime" },
    },
    {
      title: "Smart Inventory Management",
      category: "AI Workflow",
      description: "Automated inventory optimization system reducing waste by 60% through predictive analytics.",
      tags: ["AI/ML", "IoT", "Cloud", "Automation"],
      metrics: { increase: "60%", metric: "Waste Reduction" },
    },
    {
      title: "Social Media Marketing Suite",
      category: "Digital Marketing",
      description: "AI-driven content scheduler and analytics tool managing campaigns for 500+ brands.",
      tags: ["AI", "API Integration", "Analytics", "Cloud"],
      metrics: { increase: "500+", metric: "Active Brands" },
    },
    {
      title: "Document Processing System",
      category: "AI Solution",
      description: "Intelligent OCR and data extraction system processing 100K+ documents daily with 98% accuracy.",
      tags: ["Computer Vision", "OCR", "Python", "Azure"],
      metrics: { increase: "100K+", metric: "Daily Docs" },
    },
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Featured <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Explore our portfolio of successful AI implementations and innovative solutions that have transformed businesses.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="group p-6 bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 animate-fade-in hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Category Badge */}
              <div className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-semibold mb-4">
                {project.category}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {project.description}
              </p>

              {/* Metrics */}
              <div className="mb-4 p-4 rounded-lg bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
                <div className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {project.metrics.increase}
                </div>
                <div className="text-sm text-muted-foreground">{project.metrics.metric}</div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 text-xs rounded bg-muted text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* View Project Link */}
              <button className="flex items-center gap-2 text-primary hover:gap-3 transition-all group/link">
                <span className="font-semibold">View Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center animate-fade-in">
          <Button
            size="lg"
            variant="outline"
            className="border-primary/50 hover:bg-primary/10"
            onClick={() => {
              const element = document.querySelector("#contact");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Discuss Your Project
            <ExternalLink className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
