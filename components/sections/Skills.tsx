"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import { ScrollReveal, StaggerContainer, staggerItem } from "@/components/ScrollReveal";

const categoryColors: Record<string, string> = {
  Frontend: "from-blue-500 to-indigo-500",
  Backend: "from-emerald-500 to-teal-500",
  "Tools & DevOps": "from-orange-500 to-amber-500",
};

const categoryBadge: Record<string, string> = {
  Frontend:
    "bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/30 text-blue-700 dark:text-blue-300",
  Backend:
    "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300",
  "Tools & DevOps":
    "bg-orange-50 dark:bg-orange-500/10 border-orange-200 dark:border-orange-500/30 text-orange-700 dark:text-orange-300",
};

const proficiencies = [
  { label: "React / Next.js", level: 95 },
  { label: "TypeScript", level: 90 },
  { label: "Node.js / Express", level: 88 },
  { label: "PostgreSQL / MongoDB", level: 82 },
  { label: "Docker / DevOps", level: 75 },
  { label: "UI/UX Design", level: 70 },
];

function ProficiencyBar({ skill, index }: { skill: { label: string; level: number }; index: number }) {
  const widthPct = skill.level.toString() + "%";
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{skill.label}</span>
        <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">{skill.level}%</span>
      </div>
      <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
          initial={{ width: 0 }}
          whileInView={{ width: widthPct }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
        />
      </div>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-50 dark:bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-3 py-1 text-sm font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 rounded-full mb-4">
            Tech Stack
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Skills &amp;{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">
              Technologies
            </span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            A curated set of tools and technologies I use to bring ideas to life, from
            pixel-perfect frontends to robust backend systems.
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((group, groupIndex) => {
            const gradientClass = categoryColors[group.category] || "from-indigo-500 to-violet-500";
            const badgeClass =
              categoryBadge[group.category] ||
              "bg-indigo-50 dark:bg-indigo-500/10 border-indigo-200 dark:border-indigo-500/30 text-indigo-700 dark:text-indigo-300";
            return (
              <ScrollReveal key={group.category} delay={groupIndex * 0.1}>
                <div className="h-full p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/50 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className={[
                        "w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center",
                        gradientClass,
                      ].join(" ")}
                    >
                      <span className="text-white text-lg font-bold">
                        {group.category.charAt(0)}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {group.category}
                    </h3>
                  </div>

                  <StaggerContainer className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <motion.span
                        key={skill}
                        variants={staggerItem}
                        whileHover={{ scale: 1.05, y: -2 }}
                        className={[
                          "px-3 py-1.5 rounded-lg text-sm font-medium border transition-all cursor-default",
                          badgeClass,
                        ].join(" ")}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </StaggerContainer>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal className="mt-16">
          <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700/50">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-8 text-center">
              Core Proficiencies
            </h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {proficiencies.map((skill, i) => (
                <ProficiencyBar key={skill.label} skill={skill} index={i} />
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
