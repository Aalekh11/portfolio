import React, { useCallback } from "react";
import Typewriter from "typewriter-effect";
import styles from "../Home/Home.module.css";
import { getIcon, IconProps } from "utils/getIcon";
import { motion } from "framer-motion";
import { downloadFile } from "utils/DownloadFile";
import { BsDownload } from "react-icons/bs";
import { getLinks } from "utils/getLinks";
import Canvas3D from "../Canvas3D/Canvas3D";

const Icon = (props: IconProps) => getIcon({ ...props });

function Home() {
  const links = getLinks();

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

  const handleNavigation = useCallback((value: string) => {
    window.open(value);
  }, []);

  return (
    <div id="home" className={`${styles?.content_wrapper} px-6 md:px-10 lg:px-16`}>
      <div className={styles?.purple_animator}></div>
      <div className={styles?.yellow_animator}></div>
      <div className={styles?.pink_animator}></div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] items-center gap-10 lg:gap-16 min-h-[85vh]">
        <motion.div
          className="flex flex-col md:items-start md:text-left md:justify-center max-w-3xl"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <div className="inline-flex w-fit items-center rounded-full border border-cyan-400/40 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-300 backdrop-blur-sm">
            Available for freelance & full-time product work
          </div>
          <div className="mt-6 font-semibold text-[20px] text-gray-300">Hello, I’m</div>
          <div className="font-black text-[42px] sm:text-[56px] lg:text-[72px] leading-tight text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.18)]">
            Aalekh Karhadkar
          </div>
          <div className="mt-3 flex flex-col md:flex-row font-semibold text-[24px] sm:text-[32px] lg:text-[40px] md:gap-4 text-gray-200">
            <span className="text-gray-400">I build</span>
            <div className="text-cyan-300">
              <Typewriter
                options={{
                  autoStart: true,
                  loop: true,
                  delay: 45,
                  strings: [
                    "full-stack experiences.",
                    "immersive interfaces.",
                    "modern product UIs.",
                    "3D-driven web interactions.",
                  ],
                }}
              />
            </div>
          </div>
          <div className={`${styles?.intro_content} mt-6 max-w-2xl text-lg leading-8 text-gray-300`}>
            I’m a full-stack developer building polished digital products with strong product intuition, thoughtful motion, scalable architecture, and AI-assisted workflows that turn ideas into reliable experiences faster.
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <motion.button
              onClick={() => downloadFile(links?.CVlink)}
              whileHover={{ scale: 1.03 }}
              className="rounded-full bg-cyan-500 px-6 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20"
            >
              Download Resume
            </motion.button>
            <motion.button
              onClick={() => handleNavigation(links?.linkedin)}
              whileHover={{ scale: 1.03 }}
              className="rounded-full border border-white/20 bg-white/5 px-6 py-3 font-semibold text-white backdrop-blur"
            >
              Connect on LinkedIn
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          className="hidden lg:block"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
        >
          <Canvas3D />
        </motion.div>
      </div>
    </div>
  );
}

export default Home;

