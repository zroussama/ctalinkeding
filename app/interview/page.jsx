"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { timelineData } from "@/data/timeline";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { 
  FaCalendarAlt, 
  FaExternalLinkAlt, 
  FaExpandAlt, 
  FaChevronLeft, 
  FaChevronRight,
  FaFilePdf,
  FaPlayCircle
} from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, EffectCoverflow, Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

const TimelineCard = ({ item, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative mb-20 md:mb-32"
    >
      {/* Timeline Connector/Dot */}
      <div className="absolute left-0 md:left-1/2 top-0 -translate-x-1/2 z-20">
        <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-primary border-4 border-accent flex items-center justify-center timeline-dot-shadow group hover:scale-110 transition-transform duration-300">
          <FaCalendarAlt className="text-accent text-xl md:text-2xl" />
        </div>
      </div>

      {/* Content Card */}
      <div className={`w-full md:w-[45%] ${index % 2 === 0 ? "md:mr-auto pl-12 md:pl-0 md:pr-12" : "md:ml-auto pl-12 md:pl-12"}`}>
        <div className="group relative glass-panel rounded-3xl p-6 md:p-8 hover:border-accent/40 shadow-2xl transition-all duration-500 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-noise opacity-[0.03]"></div>
          
          <GlowingEffect 
            disabled={false}
            blur={30}
            spread={40}
            borderWidth={1}
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />

          {/* Header */}
          <div className="flex flex-col gap-2 mb-6">
            <span className="text-accent font-bold tracking-widest text-lg md:text-xl">
              {item.year}
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white group-hover:text-accent transition-colors duration-300">
              {item.title}
            </h3>
          </div>

          {/* Tags */}
          {item.tags && (
            <div className="flex flex-wrap gap-2 mb-6">
              {item.tags.map((tag, tIndex) => (
                <span 
                  key={tIndex}
                  className="px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase tracking-wider"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Description */}
          <p className="text-white/70 leading-relaxed mb-8 whitespace-pre-wrap text-sm md:text-base">
            {item.description}
          </p>

          {/* Images / Carousel */}
          {item.images && item.images.length > 0 && (
            <div className="mb-8 rounded-2xl overflow-hidden border border-white/5">
              {item.images.length === 1 ? (
                <img 
                  src={item.images[0]} 
                  alt={item.title} 
                  className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
                />
              ) : (
                <Swiper
                  effect={"coverflow"}
                  grabCursor={true}
                  centeredSlides={true}
                  slidesPerView={"auto"}
                  coverflowEffect={{
                    rotate: 50,
                    stretch: 0,
                    depth: 100,
                    modifier: 1,
                    slideShadows: true,
                  }}
                  pagination={{ clickable: true }}
                  navigation={true}
                  autoplay={{ delay: 3000, disableOnInteraction: false }}
                  modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
                  className="w-full h-[250px] md:h-[350px]"
                >
                  {item.images.map((img, iIndex) => (
                    <SwiperSlide key={iIndex} className="w-[80%]">
                      <img 
                        src={img} 
                        alt={`${item.title} - ${iIndex}`} 
                        className="w-full h-full object-cover rounded-xl"
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
              )}
            </div>
          )}

          {/* Embeds (Lazy loadedish) */}
          {item.embeds && item.embeds.length > 0 && (
            <div className="space-y-6 mb-8">
              {item.embeds.map((embed, eIndex) => (
                <div key={eIndex} className="relative rounded-2xl overflow-hidden border border-white/10 glass-panel p-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center text-accent">
                      {embed.content.type === "iframe" ? <FaFilePdf /> : <FaPlayCircle />}
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">{embed.title}</h4>
                      <p className="text-white/40 text-[10px] md:text-xs">{embed.description}</p>
                    </div>
                  </div>
                  
                  {embed.content.type === "iframe" ? (
                    <div className="rounded-xl overflow-hidden border border-white/5 bg-black/20">
                      <iframe 
                        src={embed.content.src} 
                        height={embed.content.height || "600"} 
                        className="w-full border-0"
                        title={embed.title}
                        loading="lazy"
                      />
                    </div>
                  ) : embed.content.type === "html" ? (
                    <div 
                      dangerouslySetInnerHTML={{ __html: embed.content.html }} 
                      className="rounded-xl overflow-hidden"
                    />
                  ) : null}
                </div>
              ))}
            </div>
          )}

          {/* Links */}
          {item.links && item.links.length > 0 && (
            <div className="flex flex-wrap gap-4 mt-auto">
              {item.links.map((link, lIndex) => (
                link.label && (
                  <a 
                    key={lIndex}
                    href={link.url}
                    target={link.target || "_blank"}
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white/80 hover:bg-accent hover:text-primary hover:border-accent transition-all duration-300 text-sm font-medium"
                  >
                    <span>{link.label}</span>
                    <FaExternalLinkAlt className="text-xs" />
                  </a>
                )
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const InterviewPage = () => {
  return (
    <div className="min-h-screen bg-primary pt-24 pb-20 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] animate-pulse-glow"></div>
        <div className="absolute bottom-[20%] right-[10%] w-[600px] h-[600px] bg-accent/10 rounded-full blur-[150px] animate-pulse-glow" style={{ animationDelay: "2s" }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[200px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-0 relative">
        {/* Header Section */}
        <div className="text-center mb-24 md:mb-32">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="h1 mb-6 bg-gradient-to-r from-white via-accent/80 to-white/40 bg-clip-text text-transparent"
          >
            Parcours & Interview
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
          >
            Explorez mon itinéraire académique et professionnel à travers une chronologie interactive, 
            regroupant rapports techniques, démos de projets et distinctions.
          </motion.p>
        </div>

        {/* Timeline Wrapper */}
        <div className="relative max-w-7xl mx-auto">
          {/* Vertical Center Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-1 md:w-1.5 -translate-x-1/2 overflow-hidden rounded-full">
            <div className="absolute inset-0 bg-white/5"></div>
            <motion.div 
              style={{
                background: "linear-gradient(to bottom, #00ff99, #00e187, #00ff99)",
                boxShadow: "0 0 20px rgba(0, 255, 153, 0.5)"
              }}
              className="absolute top-0 w-full rounded-full"
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              transition={{ duration: 2, ease: "easeInOut" }}
            ></motion.div>
          </div>

          {/* Timeline Items */}
          <div className="flex flex-col">
            {timelineData.map((item, index) => (
              <TimelineCard key={index} item={item} index={index} />
            ))}
          </div>
        </div>

        {/* Footer CTA */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mt-32"
        >
          <div className="glass-panel inline-flex flex-col md:flex-row items-center gap-8 p-10 rounded-[40px] border-accent/20">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">Convaincu par mon parcours ?</h2>
              <p className="text-white/50">Discutons de vos besoins et voyons comment je peux apporter de la valeur à vos projets.</p>
            </div>
            <a 
              href="/contact" 
              className="bg-accent text-primary px-10 py-5 rounded-2xl font-bold uppercase tracking-widest hover:scale-105 hover:shadow-[0_0_30px_#00ff99] transition-all duration-300"
            >
              Me Contacter
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default InterviewPage;
