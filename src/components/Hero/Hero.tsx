"use client";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import ExternalLinkIcon from "@/components/ExternalLinkIcon";
import githubStats from "@/data/github-stats.json";

const metrics = [
  { value: githubStats.stars.toLocaleString(), label: "Stars on original work" },
  { value: githubStats.repositories.toLocaleString(), label: "Original repositories" },
  { value: "3+", label: "Years building" },
  { value: "4", label: "Published packages" },
];

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/amanpreet-singh-9a1929211" },
  { label: "Email", href: "mailto:amanpreetsinghjhiwant7@gmail.com" },
];

type TermLine = { kind: "cmd" | "out"; text: string };

const SCRIPT: { cmd: string; out: string[] }[] = [
  { cmd: "whoami", out: ["amanpreet singh — ai & infrastructure engineer"] },
  { cmd: "cat ~/focus.txt", out: ["developer tools · infrastructure · ai systems"] },
  {
    cmd: "gh repo list --limit 4",
    out: ["friday  mcpify  phantomops  termlet", `(+${Math.max(githubStats.repositories - 4, 0)} more original repositories)`],
  },
  { cmd: "systemctl status oss-maintenance", out: ["● active — shipping & maintaining open source"] },
];

const MAX_LINES = 9;

function useTerminalScript() {
  const [lines, setLines] = useState<TermLine[]>([]);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLines(
        SCRIPT.flatMap((s) => [
          { kind: "cmd" as const, text: s.cmd },
          ...s.out.map((o) => ({ kind: "out" as const, text: o })),
        ]).slice(-MAX_LINES)
      );
      return;
    }

    let cancelled = false;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const push = (incoming: TermLine[]) =>
      setLines((prev) => [...prev, ...incoming].slice(-MAX_LINES));

    (async () => {
      await sleep(700);
      while (!cancelled) {
        for (const step of SCRIPT) {
          for (let i = 1; i <= step.cmd.length; i++) {
            if (cancelled) return;
            setDraft(step.cmd.slice(0, i));
            await sleep(45 + Math.random() * 55);
          }
          await sleep(280);
          if (cancelled) return;
          push([{ kind: "cmd", text: step.cmd }]);
          setDraft("");
          for (const out of step.out) {
            await sleep(110);
            if (cancelled) return;
            push([{ kind: "out", text: out }]);
          }
          await sleep(1500);
        }
        await sleep(2800);
        if (cancelled) return;
        setLines([]);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return { lines, draft };
}

function TerminalWindow() {
  const { lines, draft } = useTerminalScript();

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950/90 shadow-2xl shadow-emerald-500/5 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-zinc-800 bg-zinc-900/60">
        <span className="w-3 h-3 rounded-full bg-red-500/70" />
        <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
        <span className="w-3 h-3 rounded-full bg-green-500/70" />
        <span className="ml-3 font-mono text-xs text-zinc-500">aman@dev: ~</span>
      </div>
      <div className="terminal-scan h-[300px] sm:h-[320px] p-5 flex flex-col justify-end overflow-hidden font-mono text-[13px] leading-6">
        {lines.map((l, i) =>
          l.kind === "cmd" ? (
            <p key={i} className="text-zinc-100 break-all">
              <span className="text-accent">$ </span>
              {l.text}
            </p>
          ) : (
            <p key={i} className="text-zinc-500 break-all pl-3">
              {l.text}
            </p>
          )
        )}
        <p className="text-zinc-100 break-all">
          <span className="text-accent">$ </span>
          {draft}
          <span className="cursor-blink" aria-hidden />
        </p>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-16">
      <div className="absolute inset-0 bg-grid pointer-events-none" aria-hidden />
      <div
        className="absolute -top-40 left-1/4 w-[600px] h-[600px] rounded-full bg-emerald-500/10 blur-[130px] pointer-events-none"
        aria-hidden
      />
      <div
        className="absolute top-1/3 -right-40 w-[500px] h-[500px] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none"
        aria-hidden
      />

      <div className="relative max-w-6xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="inline-flex items-center gap-2 font-mono text-xs md:text-sm text-zinc-400 border border-zinc-800 rounded-full px-3 py-1.5 bg-zinc-900/60">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Backend Developer @ Code Samdevx
            </p>

            <h1 className="mt-8 text-5xl sm:text-6xl font-bold tracking-tight text-white leading-[1.08]">
              Hi, I&apos;m Amanpreet.
              <br />
              <span className="text-zinc-500">I build dev tools, infra &amp;</span>
              <br />
              <span className="text-accent text-glow">AI systems.</span>
            </h1>

            <p className="mt-8 max-w-xl text-lg text-zinc-400 leading-relaxed">
              AI &amp; infrastructure engineer and open-source maintainer — building developer tools, infrastructure
              software, and AI systems from low-level implementations to usable applications. Open-source contributor to{" "}
              <a
                href="https://github.com/deepset-ai/haystack"
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-200 underline decoration-zinc-700 underline-offset-4 hover:decoration-accent"
              >
                deepset-ai/haystack
              </a>
              .
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="px-6 py-3 rounded-md bg-accent text-zinc-950 font-semibold hover:brightness-110 transition"
              >
                View projects
              </a>
              <a
                href="https://github.com/Amanbig"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-6 py-3 rounded-md border border-zinc-700 text-zinc-200 hover:border-zinc-500 transition"
              >
                Explore GitHub
                <ExternalLinkIcon />
              </a>
              <div className="flex items-center gap-4 ml-1 font-mono text-sm text-zinc-500">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <TerminalWindow />
          </motion.div>
        </div>

        <motion.dl
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-800 border border-zinc-800 rounded-xl overflow-hidden"
        >
          {metrics.map((m) => (
            <div key={m.label} className="bg-zinc-950 p-6">
              <dt className="sr-only">{m.label}</dt>
              <dd className="text-3xl md:text-4xl font-bold text-white">{m.value}</dd>
              <p className="mt-1 text-sm text-zinc-500">{m.label}</p>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
