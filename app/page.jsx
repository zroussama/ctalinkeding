"use client"
import { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import Photo from "@/components/Photo";
import Social from "@/components/Social";
import Stats from "@/components/Stats";
import { Button } from "@/components/ui/button";
import { FiDownload, FiMessageSquare } from "react-icons/fi";

const Home = () => {
  // Create a ref to attach Typed.js
  const typedRef = useRef(null);

  useEffect(() => {
    // Initialize Typed.js on the selected element
    const typed = new Typed(typedRef.current, {
      strings: [
        "Oussama Zribi",
        "Software Engineer",
        "Data Architect",
        "WEB Developer",
        "Flowgrammer",
      ],
      typeSpeed: 90, // Speed at which each character is typed
      backSpeed: 100, // Speed at which each character is deleted
      backDelay: 1000, // Delay before starting to delete the word
      startDelay: 500, // Delay before starting the typing animation
      loop: true, // Loop the animation indefinitely
      showCursor: true, // Show the blinking cursor
      cursorChar: "|", // Customize the cursor character
    });

    return () => {
      // Destroy Typed.js instance to clean up resources when component unmounts
      typed.destroy();
    };
  }, []);

  return (
    <section className="h-full relative overflow-hidden">
      {/* Background Decorative Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] animate-pulse-glow"></div>
        <div className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px] bg-primary/40 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: "2s" }}></div>
        <div className="absolute top-[40%] left-[20%] w-[300px] h-[300px] bg-accent/5 rounded-full blur-[80px] animate-float"></div>
      </div>

      <div className="container h-full mx-auto relative z-10">
        {/* Enhanced Professional Banner */}
        <div className="relative group overflow-hidden bg-white/[0.03] border border-white/10 backdrop-blur-md text-white p-4 sm:p-6 mb-12 rounded-2xl shadow-2xl hover:border-accent/30 transition-all duration-500 hover:-translate-y-1">
          {/* Animated background elements */}
          <div className="absolute inset-0 overflow-hidden opacity-20">
            <div className="absolute -top-20 -left-20 w-60 h-60 bg-accent/20 rounded-full filter blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-primary/40 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: "3s" }}></div>
          </div>

          {/* Content */}
          <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-6 z-10">
            {/* Icon with subtle animation */}
            <div className="flex-shrink-0 flex items-center">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-accent/30 to-primary/20 border border-accent/20 flex items-center justify-center backdrop-blur-md group-hover:rotate-12 transition-transform duration-500 shadow-[0_0_15px_rgba(0,255,153,0.2)]">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
            </div>

            {/* Text content */}
            <div className="flex-1">
              <div className="flex flex-col space-y-1">
                <span className="text-sm sm:text-lg font-bold bg-gradient-to-r from-accent via-white to-accent bg-clip-text text-transparent tracking-wide">
                  Available for New Challenges
                </span>
                <p className="text-xs sm:text-sm text-white/60 leading-relaxed font-medium">
                  Open to discussing Software Engineering roles in Tunisia where I can contribute in modern web development and data architecture.
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="mt-4 sm:mt-0">
              <a
                href="/contact"
                className="inline-flex items-center px-5 py-2.5 text-xs sm:text-sm font-bold rounded-xl bg-accent text-primary hover:bg-white hover:scale-105 transition-all duration-300 group/button shadow-[0_0_20px_rgba(0,255,153,0.3)]"
              >
                Let's Connect
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2 group-hover/button:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* Shine effect on hover */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
        </div>

        <div className="flex flex-col items-center justify-between xl:flex-row xl:pt-8 xl:pb-24">
          {/* text */}
          <div className="order-2 text-center xl:text-left xl:order-none">
            <h1 className="mb-6 h1">
              Hello I am <br />
              <span className="text-accent relative inline-block">
                <span ref={typedRef}></span>
                <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-accent/0 via-accent to-accent/0"></div>
              </span>
            </h1>
            <p className="max-w-[500px] mb-9 text-white/70 text-lg leading-relaxed">
              Welcome to my portfolio. I specialize in building <span className="text-white font-bold">high-performance</span> digital solutions, combining software engineering with data-driven architecture.
            </p>

            {/* btn & socials */}
            <div className="flex flex-col items-center gap-6 xl:flex-row">
              {/* Professional Download CV Dropdown */}
              <div className="relative group">
                <Button
                  variant="outline"
                  size="lg"
                  className="flex items-center gap-3 uppercase bg-white/5 backdrop-blur-md border border-white/10 text-white/90 hover:bg-accent hover:text-primary hover:border-accent transition-all duration-500 rounded-2xl px-8"
                >
                  <span>Download CV</span>
                  <FiDownload className="text-xl" />
                </Button>
                <div className="absolute left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 mt-4 w-60 rounded-2xl bg-[#1c1c22]/95 backdrop-blur-xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 overflow-hidden translate-y-2 group-hover:translate-y-0">
                  <div className="p-2">
                    <a
                      href="./assets/CV/CV_Oussama_Zribi_2026 (2).pdf"
                      download="Oussama_Zribi_Resume_EN.pdf"
                      className="flex items-center px-4 py-3 text-sm text-white/80 hover:bg-white/5 transition-colors duration-200 rounded-xl group/item"
                    >
                      <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-accent mr-3 group-hover/item:bg-accent group-hover/item:text-primary transition-all">EN</div>
                      <span className="flex-1 font-semibold">English Version</span>
                    </a>
                    <div className="mx-4 my-1 h-[1px] bg-white/5"></div>
                    <a
                      href="./assets/CV/CV_Oussama_Zribi_2026 (3).pdf"
                      download="Oussama_Zribi_CV_FR.pdf"
                      className="flex items-center px-4 py-3 text-sm text-white/80 hover:bg-white/5 transition-colors duration-200 rounded-xl group/item"
                    >
                      <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-accent mr-3 group-hover/item:bg-accent group-hover/item:text-primary transition-all">FR</div>
                      <span className="flex-1 font-semibold">Version Française</span>
                    </a>
                  </div>
                </div>
              </div>

              <Button
                onClick={() => {
                  const chatButton = document.querySelector('[aria-label="Open chat"]');
                  if (chatButton) chatButton.click();
                }}
                className="flex items-center gap-3 uppercase bg-white/5 border border-white/10 text-white hover:bg-accent hover:text-primary hover:border-accent transition-all duration-500 rounded-2xl px-8 shadow-[0_0_20px_rgba(255,255,255,0.05)]"
                size="lg"
              >
                <FiMessageSquare className="text-xl" />
                <span>Chat with me</span>
              </Button>

              <div className="xl:ml-4">
                <Social
                  containerStyles="flex gap-5"
                  iconStyles="w-11 h-11 border border-accent/30 rounded-2xl flex justify-center items-center text-accent text-lg hover:bg-accent hover:text-primary hover:border-accent hover:scale-110 shadow-[0_0_15px_rgba(0,255,153,0.1)] transition-all duration-500"
                />
              </div>
            </div>
          </div>
          {/* photo */}
          <div className="order-1 mb-12 xl:order-none xl:mb-0">
            <Photo />
          </div>
        </div>
      </div>
      <Stats />
    </section>
  );
};

export default Home;
