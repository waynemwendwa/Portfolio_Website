
import { GoogleGeminiEffect } from "./ui/google-gemini-effect";
import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";


import AboutSection from "./AboutSection";

import { LampContainer } from "./ui/lamp";


import ScrollDownIndicator from "./ui/scrollIndicator";
import { IconBrandWhatsapp, IconHome, IconMessage, IconUser } from "@tabler/icons-react";
import { FloatingNav } from "./ui/floatingNavbar";
import { TypewriterEffectSmooth } from "./ui/typewriter-effect";


const HeroSection = () => {

  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const pathLengthFirst = useTransform(scrollYProgress, [0, 0.8], [0.2, 1.2]);
  const pathLengthSecond = useTransform(scrollYProgress, [0, 0.8], [0.15, 1.2]);
  const pathLengthThird = useTransform(scrollYProgress, [0, 0.8], [0.1, 1.2]);
  const pathLengthFourth = useTransform(scrollYProgress, [0, 0.8], [0.05, 1.2]);
  const pathLengthFifth = useTransform(scrollYProgress, [0, 0.8], [0, 1.2]);

  

   const navItems = [
    {
      name: "Home",
      link: "#homePage",
      icon: <IconHome className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
      name: "Skills",
      link: "#skills",
      icon: <IconUser className="h-4 w-4 text-neutral-500 dark:text-white" />,
    },
    {
      name: "Contact",
      link: "#contact",
      icon: (
        <IconMessage className="h-4 w-4 text-neutral-500 dark:text-white" />
      ),
    },
  ];

    const words = [
    {
      text: "Build",
      className: "text-blue-100 dark:text-blue-100 ",
    },
    {
      text: "fantastic",
      className: "text-blue-100 dark:text-blue-100",
    },
    {
      text: "web-apps",
      className: "text-blue-100 dark:text-blue-100",
    },
    {
      text: "with",
      className: "text-blue-100 dark:text-blue-100",
    },
    {
      text: "WAYNE.",
      className: "text-blue-500 dark:text-blue-500",
    },
  ];
  return (
    <div id="homePage" className="w-full">
      <div className="relative w-full">
        <FloatingNav navItems={navItems}/>
      </div>
      <div className="absolute w-full pt-0">
        <LampContainer>
          <motion.h1
            initial={{ opacity: 0.5, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.3,
              duration: 0.8,
              ease: "easeInOut",
            }}
            className="mt-0 bg-gradient-to-br from-slate-300 to-slate-500 bg-clip-text text-center text-4xl font-luxury tracking-tight text-transparent md:text-7xl"
          >
            <div className="text-5xl sm:text-left mx-auto font-normal text-blue-100">
              <TypewriterEffectSmooth words={words} />
            </div>
          </motion.h1>
          <ScrollDownIndicator />
        </LampContainer>

        
        <AboutSection />
      </div>

      <div
        className="h-[400vh]  bg-fixed w-full dark:border dark:border-white/[0.1] rounded-md relative pt-40 overflow-clip"
        ref={ref}
      >
        <GoogleGeminiEffect
          pathLengths={[
            pathLengthFirst,
            pathLengthSecond,
            pathLengthThird,
            pathLengthFourth,
            pathLengthFifth,
          ]}
          title=""
          description=""
        />
      </div>
    </div>


  );
};

export default HeroSection;