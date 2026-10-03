import { BallCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { textVariant } from "../utils/motion";

const Tech = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={styles.sectionSubText}>Skills shaping my journey</p>
        <h2 className={styles.sectionHeadText}>Technical Proficiencies.</h2>
      </motion.div>

      <div className="flex flex-row flex-wrap justify-center gap-12">
        {technologies.map((technology) => (
          <motion.div
            whileHover={{
              scale: 1.3, // Larger scale for emphasis
              transition: {
                type: "spring",
                stiffness: 150,
              },
            }}
            key={technology.name}
            className="relative group w-28 h-28 flex flex-col items-center justify-center"
          >
            {/* Reddish Circular Glow */}
            <div
              className="absolute inset-0 w-full h-full rounded-full bg-gradient-to-r from-red-500 via-red-600 to-red-700 blur-[50px] opacity-0 group-hover:opacity-100 transition duration-500"
            ></div>

            {/* Ball Canvas */}
            <BallCanvas icon={technology.icon} />

            {/* Styled Name Display */}
            <motion.div
              whileHover={{ y: -10 }} // Slight float animation for text
              className="absolute bottom-[-30px] opacity-0 group-hover:opacity-100 text-center transition duration-500"
              style={{ userSelect: "none" }} // Disable text selection
            >
              <p className="text-sm font-semibold text-white bg-gradient-to-r from-red-500 to-red-700 px-2 py-1 rounded-lg shadow-md">
                {technology.name}
              </p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Tech, "skills");
