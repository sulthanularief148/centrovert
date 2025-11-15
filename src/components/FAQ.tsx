import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "What services does Centrovert specialize in?",
      answer: "Centrovert specializes in AI solutions, custom software development, SaaS products, AI agent development, digital marketing, and IT consulting. We focus on delivering cutting-edge technology solutions that solve real business problems.",
    },
    {
      question: "How long does a typical AI project take?",
      answer: "Project timelines vary based on complexity and scope. A simple AI chatbot might take 4-6 weeks, while a complex machine learning system could take 3-6 months. We provide detailed timelines during the initial consultation phase.",
    },
    {
      question: "Do you work with startups or only established companies?",
      answer: "We work with businesses of all sizes, from early-stage startups to established enterprises. We tailor our solutions and pricing models to fit your specific needs and budget constraints.",
    },
    {
      question: "What makes Centrovert different from other AI companies?",
      answer: "Our team combines deep technical expertise with practical business acumen. We focus on delivering measurable ROI, not just technology. Plus, we provide ongoing support and optimization to ensure long-term success.",
    },
    {
      question: "Can you integrate AI into our existing systems?",
      answer: "Absolutely! We specialize in seamless integration with existing infrastructure. Whether you use cloud services, on-premise systems, or hybrid setups, we can build AI solutions that work harmoniously with your current technology stack.",
    },
    {
      question: "What kind of support do you provide after project completion?",
      answer: "We offer comprehensive post-launch support including 24/7 monitoring, regular updates, performance optimization, and technical assistance. We also provide training for your team to effectively use and maintain the solutions.",
    },
    {
      question: "How do you ensure data security and privacy?",
      answer: "Data security is our top priority. We implement industry-standard encryption, follow GDPR and other compliance requirements, conduct regular security audits, and use secure cloud infrastructure. All data handling is transparent and documented.",
    },
    {
      question: "What is your pricing model?",
      answer: "We offer flexible pricing models including project-based, retainer, and value-based pricing. After understanding your requirements, we provide a detailed proposal with transparent pricing. We believe in fair pricing that reflects the value we deliver.",
    },
  ];

  return (
    <section id="faq" className="py-24 relative">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Frequently Asked <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Questions</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Got questions? We've got answers. Find everything you need to know about working with Centrovert.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto animate-fade-in-up">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card/50 backdrop-blur-sm border border-border rounded-xl px-6 hover:border-primary/50 transition-colors"
              >
                <AccordionTrigger className="text-left hover:text-primary text-lg font-semibold py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Additional Help CTA */}
        <div className="mt-16 text-center animate-fade-in">
          <div className="inline-block bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 rounded-2xl p-8 border border-primary/30 backdrop-blur-sm">
            <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
            <p className="text-muted-foreground mb-6">
              Our team is here to help. Reach out and we'll get back to you within 24 hours.
            </p>
            <button
              onClick={() => {
                const element = document.querySelector("#contact");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-8 py-3 bg-gradient-to-r from-primary to-secondary rounded-lg text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
