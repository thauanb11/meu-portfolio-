"use client";

import { useEffect, useRef, useState } from "react";
import { Code2, Pause, Play, Terminal } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

const snippets = [
  {
    id: "python", label: "Python", file: "auditmaster / browser.py", stack: "PY / CDP",
    summary: "Automação com Python", caption: ["Uma necessidade real.", "Um projeto em construção."],
    lines: [
      "def encontrar_aba(conexao, url):",
      "    abas = listar_abas(conexao)",
      "    for aba in abas:",
      '        if aba["url"] == url:',
      "            return aba",
      "    return None",
    ],
  },
  {
    id: "node", label: "Node.js", file: "exemplo / health.js", stack: "JS / NODE",
    summary: "Exemplo de API com Node.js", caption: ["Respostas claras.", "Integrações bem organizadas."],
    lines: [
      'app.get("/health", (_req, res) => {',
      "  res.json({",
      '    status: "ok",',
      '    service: "minha-api",',
      "  });",
      "});",
    ],
  },
  {
    id: "react", label: "React / TS", file: "portfólio / page.tsx", stack: "REACT / TS",
    summary: "Componentes com React e TypeScript", caption: ["Componentes reutilizáveis.", "Interfaces que fazem sentido."],
    lines: [
      "type Props = { items: string[] };",
      "function Tags({ items }: Props) {",
      '  return <div className="tags">',
      "    {items.map(item => <span",
      "      key={item}>{item}</span>)}",
      "  </div>; }",
    ],
  },
];

function CodeLine({ text }: { text: string }) {
  return <>{text.split(/("[^"]*"|\b(?:def|for|in|if|return|None|function|type|encontrar_aba|Tags|get|json)\b)/g).map((token, index) => {
    const className = token.startsWith('"') ? "code-green" : /^(encontrar_aba|Tags|get|json)$/.test(token) ? "code-gold" : /^(def|for|in|if|return|None|function|type)$/.test(token) ? "code-purple" : undefined;
    return <span key={index} className={className}>{token}</span>;
  })}</>;
}

export default function CodeShowcase() {
  const [active, setActive] = useState("python");
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [visible, setVisible] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const snippet = snippets.find(item => item.id === active) ?? snippets[0];

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => setReducedMotion(motion.matches);
    onMotion(); motion.addEventListener("change", onMotion);
    let inView = true;
    const updateVisibility = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(entries => { inView = entries[0].isIntersecting; updateVisibility(); });
    if (root.current) observer.observe(root.current);
    document.addEventListener("visibilitychange", updateVisibility);
    return () => { motion.removeEventListener("change", onMotion); document.removeEventListener("visibilitychange", updateVisibility); observer.disconnect(); };
  }, []);

  useEffect(() => {
    if (paused || hovered || focused || reducedMotion || !visible) return;
    const timer = window.setInterval(() => setActive(current => {
      const next = (snippets.findIndex(item => item.id === current) + 1) % snippets.length;
      return snippets[next].id;
    }), 8000);
    return () => window.clearInterval(timer);
  }, [paused, hovered, focused, reducedMotion, visible]);

  return <div ref={root} className="hero-code" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    <div className="code-label"><span className="mono">BUILDING WITH PURPOSE</span><span className="mono">&lt;/&gt;</span></div>
    <div className="terminal-window">
      <Tabs value={active} onValueChange={setActive} className="code-showcase">
        <div className="terminal-bar"><div className="window-dots" aria-hidden="true"><i /><i /><i /></div><span>{snippet.file}</span><Code2 size={15} aria-hidden="true" /></div>
        {snippets.map(item => <TabsContent key={item.id} value={item.id} className="snippet-panel">
          <div className="code-body snippet-code" aria-label={item.summary}>{item.lines.map((line, index) => <div key={index}><span className="line-no" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><code><CodeLine text={line} /></code></div>)}</div>
        </TabsContent>)}
        <div className="terminal-footer"><Terminal size={14} aria-hidden="true" /><span>Da lógica à solução.</span><span className="snippet-position mono">{String(snippets.indexOf(snippet) + 1).padStart(2, "0")} / 03</span></div>
        <div className="snippet-controls"><TabsList className="snippet-tabs" aria-label="Escolher trecho de código">{snippets.map(item => <TabsTrigger key={item.id} value={item.id}>{item.label}</TabsTrigger>)}</TabsList>
          {!reducedMotion && <Button variant="ghost" size="icon" className="snippet-pause" aria-label={paused ? "Retomar alternância automática" : "Pausar alternância automática"} aria-pressed={paused} onClick={() => setPaused(current => !current)}>{paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}</Button>}
        </div>
      </Tabs>
    </div>
    <div className="code-caption"><span className="code-caption-mark" aria-hidden="true">+</span><p>{snippet.caption[0]}<br /><strong>{snippet.caption[1]}</strong></p><span className="mono">{snippet.stack}</span></div>
  </div>;
}
