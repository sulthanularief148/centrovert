import { Brain, Code, Rocket, TrendingUp, Workflow, MessageSquare } from "lucide-react";
import { Card } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: Brain,
      title: "AI Solutions",
      description: "Custom AI models and machine learning solutions tailored to solve your unique business challenges with cutting-edge technology.",
      features: ["Machine Learning", "Deep Learning", "Natural Language Processing", "Computer Vision"],
    },
    {
      icon: Code,
      title: "Website Development",
      description: "Modern, responsive, and high-performance websites built with the latest technologies to establish your digital presence.",
      features: ["React & Next.js", "Responsive Design", "SEO Optimized", "Fast Performance"],
    },
    {
      icon: Rocket,
      title: "SaaS Products",
      description: "End-to-end SaaS product development from concept to launch, with scalable architecture and robust features.",
      features: ["Cloud Architecture", "API Development", "User Authentication", "Payment Integration"],
    },
    {
      icon: Workflow,
      title: "AI Agent Development",
      description: "Intelligent AI agents that automate tasks, enhance customer experience, and streamline business operations.",
      features: ["Chatbots", "Virtual Assistants", "Process Automation", "Smart Workflows"],
    },
    {
      icon: TrendingUp,
      title: "Digital Marketing",
      description: "Data-driven marketing strategies powered by AI to maximize ROI and accelerate your business growth.",
      features: ["SEO & SEM", "Social Media", "Content Strategy", "Analytics & Insights"],
    },
    {
      icon: MessageSquare,
      title: "Consulting & Support",
      description: "Expert guidance and ongoing support to help you navigate the AI landscape and achieve your business goals.",
      features: ["Strategy Planning", "Technical Consulting", "24/7 Support", "Training & Workshops"],
    },
  ];

  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Comprehensive AI and technology solutions designed to transform your business and drive innovation.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="p-8 bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 animate-scale-in group hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 animate-glow">
                <service.icon className="w-8 h-8 text-primary-foreground" />
              </div>

              {/* Title & Description */}
              <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <div className="space-y-2">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
