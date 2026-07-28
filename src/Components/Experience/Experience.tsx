import React from "react";
import styles from "Components/Experience/Experience.module.css";
import { HiArrowSmRight } from "react-icons/hi";
import { motion } from "framer-motion";
import { Link } from "react-scroll";
import User from "../../assets/unnamed.png"

export default function Experience() {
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
    <div id="about" className="mx-4 mt-8 rounded-[32px] border border-white/10 bg-white/[0.03] px-6 py-10 text-white shadow-[0_0_80px_rgba(34,211,238,0.08)] backdrop-blur-xl md:mx-10 lg:mx-16 lg:px-12 lg:py-16">
      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          className="flex items-center justify-center"
          variants={fadeInAnimation}
          initial="initial"
          whileInView="animate"
        >
          <img
            className="w-full max-w-md rounded-[24px] border border-white/10 shadow-2xl shadow-cyan-500/10"
            src={User}
            alt="Aalekh Karhadkar"
          />
        </motion.div>

        <div className="flex flex-col gap-6">
          <div className="text-sm uppercase tracking-[0.35em] text-cyan-300">About</div>
          <div className="text-3xl font-semibold sm:text-4xl">
            Building full-stack product experiences with strong UI craft and practical delivery focus.
          </div>
          <div className="text-lg leading-8 text-gray-300">
            I work across frontend and backend, creating polished interfaces while also shaping reliable application logic, APIs, and product-ready workflows. I use AI tools effectively in day-to-day development to accelerate delivery, improve quality, and maximize productivity without compromising craftsmanship.
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-gray-300">
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">React</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">TypeScript</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Node.js</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">AI-assisted development</span>
          </div>
          <motion.div
            variants={fadeInAnimation}
            initial="initial"
            whileInView="animate"
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Link to="contact" smooth delay={300} className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-3 font-semibold text-white">
              Let’s connect
              <HiArrowSmRight />
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
