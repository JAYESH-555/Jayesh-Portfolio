import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
// import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

import { textVariant } from "../utils/motion";

import {
  linkedin,
  instagram,
  gmail,
  github1,
} from "../assets";

const Footer = () => {
  const buttons = [
    {
      icon: github1,
      label: "GitHub",
      onClick: () => {
        window.open("https://github.com/JAYESH-555");
      },
    },
    {
      icon: instagram,
      label: "Instagram",
      onClick: () => {
        window.open("https://www.instagram.com/_iamjayeshh_/");
      },
    },
    {
      icon: gmail,
      label: "Gmail",
      onClick: () => {
        window.open("mailto:jayesh.sasturkar29@gmail.com");
      },
    },
    {
      icon: linkedin,
      label: "LinkedIn",
      onClick: () => {
        window.open("https://www.linkedin.com/in/jayesh-sasturkar/");
      },
    },
  ];

  return (
    
    <div className="xl:-mt-32 flex flex-col-reverse gap-10 overflow-visible"> 
    <div>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} text-center`}>
          If You Find This Interesting
        </p>
        <h2 className={`${styles.sectionHeadText} text-center`}>
          Connect.
        </h2>
        <p className={`${styles.sectionSubText} text-center`}>
          © Jayesh Sasturkar, 2026
        </p>
        <div className="flex justify-center items-center">
          {buttons.slice(0, 2).map((button, index) => (
            <motion.button
              key={index}
              className={styles.button}
              whileHover={{ scale: 2 }}
              whileTap={{ scale: 0.9 }}
              onClick={button.onClick}
              style={{
                margin: "0.5rem",
                overflow: "visible", 
              }}
            >
              <img
                src={button.icon}
                alt={button.label}
                className="w-14 h-13"
              />
            </motion.button>
          ))}
        </div>
        <div className="flex justify-center items-center">
          {buttons.slice(2).map((button, index) => (
            <motion.button
              key={index + 2}
              className={styles.button}
              whileHover={{ scale: 2 }}
              whileTap={{ scale: 0.9 }}
              onClick={button.onClick}
              style={{
                margin: "0.5rem",
                overflow: "visible", 
              }}
            >
              <img
                src={button.icon}
                alt={button.label}
                className="w-14 h-13"
              />
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
    <motion.div
      variants={slideIn("right", "tween", 0.2, 1)}
      className="flex justify-center items-center xl:h-auto"
    >
      {/* <EarthCanvas className="w-14 h-14" /> */}
    </motion.div>
    
  </div>
  
  );
};

export default SectionWrapper(Footer, "");
