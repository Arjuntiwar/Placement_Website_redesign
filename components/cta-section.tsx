"use client";

import React from "react"

import { useState } from "react";
import { ArrowRight, BookOpen, Mail, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const involvementOptions = [
  {
    icon: BookOpen,
    title: "Download the Handbook",
    description:
      "Get our comprehensive guide: 'How to set up a Climate Emergency Centre in 10 steps'",
    cta: "Get the Guide",
  },
  {
    icon: Mail,
    title: "Volunteer With Us",
    description:
      "Join our network of dedicated volunteers making a difference in their communities.",
    cta: "Sign Up",
  },
  {
    icon: Building,
    title: "Property Connection",
    description:
      "Have a useful council or property connection? We'd love to hear from you.",
    cta: "Get in Touch",
  },
];

export function CTASection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <section id="get-involved" className="py-24 lg:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-medium text-primary uppercase tracking-wider mb-4">
            Get Involved
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-foreground leading-tight text-balance mb-6">
            Join Us in Building a Sustainable Future
          </h2>
          <p className="text-lg text-muted-foreground">
            Whether you want to volunteer, start a centre in your area, or
            connect us with property opportunities, there are many ways to get
            involved.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {involvementOptions.map((option, index) => (
            <div
              key={index}
              className="bg-background p-8 rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <option.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {option.title}
              </h3>
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                {option.description}
              </p>
              <Button
                variant="outline"
                className="group/btn bg-transparent"
              >
                {option.cta}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
              </Button>
            </div>
          ))}
        </div>

        <div className="bg-background rounded-2xl border border-border overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 lg:p-12 bg-primary text-primary-foreground">
              <h3 className="font-serif text-2xl lg:text-3xl mb-4">
                Ready to Take Action?
              </h3>
              <p className="opacity-80 mb-8 leading-relaxed">
                Fill in the form and we will get back to you. Let us focus our
                energies on a sustainable future together.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 opacity-70" />
                  <span>climateec@gmail.com</span>
                </div>
              </div>
            </div>
            <div className="p-8 lg:p-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Name
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-foreground mb-2"
                  >
                    Message
                  </label>
                  <Textarea
                    id="message"
                    placeholder="How would you like to get involved?"
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                  />
                </div>
                <Button type="submit" className="w-full">
                  Send Message
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
