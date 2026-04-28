"use client";

import { motion } from "framer-motion";
import { personalInfo, stats } from "@/lib/data";
import { ScrollReveal, StaggerContainer, staggerItem } from "@/components/ScrollReveal";
import { MapPin, Briefcase, Coffee, Code } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-3 py-1 text-sm font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 rounded-full mb-4">
            About Me
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white">
            Passionate about{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">
              great software
            </span>
          </h2>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Avatar / Visual */}
          <ScrollReveal direction="left">
            <div className="relative flex justify-center lg:justify-start">
              <div className="relative">
                {/* Decorative ring */}
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 blur-xl" />
                <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-3xl overflow-hidden border-2 border-indigo-200 dark:border-indigo-500/30 bg-gradient-to-br from-indigo-100 to-violet-100 dark:from-indigo-900/50 dark:to-violet-900/50 flex items-center justify-center">
                  {/* Placeholder avatar */}
                  <div className="text-center">
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center mx-auto mb-4">
                      <span className="text-5xl font-bold text-white">
                        {personalInfo.name.charAt(0)}
                      </span>
                    </div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                      {personalInfo.name}
                    </p>
                  </div>
                </div>

                {/* Floating badges */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                  className="absolute -top-4 -right-4 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 shadow-lg border border-slate-200 dark:border-slate-700 flex items-center gap-2"
                >
                  <Code size={14} className="text-indigo-500" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Full-Stack Dev
                  </span>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.5 }}
                  className="absolute -bottom-4 -left-4 bg-white dark:bg-slate-800 rounded-xl px-3 py-2 shadow-lg border border-slate-200 dark:border-slate-700 flex items-center gap-2"
                >
                  <Coffee size={14} className="text-amber-500" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Coffee Driven
                  </span>
                </motion.div>
              </div>
            </div>
          </ScrollReveal>

          {/* Content */}
          <ScrollReveal direction="right">
            <div className="space-y-6">
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                {personalInfo.bio}
              </p>

              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                  <MapPin size={16} className="text-indigo-500 flex-shrink-0" />
                  <span className="text-sm">{personalInfo.location}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                  <Briefcase size={16} className="text-indigo-500 flex-shrink-0" />
                  <span className="text-sm">{personalInfo.availability}</span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={personalInfo.resumeUrl}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-all hover:shadow-lg hover:shadow-indigo-500/25 hover:-translate-y-0.5"
                >
                  Download Resume
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Stats */}
        <StaggerContainer className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-20">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={staggerItem}
              className="text-center p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-colors"
            >
              <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
