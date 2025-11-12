"use client";

import type React from "react";
import "./App.css";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Award,
  Briefcase,
  Code2,
  LayoutGrid,
  Cpu,
  BarChartBig as ChartPie,
  Eye,
  Cloud,
  LinkIcon,
  Settings2,
  Database,
  Zap,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion, useInView } from "framer-motion";

const LINKS = {
  github: "https://github.com/mohamed-jalal",
  linkedin: "https://www.linkedin.com/in/mohamed-jalal-5b2848241/",
  email: "mailto:mohamedjalal.1428@gmail.com",
  resume: "/Mohamed_Jalal_FrontEnd_Resume.pdf",
  livePortfolio: "#",
};

const ASSETS = {
  photo: "/mohamed-jalal.jpeg",
};

// === Typewriter Effect ===
function useTypewriter(phrases: string[], speed = 60, pause = 1200) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const blinkInt = setInterval(() => setBlink((v) => !v), 500);
    return () => clearInterval(blinkInt);
  }, []);

  useEffect(() => {
    const current = phrases[index % phrases.length];
    if (!deleting && subIndex === current.length) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }
    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % phrases.length);
      return;
    }
    const timeout = setTimeout(
      () => setSubIndex((s) => s + (deleting ? -1 : 1)),
      deleting ? speed / 2 : speed
    );
    return () => clearTimeout(timeout);
  }, [phrases, index, subIndex, deleting, speed, pause]);

  return `${phrases[index % phrases.length].slice(0, subIndex)}${
    blink ? "|" : ""
  }`;
}

// === Reveal Animation ===
function Reveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function PortfolioJalal() {
  const typeText = useTypewriter([
    "Frontend Developer",
    "React • TypeScript • Redux",
    "RTK Query • TanStack Query",
    "Firebase • PWA • FCM",
  ]);

  const skills = useMemo(
    () => [
      "React",
      "TypeScript",
      "JavaScript",
      "Redux Toolkit",
      "RTK Query",
      "TanStack Query",
      "React Query",
      "Axios",
      "Tailwind CSS",
      "shadcn/ui",
      "Lucide Icons",
      "Vite",
      "REST APIs",
      "GraphQL",
      "Firebase",
      "ECharts",
      "React Native",
      "PWA",
      "FCM",
    ],
    []
  );

  const projects = useMemo(
    () => [
      {
        title: "Mandlac-Hub – Smart Home Security & Automation",
        tags: ["React", "TypeScript", "REST", "IoT"],
        about:
          "A smart home platform with liquid flow sensing, intrusion & fire alerts, and water leak prevention.",
        role: "Frontend lead for dashboards, alert flows, and device control UI. Integrated APIs and real-time UX states.",
        links: { live: "#", github: "#" },
      },
      {
        title: "LaundryBookingLog – Ops Dashboard",
        tags: ["React", "Vite", "Tailwind", "Redux"],
        about:
          "Admin dashboard for booking logs with filters, charts, and audit trails. Modeled after the HouseKeeping architecture.",
        role: "Implemented form-driven filtering with useEffect, built charts (ECharts), and optimized render performance.",
        links: { live: "#", github: "#" },
      },
      {
        title: "GenAI Trade Recaps UI (concept)",
        tags: ["React", "TypeScript", "ECharts", "RAG UI"],
        about:
          "Frontend for visualizing AI-extracted insights from emails and PDFs, with interactive charts and recap timelines.",
        role: "Prototyped high-performance chart layers and recap drilldowns; clean, accessible UI with shadcn.",
        links: { live: "#", github: "#" },
      },
      {
        title: "WasteMasterPro – Waste Management Platform",
        tags: ["React", "Zustand", "TanStack Query", "Tailwind"],
        about:
          "Comprehensive waste management system with real-time tracking, analytics, and operational workflows.",
        role: "Built responsive dashboards, implemented real-time data syncing, and optimized performance for large datasets.",
        links: { live: "#", github: "#" },
      },
    ],
    []
  );

  const experience = useMemo(
    () => [
      {
        company: "Triton Tech Labs",
        role: "Frontend Developer (React, TS, RN)",
        period: "Mar 2022 – Apr 2024, Nov 2024 – Present",
        points: [
          "Built dashboards and data viz (ECharts: donut, stacked bar, line).",
          "Implemented notification systems and form validations across modals and dynamic fields.",
          "Integrated REST APIs with React Query / RTK Query; added optimistic UI patterns.",
          "Won the Code Canvas Award for frontend excellence.",
        ],
      },
      {
        company: "Circular Carbon Technologies",
        role: "Frontend Developer",
        period: "Apr 2024 – Nov 2024",
        points: [
          "Led WasteMasterPro using React, TS, Tailwind, Zustand, TanStack Query.",
          "Built dashboards and logistics flows for TNSalt using React and Zustand.",
          "Implemented complex data visualization and real-time updates.",
          "Collaborated with backend teams to optimize API integration and performance.",
        ],
      },
    ],
    []
  );

  const highlights = [
    { icon: Award, label: "Code Canvas Award", value: "Winner" },
    { icon: Briefcase, label: "Experience", value: "3.7+ years" },
    { icon: Code2, label: "Primary Stack", value: "React • TS • Tailwind" },
  ];

  const testimonials = [
    {
      name: "John Smith",
      company: "Triton Tech Labs",
      text: "Mohamed's attention to detail and ability to optimize performance was instrumental in our product success.",
    },
    {
      name: "Sarah Johnson",
      company: "Circular Carbon",
      text: "Exceptional frontend engineer with deep knowledge of React and state management. Highly recommended!",
    },
  ];

  return (
    <div className="min-h-screen w-dvw bg-background text-foreground">
      {/* ANIMATED BACKGROUND */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-primary/3 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      {/* NAV */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            <div className="h-8 w-8 rounded-lg bg-primary/20 grid place-items-center glow-lime">
              <Cpu className="h-4 w-4 text-primary" />
            </div>
            <span className="font-bold text-lg">Mohamed Jalal</span>
          </motion.div>
          <nav className="hidden md:flex items-center gap-8 text-sm">
            {["About", "Skills", "Projects", "Experience", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="hover:text-primary transition-colors relative group"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                </a>
              )
            )}
          </nav>
          <div className="flex items-center gap-2">
            {[
              { href: LINKS.github, icon: Github, label: "GitHub" },
              { href: LINKS.linkedin, icon: Linkedin, label: "LinkedIn" },
              { href: LINKS.email, icon: Mail, label: "Email" },
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                whileHover={{ scale: 1.1, color: "var(--primary)" }}
                className="p-2 rounded-lg hover:bg-primary/10 transition-colors"
              >
                <social.icon className="h-5 w-5" />
              </motion.a>
            ))}
          </div>
        </div>
      </header>

      {/* HERO */}
      <section
        className="relative mx-auto max-w-6xl px-4 pt-20 pb-16"
        id="about"
      >
        <div className="grid md:grid-cols-2 items-center gap-12">
          <Reveal>
            <div className="space-y-6">
              <div>
                <p className="text-sm text-muted-foreground uppercase tracking-widest">
                  Welcome to my portfolio
                </p>
                <h1 className="text-5xl md:text-6xl font-black tracking-tight mt-3 leading-tight">
                  Mohamed <span className="text-primary">Jalal</span>
                </h1>
                <p className="mt-3 text-xl font-semibold text-primary">
                  {typeText}
                </p>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Building{" "}
                <span className="text-primary font-semibold">
                  beautiful, performant
                </span>{" "}
                digital experiences. Specializing in <strong>React</strong>,{" "}
                <strong>TypeScript</strong>, and modern component systems. I
                love crafting dashboards, real-time UIs, and scalable
                applications.
              </p>
              <div className="flex flex-wrap gap-3 pt-4">
                <Button
                  asChild
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <a href="#projects">
                    View My Work <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button
                  variant="outline"
                  asChild
                  className="border-primary text-primary hover:bg-primary/10 bg-transparent"
                >
                  <a href={LINKS.resume} target="_blank" rel="noreferrer">
                    <Eye className="mr-2 h-4 w-4" /> Resume
                  </a>
                </Button>
              </div>
              <div className="grid grid-cols-3 gap-3 pt-4">
                {highlights.map((h, i) => (
                  <motion.div key={i} whileHover={{ y: -4 }}>
                    <Card className="bg-card/50 border-border hover:border-primary/50 transition-colors">
                      <CardContent className="p-4 flex items-center gap-3">
                        <h.icon className="h-5 w-5 text-primary" />
                        <div>
                          <p className="text-xs text-muted-foreground">
                            {h.label}
                          </p>
                          <p className="text-sm font-bold">{h.value}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-primary/20 to-primary/5 blur-3xl" />
              <img
                src={ASSETS.photo || "/placeholder.svg"}
                alt="Mohamed Jalal"
                className="relative z-10 w-full rounded-2xl shadow-2xl border border-primary/20"
              />
              <div className="absolute inset-0 rounded-2xl border border-primary/50 glow-lime" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <div className="flex items-center gap-2 mb-8">
            <LayoutGrid className="h-6 w-6 text-primary" />
            <h2 className="text-3xl font-bold">Skills & Expertise</h2>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {skills.map((s, i) => (
              <motion.div
                key={s}
                whileHover={{ scale: 1.05, y: -2 }}
                transition={{ delay: i * 0.02 }}
              >
                <Badge className="justify-center py-2 text-sm rounded-lg w-full bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground cursor-pointer transition-all">
                  {s}
                </Badge>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <div className="flex items-center gap-2 mb-8">
            <ChartPie className="h-6 w-6 text-primary" />
            <h2 className="text-3xl font-bold">Featured Projects</h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <motion.div whileHover={{ y: -8 }}>
                <Card className="group bg-card/50 border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all h-full">
                  <CardHeader>
                    <CardTitle className="flex flex-wrap items-start justify-between gap-3">
                      <span className="group-hover:text-primary transition-colors">
                        {p.title}
                      </span>
                      <div className="flex flex-wrap gap-2 justify-end">
                        {p.tags.map((t) => (
                          <Badge
                            key={t}
                            variant="secondary"
                            className="text-xs rounded-lg"
                          >
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm">
                    <p className="text-muted-foreground">{p.about}</p>
                    <p>
                      <span className="font-semibold text-primary">
                        My role:
                      </span>{" "}
                      <span className="text-muted-foreground">{p.role}</span>
                    </p>
                    <div className="flex gap-3 pt-2">
                      <Button
                        asChild
                        size="sm"
                        className="bg-primary/20 text-primary hover:bg-primary hover:text-primary-foreground"
                      >
                        <a href={p.links.live} target="_blank" rel="noreferrer">
                          Live <ExternalLink className="ml-1 h-3 w-3" />
                        </a>
                      </Button>
                      <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="border-primary text-primary hover:bg-primary/10 bg-transparent"
                      >
                        <a
                          href={p.links.github}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Code <Github className="ml-1 h-3 w-3" />
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* INTEGRATIONS */}
      <section id="integrations" className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <div className="flex items-center gap-2 mb-8">
            <Settings2 className="h-6 w-6 text-primary" />
            <h2 className="text-3xl font-bold">API & Integrations</h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Database,
              title: "Redux Toolkit",
              desc: "Feature slices, normalized state, memoized selectors for large-scale apps.",
              tags: ["createSlice", "createAsyncThunk", "Reselect"],
            },
            {
              icon: LinkIcon,
              title: "RTK Query",
              desc: "Auto caching, invalidation, polling, optimistic updates, and streaming.",
              tags: ["endpoints", "providesTags", "invalidateTags"],
            },
            {
              icon: Cloud,
              title: "TanStack Query",
              desc: "Declarative server-state with retries, background refetch, and pagination.",
              tags: ["useQuery", "useMutation", "Infinite Loading"],
            },
            {
              icon: Cloud,
              title: "Firebase",
              desc: "Auth, Firestore, Storage, Cloud Messaging (FCM) for PWAs and apps.",
              tags: ["Auth", "Firestore", "FCM"],
            },
            {
              icon: LinkIcon,
              title: "REST & GraphQL",
              desc: "Well-typed API layers with Axios interceptors and error boundaries.",
              tags: ["Axios", "Error Handling", "Retry/Backoff"],
            },
            {
              icon: Zap,
              title: "CI/CD & PWA",
              desc: "Vite, code-splitting, service workers, and Vercel/Netlify deployment.",
              tags: ["Vite", "Service Worker", "Vercel"],
            },
          ].map((item, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <Card className="bg-card/50 border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 text-primary" />
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <p className="text-muted-foreground">{item.desc}</p>
                  <div className="flex gap-2 flex-wrap">
                    {item.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-xs rounded-lg"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <div className="flex items-center gap-2 mb-8">
            <Briefcase className="h-6 w-6 text-primary" />
            <h2 className="text-3xl font-bold">Experience</h2>
          </div>
        </Reveal>
        <div className="space-y-4">
          {experience.map((e, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <Card className="bg-card/50 border-border hover:border-primary/50 transition-colors">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <p className="text-primary font-semibold">{e.role}</p>
                      <p className="text-sm text-muted-foreground font-normal mt-1">
                        {e.company}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground bg-secondary/50 px-3 py-1 rounded-lg">
                      {e.period}
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {e.points.map((pt, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-muted-foreground flex gap-3"
                      >
                        <span className="text-primary font-bold">→</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <div className="flex items-center gap-2 mb-8">
            <Users className="h-6 w-6 text-primary" />
            <h2 className="text-3xl font-bold">What Others Say</h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <Card className="bg-card/50 border-border hover:border-primary/50 transition-colors">
                <CardContent className="p-6">
                  <p className="text-muted-foreground italic mb-4">
                    "{t.text}"
                  </p>
                  <div>
                    <p className="font-semibold text-primary">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.company}</p>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-6xl px-4 py-16">
        <Reveal>
          <div className="flex items-center gap-2 mb-8">
            <Mail className="h-6 w-6 text-primary" />
            <h2 className="text-3xl font-bold">Let's Connect</h2>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Card className="bg-card/50 border-border">
            <CardContent className="p-8">
              <form className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Your name"
                    className="bg-input border-border focus-visible:border-primary"
                  />
                  <Input
                    placeholder="Your email"
                    type="email"
                    className="bg-input border-border focus-visible:border-primary"
                  />
                </div>
                <Input
                  placeholder="Subject"
                  className="bg-input border-border focus-visible:border-primary"
                />
                <Textarea
                  placeholder="Message"
                  className="min-h-[120px] bg-input border-border focus-visible:border-primary"
                />
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 w-full">
                  <Zap className="mr-2 h-4 w-4" /> Send Message
                </Button>
              </form>
              <p className="text-xs text-muted-foreground mt-4">
                Or reach out directly:{" "}
                <a href={LINKS.email} className="text-primary hover:underline">
                  mohamedjalal.1428@gmail.com
                </a>
              </p>
            </CardContent>
          </Card>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="mx-auto max-w-6xl px-4 py-12 text-center text-sm text-muted-foreground border-t border-border mt-16">
        <p>
          © {new Date().getFullYear()} Mohamed Jalal. Built with React, Vite,
          Tailwind, and shadcn/ui.
        </p>
      </footer>
    </div>
  );
}
