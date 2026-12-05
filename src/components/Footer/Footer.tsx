const socials = [
  { label: "GitHub", href: "https://github.com/Amanbig" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/amanpreet-singh-9a1929211" },
  { label: "Email", href: "mailto:amanpreetsinghjhiwant7@gmail.com" },
];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-900 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
        <p>© {new Date().getFullYear()} Amanpreet Singh</p>
        <div className="flex items-center gap-5 font-mono text-xs">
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
        <p className="font-mono text-xs">Built with Next.js, Tailwind CSS &amp; Motion</p>
      </div>
    </footer>
  );
}
