import React, { useCallback } from "react";
import { AiFillGithub, AiFillLinkedin } from "react-icons/ai";
import { BiLogoGmail } from "react-icons/bi";
import { motion } from "framer-motion";

function Contact() {
  const handleNavigator = useCallback((value: string) => {
    window.open(value);
  }, []);
  const fadeInAnimation = {
    initial: {
      opacity: 0,
      y: 100,
    },
    animate: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.05 * index,
      },
    }),
  };

  return (
    <div id="contact" className="bg-black px-4 py-20 md:px-10 lg:px-16">
      <motion.div
        variants={fadeInAnimation}
        initial="initial"
        whileInView="animate"
        className="mx-auto flex max-w-4xl flex-col items-center justify-center gap-6 rounded-[32px] border border-white/10 bg-white/[0.03] p-8 text-center shadow-[0_0_80px_rgba(34,211,238,0.08)] backdrop-blur-xl md:p-12"
      >
        <div className="text-sm uppercase tracking-[0.35em] text-cyan-300">Contact</div>
        <div className="text-3xl font-semibold text-white sm:text-4xl">Let’s build something memorable together.</div>
        <div className="max-w-2xl text-lg leading-8 text-gray-300">
          If you’re looking for a thoughtful full-stack partner for a product, portfolio, or interactive experience, I’d love to hear from you.
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <motion.div
            onClick={() => handleNavigator("https://github.com/Aalekh11")}
            className="flex items-center gap-3 rounded-full bg-white px-5 py-3 text-lg font-medium text-black"
            whileHover={{ scale: 1.03 }}
          >
            <AiFillGithub /> GitHub
          </motion.div>
          <motion.div
            onClick={() => handleNavigator("https://www.linkedin.com/in/aalekh-karhadkar/")}
            whileHover={{ scale: 1.03 }}
            className="flex items-center gap-3 rounded-full bg-[#0077B5] px-5 py-3 text-lg font-medium text-white"
          >
            <AiFillLinkedin /> LinkedIn
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.03 }}
            onClick={() => handleNavigator("mailto:karhadkaraalekh@gmail.com")}
            className="flex cursor-pointer items-center gap-3 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-lg font-medium text-white"
          >
            <span className="text-[#ff4343]"><BiLogoGmail /></span>
            karhadkaraalekh@gmail.com
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default Contact;
