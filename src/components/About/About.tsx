"use client";
import { motion } from "motion/react";
import SectionHeading from "@/components/SectionHeading";

const highlights = [
  {
    title: "AI Systems & LLMs",
    desc: "LLM internals from scratch (forge-gpt, ForgeVLM), RAG pipelines, agents and multi-provider orchestration.",
  },
  {
    title: "Infrastructure & DevOps",
    desc: "Docker, Kubernetes, observability with Prometheus/Grafana/Loki, and self-hosted secrets management.",
  },
  {
    title: "Developer Tooling",
    desc: "Creator of termlet, dockit, PhantomOps, ManUp, DevOrch, runapi and mcpify.",
  },
  {
    title: "Open Source Maintainer",
    desc: "88 public repositories; merged PRs in deepset-ai/haystack and haystack-core-integrations.",
  },
];

const exploring = [
  "LLM internals — transformers, training & inference",
  "AI systems — RAG, agents & model serving",
  "Systems engineering — memory & performance",
  "Infrastructure — containers & distributed systems",
  "Developer experience — CLIs & desktop apps",
  "Open source — build, ship & maintain",
];

export default function About() {
  return (
    <section id="about" className="py-24 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading command="whoami" title="About me" />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 space-y-5 text-zinc-400 leading-relaxed text-lg"
          >
            <p>
              I&apos;m <span className="text-white font-medium">Amanpreet Singh</span>, an AI &amp; infrastructure
              engineer and open-source maintainer based in Chandigarh, India. I build developer tools, infrastructure
              software, and AI systems — from low-level implementations to usable applications.
            </p>
            <p>
              I&apos;ve engineered RAG systems for government clients (JAC, NDMC), shipped ride-sharing and event
              platforms, and currently architect backends at Code Samdevx. In open source, I maintain{" "}
              <span className="text-zinc-200">88 public repositories</span> — including{" "}
              <a href="https://github.com/Amanbig/PhantomOps" target="_blank" rel="noopener noreferrer" className="text-zinc-200 hover:text-accent">PhantomOps</a>,{" "}
              <a href="https://github.com/Amanbig/dockit" target="_blank" rel="noopener noreferrer" className="text-zinc-200 hover:text-accent">dockit</a>,{" "}
              <a href="https://github.com/Amanbig/termlet" target="_blank" rel="noopener noreferrer" className="text-zinc-200 hover:text-accent">termlet</a>,{" "}
              <a href="https://github.com/Amanbig/ManUp" target="_blank" rel="noopener noreferrer" className="text-zinc-200 hover:text-accent">ManUp</a>,{" "}
              <a href="https://github.com/Amanbig/mcpify" target="_blank" rel="noopener noreferrer" className="text-zinc-200 hover:text-accent">mcpify</a> and{" "}
              <a href="https://github.com/Amanbig/runapi" target="_blank" rel="noopener noreferrer" className="text-zinc-200 hover:text-accent">runapi</a>{" "}
              — and contribute to{" "}
              <a href="https://github.com/deepset-ai/haystack" target="_blank" rel="noopener noreferrer" className="text-zinc-200 hover:text-accent">deepset-ai/haystack</a>.
            </p>
            <p>
              I enjoy building systems that continue to work long after the first release: keep them simple before
              making them clever, measure performance instead of guessing, and ship early to learn from real usage.
            </p>

            <div className="pt-4">
              <p className="font-mono text-sm text-accent mb-3">
                <span className="text-zinc-600">$ </span>
                cat currently-exploring.txt
              </p>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-base">
                {exploring.map((i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-accent font-mono">›</span>
                    <span className="text-zinc-300">{i}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          <div className="lg:col-span-2 grid grid-cols-1 gap-4">
            {highlights.map((h, i) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 hover:border-zinc-700 transition-colors"
              >
                <h3 className="font-semibold text-white">{h.title}</h3>
                <p className="mt-1 text-sm text-zinc-400 leading-relaxed">{h.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
