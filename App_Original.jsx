import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from "recharts";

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

const fmt = (v) => {
  if (v >= 1e6) return `R$ ${(v / 1e6).toFixed(1)}M`;
  if (v >= 1e3) return `R$ ${(v / 1e3).toFixed(0)}k`;
  return `R$ ${v}`;
};

const fmtFull = (v) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(v);

const TABS = ["Municípios", "Artistas", "Cachês", "Tendência"];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#0f172a", border: "1px solid #f59e0b", borderRadius: 6, padding: "8px 12px" }}>
      <p style={{ color: "#f59e0b", fontSize: 11, fontWeight: 700, margin: "0 0 4px" }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: "#e2e8f0", fontSize: 12, margin: "2px 0" }}>
          {p.name === "valor" ? fmtFull(p.value) : `${p.value} contratos`}
        </p>
      ))}
    </div>
  );
};

export default function App() {
  const [tab, setTab] = useState("Municípios");

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080d14",
      color: "#e2e8f0",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      padding: "0 0 60px",
    }}>
      {/* HEADER */}
      <div style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e1a0e 100%)",
        borderBottom: "2px solid #f59e0b",
        padding: "28px 20px 20px",
      }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <div style={{ width: 6, height: 6, background: "#f59e0b", borderRadius: "50%" }} />
            <span style={{ fontSize: 10, letterSpacing: 3, color: "#f59e0b", fontFamily: "monospace", fontWeight: 700 }}>
              DADOS PÚBLICOS · BAHIA · JAN–ABR 2026
            </span>
          </div>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 400, lineHeight: 1.2, color: "#f1f5f9" }}>
            Radar de Contratação<br />
            <span style={{ color: "#f59e0b", fontStyle: "italic" }}>Artística Pública — BA</span>
          </h1>
          <p style={{ margin: "8px 0 0", fontSize: 12, color: "#94a3b8", lineHeight: 1.5 }}>
            Inexigibilidades de apresentação artística registradas no PNCP.<br />
            Fonte: Portal Nacional de Contratações Públicas.
          </p>
        </div>
      </div>

      {/* TOTALS */}
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "20px 20px 0" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
          {[
            { label: "VALOR TOTAL", value: "R$ 160M", sub: "jan–abr 2026" },
            { label: "CONTRATOS", value: "1.325", sub: "shows contratados" },
            { label: "MUNICÍPIOS", value: "150", sub: "cidades envolvidas" },
          ].map((s) => (
            <div key={s.label} style={{
              background: "#0f172a",
              border: "1px solid #1e293b",
              borderRadius: 8,
              padding: "14px 12px",
            }}>
              <div style={{ fontSize: 9, color: "#64748b", letterSpacing: 2, fontFamily: "monospace", marginBottom: 4 }}>
                {s.label}
              </div>
              <div style={{ fontSize: 22, fontWeight: 700, color: "#f59e0b", lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 10, color: "#475569", marginTop: 3 }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* TABS */}
        <div style={{ display: "flex", gap: 4, marginTop: 20, borderBottom: "1px solid #1e293b" }}>
          {TABS.map((t) => (
            <button key={t} onClick={() => setTab(t)} style={{
              background: "none",
              border: "none",
              borderBottom: tab === t ? "2px solid #f59e0b" : "2px solid transparent",
              color: tab === t ? "#f59e0b" : "#64748b",
              fontSize: 12,
              fontFamily: "monospace",
              fontWeight: tab === t ? 700 : 400,
              padding: "8px 12px",
              cursor: "pointer",
              marginBottom: -1,
              letterSpacing: 0.5,
            }}>
              {t.toUpperCase()}
            </button>
          ))}
        </div>

        {/* MUNICIPIOS */}
        {tab === "Municípios" && (
          <div style={{ marginTop: 20 }}>
            <p style={{ fontSize: 11, color: "#64748b", margin: "0 0 16px", fontFamily: "monospace" }}>
              Top 15 municípios por gasto total em shows · valor em R$
            </p>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={DATA.top_municipios} layout="vertical" margin={{ left: 10, right: 20 }}>
                <XAxis type="number" tickFormatter={(v) => `${(v/1e6).toFixed(1)}M`}
                  tick={{ fill: "#475569", fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="nome" width={120}
                  tick={{ fill: "#94a3b8", fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="valor" name="valor" fill="#f59e0b" radius={[0, 3, 3, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 6 }}>
              {DATA.top_municipios.slice(0, 5).map((m, i) => (
                <div key={m.nome} style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "8px 12px", background: "#0f172a",
                  borderLeft: `3px solid ${i === 0 ? "#f59e0b" : "#1e293b"}`,
                  borderRadius: "0 4px 4px 0",
                }}>
                  <span style={{ fontSize: 12, color: i === 0 ? "#f1f5f9" : "#94a3b8" }}>
                    <span style={{ color: "#475569", marginRight: 8, fontFamily: "monospace", fontSize: 10 }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {m.nome}
                  </span>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 13, color: "#f59e0b", fontWeight: 700 }}>{fmt(m.valor)}</div>
                    <div style={{ fontSize: 10, color: "#475569" }}>{m.contratos} contratos</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ARTISTAS */}
        {tab === "Artistas" && (
          <div style={{ marginTop: 20 }}>
            <p style={{ fontSize: 11, color: "#64748b", margin: "0 0 16px", fontFamily: "monospace" }}>
              Top artistas por valor total recebido via contratos públicos · jan–abr 2026
            </p>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={DATA.top_artistas.slice(0, 10)} layout="vertical" margin={{ left: 10, right: 20 }}>
                <XAxis type="number" tickFormatter={(v) => `${(v/1e6).toFixed(1)}M`}
                  tick={{ fill: "#475569", fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="nome" width={140}
                  tick={{ fill: "#94a3b8", fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="valor" name="valor" fill="#f59e0b" radius={[0, 3, 3, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 6 }}>
              {DATA.top_artistas.map((a, i) => (
                <div key={a.nome} style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "8px 12px", background: "#0f172a",
                  borderLeft: `3px solid ${i < 3 ? "#f59e0b" : "#1e293b"}`,
                  borderRadius: "0 4px 4px 0",
                }}>
                  <span style={{ fontSize: 12, color: i < 3 ? "#f1f5f9" : "#94a3b8" }}>
                    <span style={{ color: "#475569", marginRight: 8, fontFamily: "monospace", fontSize: 10 }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {a.nome}
                  </span>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 13, color: "#f59e0b", fontWeight: 700 }}>{fmt(a.valor)}</div>
                    <div style={{ fontSize: 10, color: "#475569" }}>{a.contratos} contrato{a.contratos > 1 ? "s" : ""}</div>
                  </div>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 10, color: "#334155", marginTop: 12, fontFamily: "monospace", lineHeight: 1.6 }}>
              ⚠ Extração parcial via texto do campo objetoCompra. ~43% dos contratos artísticos
              não tiveram artista identificado por ausência de padrão textual no PNCP.
            </p>
          </div>
        )}

        {/* CACHES */}
        {tab === "Cachês" && (
          <div style={{ marginTop: 20 }}>
            <p style={{ fontSize: 11, color: "#64748b", margin: "0 0 16px", fontFamily: "monospace" }}>
              Maiores cachês individuais registrados · valor por contrato
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {DATA.top_caches.map((c, i) => (
                <div key={i} style={{
                  background: "#0f172a",
                  border: "1px solid #1e293b",
                  borderRadius: 8,
                  padding: "12px 14px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}>
                  <div>
                    <div style={{ fontSize: 13, color: "#f1f5f9", fontWeight: 600, marginBottom: 3 }}>{c.artista}</div>
                    <div style={{ fontSize: 10, color: "#64748b", fontFamily: "monospace" }}>
                      {c.municipio} · {c.data}
                    </div>
                  </div>
                  <div style={{
                    fontSize: 15, color: "#f59e0b", fontWeight: 700,
                    background: "#1a1200", padding: "4px 10px", borderRadius: 4,
                    border: "1px solid #451a00", whiteSpace: "nowrap",
                  }}>
                    {fmtFull(c.valor)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TENDENCIA */}
        {tab === "Tendência" && (
          <div style={{ marginTop: 20 }}>
            <p style={{ fontSize: 11, color: "#64748b", margin: "0 0 16px", fontFamily: "monospace" }}>
              Volume mensal de contratos artísticos · jan–abr 2026
            </p>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={DATA.por_mes} margin={{ left: 0, right: 10 }}>
                <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" />
                <XAxis dataKey="label" tick={{ fill: "#94a3b8", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={(v) => `${(v/1e6).toFixed(0)}M`}
                  tick={{ fill: "#475569", fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="valor" name="valor" stroke="#f59e0b"
                  strokeWidth={2} dot={{ fill: "#f59e0b", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
            <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {DATA.por_mes.map((m) => (
                <div key={m.mes} style={{
                  background: "#0f172a", border: "1px solid #1e293b",
                  borderRadius: 8, padding: "12px 14px",
                }}>
                  <div style={{ fontSize: 10, color: "#64748b", fontFamily: "monospace", marginBottom: 4 }}>
                    {m.label.toUpperCase()}
                  </div>
                  <div style={{ fontSize: 18, color: "#f59e0b", fontWeight: 700 }}>
                    {fmt(m.valor)}
                  </div>
                  <div style={{ fontSize: 10, color: "#475569", marginTop: 2 }}>
                    {m.contratos} contratos
                  </div>
                </div>
              ))}
            </div>
            <div style={{
              marginTop: 16, background: "#0f172a", border: "1px solid #1e293b",
              borderLeft: "3px solid #f59e0b", borderRadius: "0 8px 8px 0",
              padding: "12px 14px",
            }}>
              <p style={{ margin: 0, fontSize: 12, color: "#94a3b8", lineHeight: 1.6 }}>
                Janeiro concentra o maior volume (R$ 54M) por conta das festas de Carnaval.
                Abril volta a subir — primeiros contratos de São João entram no sistema.
                A curva tende a crescer até junho.
              </p>
            </div>
          </div>
        )}

        {/* FOOTER */}
        <div style={{
          marginTop: 32, borderTop: "1px solid #1e293b",
          paddingTop: 16, fontFamily: "monospace",
        }}>
          <div style={{ fontSize: 10, color: "#334155", lineHeight: 1.8 }}>
            FONTE: Portal Nacional de Contratações Públicas (PNCP) · Modalidade 9 (Inexigibilidade)<br />
            PERÍODO: 01/01/2026 – 20/04/2026 · ESTADO: Bahia<br />
            METODOLOGIA: Filtro por palavras-chave no campo objetoCompra. Outliers {'>'} R$50M excluídos.<br />
            67% dos contratos têm valor homologado ausente → utilizado valor estimado nesses casos.
          </div>
        </div>
      </div>
    </div>
  );
}
