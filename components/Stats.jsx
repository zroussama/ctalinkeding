"use client";

import CountUp from "react-countup";
const stats = [

  {
    num: 8, 
    text: "Projects delivered",
  },
  {
    num: +10, 
    text: "Technologies worked with",
  },
  {
    num: 10000, 
    text: "Production-ready code written",
  },
  {
    num: 50, 
    text: "Data pipelines automated",
  },
  {
    num: 200, 
    text: "Git contributions made",
  },
  {
    num: 17, 
    text: "Databases optimized",
  },
];

const Stats = () => {
  return (
    <section className="pt-4 pb-12 xl:pt-0 xl:pb-0">
    <div className="container mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8 max-w-[88vw] mx-auto xl:max-w-none">
        {stats.map((item, index) => {
            return (
              <div 
                className="group relative flex items-center justify-center flex-1 gap-4 xl:justify-start p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-accent/40 hover:bg-white/[0.05] transition-all duration-500 hover:-translate-y-1 overflow-hidden" 
                key={index}
              >
                {/* Subtle background glow */}
                <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500"></div>
                
                <CountUp
                  end={item.num}
                  duration={5}
                  delay={2}
                  className="text-4xl font-extrabold xl:text-6xl relative z-10 text-white group-hover:text-accent transition-colors duration-500"
                />
                <p className={`${item.text.length < 15 ? "max-w-[100px]" : "max-w-[150px]"} leading-snug text-white/60 group-hover:text-white/90 relative z-10 transition-colors duration-500 font-medium`}>
                  {item.text}
                </p>
                
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-12 h-12 bg-accent/10 rounded-bl-full translate-x-12 -translate-y-12 group-hover:translate-x-6 group-hover:-translate-y-6 transition-transform duration-500"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
