import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import techEmblems from "@/assets/tech-emblems.jpg";

const SkillsSection = () => {
  const frontendSkills = [
    { name: "Next.js", level: "Expert", description: "React framework mastery" },
    { name: "React", level: "Expert", description: "Component architecture" },
    { name: "TypeScript", level: "Advanced", description: "Type-safe development" },
    { name: "Tailwind CSS", level: "Expert", description: "Utility-first styling" },
    { name: "JavaScript", level: "Expert", description: "Modern ES6+ features" },
    { name: "HTML/CSS", level: "Expert", description: "Semantic & responsive design" }
  ];

  const backendSkills = [
    { name: "Node.js", level: "Expert", description: "Node backend mastery" },
    { name: "PHP", level: "Expert", description: "Laravel Architecture" },
    { name: "Kotlin", level: "Advanced", description: "Mobile backend development" },
    { name: "Express.js", level: "Expert", description: "Node Framework mastery" },
    { name: "REST APIs", level: "Expert", description: "Handling requests and responses" },
    { name: "SQL DATABASE", level: "Expert", description: "Intergrating queries" }
    
  ];

  const mobileSkills = [
    { name: "Kotlin", level: "Advanced", description: "Native Android development" },
    { name: "Android SDK", level: "Advanced", description: "Mobile app architecture" }
  ];

  const SkillBadge = ({ skill, index }: { skill: typeof frontendSkills[0], index: number }) => (
    <Card 
      className="glass-luxury luxury-hover p-6 metallic-border group cursor-pointer"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-space text-xl font-semibold text-foreground group-hover:text-secondary transition-colors">
            {skill.name}
          </h3>
          <Badge 
            variant="secondary" 
            className="bg-gradient-gold text-secondary-foreground font-space font-medium"
          >
            {skill.level}
          </Badge>
        </div>
        
        <p className="font-space text-sm text-muted-foreground">
          {skill.description}
        </p>
        
        {/* Skill level indicator */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-space text-muted-foreground">
            <span>Proficiency</span>
            <span>{skill.level === 'Expert' ? '95%' : '85%'}</span>
          </div>
          <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
            <div 
              className={`h-full bg-gradient-primary rounded-full transition-all duration-1000 ease-out ${
                skill.level === 'Expert' ? 'w-[95%]' : 'w-[85%]'
              }`}
            />
          </div>
        </div>
      </div>
    </Card>
  );

  return (
    <section id="skills" className="py-24 px-6 bg-background relative">
      {/* Background emblem image */}
      <div 
        className="absolute inset-0 opacity-5 bg-cover bg-center"
        style={{ backgroundImage: `url(${techEmblems})` }}
      />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-luxury text-4xl md:text-5xl font-bold text-foreground mb-4">
            The Engine Room
          </h2>
          <p className="font-space text-xl text-muted-foreground max-w-2xl mx-auto">
            Precision-engineered technologies powering exceptional digital experiences
          </p>
          <div className="w-32 h-px bg-gradient-primary mx-auto mt-8 glow-primary"></div>
        </div>

        {/* Frontend Technologies */}
        <div className="mb-16">
          <h3 className="font-luxury text-2xl font-semibold text-foreground mb-8 text-center">
            Frontend & Web Technologies
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {frontendSkills.map((skill, index) => (
              <SkillBadge key={skill.name} skill={skill} index={index} />
            ))}
          </div>
        </div>


          {/* Backend Technologies */}
        <div className="mb-16">
          <h3 className="font-luxury text-2xl font-semibold text-foreground mb-8 text-center">
            Backend Intergration
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {backendSkills.map((skill, index) => (
              <SkillBadge key={skill.name} skill={skill} index={index} />
            ))}
          </div>
        </div>

        {/* Mobile Technologies */}
        <div>
          <h3 className="font-luxury text-2xl font-semibold text-foreground mb-8 text-center">
            Mobile Development
          </h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {mobileSkills.map((skill, index) => (
              <SkillBadge key={skill.name} skill={skill} index={index + frontendSkills.length} />
            ))}
          </div>
        </div>

        {/* Craftsmanship Quote */}
        <Card className="glass-luxury p-8 mt-16 text-center metallic-border">
          <p className="font-luxury text-2xl italic text-foreground mb-4">
            "Every technology mastered with the precision of a master craftsman"
          </p>
          <p className="font-space text-secondary">
            Continuous learning • Relentless improvement • Exceptional delivery
          </p>
        </Card>
      </div>
    </section>
  );
};

export default SkillsSection;