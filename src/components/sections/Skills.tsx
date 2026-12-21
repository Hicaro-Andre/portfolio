import { motion } from "framer-motion";
import "@/styles/components/skills.css";
import { techIcons } from "@/components/icons/techIcons";
import { Code2, Server, Wrench, Languages } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { Language } from "@/types";

type SkillsProps = {
  language?: Language;
};

export default function Skills({}: SkillsProps) {
  const { t } = useLanguage();
  const skillsT = t.skills;

  const frontendSkills = [
    { name: "HTML5", icon: techIcons.html },
    { name: "CSS3", icon: techIcons.css },
    { name: "JavaScript", icon: techIcons.js },
    { name: "TypeScript", icon: techIcons.ts },
    { name: "React", icon: techIcons.react },
    { name: "Next.js", icon: techIcons.nextjs },
    { name: "Sass", icon: techIcons.sass },
    { name: "Tailwind", icon: techIcons.tailwind },
  ];

  const backendSkills = [
    { name: "Node.js", icon: techIcons.node },
    { name: "Express", icon: techIcons.express },
    { name: "NestJS", icon: techIcons.nestjs },
    { name: "Prisma", icon: techIcons.prisma },
    { name: "PostgreSQL", icon: techIcons.postgresql },
    { name: "MongoDB", icon: techIcons.mongo },
    { name: "Firebase", icon: techIcons.firebase },
  ];

  const toolSkills = [
    { name: "GitHub", icon: techIcons.github },
    { name: "Git", icon: techIcons.git },
    { name: "Docker", icon: techIcons.docker },
    { name: "Storyblok", icon: techIcons.storyblok },
  ];

  return (
    <motion.section
      className="skills-section"
      id="skills"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <h2 className="row-title">
        {skillsT.title}
        <span />
      </h2>

      <div className="skills-grid">
        {/* FRONT-END */}
        <motion.div
          className="card skills-card"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="skills-header">
            <Code2 size={22} />
            <h3>{skillsT.categories.frontend}</h3>
          </div>

          <ul className="skills-list">
            {frontendSkills.map((skill) => (
              <li className="skill-item" key={skill.name}>
                <span className="skill-name">
                  {skill.icon}
                  {skill.name}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* BACK-END */}
        <motion.div
          className="card skills-card"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="skills-header">
            <Server size={22} />
            <h3>{skillsT.categories.backend}</h3>
          </div>

          <ul className="skills-list">
            {backendSkills.map((skill) => (
              <li className="skill-item" key={skill.name}>
                <span className="skill-name">
                  {skill.icon}
                  {skill.name}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* TOOLS */}
        <motion.div
          className="card skills-card"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="skills-header">
            <Wrench size={22} />
            <h3>{skillsT.categories.tools}</h3>
          </div>

          <ul className="skills-list">
            {toolSkills.map((skill) => (
              <li className="skill-item" key={skill.name}>
                <span className="skill-name">
                  {skill.icon}
                  {skill.name}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* LANGUAGES */}
        <motion.div
          className="card skills-card"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="skills-header">
            <Languages size={22} />
            <h3>{skillsT.categories.languages}</h3>
          </div>

          <ul className="skills-list">
            <li className="skill-item skill-item-language">
              <span className="skill-name">
                <img
                  src="https://flagcdn.com/br.svg"
                  className="flag"
                  alt="Brasil"
                  width="22"
                  height="16"
                />
                {skillsT.languageNames.portuguese}
              </span>
              <span className="language-level native">
                {skillsT.levels.native}
              </span>
            </li>

            <li className="skill-item skill-item-language">
              <span className="skill-name">
                <img
                  src="https://flagcdn.com/us.svg"
                  className="flag"
                  alt="USA"
                  width="22"
                  height="16"
                />
                {skillsT.languageNames.english}
              </span>
            </li>
          </ul>
        </motion.div>
      </div>
    </motion.section>
  );
}
