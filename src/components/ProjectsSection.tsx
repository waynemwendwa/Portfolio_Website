import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

const ProjectsSection = () => {
  const projects = [
    {
      title: "E-Commerce Excellence",
      description: "A luxury e-commerce platform built with Next.js and TypeScript, featuring advanced product filtering, secure payment integration, and responsive design.",
      tech: ["Next.js", "TypeScript", "Tailwind CSS", "Stripe"],
      category: "Web Application",
      status: "Live",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop"
    },
    {
      title: "Portfolio Dashboard",
      description: "Real-time analytics dashboard for investment portfolios with interactive charts, data visualization, and responsive design.",
      tech: ["React", "TypeScript", "Chart.js", "REST API"],
      category: "Dashboard",
      status: "Development",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop"
    },
    {
      title: "Task Management Pro",
      description: "Collaborative task management application with real-time updates, team collaboration features, and intuitive user experience.",
      tech: ["Next.js", "React", "Tailwind CSS", "WebSocket"],
      category: "Productivity",
      status: "Live",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=600&fit=crop"
    }
  ];

  const ProjectCard = ({ project, index }: { project: typeof projects[0], index: number }) => (
    <Card 
      className="glass-luxury luxury-hover overflow-hidden group cursor-pointer"
      style={{ animationDelay: `${index * 0.2}s` }}
    >
      <div className="relative">
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80"></div>
        
        {/* Status Badge */}
        <Badge 
          className={`absolute top-4 right-4 ${
            project.status === 'Live' 
              ? 'bg-gradient-primary text-primary-foreground' 
              : 'bg-gradient-gold text-secondary-foreground'
          }`}
        >
          {project.status}
        </Badge>
      </div>
      
      <div className="p-6 space-y-4">
        <div>
          <p className="font-space text-sm text-secondary uppercase tracking-wider font-medium">
            {project.category}
          </p>
          <h3 className="font-luxury text-2xl font-semibold text-foreground mt-1 group-hover:text-secondary transition-colors">
            {project.title}
          </h3>
        </div>
        
        <p className="font-space text-muted-foreground leading-relaxed">
          {project.description}
        </p>
        
        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <Badge key={tech} variant="outline" className="border-border text-muted-foreground">
              {tech}
            </Badge>
          ))}
        </div>
        
        {/* Action Buttons */}
        <div className="flex gap-3 pt-4 border-t border-border">
          <Button 
            size="sm" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground flex-1"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            View Live
          </Button>
          <Button 
            size="sm" 
            variant="outline" 
            className="border-border hover:bg-accent"
          >
            <Github className="w-4 h-4 mr-2" />
            Code
          </Button>
        </div>
      </div>
    </Card>
  );

  return (
    <section className="py-24 px-6 bg-gradient-luxury relative">
      {/* Decorative elements */}
      <div className="absolute inset-0 carbon-fiber opacity-5"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-luxury text-4xl md:text-5xl font-bold text-foreground mb-4">
            Digital Masterpieces
          </h2>
          <p className="font-space text-xl text-muted-foreground max-w-2xl mx-auto">
            Performance-driven code. Engineered experiences. Crafted with precision.
          </p>
          <div className="w-32 h-px bg-gradient-gold mx-auto mt-8 glow-gold"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        {/* View All Projects */}
        <div className="text-center mt-16">
          <Button 
            size="lg" 
            variant="outline" 
            className="luxury-hover border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground font-space px-8 py-6"
          >
            Explore Full Portfolio
          </Button>
        </div>

        {/* Craftsmanship Statement */}
        <Card className="glass-luxury p-8 mt-16 text-center metallic-border">
          <p className="font-luxury text-2xl italic text-foreground mb-4">
            "Each project is a symphony of code, designed to perfection"
          </p>
          <p className="font-space text-muted-foreground">
            Every detail crafted with automotive precision • Every interaction engineered for excellence
          </p>
        </Card>
      </div>
    </section>
  );
};

export default ProjectsSection;