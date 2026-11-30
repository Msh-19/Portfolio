"use client";

import { useEffect, useRef, useState } from "react";

const caseStudies = [
  {
    number: "01",
    title: "Service delivery platform",
    summary:
      "A NestJS microservices system behind the council's public services: an API gateway in front of workflow and apps services, in a Turborepo/Bun monorepo, talking over NATS RPC. Slow and scheduled jobs run through BullMQ on Redis, and outgoing email is built with React Email.",
    notes: [
      "Raised test coverage from 70% to over 97% with end-to-end suites that run against isolated Docker databases.",
      "Every dependency (MongoDB, PostgreSQL, Redis, NATS, MinIO) is containerized and deployed through GitHub Actions.",
    ],
    stack: ["NestJS", "NATS", "BullMQ", "Redis", "PostgreSQL", "MongoDB", "MinIO", "Docker"],
  },
  {
    number: "02",
    title: "Encrypted team chat",
    summary:
      "Real-time chat for council staff with threads, mentions, read receipts, and LiveKit calls, built on NestJS, Socket.IO, Next.js and Prisma. Messages are end-to-end encrypted: key vaults are encrypted on the client from a recovery phrase, devices pair by QR code, and the crypto runs on Matrix's vodozemac/Megolm.",
    notes: [
      "Found and closed a key-substitution risk in how device keys were uploaded.",
      "Shipped the desktop and mobile apps on Tauri instead of Electron, because the council's machines are low-spec.",
    ],
    stack: ["NestJS", "Socket.IO", "Next.js", "Prisma", "vodozemac", "LiveKit", "Tauri"],
  },
];

function CaseStudy({ study, index }: { study: (typeof caseStudies)[0]; index: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`py-12 lg:py-20 border-b border-foreground/10 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
        <span className="shrink-0 font-mono text-sm text-muted-foreground">{study.number}</span>
        <div className="flex-1 grid lg:grid-cols-[3fr_2fr] gap-10 lg:gap-16">
          <div>
            <h3 className="text-3xl lg:text-4xl font-display mb-5">{study.title}</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">{study.summary}</p>
          </div>
          <div className="flex flex-col gap-8">
            <ul className="space-y-4">
              {study.notes.map((note) => (
                <li key={note} className="border-l border-foreground/20 pl-4 leading-relaxed text-foreground/80">
                  {note}
                </li>
              ))}
            </ul>
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground leading-loose">
              {study.stack.join(" / ")}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export function CaseStudiesSection() {
  return (
    <section id="case-studies" className="relative py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="mb-8 lg:mb-12">
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
            <span className="w-8 h-px bg-foreground/30" />
            AAIASC, 2026
          </span>
          <h2 className="text-4xl lg:text-6xl font-display tracking-tight">
            Two platforms I built for the council.
          </h2>
        </div>

        <div>
          {caseStudies.map((study, index) => (
            <CaseStudy key={study.number} study={study} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
