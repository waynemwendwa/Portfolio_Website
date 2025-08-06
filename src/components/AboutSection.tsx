import { Card } from "@/components/ui/card";
import waynePortrait from "@/assets/pic.jpg";
import { forwardRef } from "react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-6 bg-gradient-luxury relative">
      {/* Carbon fiber pattern overlay */}
      <div className="absolute inset-0 carbon-fiber opacity-10"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Portrait Side */}
          <div className="relative">
            <CardContainer className="inter-var">
              
              <CardBody className="bg-black relative group/card  dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-xl p-6 border  ">
               <CardItem className="w-full mt-4">
                  <img
                    src={waynePortrait}
                    width="200px"
                    height="auto"
                    className="h-30 w-full object-cover rounded-xl group-hover/card:shadow-xl"
                    alt="thumbnail"
                  />
                  <div className="bg-black/20 inset-0 absolute"></div>
                </CardItem>
                <CardItem
                  translateZ="70"
                  className="text-xl font-bold text-white dark:text-white"
                >
                 WAYNE MWENDWA
                </CardItem>
                <CardItem
                  as="p"
                  translateZ="60"
                  className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-300"
                >
                  Full Stack Developer
                </CardItem>
                
                <div className="flex justify-between items-center mt-20">
                  <CardItem
                    translateZ={20}
                    as="button"
                    className="px-4 py-2 rounded-xl bg-gray-500 dark:bg-white dark:text-black text-white text-xs font-bold"
                  >
                    Contact Me
                  </CardItem>
                </div>
              </CardBody>
            </CardContainer>


            {/* <Card className="glass-luxury luxury-hover overflow-hidden"> */}
            {/* <div className="p-8">
                <div className="relative">
                  <img 
                    src={waynePortrait} 
                    alt="Wayne Mwendwa"
                    className="w-full h-80 object-cover rounded-lg metallic-border"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent rounded-lg"></div>
                </div> */}

            {/* Engineer Profile Badge */}
            {/* <div className="mt-6 p-4 bg-gradient-primary rounded-lg text-center">
                  <h3 className="font-luxury text-xl font-semibold text-primary-foreground">
                    Digital Artisan
                  </h3>
                  <p className="font-space text-sm text-primary-foreground/80">
                    Full-Stack Engineer
                  </p>
                </div>
              </div> */}
            {/* </Card> */}
          </div>

          {/* Content Side */}
          <div className="space-y-8">
            <div>
              <h2 className="font-luxury text-4xl md:text-5xl font-bold text-foreground mb-4">
                The Artisan Behind
                <span className="block bg-gradient-gold bg-clip-text text-transparent">
                  the Code
                </span>
              </h2>

              <div className="w-24 h-px bg-gradient-gold glow-gold mb-8"></div>
            </div>

            <div className="space-y-6 font-space text-lg text-muted-foreground leading-relaxed">
              <p>
                <span className="text-foreground font-medium">From concept to creation.</span> I architect digital experiences with the precision of luxury engineering and the artistry of masterful craftsmanship.
              </p>

              <p>
                Every line of code is meticulously crafted, every interface thoughtfully designed. Like the engineers at Bugatti who perfect every curve and the artisans at Rolls-Royce who hand-stitch every detail, I bring that same dedication to digital excellence.
              </p>

              <p>
                <span className="text-secondary font-medium">Performance-driven code. Engineered experiences.</span> This is where technology meets artistry, where algorithms become art.
              </p>
            </div>

            {/* Signature Quote */}
            <Card className="glass-luxury p-6 metallic-border">
              <blockquote className="font-luxury text-xl italic text-foreground">
                "I build digital machines that don't just function—they inspire."
              </blockquote>
              <cite className="font-space text-sm text-secondary mt-2 block">
                — Wayne Mwendwa
              </cite>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;