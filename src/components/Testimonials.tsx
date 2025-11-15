import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechVentures Inc.",
      company: "TechVentures",
      content: "Centrovert transformed our business with their AI solutions. The chatbot they developed has reduced our customer support costs by 60% while improving response times dramatically. Exceptional work!",
      rating: 5,
      image: "SJ",
    },
    {
      name: "Michael Chen",
      role: "CTO, DataFlow Systems",
      company: "DataFlow",
      content: "Working with Centrovert was a game-changer. Their team's expertise in machine learning and cloud architecture helped us build a scalable SaaS platform that now serves thousands of users globally.",
      rating: 5,
      image: "MC",
    },
    {
      name: "Emily Rodriguez",
      role: "Marketing Director, GrowthHub",
      company: "GrowthHub",
      content: "The digital marketing solutions powered by AI that Centrovert implemented have increased our ROI by 180%. Their data-driven approach and continuous optimization are simply outstanding.",
      rating: 5,
      image: "ER",
    },
    {
      name: "David Park",
      role: "Founder, SmartRetail",
      company: "SmartRetail",
      content: "Centrovert's AI-powered inventory management system has revolutionized our operations. We've cut costs by 40% and improved efficiency across all our stores. Highly recommended!",
      rating: 5,
      image: "DP",
    },
    {
      name: "Lisa Anderson",
      role: "VP Operations, HealthCare Plus",
      company: "HealthCare Plus",
      content: "The healthcare AI agent developed by Centrovert has been instrumental in improving patient care. It's accurate, reliable, and has become an indispensable tool for our medical staff.",
      rating: 5,
      image: "LA",
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background -z-10"></div>

      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Client <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Testimonials</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Hear what our clients say about working with Centrovert and the impact we've made on their businesses.
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto relative">
          <Card className="p-8 md:p-12 bg-card/50 backdrop-blur-sm border-border animate-fade-in">
            {/* Quote Icon */}
            <div className="absolute top-6 left-6 opacity-20">
              <Quote className="w-16 h-16 text-primary" />
            </div>

            {/* Rating */}
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-primary text-primary" />
              ))}
            </div>

            {/* Content */}
            <blockquote className="text-xl md:text-2xl text-foreground text-center mb-8 leading-relaxed relative z-10">
              "{testimonials[currentIndex].content}"
            </blockquote>

            {/* Author */}
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl font-bold text-primary-foreground mb-4">
                {testimonials[currentIndex].image}
              </div>
              <div className="text-center">
                <div className="font-bold text-lg text-foreground">
                  {testimonials[currentIndex].name}
                </div>
                <div className="text-muted-foreground">
                  {testimonials[currentIndex].role}
                </div>
                <div className="text-sm text-primary">
                  {testimonials[currentIndex].company}
                </div>
              </div>
            </div>
          </Card>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              className="rounded-full border-primary/50 hover:bg-primary/10"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              className="rounded-full border-primary/50 hover:bg-primary/10"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? "bg-primary w-8"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
