import { Target, Users, Zap, Globe } from "lucide-react";
import { Card } from "@/components/ui/card";

const About = () => {
  const features = [
    {
      icon: Target,
      title: "Mission-Driven",
      description: "Empowering businesses with AI-driven solutions that solve real-world problems efficiently.",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "A diverse team of AI specialists, developers, and strategists committed to excellence.",
    },
    {
      icon: Zap,
      title: "Rapid Innovation",
      description: "Fast-paced development cycles delivering cutting-edge solutions in record time.",
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Based in Singapore, serving clients worldwide with 24/7 support and dedication.",
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background -z-10"></div>

      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            About <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Centrovert</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            A Singapore-based AI IT startup revolutionizing how businesses leverage artificial intelligence. 
            We specialize in real-time problem solving, innovative SaaS products, and intelligent automation.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 animate-fade-in group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>

        {/* Company Values */}
        {/* <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 rounded-2xl p-8 md:p-12 border border-primary/20 backdrop-blur-sm animate-fade-in-up">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold mb-6 text-center">Our Commitment</h3>
            <p className="text-lg text-muted-foreground text-center mb-8">
              At Centrovert, we're not just building technology—we're crafting intelligent solutions that transform 
              businesses. Our focus on AI-driven innovation, combined with deep industry expertise, enables us to 
              deliver solutions that are not only powerful but also practical and scalable.
            </p>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">Innovation</div>
                <p className="text-muted-foreground">Pushing boundaries with cutting-edge AI</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-secondary mb-2">Quality</div>
                <p className="text-muted-foreground">Excellence in every line of code</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-accent mb-2">Partnership</div>
                <p className="text-muted-foreground">Your success is our success</p>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default About;
