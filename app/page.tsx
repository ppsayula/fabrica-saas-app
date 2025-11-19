export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Encabezado superior */}
      <header className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/80">
        <div>
          <p className="text-[11px] text-slate-500 uppercase tracking-[0.25em]">
            Fábrica SAAS
          </p>
          <h1 className="text-xl md:text-2xl font-semibold mt-1">
            Panel principal
          </h1>
        </div>
        <span className="text-[11px] text-slate-400">
          Versión base · {new Date().getFullYear()}
        </span>
      </header>

      {/* Contenido */}
      <div className="flex-1 p-6 space-y-6 bg-slate-950">
        <p className="text-sm text-slate-400 max-w-2xl">
          Este es tu tablero central para ir conectando proyectos, agentes e
          integraciones (Supabase, n8n, Claude, IoT, laboral, fiscal, etc.)
          para tus empresas. Hoy es solo el cascarón, pero ya está listo para
          crecer sesión por sesión.
        </p>

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
            <h2 className="text-sm font-semibold mb-1">Proyectos</h2>
            <p className="text-xs text-slate-400 mb-3">
              Aquí listarás los productos SAAS que vayas construyendo.
            </p>
            <button className="text-xs rounded-lg bg-slate-100 text-slate-900 px-3 py-1 font-medium">
              + Nuevo proyecto
            </button>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
            <h2 className="text-sm font-semibold mb-1">Agentes IA</h2>
            <p className="text-xs text-slate-400 mb-3">
              Panel para tus multiagentes: laboral, fiscal, IoT, agrícola,
              riesgo, etc.
            </p>
            <button className="text-xs rounded-lg border border-slate-600 px-3 py-1 text-slate-200">
              Ver diseño pendiente
            </button>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
            <h2 className="text-sm font-semibold mb-1">Integraciones</h2>
            <p className="text-xs text-slate-400 mb-3">
              Conexiones con Supabase, n8n, Telegram, Power BI y otros sistemas.
            </p>
            <button className="text-xs rounded-lg border border-slate-600 px-3 py-1 text-slate-200">
              Planear integraciones
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/30 p-4 text-xs text-slate-400">
          Este tablero es la base. En cada nueva sesión bajaremos un flujo
          real de tus empresas (laboral, fiscal, IoT, agrícola…), lo conectamos
          aquí y lo dejamos listo para automatizarlo o venderlo como SAAS.
        </div>
      </div>
    </div>
  );
}
