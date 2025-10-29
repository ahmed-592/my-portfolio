
"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { hoverEffect } from "../../_animation/motions";

export default function About() {
  const aboutRef = useRef(null);

  // scroll animation
  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"],
  });

  // shared motion values
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 0.85]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [50, 0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);

  return (
    <section
    id="about"
      ref={aboutRef}
      className={`relative min-h-screen flex flex-col-reverse md:flex-row items-center justify-between gap-12 px-8 md:px-30 py-24 overflow-hidden`}
    >
   

      {/* Text Content */}
      <motion.div
        style={{ scale, y, opacity }}
        className="relative z-10 max-w-2xl text-center md:text-left flex flex-col items-center md:items-start gap-6"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
          About Me
        </h2>
        <p className="text-lg md:text-xl mb-6 leading-relaxed drop-shadow-md">
          A Junior Frontend Developer with hands-on experience building fast,
          accessible, and responsive web applications using React.js and
          Next.js. Committed to writing clean, maintainable code and solving
          real-world challenges by applying core computer science principles.
        </p>
        <motion.a
          href="/Ahmed_Abdelwahab_CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 bg-slate-400 hover:bg-slate-100 hover:border border-slate-400 dark:bg-slate-950 dark:hover:border dark:hover:bg-slate-800 dark:border-slate-400  font-bold rounded-xl shadow-lg"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Download CV
        </motion.a>
      </motion.div>

      {/* Profile Image (with scroll motion + hover rotation) */}
      <motion.img
        src="/ahmed.jpeg"
        alt="Profile"
        style={{  y, opacity }}
        className="w-56 h-56 md:w-72 md:h-72 object-cover rounded-2xl shadow-[0_0_25px_rgba(59,130,246,0.4)] z-10"
        variants={hoverEffect}
        initial="initial"
        whileHover="hover"
      />
    </section>
  );
}
