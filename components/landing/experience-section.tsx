"use client";

import { useState, useEffect, useRef } from "react";

const roles = [
  {
    label: "AAIASC",
    period: "Jan 2026 – Present",
    title: "Software Engineer & Technical Point of Contact",
    company: "Addis Ababa Islamic Affairs Supreme Council (AAIASC) • Addis Ababa, Ethiopia",
    points: [
      "Full-time engineer and the council's technical point of contact. I own the design and delivery of its two internal platforms.",
      "Service delivery platform: NestJS microservices over NATS, BullMQ jobs on Redis, and test coverage raised from 70% to over 97%.",
      "Encrypted team chat: real-time messaging and calls with end-to-end encryption on vodozemac/Megolm, MFA, an append-only audit log, and Tauri desktop and mobile apps.",
    ],
  },
  {
    label: "iCog Labs",
    period: "Feb 2025 – Jun 2025",
    title: "Software Engineer, Intern",
    company: "iCog Labs • Addis Ababa, Ethiopia",
    points: [
      "Developed applied AI projects and conducted research across a 4-month machine learning internship.",
      "Participated in 10+ training sessions on neural networks, NLP, and model deployment.",
      "Engineered and maintained a biological knowledge graph (BioCypher-KG) using MeTTa and Neo4j, integrating diverse datasets with a focus on data quality.",
    ],
  },
  {
    label: "Evergreen",
    period: "May 2024 – Mar 2025",
    title: "Software Engineer, Co-founder",
    company: "Evergreen Technologies • Addis Ababa, Ethiopia",
    points: [
      "Led front-end development on 3 client projects: responsive UIs, API integration, and faster load times.",
      "Integrated Odoo ERP into two projects using Django as the backend, improving scalability and system performance.",
    ],
  },
  {
    label: "Eskalate",
    period: "Jun 2024 – Sep 2024",
    title: "Software Engineer, Intern",
    company: "Eskalate LLC • Addis Ababa, Ethiopia",
    points: [
      "Built the frontend of an online banking system with a team of five using Next.js and TypeScript.",
      "Implemented state optimization and Agile workflows, cutting project delivery time by 50%.",
      "Improved load times by 30% with partial loading and async data handling.",
      "Presented to a judging panel, securing a top-4 finish.",
    ],
  },
];

export function ExperienceSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  // Which edges of the tab row have tabs hidden past them
  const [overflow, setOverflow] = useState({ left: false, right: false });

  const updateOverflow = () => {
    const el = tabsRef.current;
    if (!el) return;
    const left = el.scrollLeft > 1;
    const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
    setOverflow((prev) => (prev.left === left && prev.right === right ? prev : { left, right }));
  };

  useEffect(() => {
    updateOverflow();
    const el = tabsRef.current;
    if (!el) return;
    const resizeObserver = new ResizeObserver(updateOverflow);
    resizeObserver.observe(el);
    return () => resizeObserver.disconnect();
  }, []);

  const selectTab = (idx: number, button: HTMLButtonElement) => {
    setActiveTab(idx);
    // Bring a half-hidden tab fully into view. Only the row scrolls;
    // scrollIntoView could also move the page vertically
    const el = tabsRef.current;
    if (!el) return;
    const pad = 24;
    if (button.offsetLeft < el.scrollLeft) {
      el.scrollTo({ left: button.offsetLeft - pad, behavior: "smooth" });
    } else if (button.offsetLeft + button.offsetWidth > el.scrollLeft + el.clientWidth) {
      el.scrollTo({ left: button.offsetLeft + button.offsetWidth - el.clientWidth + pad, behavior: "smooth" });
    }
  };

  // Fade whichever edge has more tabs past it, instead of a scrollbar
  const fadeLeft = overflow.left ? "transparent, black 48px" : "black, black";
  const fadeRight = overflow.right ? "black calc(100% - 48px), transparent" : "black, black";
  const tabsMask = `linear-gradient(to right, ${fadeLeft}, ${fadeRight})`;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const active = roles[activeTab];

  return (
    <section id="experience" ref={sectionRef} className="relative py-24 lg:py-32 overflow-x-clip">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* [&>*]:min-w-0 lets the columns shrink below the tab row's width;
            without it the whole section is wider than a phone screen */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start [&>*]:min-w-0">
          {/* Left: Content */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-8 h-px bg-foreground/30" />
              Experience
            </span>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-6">
              Where I&apos;ve been building.
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Before AAIASC: AI research at iCog Labs, a studio I co-founded, and a
              fintech frontend at Eskalate.
            </p>
          </div>

          {/* Right: Tabbed panel */}
          <div
            className={`lg:sticky lg:top-32 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <div className="border border-foreground/10">
              {/* Tabs */}
              {/* Border on the wrapper so the edge fade doesn't fade it too.
                  overflow-hidden clips the extra bottom padding below, which is
                  where any scrollbar the browser still draws ends up */}
              <div className="border-b border-foreground/10 overflow-hidden">
              <div
                ref={tabsRef}
                onScroll={updateOverflow}
                className="no-scrollbar relative flex items-center overflow-x-auto"
                style={{
                  maskImage: tabsMask,
                  WebkitMaskImage: tabsMask,
                  scrollbarWidth: "none",
                  paddingBottom: 20,
                  marginBottom: -20,
                }}
              >
                {roles.map((role, idx) => (
                  <button
                    key={role.label}
                    type="button"
                    onClick={(e) => selectTab(idx, e.currentTarget)}
                    className={`px-6 py-4 text-sm font-mono whitespace-nowrap transition-colors relative ${
                      activeTab === idx ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {role.label}
                    {activeTab === idx && <span className="absolute bottom-0 left-0 right-0 h-px bg-foreground" />}
                  </button>
                ))}
              </div>
              </div>

              {/* Panel */}
              <div className="p-8 min-h-[320px]">
                <div className="font-mono text-xs text-muted-foreground mb-2">{active.period}</div>
                <h3 className="text-2xl font-display mb-1">{active.title}</h3>
                <p className="text-sm text-muted-foreground mb-6">{active.company}</p>
                <ul className="space-y-4">
                  {active.points.map((point, i) => (
                    <li key={i} className="flex gap-3 text-foreground/80 leading-relaxed">
                      <span className="text-foreground/40 mt-1.5 shrink-0" aria-hidden="true">/</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
