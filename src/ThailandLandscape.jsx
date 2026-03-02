import { useState } from "react";

const COLORS = {
  holafly: { primary: "#E6495C", bg: "#FDF2F3", light: "#FAE0E3", text: "#B91C30" },
  airalo: { primary: "#F17156", bg: "#FEF0ED", light: "#FDDDD7", text: "#C4452E" },
  saily: { primary: "#D4B800", bg: "#FFFDE6", light: "#FFF9A3", text: "#8A7600", dot: "#FFF503" },
};

const data = {
  unlimited: [
    { days: 1, holafly: 3.79, airalo: null, saily: null },
    { days: 2, holafly: 7.58, airalo: null, saily: null },
    { days: 3, holafly: 11.37, airalo: 10.50, saily: null },
    { days: 5, holafly: 18.90, airalo: 17.00, saily: 17.58 },
    { days: 7, holafly: 26.90, airalo: 24.00, saily: 26.84 },
    { days: 10, holafly: 33.90, airalo: 31.00, saily: 32.40 },
    { days: 15, holafly: 46.90, airalo: 34.50, saily: 45.36 },
    { days: 20, holafly: 56.90, airalo: null, saily: 55.55 },
    { days: 25, holafly: 62.90, airalo: null, saily: 61.10 },
    { days: 30, holafly: 68.90, airalo: 43.00, saily: 66.66 },
  ],
};

const ppd = (price, days) => (price / days).toFixed(2);
const delta = (hf, comp) => {
  if (!comp || !hf) return null;
  return ((hf - comp) / comp * 100).toFixed(1);
};

const DeltaBadge = ({ value }) => {
  if (value === null) return <span style={{ color: "#d1d5db", fontSize: 10 }}>—</span>;
  const n = parseFloat(value);
  const isExpensive = n > 0;
  const color = n > 20 ? "#dc2626" : n > 10 ? "#ea580c" : n > 0 ? "#d97706" : n > -5 ? "#65a30d" : "#16a34a";
  const bg = n > 20 ? "#fef2f2" : n > 10 ? "#fff7ed" : n > 0 ? "#fffbeb" : n > -5 ? "#f7fee7" : "#f0fdf4";
  return (
    <span style={{
      fontSize: 9, fontWeight: 600, color, background: bg,
      padding: "2px 5px", borderRadius: 4, whiteSpace: "nowrap", display: "inline-block"
    }}>
      {isExpensive ? "▲" : "▼"} {Math.abs(n)}%
    </span>
  );
};

const NoOpt = () => <span style={{ color: "#d1d5db", fontSize: 10, fontStyle: "italic" }}>no ofrece</span>;

const BrandDot = ({ brand }) => (
  <span style={{
    display: "inline-block", width: 8, height: 8, borderRadius: "50%",
    background: brand === "saily" ? COLORS.saily.dot : COLORS[brand].primary,
    marginRight: 5, verticalAlign: "middle",
    border: brand === "saily" ? "1px solid #B8A000" : "none",
    boxSizing: "border-box"
  }} />
);

export default function ThailandLandscape() {
  const [view, setView] = useState("unlimited");

  return (
    <div style={{
      fontFamily: "'IBM Plex Sans', -apple-system, sans-serif",
      maxWidth: 940, margin: "0 auto", padding: "24px 16px",
      color: "#1a1a2e", background: "#fafafa", minHeight: "100vh"
    }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: 1.5, color: COLORS.holafly.primary, textTransform: "uppercase", marginBottom: 4 }}>
          Exp-Pric-006 · Competitive Intelligence
        </div>
        <h1 style={{ fontSize: 21, fontWeight: 700, margin: 0, color: "#0f172a" }}>
          Thailand eSIM: Mapa Competitivo Completo
        </h1>
        <p style={{ fontSize: 12, color: "#64748b", margin: "4px 0 0", lineHeight: 1.5 }}>
          Lo que un viajero ve cuando compara opciones. Precios en EUR. Saily convertido a 1€ = $1.08 USD.
        </p>
      </div>

      {/* Fair Use comparison */}
      <div style={{
        padding: 16, borderRadius: 10, marginBottom: 20,
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)", color: "#fff"
      }}>
        <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase", color: "#94a3b8", marginBottom: 10 }}>
          Fair Use diario: lo que realmente vendemos
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {[
            { brand: "holafly", name: "Holafly", gb: "12 GB", throttle: "Progresivo", detail: "Velocidad baja gradualmente después de 12GB/día" },
            { brand: "saily", name: "Saily", gb: "5 GB", throttle: "Hard cap → 1 Mbps", detail: "Cae a 1 Mbps después de 5GB/día" },
            { brand: "airalo", name: "Airalo", gb: "3 GB", throttle: "Hard cap → 1 Mbps", detail: "Cae a 1 Mbps después de 3GB/día" },
          ].map((b, i) => (
            <div key={i} style={{
              flex: 1, padding: 12, borderRadius: 8,
              background: "rgba(255,255,255,0.06)",
              border: `1px solid ${b.brand === "saily" ? COLORS.saily.dot : COLORS[b.brand].primary}44`
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                <div style={{
                  width: 10, height: 10, borderRadius: "50%",
                  background: b.brand === "saily" ? COLORS.saily.dot : COLORS[b.brand].primary,
                  border: b.brand === "saily" ? "1px solid #B8A000" : "none"
                }} />
                <span style={{ fontSize: 12, fontWeight: 600 }}>{b.name}</span>
              </div>
              <div style={{
                fontSize: 28, fontWeight: 800, lineHeight: 1,
                color: b.brand === "saily" ? COLORS.saily.dot : COLORS[b.brand].primary
              }}>
                {b.gb}<span style={{ fontSize: 13, fontWeight: 400, color: "#94a3b8" }}>/día</span>
              </div>
              <div style={{ fontSize: 10, color: "#94a3b8", marginTop: 6 }}>{b.throttle}</div>
              <div style={{ fontSize: 10, color: "#64748b", marginTop: 2 }}>{b.detail}</div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 11, color: "#cbd5e1", marginTop: 12, lineHeight: 1.5, fontStyle: "italic" }}>
          Holafly ofrece 4x los datos de Airalo y 2.4x los de Saily antes de throttle. Los tres se venden como "unlimited".
        </div>
      </div>

      {/* Tab selector */}
      <div style={{ display: "flex", gap: 8, marginBottom: 20 }}>
        {[
          { id: "unlimited", label: "Unlimited vs Unlimited", desc: "Solo planes 'ilimitados': comparación directa" },
          { id: "full", label: "Landscape Completo", desc: "Todo lo que el cliente ve (ilimitados + con cap de GB)" }
        ].map(t => (
          <button key={t.id} onClick={() => setView(t.id)} style={{
            flex: 1, padding: "10px 14px", border: view === t.id ? `2px solid ${COLORS.holafly.primary}` : "2px solid #e2e8f0",
            borderRadius: 8, background: view === t.id ? COLORS.holafly.bg : "#fff",
            cursor: "pointer", textAlign: "left", transition: "all 0.15s"
          }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: view === t.id ? COLORS.holafly.text : "#334155" }}>{t.label}</div>
            <div style={{ fontSize: 10, color: "#94a3b8", marginTop: 2 }}>{t.desc}</div>
          </button>
        ))}
      </div>

      {view === "unlimited" ? <UnlimitedView /> : <FullLandscapeView />}

      {/* Footer */}
      <div style={{ marginTop: 24, padding: 14, background: "#f8fafc", borderRadius: 8, border: "1px solid #e2e8f0" }}>
        <div style={{ fontSize: 10, fontWeight: 600, color: "#475569", marginBottom: 4 }}>Notas metodológicas</div>
        <div style={{ fontSize: 10, color: "#64748b", lineHeight: 1.6 }}>
          • Ninguno ofrece unlimited real. Holafly: throttle progresivo desde 12GB/d. Saily: hard cap 1Mbps desde 5GB/d. Airalo: hard cap 1Mbps desde 3GB/d.<br />
          • Airalo usa red DTAC. Holafly y Saily usan AIS (mayor cobertura en Thailand).<br />
          • Precios Saily en USD convertidos a EUR (1€ = $1.08).<br />
          • ▲ = Holafly más caro que competidor. ▼ = Holafly más barato. Porcentaje sobre precio del competidor.<br />
          • Días 1-2: solo Holafly ofrece planes ilimitados.
        </div>
      </div>
    </div>
  );
}

function UnlimitedView() {
  return (
    <div>
      {/* Legend for deltas */}
      <div style={{
        padding: 8, background: "#f1f5f9", borderRadius: 6, marginBottom: 12,
        display: "flex", alignItems: "center", gap: 12, fontSize: 10, color: "#64748b"
      }}>
        <span style={{ fontWeight: 600, color: "#475569" }}>Lectura Δ%:</span>
        <span><span style={{ color: "#dc2626" }}>▲ 35.9%</span> = Holafly cobra 35.9% más que el competidor</span>
        <span><span style={{ color: "#16a34a" }}>▼ 2.0%</span> = Holafly cobra 2.0% menos</span>
      </div>

      <div style={{ overflowX: "auto", borderRadius: 8, border: "1px solid #e2e8f0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
          <thead>
            <tr style={{ background: "#f8fafc" }}>
              <th style={thS}>Días</th>
              <th style={{ ...thS, background: COLORS.holafly.bg }}>
                <BrandDot brand="holafly" />Holafly<br />
                <span style={{ fontSize: 9, fontWeight: 400, color: COLORS.holafly.text }}>12GB/d · throttle gradual</span>
              </th>
              <th style={thS}>PPD</th>
              <th style={{ ...thS, borderLeft: "2px solid #e2e8f0" }}>
                <BrandDot brand="airalo" />Airalo<br />
                <span style={{ fontSize: 9, fontWeight: 400, color: COLORS.airalo.text }}>3GB/d · hard 1Mbps</span>
              </th>
              <th style={thS}>
                <span style={{ fontSize: 9, color: "#94a3b8" }}>HF vs Airalo</span>
              </th>
              <th style={{ ...thS, borderLeft: "2px solid #e2e8f0" }}>
                <BrandDot brand="saily" />Saily<br />
                <span style={{ fontSize: 9, fontWeight: 400, color: COLORS.saily.text }}>5GB/d · hard 1Mbps</span>
              </th>
              <th style={thS}>
                <span style={{ fontSize: 9, color: "#94a3b8" }}>HF vs Saily</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {data.unlimited.map((r, i) => {
              const dA = delta(r.holafly, r.airalo);
              const dS = delta(r.holafly, r.saily);
              const exclusive = !r.airalo && !r.saily;
              const isVulnerable = dA && parseFloat(dA) > 30;
              return (
                <tr key={i} style={{
                  background: exclusive ? "#f0fdf4" : isVulnerable ? "#fef2f230" : i % 2 === 0 ? "#fff" : "#fafafa",
                  borderBottom: "1px solid #f1f5f9"
                }}>
                  <td style={{ ...tdS, fontWeight: 600 }}>
                    {r.days}d
                    {exclusive && <span style={{
                      fontSize: 8, background: "#dcfce7", color: "#166534",
                      padding: "1px 4px", borderRadius: 3, marginLeft: 4, fontWeight: 500
                    }}>SOLO HF</span>}
                  </td>
                  <td style={{ ...tdS, fontWeight: 700, color: COLORS.holafly.text, background: COLORS.holafly.bg + "66" }}>
                    €{r.holafly.toFixed(2)}
                  </td>
                  <td style={{ ...tdS, color: "#94a3b8", fontSize: 10 }}>€{ppd(r.holafly, r.days)}/d</td>
                  <td style={{ ...tdS, borderLeft: "2px solid #f1f5f9" }}>
                    {r.airalo ? <span style={{ color: COLORS.airalo.text, fontWeight: 500 }}>€{r.airalo.toFixed(2)}</span> : <NoOpt />}
                  </td>
                  <td style={tdS}><DeltaBadge value={dA} /></td>
                  <td style={{ ...tdS, borderLeft: "2px solid #f1f5f9" }}>
                    {r.saily ? <span style={{ color: COLORS.saily.text, fontWeight: 500 }}>€{r.saily.toFixed(2)}</span> : <NoOpt />}
                  </td>
                  <td style={tdS}><DeltaBadge value={dS} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Visual gap chart */}
      <div style={{ marginTop: 20 }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#334155", marginBottom: 4 }}>
          Gap de precio absoluto: Holafly vs Airalo Unlimited
        </div>
        <div style={{ fontSize: 10, color: "#94a3b8", marginBottom: 10 }}>
          Cada barra muestra cuántos euros más cobra Holafly. El gap crece con la duración.
        </div>
        {data.unlimited.filter(r => r.airalo).map((r, i) => {
          const gap = r.holafly - r.airalo;
          const pct = parseFloat(delta(r.holafly, r.airalo));
          const maxGap = 26;
          const barW = (gap / maxGap) * 100;
          const danger = pct > 30;
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
              <div style={{ width: 28, fontSize: 11, fontWeight: 600, color: "#475569", textAlign: "right" }}>{r.days}d</div>
              <div style={{ flex: 1, position: "relative", height: 20, background: "#f8fafc", borderRadius: 4 }}>
                <div style={{
                  height: "100%", width: `${Math.min(barW, 100)}%`, borderRadius: 4,
                  background: danger
                    ? "linear-gradient(90deg, #fca5a5 0%, #ef4444 100%)"
                    : "linear-gradient(90deg, #fde68a 0%, #f59e0b 100%)",
                  transition: "width 0.3s"
                }} />
              </div>
              <div style={{ width: 110, fontSize: 10, textAlign: "right" }}>
                <span style={{ fontWeight: 700, color: danger ? "#dc2626" : "#d97706" }}>+€{gap.toFixed(2)}</span>
                <span style={{ color: "#94a3b8", marginLeft: 4 }}>({pct > 0 ? "+" : ""}{pct.toFixed(0)}%)</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Three zones */}
      <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
        <ZoneCard
          title="Zona Exclusiva" range="1-2 días" color="#16a34a" bg="#f0fdf4"
          text="Territorio propio. Sin competencia unlimited. Solo contra planes con cap de GB."
        />
        <ZoneCard
          title="Zona Competitiva" range="3-10 días" color="#d97706" bg="#fffbeb"
          text={`Premium €0.87-€2.90 vs Airalo (8-12%). Justificable por 4x fair use. Bulk del volumen acá.`}
        />
        <ZoneCard
          title="Zona Vulnerable" range="15-30 días" color="#dc2626" bg="#fef2f2"
          text={`Premium €12.40-€25.90 vs Airalo (36-60%). Gap absoluto muy visible para el cliente.`}
        />
      </div>
    </div>
  );
}

function FullLandscapeView() {
  const landscape = [
    { days: 1, unlimited: [
      { brand: "holafly", name: "Holafly", type: "12GB/d + gradual", price: 3.79 },
    ], capped: [] },
    { days: 3, unlimited: [
      { brand: "holafly", name: "Holafly", type: "12GB/d + gradual", price: 11.37 },
      { brand: "airalo", name: "Airalo", type: "3GB/d + 1Mbps", price: 10.50 },
    ], capped: [
      { brand: "airalo", name: "Airalo", type: "3GB total", price: 5.00 },
      { brand: "airalo", name: "Airalo", type: "1GB total", price: 3.50 },
    ] },
    { days: 7, unlimited: [
      { brand: "holafly", name: "Holafly", type: "12GB/d + gradual", price: 26.90 },
      { brand: "saily", name: "Saily", type: "5GB/d + 1Mbps", price: 26.84 },
      { brand: "airalo", name: "Airalo", type: "3GB/d + 1Mbps", price: 24.00 },
    ], capped: [
      { brand: "airalo", name: "Airalo", type: "10GB total", price: 9.00 },
      { brand: "saily", name: "Saily", type: "5GB total", price: 7.40 },
      { brand: "airalo", name: "Airalo", type: "5GB total", price: 6.50 },
      { brand: "saily", name: "Saily", type: "1GB total", price: 2.77 },
    ] },
    { days: 15, unlimited: [
      { brand: "holafly", name: "Holafly", type: "12GB/d + gradual", price: 46.90 },
      { brand: "saily", name: "Saily", type: "5GB/d + 1Mbps", price: 45.36 },
      { brand: "airalo", name: "Airalo", type: "3GB/d + 1Mbps", price: 34.50 },
    ], capped: [
      { brand: "airalo", name: "Airalo", type: "20GB total", price: 15.50 },
      { brand: "airalo", name: "Airalo", type: "10GB total", price: 9.50 },
    ] },
    { days: 30, unlimited: [
      { brand: "holafly", name: "Holafly", type: "12GB/d + gradual", price: 68.90 },
      { brand: "saily", name: "Saily", type: "5GB/d + 1Mbps", price: 66.66 },
      { brand: "airalo", name: "Airalo", type: "3GB/d + 1Mbps", price: 43.00 },
    ], capped: [
      { brand: "airalo", name: "Airalo", type: "50GB total", price: 24.00 },
      { brand: "saily", name: "Saily", type: "20GB total", price: 18.51 },
      { brand: "airalo", name: "Airalo", type: "20GB total", price: 16.00 },
      { brand: "airalo", name: "Airalo", type: "10GB total", price: 10.00 },
    ] },
  ];

  const OptionRow = ({ opt, maxPrice }) => {
    const c = COLORS[opt.brand];
    const barW = (opt.price / maxPrice) * 100;
    return (
      <div style={{
        display: "flex", alignItems: "center", gap: 8,
        padding: "6px 8px", margin: "2px 0", borderRadius: 6,
        borderLeft: `3px solid ${opt.brand === "saily" ? c.dot || c.primary : c.primary}`,
        background: opt.brand === "holafly" ? c.bg + "88" : "#fff"
      }}>
        <div style={{ flex: "0 0 130px" }}>
          <span style={{
            fontSize: 10, fontWeight: 600, color: c.text,
            background: c.bg, padding: "1px 5px", borderRadius: 3,
            border: opt.brand === "saily" ? "1px solid #D4B80044" : "none"
          }}>{opt.name}</span>
          <div style={{ fontSize: 9, color: "#94a3b8", marginTop: 1 }}>{opt.type}</div>
        </div>
        <div style={{ flex: 1, position: "relative", height: 14 }}>
          <div style={{
            height: "100%", width: `${barW}%`, borderRadius: 3,
            background: `${opt.brand === "saily" ? c.dot || c.primary : c.primary}33`,
            border: `1px solid ${opt.brand === "saily" ? c.dot || c.primary : c.primary}55`,
          }} />
        </div>
        <div style={{ flex: "0 0 65px", textAlign: "right" }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: opt.brand === "holafly" ? c.text : "#334155" }}>
            €{opt.price.toFixed(2)}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <div style={{
        padding: 10, background: "#f0f9ff", border: "1px solid #bae6fd",
        borderRadius: 8, marginBottom: 16, fontSize: 11, color: "#0369a1", lineHeight: 1.5
      }}>
        Para cada duración: todas las opciones que un viajero encuentra. Separadas en "ilimitados" (con fair use diario)
        y planes con tope fijo de GB. El cliente no siempre distingue estas categorías.
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {landscape.map((group, gi) => {
          const allOpts = [...group.unlimited, ...group.capped];
          const maxPrice = Math.max(...allOpts.map(o => o.price));
          const isExclusive = group.unlimited.length === 1 && group.capped.length === 0;

          return (
            <div key={gi} style={{ border: "1px solid #e2e8f0", borderRadius: 8, overflow: "hidden" }}>
              <div style={{
                background: "#f8fafc", padding: "8px 14px",
                borderBottom: "1px solid #e2e8f0",
                display: "flex", justifyContent: "space-between", alignItems: "center"
              }}>
                <div>
                  <span style={{ fontSize: 14, fontWeight: 700, color: "#0f172a" }}>{group.days} días</span>
                  {isExclusive && <span style={{
                    fontSize: 9, background: "#dcfce7", color: "#166534",
                    padding: "2px 6px", borderRadius: 3, marginLeft: 8
                  }}>SOLO HOLAFLY</span>}
                </div>
                <span style={{ fontSize: 10, color: "#94a3b8" }}>
                  {allOpts.length} opción{allOpts.length > 1 ? "es" : ""}
                </span>
              </div>

              <div style={{ padding: "6px 10px" }}>
                {/* Unlimited section */}
                {group.unlimited.length > 0 && (
                  <div>
                    <div style={{
                      fontSize: 9, fontWeight: 600, color: "#6366f1", textTransform: "uppercase",
                      letterSpacing: 0.8, padding: "4px 8px 2px", display: "flex", alignItems: "center", gap: 6
                    }}>
                      <span>∞</span> Planes ilimitados <span style={{ fontSize: 9, color: "#a5b4fc", fontWeight: 400 }}>(fair use diario)</span>
                    </div>
                    {group.unlimited.sort((a, b) => b.price - a.price).map((opt, oi) => (
                      <OptionRow key={`u-${oi}`} opt={opt} maxPrice={maxPrice} />
                    ))}
                  </div>
                )}

                {/* Separator */}
                {group.capped.length > 0 && group.unlimited.length > 0 && (
                  <div style={{
                    borderTop: "1px dashed #e2e8f0", margin: "6px 8px",
                  }} />
                )}

                {/* Capped section */}
                {group.capped.length > 0 && (
                  <div>
                    <div style={{
                      fontSize: 9, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase",
                      letterSpacing: 0.8, padding: "4px 8px 2px", display: "flex", alignItems: "center", gap: 6
                    }}>
                      <span>📊</span> Planes con tope de GB
                    </div>
                    {group.capped.sort((a, b) => b.price - a.price).map((opt, oi) => (
                      <OptionRow key={`c-${oi}`} opt={opt} maxPrice={maxPrice} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Anchoring insight */}
      <div style={{
        marginTop: 20, padding: 14, borderRadius: 8,
        background: "linear-gradient(135deg, #1e293b 0%, #334155 100%)", color: "#fff"
      }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: "#fbbf24", marginBottom: 6 }}>
          El efecto ancla
        </div>
        <div style={{ fontSize: 11, color: "#e2e8f0", lineHeight: 1.6 }}>
          Un viajero buscando "eSIM Thailand 7 días" ve opciones desde €2.77 hasta €26.90. Rango 10x.
          El precio de entrada (Saily 1GB o Airalo 5GB) ancla la percepción. Holafly aparece como la opción
          más cara del mercado, aunque la comparación justa sea solo contra otros ilimitados (+12% vs Airalo).
          <br /><br />
          La pregunta no es "¿estamos caros?" sino "¿el cliente entiende qué está comprando?"
        </div>
      </div>
    </div>
  );
}

function ZoneCard({ title, range, color, bg, text }) {
  return (
    <div style={{ padding: 10, background: bg, borderRadius: 8, border: `1px solid ${color}22` }}>
      <div style={{ fontSize: 11, fontWeight: 700, color }}>{title}</div>
      <div style={{ fontSize: 10, color, opacity: 0.7, marginBottom: 3 }}>{range}</div>
      <div style={{ fontSize: 10, color: "#475569", lineHeight: 1.5 }}>{text}</div>
    </div>
  );
}

const thS = {
  padding: "8px 6px", textAlign: "center", fontSize: 11,
  fontWeight: 600, color: "#475569", borderBottom: "2px solid #e2e8f0"
};
const tdS = { padding: "7px 6px", textAlign: "center", fontSize: 11 };
