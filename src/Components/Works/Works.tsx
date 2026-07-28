import React, { useMemo } from "react";
import { motion } from "framer-motion";

function Works() {
  const experiences = useMemo(() => {
    return [
      {
        title: "Senior Software Engineer",
        company: "NielsenIQ",
        period: "Present",
        summary:
          "Leading frontend-heavy full-stack product work with a strong focus on modern React architecture, scalable UI systems, and high-impact product delivery. Building experiences that balance performance, clarity, and business value.",
        highlights: ["React", "Redux", "Java Spring Boot", "Full-stack delivery", "Product engineering"],
      },
      {
        title: " Software Engineer Analyst",
        company: "Accenture",
        period: "Earlier",
        summary:
          "Worked as a senior software analyst at Accenture, supporting enterprise delivery across client projects for Changi Airport and Officeworks. Contributed to robust web solutions, stakeholder collaboration, and high-quality implementation across demanding business environments.",
        highlights: ["Enterprise delivery", "Client collaboration", "Web solutions", "Business-facing systems", "Cross-functional execution"],
      },
      {
        title: "Associate Software Engineer",
        company: "Accenture",
        period: "Start of career",
        summary:
          "Started my journey building strong frontend foundations for Shopper Stop, where I contributed to customer-facing web experiences with a sharp focus on usability, maintainability, and collaboration in a fast-paced delivery environment.",
        highlights: ["Frontend development", "User experience", "Responsive UI", "Cross-functional delivery"],
      },
    ];
  }, []);

  const fadeInAnimation = {
    initial: { opacity: 0, y: 24 },
    animate: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.08 * index },
    }),
  };

  return (
    <div id="works" className="bg-black px-4 py-16 md:px-10 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-3">
          <div className="text-sm uppercase tracking-[0.35em] text-cyan-300">Career journey</div>
          <div className="text-3xl font-semibold text-white sm:text-4xl">A progression shaped by impact, ownership, and product thinking.</div>
        </div>

        <div className="relative ml-2 border-l border-white/10 md:ml-0">
          {experiences.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeInAnimation}
              initial="initial"
              whileInView="animate"
              custom={index}
              className="relative mb-8 pl-8 md:pl-12"
            >
              <div className="absolute left-[-6px] top-2 h-3 w-3 rounded-full border-2 border-cyan-400 bg-black md:left-[-7px]" />
              <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-white/[0.05]">
                <div className="mb-2 flex flex-wrap items-center gap-3">
                  <span className="text-lg font-semibold text-white">{item.title}</span>
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-sm text-cyan-300">
                    {item.period}
                  </span>
                </div>
                <div className="mb-3 text-lg font-medium text-gray-300">{item.company}</div>
                <p className="mb-4 max-w-3xl leading-8 text-gray-400">{item.summary}</p>
                <div className="flex flex-wrap gap-2">
                  {item.highlights.map((skill, idx) => (
                    <span key={idx} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Works;
