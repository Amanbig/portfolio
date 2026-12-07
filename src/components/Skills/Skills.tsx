"use client";
import { motion } from "motion/react";
import SectionHeading from "@/components/SectionHeading";

const skillGroups: Record<string, string[]> = {
  Languages: ["Python", "Go", "TypeScript", "JavaScript", "C", "Rust", "Dart", "SQL", "Bash"],
  "Frontend & Desktop": ["React", "Next.js", "Tailwind CSS", "Tauri", "Flutter", "shadcn/ui"],
  Backend: ["FastAPI", "Node.js", "Express", "NestJS", "Django", "SQLAlchemy"],
  "Databases & Caches": ["PostgreSQL", "MongoDB", "Redis", "SQLite", "Qdrant", "Supabase"],
  "AI / ML": ["PyTorch", "TensorFlow", "Hugging Face", "Transformers", "RAG", "AI Agents", "Whisper / TTS"],
  "Infrastructure & DevOps": ["Linux", "Docker", "Kubernetes", "Nginx", "AWS", "GitHub Actions", "CI/CD", "Prometheus / Grafana"],
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          command="cat skills.json"
          title="Tech stack"
          subtitle="Technologies I use to build developer tools, infrastructure software and AI systems."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skillGroups).map(([group, skills], i) => (
            <motion.div
              key={group}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 hover:border-zinc-700 transition-colors"
            >
              <h3 className="font-mono text-sm text-accent mb-4">{group}</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="text-sm text-zinc-300 border border-zinc-800 bg-zinc-950 rounded-md px-3 py-1.5 hover:border-zinc-600 transition-colors"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
