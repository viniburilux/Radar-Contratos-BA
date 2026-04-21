import { useState, useEffect } from "react";
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  LineChart, Line, CartesianGrid, Cell, AreaChart, Area 
} from "recharts";

const DATA = {
  totals: { contratos: 1325, valor_total: 160455143, municipios: 150 },
  top_municipios: [
    { nome: "Porto Seguro", valor: 6335994, contratos: 103 },
    { nome: "Ilhéus", valor: 6218000, contratos: 31 },
    { nome: "Correntina", valor: 5944000, contratos: 21 },
    { nome: "Santo Amaro", valor: 5765000, contratos: 38 },
    { nome: "Itaparica", valor: 5208333, contratos: 32 },
    { nome: "Mata de São João", valor: 4560000, contratos: 18 },
    { nome: "Nordestina", valor: 4055000, contratos: 19 },
    { nome: "Queimadas", valor: 3964000, contratos: 25 },
    { nome: "Barreiras", valor: 3873600, contratos: 16 },
    { nome: "Formosa do Rio Preto", valor: 3368000, contratos: 11 },
    { nome: "Muritiba", valor: 3008000, contratos: 18 },
    { nome: "Cachoeira", valor: 2580148, contratos: 37 },
    { nome: "Juazeiro", valor: 2328000, contratos: 27 },
    { nome: "Alcobaça", valor: 2280000, contratos: 13 },
    { nome: "Paramirim", valor: 2270000, contratos: 18 },
  ],
  top_artistas: [
    { nome: "TAYRONE", valor: 1610000, contratos: 5 },
    { nome: "PSIRICO", valor: 1330000, contratos: 4 },
    { nome: "TOQUE DE DEZ", valor: 1250000, contratos: 3 },
    { nome: "EDUARDO COSTA", valor: 1190000, contratos: 2 },
    { nome: "SAIA RODADA", valor: 930000, contratos: 2 },
    { nome: "ZÉ NETO E CRISTIANO", valor: 904000, contratos: 1 },
    { nome: "NADSON O FERINHA", valor: 860000, contratos: 3 },
    { nome: "DURVAL LELYS", valor: 800000, contratos: 2 },
    { nome: "TOMATE", valor: 790000, contratos: 2 },
    { nome: "PABLO", valor: 750000, contratos: 1 },
    { nome: "NATANZINHO LIMA", valor: 750000, contratos: 1 },
    { nome: "EDSON GOMES", valor: 740000, contratos: 4 },
    { nome: "XANDDY HARMONIA", valor: 700000, contratos: 1 },
    { nome: "CALCINHA PRETA", valor: 646000, contratos: 1 },
  ],
  top_caches: [
    { artista: "ZÉ NETO E CRISTIANO", valor: 904000, municipio: "Correntina", data: "2026-04-10" },
    { artista: "PABLO", valor: 750000, municipio: "Porto Seguro", data: "2026-01-28" },
    { artista: "NATANZINHO LIMA", valor: 750000, municipio: "Vera Cruz", data: "2026-02-13" },
    { artista: "PABLO A VOZ ROMANTICA", valor: 704000, municipio: "Queimadas", data: "2026-03-03" },
    { artista: "XANDDY HARMONIA", valor: 700000, municipio: "Correntina", data: "2026-04-10" },
    { artista: "PABLO, A VOZ ROMÂNTICA", valor: 654000, municipio: "Santa Maria da Vitória", data: "2026-01-28" },
    { artista: "CALCINHA PRETA", valor: 646000, municipio: "Iraquara", data: "2026-04-20" },
    { artista: "PSIRICO", valor: 600000, municipio: "Porto Seguro", data: "2026-01-12" },
    { artista: "EDUARDO COSTA", valor: 600000, municipio: "Queimadas", data: "2026-03-03" },
    { artista: "CÉSAR MENOTTI E FABIANO", valor: 600000, municipio: "Barra da Estiva", data: "2026-03-30" },
    { artista: "HENRY FREITAS", valor: 600000, municipio: "Jitaúna", data: "2026-04-09" },
    { artista: "TAYRONE", valor: 600000, municipio: "Nordestina", data: "2026-02-17" },
  ],
  por_mes: [
    { mes: "Jan", valor: 54074983, contratos: 405, label: "Jan/26" },
    { mes: "Fev", valor: 40924566, contratos: 439, label: "Fev/26" },
    { mes: "Mar", valor: 30058879, contratos: 286, label: "Mar/26" },
    { mes: "Abr", valor: 35396716, contratos: 193, label: "Abr/26" },
  ],
};

const COLORS = {
  primary: "#fbbf24", // Amber 400
  secondary: "#6366f1", // Indigo 500
  accent: "#f472b6", // Pink 400
  background: "#020617", // Slate 950
  card: "#0f172a", // Slate 900
  border: "#1e293b", // Slate 800
  text: "#f8fafc", // Slate 50
  muted: "#64748b", // Slate 500
};

const fmt = (v) => {
  if (v >= 1e6) return `R$ ${(v / 1e6).toFixed(1)}M`;
  if (v >= 1e3) return `R$ ${(v / 1e3).toFixed(0)}k`;
  return `R$ ${v}`;
};

const fmtFull = (v) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(v);

const TABS = [
  { id: "Municípios", icon: "🏙️" },
  { id: "Artistas", icon: "🎤" },
  { id: "Cachês", icon: "💎" },
  { id: "Tendência", icon: "📈" }
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ 
      background: "rgba(15, 23, 42, 0.9)", 
      backdropFilter: "blur(8px)",
      border: `1px solid ${COLORS.primary}`, 
      borderRadius: 12, 
      padding: "12px 16px",
      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.5)"
    }}>
      <p style={{ color: COLORS.primary, fontSize: 12, fontWeight: 800, margin: "0 0 6px", textTransform: "uppercase", letterSpacing: 1 }}>{label}</p>
      {payload.map((p, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, margin: "4px 0" }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: p.color || COLORS.primary }} />
          <p style={{ color: COLORS.text, fontSize: 14, fontWeight: 500, margin: 0 }}>
            {p.name === "valor" ? fmtFull(p.value) : `${p.value} contratos`}
          </p>
        </div>
      ))}
    </div>
  );
};

export default function App() {
  const [tab, setTab] = useState("Municípios");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: COLORS.background,
      color: COLORS.text,
      fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      padding: "0 0 80px",
      selectionBackground: COLORS.primary,
    }}>
      {/* HEADER - GLASSMORPHISM */}
      <div style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: scrolled ? "rgba(2, 6, 23, 0.8)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? `1px solid ${COLORS.border}` : "1px solid transparent",
        transition: "all 0.3s ease",
        padding: "20px 0",
      }}>
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <div style={{ 
                  padding: "4px 8px", 
                  background: "rgba(251, 191, 36, 0.1)", 
                  border: `1px solid ${COLORS.primary}`,
                  borderRadius: 6,
                  fontSize: 10,
                  fontWeight: 900,
                  color: COLORS.primary,
                  letterSpacing: 1
                }}>LIVE DATA</div>
                <span style={{ fontSize: 11, color: COLORS.muted, fontWeight: 600, letterSpacing: 1 }}>
                  BAHIA · Q1 2026
                </span>
              </div>
              <h1 style={{ 
                margin: 0, 
                fontSize: 32, 
                fontWeight: 900, 
                lineHeight: 1, 
                letterSpacing: "-0.02em",
                background: `linear-gradient(to right, ${COLORS.text}, ${COLORS.muted})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}>
                RADAR <span style={{ color: COLORS.primary, WebkitTextFillColor: COLORS.primary }}>CONTRATOS</span>
              </h1>
            </div>
            <div style={{ textAlign: "right", display: "none" }}>
              {/* Espaço para logo ou algo do tipo */}
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 800, margin: "0 auto", padding: "24px" }}>
        {/* HERO SECTION */}
        <div style={{ 
          marginBottom: 40, 
          padding: "32px", 
          borderRadius: 24, 
          background: `linear-gradient(135deg, ${COLORS.card} 0%, #020617 100%)`,
          border: `1px solid ${COLORS.border}`,
          position: "relative",
          overflow: "hidden"
        }}>
          <div style={{ 
            position: "absolute", 
            top: -50, 
            right: -50, 
            width: 200, 
            height: 200, 
            background: COLORS.primary, 
            filter: "blur(100px)", 
            opacity: 0.15 
          }} />
          
          <p style={{ margin: "0 0 24px", fontSize: 16, color: COLORS.muted, lineHeight: 1.6, maxWidth: "80%" }}>
            Monitoramento em tempo real das <b style={{ color: COLORS.text }}>inexigibilidades artísticas</b> no estado da Bahia. Transparência radical sobre o uso de recursos públicos em entretenimento.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 16 }}>
            {[
              { label: "VALOR INVESTIDO", value: "R$ 160.4M", color: COLORS.primary },
              { label: "TOTAL SHOWS", value: "1.325", color: COLORS.text },
              { label: "CIDADES", value: "150", color: COLORS.text },
            ].map((s, i) => (
              <div key={s.label} style={{
                padding: "16px",
                background: "rgba(255, 255, 255, 0.03)",
                borderRadius: 16,
                border: `1px solid ${i === 0 ? "rgba(251, 191, 36, 0.2)" : "transparent"}`,
              }}>
                <div style={{ fontSize: 10, color: COLORS.muted, fontWeight: 700, letterSpacing: 1, marginBottom: 8 }}>{s.label}</div>
                <div style={{ fontSize: 24, fontWeight: 900, color: s.color }}>{s.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* TABS - MODERN PILLS */}
        <div style={{ 
          display: "flex", 
          gap: 8, 
          padding: 6, 
          background: COLORS.card, 
          borderRadius: 16, 
          marginBottom: 32,
          border: `1px solid ${COLORS.border}`
        }}>
          {TABS.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              background: tab === t.id ? COLORS.primary : "transparent",
              border: "none",
              color: tab === t.id ? COLORS.background : COLORS.muted,
              fontSize: 13,
              fontWeight: 700,
              padding: "12px",
              borderRadius: 12,
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}>
              <span>{t.icon}</span>
              <span style={{ display: "inline-block" }}>{t.id}</span>
            </button>
          ))}
        </div>

        {/* CONTENT AREA */}
        <div style={{ animation: "fadeIn 0.5s ease" }}>
          {/* MUNICIPIOS */}
          {tab === "Municípios" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>RANKING CIDADES</h2>
                <span style={{ fontSize: 12, color: COLORS.muted }}>TOP 15 INVESTIMENTOS</span>
              </div>
              
              <div style={{ height: 400, marginBottom: 32 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={DATA.top_municipios} layout="vertical" margin={{ left: 0, right: 30 }}>
                    <XAxis type="number" hide />
                    <YAxis 
                      type="category" 
                      dataKey="nome" 
                      width={100}
                      tick={{ fill: COLORS.muted, fontSize: 11, fontWeight: 600 }} 
                      axisLine={false} 
                      tickLine={false} 
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.05)" }} />
                    <Bar dataKey="valor" radius={[0, 8, 8, 0]} barSize={20}>
                      {DATA.top_municipios.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index < 3 ? COLORS.primary : "rgba(251, 191, 36, 0.3)"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div style={{ display: "grid", gap: 12 }}>
                {DATA.top_municipios.slice(0, 6).map((m, i) => (
                  <div key={m.nome} style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    padding: "20px", background: COLORS.card,
                    borderRadius: 20,
                    border: `1px solid ${i === 0 ? COLORS.primary : COLORS.border}`,
                    position: "relative"
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                      <div style={{ 
                        width: 32, height: 32, borderRadius: 10, 
                        background: i === 0 ? COLORS.primary : "rgba(255,255,255,0.05)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 14, fontWeight: 900, color: i === 0 ? COLORS.background : COLORS.muted
                      }}>
                        {i + 1}
                      </div>
                      <div>
                        <div style={{ fontSize: 16, fontWeight: 800, color: COLORS.text }}>{m.nome}</div>
                        <div style={{ fontSize: 12, color: COLORS.muted }}>{m.contratos} contratos registrados</div>
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 18, color: i === 0 ? COLORS.primary : COLORS.text, fontWeight: 900 }}>{fmt(m.valor)}</div>
                      <div style={{ fontSize: 11, color: COLORS.muted, fontWeight: 600 }}>INVESTIMENTO TOTAL</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ARTISTAS */}
          {tab === "Artistas" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>LÍDERES DE ARRECADAÇÃO</h2>
                <span style={{ fontSize: 12, color: COLORS.muted }}>JAN – ABR 2026</span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16, marginBottom: 32 }}>
                {DATA.top_artistas.slice(0, 3).map((a, i) => (
                  <div key={a.nome} style={{
                    padding: "24px",
                    background: i === 0 ? `linear-gradient(135deg, ${COLORS.primary} 0%, #d97706 100%)` : COLORS.card,
                    borderRadius: 24,
                    border: `1px solid ${i === 0 ? "transparent" : COLORS.border}`,
                    color: i === 0 ? COLORS.background : COLORS.text,
                    position: "relative",
                    overflow: "hidden"
                  }}>
                    <div style={{ fontSize: 40, position: "absolute", right: -10, bottom: -10, opacity: 0.2, fontWeight: 900 }}>{i + 1}</div>
                    <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1, marginBottom: 12, opacity: 0.8 }}>TOP {i + 1} ARTISTA</div>
                    <div style={{ fontSize: 20, fontWeight: 900, marginBottom: 8 }}>{a.nome}</div>
                    <div style={{ fontSize: 24, fontWeight: 900 }}>{fmt(a.valor)}</div>
                    <div style={{ fontSize: 12, fontWeight: 600, marginTop: 4, opacity: 0.8 }}>{a.contratos} contratos públicos</div>
                  </div>
                ))}
              </div>

              <div style={{ background: COLORS.card, borderRadius: 24, border: `1px solid ${COLORS.border}`, overflow: "hidden" }}>
                {DATA.top_artistas.slice(3, 10).map((a, i) => (
                  <div key={a.nome} style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    padding: "16px 24px",
                    borderBottom: i === 6 ? "none" : `1px solid ${COLORS.border}`,
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{ fontSize: 12, fontWeight: 800, color: COLORS.muted, width: 20 }}>{i + 4}</span>
                      <span style={{ fontSize: 14, fontWeight: 700 }}>{a.nome}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                      <span style={{ fontSize: 12, color: COLORS.muted }}>{a.contratos} show{a.contratos > 1 ? "s" : ""}</span>
                      <span style={{ fontSize: 15, fontWeight: 800, color: COLORS.primary }}>{fmt(a.valor)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CACHES */}
          {tab === "Cachês" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>MAIORES CONTRATOS</h2>
                <span style={{ fontSize: 12, color: COLORS.muted }}>VALOR POR APRESENTAÇÃO</span>
              </div>

              <div style={{ display: "grid", gap: 12 }}>
                {DATA.top_caches.map((c, i) => (
                  <div key={i} style={{
                    background: COLORS.card,
                    borderRadius: 20,
                    padding: "20px 24px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    border: `1px solid ${i === 0 ? "rgba(251, 191, 36, 0.4)" : COLORS.border}`,
                    boxShadow: i === 0 ? "0 0 20px rgba(251, 191, 36, 0.1)" : "none"
                  }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                        <span style={{ fontSize: 16, fontWeight: 900, color: COLORS.text }}>{c.artista}</span>
                        {i === 0 && <span title="Maior do ano" style={{ fontSize: 14 }}>👑</span>}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ 
                          fontSize: 10, fontWeight: 800, color: COLORS.primary, 
                          background: "rgba(251, 191, 36, 0.1)", padding: "2px 6px", borderRadius: 4 
                        }}>{c.municipio.toUpperCase()}</span>
                        <span style={{ fontSize: 11, color: COLORS.muted, fontWeight: 500 }}>{c.data}</span>
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: 20, fontWeight: 900, color: COLORS.primary }}>{fmtFull(c.valor)}</div>
                      <div style={{ fontSize: 10, color: COLORS.muted, fontWeight: 700, letterSpacing: 1 }}>CACHE ÚNICO</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TENDENCIA */}
          {tab === "Tendência" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>CURVA DE INVESTIMENTO</h2>
                <span style={{ fontSize: 12, color: COLORS.muted }}>EVOLUÇÃO MENSAL</span>
              </div>

              <div style={{ 
                height: 300, 
                marginBottom: 32, 
                background: COLORS.card, 
                padding: "24px", 
                borderRadius: 24, 
                border: `1px solid ${COLORS.border}` 
              }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={DATA.por_mes}>
                    <defs>
                      <linearGradient id="colorValor" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke={COLORS.border} strokeDasharray="3 3" vertical={false} />
                    <XAxis 
                      dataKey="label" 
                      tick={{ fill: COLORS.muted, fontSize: 12, fontWeight: 600 }} 
                      axisLine={false} 
                      tickLine={false} 
                    />
                    <YAxis 
                      tickFormatter={(v) => `${(v/1e6).toFixed(0)}M`}
                      tick={{ fill: COLORS.muted, fontSize: 11 }} 
                      axisLine={false} 
                      tickLine={false} 
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area 
                      type="monotone" 
                      dataKey="valor" 
                      stroke={COLORS.primary} 
                      strokeWidth={4} 
                      fillOpacity={1} 
                      fill="url(#colorValor)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 16 }}>
                {DATA.por_mes.map((m) => (
                  <div key={m.mes} style={{
                    background: COLORS.card, border: `1px solid ${COLORS.border}`,
                    borderRadius: 20, padding: "20px",
                  }}>
                    <div style={{ fontSize: 11, color: COLORS.muted, fontWeight: 800, letterSpacing: 1, marginBottom: 8 }}>
                      {m.label.toUpperCase()}
                    </div>
                    <div style={{ fontSize: 22, color: COLORS.primary, fontWeight: 900 }}>
                      {fmt(m.valor)}
                    </div>
                    <div style={{ fontSize: 12, color: COLORS.text, fontWeight: 600, marginTop: 4 }}>
                      {m.contratos} contratos
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* FOOTER */}
        <div style={{
          marginTop: 64, 
          padding: "32px", 
          background: "rgba(255,255,255,0.02)",
          borderRadius: 24,
          border: `1px solid ${COLORS.border}`,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: COLORS.primary }} />
            <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: 1 }}>NOTAS METODOLÓGICAS</span>
          </div>
          <div style={{ fontSize: 12, color: COLORS.muted, lineHeight: 1.8 }}>
            Os dados apresentados são extraídos do <b>Portal Nacional de Contratações Públicas (PNCP)</b> via API oficial. 
            O recorte foca exclusivamente na <b>Modalidade 9 (Inexigibilidade)</b> para apresentações artísticas no estado da Bahia. 
            Valores podem sofrer alterações conforme novas homologações são publicadas pelas prefeituras. 
            <br /><br />
            © 2026 Radar de Contratos · Iniciativa de Transparência Pública.
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        button:active { transform: scale(0.98); }
        * { box-sizing: border-box; }
        body { margin: 0; -webkit-font-smoothing: antialiased; }
      `}</style>
    </div>
  );
}
