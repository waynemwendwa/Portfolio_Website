import { Card } from "@/components/ui/card";
import { TiSocialGithub, TiSocialLinkedin, TiSocialTwitter } from "react-icons/ti";
import { SiGmail } from "react-icons/si";
const Footer = () => {
  const socialLinks = [
    { icon: TiSocialGithub, href: "https://github.com/waynemwendwa", label: "GitHub" },
    { icon: TiSocialLinkedin, href: "https://linkedin.com/in/wayne-matheka-481592374", label: "LinkedIn" },
    { icon: TiSocialTwitter, href: "https://x.com/teknikalitis", label: "Twitter" },
    { icon: SiGmail, href: "mailto:waynemwendwa04@gmail.com", label: "Email" }
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background border-t border-border py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Main Footer Content */}
        <Card className="glass-luxury p-8 metallic-border mb-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Brand Section */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h3 className="font-luxury text-3xl font-bold text-foreground mb-2">
                  Wayne Mwendwa
                </h3>
                <p className="font-space text-lg text-secondary">
                  Digital Atelier
                </p>
                <div className="w-24 h-px bg-gradient-gold glow-gold mt-4"></div>
              </div>
              
              <p className="font-space text-muted-foreground leading-relaxed max-w-md">
                Crafted with precision. Fueled by innovation. Engineering digital experiences 
                that push the boundaries of what's possible.
              </p>
            </div>

            {/* Social Links */}
            <div className="space-y-6">
              <h4 className="font-space text-lg font-semibold text-foreground">
                Connect
              </h4>
              <div className="flex flex-col space-y-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="blank"
                    className="flex items-center space-x-3 text-muted-foreground hover:text-secondary transition-colors luxury-hover group"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="p-2 bg-accent rounded-lg group-hover:bg-secondary group-hover:glow-gold transition-all">
                      <social.icon className="w-4 h-4 group-hover:text-secondary-foreground" />
                    </div>
                    <span className="font-space">{social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Card>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-center md:text-left">
            <p className="font-space text-sm text-muted-foreground">
              © {currentYear} Wayne Mwendwa. All rights reserved.
            </p>
            <p className="font-space text-xs text-muted-foreground/60 mt-1">
              Crafted with Code • Fueled by Precision
            </p>
          </div>
          
          <div className="flex items-center space-x-6">
            <a 
              href="#" 
              className="font-space text-xs text-muted-foreground hover:text-secondary transition-colors"
            >
              Privacy Policy
            </a>
            <span className="text-muted-foreground/30">•</span>
            <a 
              href="#" 
              className="font-space text-xs text-muted-foreground hover:text-secondary transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>

        {/* Embossed Signature */}
        <div className="mt-8 text-center">
          <div className="inline-block p-4 rounded-lg bg-gradient-to-r from-accent to-accent/50 backdrop-blur-sm">
            <p className="font-luxury text-lg font-bold text-foreground/80 tracking-wider">
              DIGITAL ATELIER • EST. 2024
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;