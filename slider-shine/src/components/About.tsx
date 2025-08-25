import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Users, Globe, Heart } from "lucide-react";

const stats = [
  { icon: Users, number: "1000+", label: "Happy Pilgrims" },
  { icon: Globe, number: "15+", label: "Years Experience" },
  { icon: Award, number: "5★", label: "Customer Rating" },
  { icon: Heart, number: "100%", label: "Satisfaction Rate" }
];

export const About = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-primary">
              About Usman Naimat Travel & Tours
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              With over 15 years of experience in religious tourism, we have been privileged 
              to guide thousands of pilgrims on their sacred journeys to the holy cities of 
              Mecca and Medina.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our commitment to excellence, attention to detail, and deep understanding of 
              Islamic traditions make us your trusted partner for Hajj, Umrah, and other 
              spiritual travels. We handle every aspect of your journey with care and respect.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex p-3 rounded-full bg-accent/10 mb-3">
                    <stat.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-1">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>

            <Button variant="cta" size="lg">
              Learn More About Us
            </Button>
          </div>

          {/* Contact Card */}
          <div>
            <Card className="shadow-elegant">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-primary">Get In Touch</h3>
                
                <div className="space-y-4 mb-8">
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Office Address</h4>
                    <p className="text-muted-foreground">
                      1st Floor Naimat Ullah Building<br />
                      Near Murad Market, Opp: Masjid Mohabat Khan<br />
                      Peshawar
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Contact Numbers</h4>
                    <p className="text-muted-foreground">
                      Phone: 091-2580547<br />
                      Mobile: 0343-9831664
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-primary mb-2">Email</h4>
                    <p className="text-muted-foreground">
                      untravelandtours5@gmail.com
                    </p>
                  </div>
                </div>

                <Button variant="hero" className="w-full" size="lg">
                  Contact Us Now
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};