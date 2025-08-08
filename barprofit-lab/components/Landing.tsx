"use client";
import React, { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Sparkles, CalendarClock, Shield, Users, Phone, Mail, MapPin, Link as LinkIcon } from "lucide-react";

export default function Landing() {
  const [claimed, setClaimed] = useState(34);
  const slots = useMemo(() => Math.max(0, 50 - claimed), [claimed]);
  const reservedLast24h = 34;

  const brand = { primary: "#5E2BFF", secondary: "#14B8A6", dark: "#0B1020", light: "#F7F7FB" };

  const features = [
    { title: "+5–15% margen neto", desc: "Detectamos sustituciones de etiquetas, pricing y mix para mejorar rentabilidad sin subir precios." },
    { title: "Metodología probada", desc: "Revisión express de compras e inventario + plan de acción en 7 días." },
    { title: "Enfoque por canal", desc: "HORECA, retail premium y eventos; tácticas específicas por segmento." },
  ];

  const segments = ["Hoteles 4–5*","Restaurantes & Bares","Licorerías premium","Eventos & catering"];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    alert("¡Gracias! Te contactaremos para agendar tu diagnóstico.");
  }

  return (
    <div className="min-h-screen bg-[color:var(--light)] text-slate-800">
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl" style={{ background: `linear-gradient(135deg, ${brand.primary}, ${brand.secondary})` }} />
            <div className="font-semibold text-slate-900">BarProfit Lab</div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#metodo" className="hover:text-slate-900 text-slate-600">Método</a>
            <a href="#oferta" className="hover:text-slate-900 text-slate-600">Oferta</a>
            <a href="#casos" className="hover:text-slate-900 text-slate-600">Resultados</a>
            <a href="#contacto" className="hover:text-slate-900 text-slate-600">Agenda</a>
          </nav>
          <a href="#contacto" className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 hover:border-slate-400">
            <CalendarClock className="h-4 w-4" />
            <span>Agenda diagnóstico</span>
          </a>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 opacity-70" style={{ background: `radial-gradient(1200px 500px at 10% -10%, ${brand.primary}15, transparent), radial-gradient(1200px 500px at 90% -20%, ${brand.secondary}10, transparent)` }} />
          <div className="max-w-6xl mx-auto px-4 pt-16 pb-10 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex flex-col items-start gap-2">
                <div className="inline-flex items-center gap-2 text-xs font-medium px-3 py-1 rounded-full border border-slate-200 bg-white/70">
                  <Sparkles className="h-4 w-4" /> Programa limitado: quedan <strong className="mx-1">{slots}</strong> de 50 diagnósticos gratuitos
                </div>
                <div className="inline-flex items-center gap-2 text-[11px] font-medium px-2.5 py-1 rounded-full border border-slate-200 bg-white/70 text-slate-700">
                  <Users className="h-3.5 w-3.5" /> Últimas 24h: <strong className="mx-1">{reservedLast24h}</strong> lugares apartados
                </div>
              </div>
              <h1 className="mt-5 text-4xl md:text-5xl font-semibold leading-tight text-slate-900">
                Aumenta el margen de tu carta de bebidas <span style={{ color: brand.primary }}>sin subir precios</span>
              </h1>
              <p className="mt-4 text-lg text-slate-600">Consultoría especializada para hoteles, restaurantes, bares y retail premium. Revisamos tu inventario y compras y te entregamos un plan accionable en 7 días.</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a href="#contacto" className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-white shadow-sm" style={{ background: `linear-gradient(135deg, ${brand.primary}, ${brand.secondary})` }}>
                  Agenda tu diagnóstico <ArrowRight className="h-4 w-4" />
                </a>
                <a href="#metodo" className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl border border-slate-300">
                  Ver método
                </a>
              </div>
              <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-600">
                {segments.map((s, i) => (
                  <div key={i} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 bg-white/70">
                    {s}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white/60 backdrop-blur">
                <img
                  src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1600&auto=format&fit=crop"
                  alt="Consultores analizando datos de bebidas"
                  className="w-full h-64 md:h-80 object-cover"
                />
                <div className="p-4 md:p-5">
                  <div className="text-sm text-slate-600">Equipo consultor especializado en revenue & bebidas</div>
                </div>
              </div>
              <div className="mt-6 rounded-3xl p-1" style={{ background: `linear-gradient(135deg, ${brand.primary}33, ${brand.secondary}33)` }}>
                <div className="rounded-3xl bg-white p-6 shadow-lg">
                  <h3 className="font-semibold text-slate-900">Lo que obtienes</h3>
                  <ul className="mt-3 space-y-3">
                    {features.map((f, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-1 h-5 w-5" style={{ color: brand.secondary }} />
                        <div>
                          <div className="font-medium text-slate-900">{f.title}</div>
                          <div className="text-sm text-slate-600">{f.desc}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 text-xs text-slate-500 flex items-center gap-2">
                    <Shield className="h-4 w-4" /> Información confidencial; NDA disponible a solicitud.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="metodo" className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-900">Método BarProfit (3 pasos)</h2>
            <p className="mt-2 text-slate-600 max-w-2xl">Diagnóstico rápido para encontrar margen escondido: sustituciones de etiquetas, pricing inteligente, bundles y activaciones en barra.</p>
            <div className="mt-8 grid md:grid-cols-3 gap-6">
              {[{n:1,t:"Llamada 20 min (gratis)",d:"Explicamos el método y confirmamos encaje."},{n:2,t:"Datos de compra & inventario",d:"Carga simple vía hoja de cálculo o ERP."},{n:3,t:"Plan de rentabilidad",d:"Quick wins, sustituciones y proyección de margen."}].map((s)=> (
                <div key={s.n} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="text-sm font-semibold text-slate-500">Paso {s.n}</div>
                  <div className="mt-2 text-lg font-semibold text-slate-900">{s.t}</div>
                  <div className="mt-1 text-slate-600">{s.d}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="oferta" className="py-16" style={{ background: `${brand.primary}0D` }}>
          <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-semibold text-slate-900">Oferta limitada a 50 diagnósticos</h2>
              <p className="mt-3 text-slate-700">Regalamos 50 diagnósticos a negocios con alto potencial en CDMX, Guadalajara, Monterrey, Cancún y zonas turísticas. En 20–30 minutos validamos el encaje y agendamos la revisión de inventario.</p>
              <ul className="mt-4 space-y-2 text-slate-700">
                <li className="flex gap-2"><CheckCircle2 className="h-5 w-5" style={{ color: brand.secondary }} /> Entregable con quick wins + proyección de margen.</li>
                <li className="flex gap-2"><CheckCircle2 className="h-5 w-5" style={{ color: brand.secondary }} /> Sugerencias de sustitución por marcas con mejor margen.</li>
                <li className="flex gap-2"><CheckCircle2 className="h-5 w-5" style={{ color: brand.secondary }} /> Plan de activaciones y bundles por canal.</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="text-sm font-semibold text-slate-500">Quedan</div>
              <div className="text-5xl font-bold text-slate-900 mt-1">{slots} <span className="text-base font-medium text-slate-500">/ 50</span></div>
              <div className="mt-2 text-sm text-slate-600">Últimas 24h: {reservedLast24h} lugares apartados.</div>
              <div className="mt-4 text-slate-600 text-sm">Reserva tu lugar. Si se agotan, abrimos lista de espera.</div>
              <a href="#contacto" className="mt-5 inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-white shadow-sm" style={{ background: `linear-gradient(135deg, ${brand.primary}, ${brand.secondary})` }}>
                Agendar diagnóstico <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        <section id="casos" className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-900">Resultados recientes</h2>
            <div className="mt-6 grid md:grid-cols-3 gap-6">
              {["Rooftop CDMX","Hotel GDL","Licorería MTY"].map((name,i)=> (
                <div key={i} className="rounded-2xl border border-slate-200 p-6 shadow-sm">
                  <div className="text-slate-900 font-semibold">{name}</div>
                  <ul className="mt-3 text-sm text-slate-600 space-y-2">
                    <li className="flex gap-2"><CheckCircle2 className="h-4 w-4" style={{ color: brand.secondary }} /> +12% margen neto</li>
                    <li className="flex gap-2"><CheckCircle2 className="h-4 w-4" style={{ color: brand.secondary }} /> +18% ticket promedio</li>
                    <li className="flex gap-2"><CheckCircle2 className="h-4 w-4" style={{ color: brand.secondary }} /> Rotación 1.3× en 30 días</li>
                  </ul>
                  <img
                    src="https://images.unsplash.com/photo-1515169067865-5387ec356754?q=80&w=1200&auto=format&fit=crop"
                    alt="Equipo consultor profesional"
                    className="mt-4 w-full h-36 object-cover rounded-xl"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="py-16" style={{ background: `${brand.secondary}14` }}>
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div>
                <h2 className="text-2xl md:text-3xl font-semibold text-slate-900">Agenda tu diagnóstico</h2>
                <p className="mt-2 text-slate-600">Déjanos tus datos. Te contactaremos para coordinar la llamada de 20 minutos. También puedes escribir por WhatsApp.</p>
                <div className="mt-4 text-sm text-slate-600 space-y-2">
                  <div className="flex items-center gap-2"><Phone className="h-4 w-4" /> +52 (..) .... ....</div>
                  <div className="flex items-center gap-2"><Mail className="h-4 w-4" /> contacto@barprofitlab.com</div>
                  <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> CDMX • GDL • MTY • Cancún</div>
                </div>
              </div>
              <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-slate-600">Nombre</label>
                    <input name="nombre" required className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[color:var(--secondary)]" />
                  </div>
                  <div>
                    <label className="text-sm text-slate-600">Empresa</label>
                    <input name="empresa" required className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[color:var(--secondary)]" />
                  </div>
                  <div>
                    <label className="text-sm text-slate-600">Correo</label>
                    <input name="correo" type="email" required className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[color:var(--secondary)]" />
                  </div>
                  <div>
                    <label className="text-sm text-slate-600">Teléfono / WhatsApp</label>
                    <input name="telefono" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[color:var(--secondary)]" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-sm text-slate-600">Ciudad</label>
                    <input name="ciudad" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[color:var(--secondary)]" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-sm text-slate-600">Comentarios</label>
                    <textarea name="comentarios" rows={3} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[color:var(--secondary)]" placeholder="Cuéntanos brevemente tu canal de ventas (HORECA / retail / eventos) y volumen mensual aproximado" />
                  </div>
                </div>
                <button type="submit" className="mt-4 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-white shadow-sm" style={{ background: `linear-gradient(135deg, ${brand.primary}, ${brand.secondary})` }}>
                  Reservar lugar ({slots} de 50)
                  <CalendarClock className="h-4 w-4" />
                </button>
                <div className="mt-3 text-xs text-slate-500">
                  Al enviar, aceptas ser contactado por correo o WhatsApp. *Opt-out disponible en cualquier momento.*
                </div>
              </form>
            </div>
          </div>
        </section>

        <footer className="py-10 border-t border-slate-200 bg-white">
          <div className="max-w-6xl mx-auto px-4 text-sm text-slate-600 flex flex-col md:flex-row items-center justify-between gap-3">
            <div>© {new Date().getFullYear()} BarProfit Lab. Todos los derechos reservados.</div>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-slate-900">Privacidad</a>
              <a href="#" className="hover:text-slate-900">Términos</a>
              <a href="#contacto" className="hover:text-slate-900">Contacto</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
