import { useState } from "react";
import { Tilt } from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";
import { SectionWrapper } from "../hoc";

const ServiceCard = ({ index, title, icon }) => {
  return (
    <Tilt className="xs:w-[260px] w-full">
      <motion.div
        variants={fadeIn("right", "spring", 0.4 * index, 0.75)}
        initial="hidden"
        animate="show"
        whileHover={{ scale: 1.05 }}
        className="relative group"
      >
        {/* Neon Gradient Border */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 opacity-70 blur-sm group-hover:opacity-100 transition duration-500"></div>

        {/* Card */}
        <div
          className="
          relative
          bg-black/40
          backdrop-blur-lg
          border border-white/10
          rounded-2xl
          py-10 px-8
          min-h-[260px]
          flex flex-col items-center justify-center
          gap-6
          transition-all duration-300
          group-hover:shadow-[0_0_35px_rgba(145,94,255,0.6)]
          "
        >
          <img
            src={icon}
            alt={title}
            className="
            w-16 h-16 object-contain
            transition duration-300
            group-hover:drop-shadow-[0_0_12px_rgba(145,94,255,0.9)]
            "
          />

          <h3 className="text-white text-[20px] font-bold text-center tracking-wide">
            {title}
          </h3>
        </div>
      </motion.div>
    </Tilt>
  );
};

const About = () => {
  const techPreview = ["React", "Node.js", "MongoDB", "C++", "JavaScript"];

  const [spotlight, setSpotlight] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    setSpotlight({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <>
      {/* Heading */}
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Introduction</p>

        <h2
          className={`${styles.sectionHeadText} bg-gradient-to-r from-white to-purple-400 bg-clip-text text-transparent`}
        >
          Overview.
        </h2>

        {/* Tagline */}
        <p className="text-purple-400 text-lg mt-2">
          Crafting scalable software & interactive web experiences
        </p>

        {/* Accent Line */}
        <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full mt-3 mb-6"></div>
      </motion.div>

      {/* Description with Spotlight */}
      <div
        onMouseMove={handleMouseMove}
        className="relative mt-4 max-w-2xl"
      >
        {/* Spotlight Glow */}
        <div
          className="pointer-events-none absolute -inset-px rounded-xl opacity-60 blur-2xl"
          style={{
            background: `radial-gradient(250px circle at ${spotlight.x}px ${spotlight.y}px, rgba(145,94,255,0.35), transparent 80%)`,
          }}
        />

        <motion.p
          variants={fadeIn("up", "spring", 0.2, 1)}
          className="relative text-secondary text-[17px] leading-[30px]"
        >
          Welcome to my portfolio website! I'm a{" "}
          <span className="text-purple-400 font-semibold">
            Software Developer
          </span>{" "}
          with strong fundamentals and a passion for creating{" "}
          <span className="text-purple-400 font-semibold">
            impactful solutions
          </span>.
          <br />
          <br />
          With my quick learning abilities and{" "}
          <span className="text-purple-400 font-semibold">
            research-oriented mindset
          </span>
          , I craft purposeful and scalable code while staying up-to-date
          with the latest technological advancements.
          <br />
          <br />
          Feel free to explore my portfolio and witness the projects I
          have made.
        </motion.p>
      </div>

      {/* Tech Chips */}
      <div className="flex flex-wrap gap-3 mt-6">
        {techPreview.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 text-sm bg-white/5 border border-purple-400/20 rounded-full text-purple-300"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Service Cards */}
      <div className="mt-20 flex flex-wrap justify-center gap-9">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");