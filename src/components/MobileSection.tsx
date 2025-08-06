import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Smartphone, Code, Zap, Shield } from "lucide-react";
import mobileMockup from "@/assets/mobile-mockup.jpg";

const MobileSection = () => {
  const mobileFeatures = [
    {
      icon: Code,
      title: "Native Performance",
      description: "Built with Kotlin for optimal Android performance and smooth user experiences"
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized architecture delivering instant response times and seamless interactions"
    },
    {
      icon: Shield,
      title: "Secure by Design",
      description: "Enterprise-grade security implementation with modern Android best practices"
    }
  ];

  const apps = [
    {
      name: "TaskFlow Pro",
      description: "Productivity app with real-time sync and collaborative features",
      tech: ["Kotlin", "Room DB", "Coroutines", "Material 3"]
    },
    {
      name: "FinanceTracker",
      description: "Personal finance management with advanced analytics",
      tech: ["Kotlin", "Retrofit", "Charts", "Biometric Auth"]
    }
  ];

  return (
    <section className="py-24 px-6 bg-background relative overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-primary/10"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content Side */}
          <div className="space-y-8">
            <div>
              <Badge className="bg-gradient-primary text-primary-foreground mb-4">
                Mobile Excellence
              </Badge>
              <h2 className="font-luxury text-4xl md:text-5xl font-bold text-foreground mb-4">
                Powered by
                <span className="block bg-gradient-gold bg-clip-text text-transparent">
                  Kotlin
                </span>
              </h2>
              <div className="w-24 h-px bg-gradient-primary glow-primary mb-8"></div>
            </div>
            
            <p className="font-space text-lg text-muted-foreground leading-relaxed">
              Native Android development with the precision of automotive engineering. Every mobile application crafted with Kotlin delivers performance that matches the exacting standards of luxury manufacturers.
            </p>

            {/* Features */}
            <div className="space-y-6">
              {mobileFeatures.map((feature, index) => (
                <Card 
                  key={feature.title}
                  className="glass-luxury p-6 luxury-hover"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start space-x-4">
                    <div className="p-3 bg-gradient-primary rounded-lg glow-primary">
                      <feature.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-space text-lg font-semibold text-foreground mb-2">
                        {feature.title}
                      </h3>
                      <p className="font-space text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Mobile Apps */}
            <div className="space-y-4">
              <h3 className="font-luxury text-2xl font-semibold text-foreground">
                Featured Applications
              </h3>
              {apps.map((app, index) => (
                <Card 
                  key={app.name}
                  className="glass-luxury p-6 luxury-hover cursor-pointer group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="font-space text-lg font-semibold text-foreground group-hover:text-secondary transition-colors">
                        {app.name}
                      </h4>
                      <Smartphone className="w-5 h-5 text-muted-foreground group-hover:text-secondary transition-colors" />
                    </div>
                    <p className="font-space text-muted-foreground text-sm">
                      {app.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {app.tech.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Mobile Mockup Side */}
          <div className="relative">
            <Card className="glass-luxury p-8 luxury-hover">
              <div className="relative">
                <img 
                  src={mobileMockup} 
                  alt="Mobile Apps Showcase"
                  className="w-full max-w-sm mx-auto h-auto rounded-2xl metallic-border"
                />
                
                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 p-3 bg-gradient-gold rounded-full glow-gold animate-pulse">
                  <Code className="w-6 h-6 text-secondary-foreground" />
                </div>
                
                <div className="absolute -bottom-4 -left-4 p-3 bg-gradient-primary rounded-full glow-primary animate-pulse">
                  <Zap className="w-6 h-6 text-primary-foreground" />
                </div>
              </div>
              
              {/* Mobile Showcase Info */}
              <div className="mt-8 text-center space-y-4">
                <h3 className="font-luxury text-xl font-semibold text-foreground">
                  Mobile Control Cockpit
                </h3>
                <p className="font-space text-sm text-muted-foreground">
                  Dashboard-inspired mobile interfaces crafted with Kotlin precision
                </p>
                <Button 
                  size="sm" 
                  className="bg-gradient-primary hover:bg-primary/90 text-primary-foreground"
                >
                  View Mobile Portfolio
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileSection;