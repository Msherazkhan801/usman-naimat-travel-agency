import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Plane, Users, Shield, Clock, Star } from "lucide-react";

const services = [
  {
    icon: MapPin,
    title: "Hajj Packages",
    description: "Complete Hajj pilgrimage packages with accommodation, transportation, and expert guidance throughout your spiritual journey.",
    features: ["5-star accommodation", "Expert guides", "Group or private options"],
    price: "From $4,500"
  },
  {
    icon: Plane,
    title: "Umrah Services",
    description: "Year-round Umrah packages designed for comfort and spirituality, with flexible dates and premium amenities.",
    features: ["Flexible dates", "Premium hotels", "Airport transfers"],
    price: "From $2,200"
  },
  {
    icon: Users,
    title: "Group Tours",
    description: "Join like-minded travelers on guided group tours with comprehensive itineraries and cultural experiences.",
    features: ["Small groups", "Cultural experiences", "Local cuisine"],
    price: "From $1,800"
  }
];

const features = [
  {
    icon: Shield,
    title: "Licensed & Insured",
    description: "Fully licensed tour operator with comprehensive insurance coverage."
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock customer support throughout your journey."
  },
  {
    icon: Star,
    title: "5-Star Rated",
    description: "Consistently rated 5 stars by our satisfied customers."
  }
];

export const Services = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-primary">
            Our Premium Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience the journey of a lifetime with our carefully crafted travel packages
            and exceptional service standards.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-elegant transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <div className="p-3 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors">
                    <service.icon className="w-8 h-8 text-accent" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-primary">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-accent">{service.price}</span>
                  <Button variant="cta">Book Now</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-primary">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};