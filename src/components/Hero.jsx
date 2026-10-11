import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";

const useTypewriter = (words, typingSpeed = 70, deletingSpeed = 40, pause = 1400) => {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    let timeout;

    if (!isDeleting) {
      if (text.length < current.length) {
        timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), typingSpeed);
      } else {
        timeout = setTimeout(() => setIsDeleting(true), pause);
      }
    } else {
      if (text.length > 0) {
        timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), deletingSpeed);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pause]);

  return text;
};

const ROLES = [
  "Software Developer.",
  "React Engineer.",
  "Node.js Developer.",
  "C++ Programmer.",
  "SAP Technical Consultant.",
];

const Hero = () => {
  const typewriterText = useTypewriter(ROLES);

  return (
    <section className="relative w-full h-screen mx-auto overflow-hidden">

      {/* ✅ Canvas sits behind everything, pointer-events fully enabled so mouse drag works */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{ zIndex: 1 }}
      >
        <ComputersCanvas />
      </div>

      {/* ✅ Text overlay — pointer-events: none so it never blocks mouse interaction with canvas */}
      <div
        className={`${styles.paddingX} absolute inset-0 top-[120px] max-w-7xl mx-auto flex flex-row items-start gap-5`}
        style={{ zIndex: 10, pointerEvents: "none" }}
      >
        {/* Accent bar */}
        <div className="flex flex-col items-center justify-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#ff4e50]" />
          <div className="w-1 sm:h-80 h-40 red-gradient" />
        </div>

        {/* Content — re-enable pointer events only on the text block so buttons are clickable */}
        <div className="mt-2" style={{ pointerEvents: "auto" }}>
          {/* Available badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full border text-sm"
            style={{
              background: "rgba(255, 78, 80, 0.12)",
              border: "1px solid rgba(255, 78, 80, 0.35)",
              color: "#ff6b6d",
            }}
          >
            <span
              className="inline-block w-2 h-2 rounded-full bg-[#ff4e50]"
              style={{ animation: "pulse-dot 1.5s infinite" }}
            />
            Available for work
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className={`${styles.heroHeadText} text-white`}
          >
            Hi, I'm{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #ff4e50, #fc913a)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Jayesh
            </span>
          </motion.h1>

          {/* Typewriter subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className={`${styles.heroSubText} mt-2 text-white-100`}
            style={{ minHeight: "1.8em" }}
          >
            {typewriterText}
            <span
              style={{
                display: "inline-block",
                width: "2px",
                height: "1em",
                background: "#ff4e50",
                verticalAlign: "text-bottom",
                marginLeft: "2px",
                animation: "blink-cursor 0.75s step-end infinite",
              }}
            />
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex gap-4 mt-6"
          >
            <a href="#projects">
              <button
                className="px-6 py-2.5 rounded-lg font-semibold text-sm text-white transition-transform hover:-translate-y-0.5"
                style={{ background: "#ff4e50" }}
              >
                View My Work
              </button>
            </a>
            <a href="#contact">
              <button
                className="px-6 py-2.5 rounded-lg font-semibold text-sm text-white transition-transform hover:-translate-y-0.5"
                style={{
                  background: "transparent",
                  border: "1px solid rgba(255,255,255,0.25)",
                }}
              >
                Contact Me
              </button>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute xs:bottom-10 bottom-32 w-full justify-center flex items-center"
        style={{ zIndex: 10, pointerEvents: "none" }}
      >
        <a href="#about" style={{ pointerEvents: "auto" }}>
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{ y: [0, 24, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatType: "loop" }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>

      <style>{`
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.75); }
        }
        @keyframes blink-cursor {
          50% { opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default Hero;



















// import { motion } from "framer-motion";

// import { styles } from "../styles";
// import { ComputersCanvas } from "./canvas";

// const Hero = () => {
//   return (
//     <section className="relative w-full h-screen mx-auto">
//       <div className={`${styles.paddingX} absolute inset-0 top-[120px] max-w-7xl mx-auto flex flex-row items-start gap-5`}>
//         <div className="flex flex-col items-center justify-center mt-5">
//           <div className="w-5 h-5 rounded-full bg-[#ff4e50]" />
//           <div className="w-1 sm:h-80 h-40 red-gradient" />
//         </div>

//         <div>
//           <h1 className={`${styles.heroHeadText} text-white`}>Hi, I'm <span className="text-[#ff4e50]">Jayesh</span></h1>
//           <p className={`${styles.heroSubText} mt-2 text-white-100`}>
//             I am a Software Developer, <br className="sm:block hidden" />
//             skilled in React, Node.js, and C++. <br className="sm:block hidden" />
//             I focus on creating innovative applications. <br className="sm:block hidden" />
//           </p>
//         </div>
//       </div>

//       <ComputersCanvas/>

//       <div className="absolute xs:bottom-10 bottom-32 w-full justify-center flex items-center">
//         <a href="#about">
//           <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
//             <motion.div
//               animate={{
//                 y: [0, 24, 0]
//               }}
//               transition= {{
//                 duration: 1.5,
//                 repeat: Infinity,
//                 repeatType: 'loop'
//               }}
//               className="w-3 h-3 rounded-full bg-secondary mb-1"
//             />
//           </div>
//         </a>
//       </div>
//     </section>
//   )
// }

// export default Hero;