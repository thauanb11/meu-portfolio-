import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thauan Bruno | Desenvolvimento Web & Automação",
  description: "Portfólio de Thauan Bruno: desenvolvimento Full Stack, Python, React, TypeScript e projetos de software. Conheça AuditMaster e outros trabalhos.",
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  );
}
