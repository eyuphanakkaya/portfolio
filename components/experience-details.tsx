"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

export type LocalizedCareerEntry = { id: string; color: string; title: string; company: string; years: string; duration: string; summary: string; responsibilities: string[]; technologies: string[]; projects: string[]; achievements: string[] };

export function ExperienceDetails({ item, heading = "h4", onExpanded }: { item: LocalizedCareerEntry; heading?: "h3" | "h4"; onExpanded?: () => void }) {
  const t = useTranslations("experience");
  const Heading = heading;
  return <motion.div className="experience-details" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} onAnimationComplete={onExpanded}>
    <Heading>{t("professionalSummary")}</Heading><p className="experience-summary">{item.summary}</p>
    <Heading>{t("responsibilities")}</Heading><ul>{item.responsibilities.map((value) => <li key={value}>{value}</li>)}</ul>
    <Heading>{t("technologies")}</Heading><div className="experience-tags">{item.technologies.map((value) => <span key={value} style={{ color: item.color }}>{value}</span>)}</div>
    <Heading>{t("projects")}</Heading><ul>{item.projects.map((value) => <li key={value}>{value}</li>)}</ul>
    {item.achievements.length > 0 && <><Heading>{t("achievements")}</Heading><ul>{item.achievements.map((value) => <li key={value}>{value}</li>)}</ul></>}
  </motion.div>;
}
