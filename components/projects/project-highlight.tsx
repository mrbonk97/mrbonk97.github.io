"use client";

import type { DevProject } from "@/types";
import { ChevronRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";
import Image from "next/image";
import Link from "next/link";

export function ProjectHighlight({ project }: { project: DevProject }) {
  const reduceMotion = useReducedMotion();

  const panelVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.4,
        delay: reduceMotion ? 0 : 0.2 + index * 0.12,
        ease: "easeOut",
      },
    }),
  };

  return (
    <motion.article
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <Link
        href={`/projects/${project.id}`}
        className="grid gap-4 rounded lg:grid-cols-5"
      >
        <motion.div
          custom={0}
          variants={panelVariants}
          className="lg:col-span-2 relative p-4 lg:p-8 flex min-h-64 flex-col justify-between overflow-hidden rounded text-white"
        >
          <Image
            src={project.imgUrl}
            alt=""
            width={1080}
            height={1080}
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <p className="relative px-4 py-2 w-fit rounded bg-secondary text-secondary-foreground">
            {project.tag}
          </p>
          <h3 className="relative mt-8 px-4 py-2 max-w-sm rounded bg-secondary text-secondary-foreground text-2xl font-medium">
            {project.title}
          </h3>
        </motion.div>

        <div className="grid min-w-0 grid-cols-2 gap-4 lg:col-span-3">
          <motion.div
            custom={1}
            variants={panelVariants}
            className="p-4 lg:p-8 flex items-center rounded bg-linear-to-br from-custom-400 to-custom-200"
          >
            <ol className="w-full space-y-2 text-sm">
              <li className="px-4 py-2 rounded bg-secondary">SBOM 분석</li>
              <li className="px-4 py-2 rounded bg-secondary">취약점 매칭</li>
              <li className="rounded bg-[#191918] px-4 py-2 text-white">
                조치 현황 관리
              </li>
            </ol>
          </motion.div>

          <motion.div
            custom={2}
            variants={panelVariants}
            className="relative overflow-hidden rounded bg-secondary"
          >
            <Image
              src="/surreal-orange.png"
              alt=""
              width={1080}
              height={1080}
              loading="eager"
              draggable={false}
              className="absolute inset-0 p-4 lg:p-8 h-full w-full object-contain"
            />
          </motion.div>

          <motion.div
            custom={3}
            variants={panelVariants}
            className="col-span-2 p-4 lg:p-8 flex flex-col justify-center gap-4 rounded bg-primary text-primary-foreground"
          >
            <p>프로젝트 개요</p>
            <p>{project.summary}</p>
            <div className="flex items-center justify-between gap-4 text-sm font-medium">
              프로젝트 살펴보기
              <ChevronRight size={16} aria-hidden="true" />
            </div>
          </motion.div>
        </div>
      </Link>
    </motion.article>
  );
}
