import React, { useMemo } from "react";
import { motion } from "framer-motion";

function Skills() {
  const groups = useMemo(
    () => [
      {
        title: "Frontend & UI",
        accent: "text-cyan-300",
        items: ["React", "TypeScript", "Next.js", "Tailwind CSS", "HTML/CSS", "Framer Motion"],
      },
      {
        title: "Backend & APIs",
        accent: "text-fuchsia-300",
        items: ["Node.js", "Express", "REST APIs", "MongoDB", "SQL", "AWS", "Java Spring Boot"],
      },
      {
        title: "AI & Productivity",
        accent: "text-emerald-300",
        items: ["AI-assisted development", "Prompt engineering", "UI/content ideation", "Automation", "Rapid prototyping", "Debugging support", "Design iteration support"],
      },
      {
        title: "Product & Delivery",
        accent: "text-amber-300",
        items: ["Figma", "Design Systems", "Git", "CI/CD", "Testing", "Agile delivery"],
      },
    ],
    []
  );

  return (
    <div id="experience" className="mx-4 mt-8 rounded-[32px] border border-white/10 bg-white/[0.03] px-6 py-10 text-white shadow-[0_0_80px_rgba(34,211,238,0.06)] backdrop-blur-xl md:mx-10 lg:mx-16 lg:px-12 lg:py-16">
      <div className="mb-8 flex flex-col gap-4 lg:max-w-3xl">
        <div className="text-sm uppercase tracking-[0.35em] text-cyan-300">Skills</div>
        <div className="text-3xl font-semibold sm:text-4xl">
          A full-stack skill set shaped by product thinking and practical AI leverage.
        </div>
        <div className="text-lg leading-8 text-gray-300">
          I bring together strong UI craft, reliable application building, and AI-assisted workflows to deliver faster while keeping quality and user experience high.
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {groups.map((group, index) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            className="rounded-[24px] border border-white/10 bg-black/20 p-6"
          >
            <div className={`text-sm font-semibold uppercase tracking-[0.25em] ${group.accent}`}>
              {group.title}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Skills;
