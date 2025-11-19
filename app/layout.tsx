import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fábrica SAAS",
  description: "Panel base de Pepe para proyectos SAAS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${inter.className} bg-slate-950 text-slate-100 antialiased`}
      >
        <div className="min-h-screen flex">
          {/* Sidebar */}
          <aside className="hidden md:flex md:flex-col w-64 border-r border-slate-800 bg-slate-900/60 backdrop-blur px-6 py-6">
            <div className="mb-8">
              <div className="text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-400">
                FÁBRICA
              </div>
              <div className="text-xl font-bold">SAAS</div>
              <div className="text-[11px] text-slate-500 mt-1">
                Taller de proyectos de Pepe
              </div>
            </div>

            <nav className="space-y-2 text-sm flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 mb-2">
                Navegación
              </p>
              <button className="w-full text-left px-3 py-2 rounded-lg bg-slate-800 text-slate-50 text-sm">
                Dashboard
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800/70 text-slate-300">
                Proyectos
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800/70 text-slate-300">
                Agentes IA
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800/70 text-slate-300">
                Integraciones
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-800/70 text-slate-300">
                Configuración
              </button>
            </nav>

            <div className="mt-4 pt-4 border-t border-slate-800 text-[11px] text-slate-500">
              Sesión: Pepe (ppsayula)
            </div>
          </aside>

          {/* Contenido principal */}
          <main className="flex-1 bg-slate-950">{children}</main>
        </div>
      </body>
    </html>
  );
}

