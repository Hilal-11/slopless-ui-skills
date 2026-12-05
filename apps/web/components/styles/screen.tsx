import type { CSSProperties, ReactNode } from "react";
import { alpha, backdropValue, previewFonts, shadowValue } from "@/lib/styles/css";
import type { ExampleKind, StyleTokens } from "@/lib/styles/types";
import { cn } from "@/lib/utils";

/*
 * Draws an example screen in a style, from its tokens alone.
 * The screen is designed at 800px wide; every length is in em, and the root
 * font size follows the container width, so it scales to any card size.
 */

const e = (px: number) => `${px / 16}em`;
const line = (px: number) => `max(1px, ${e(px)})`;

interface Kit {
  t: StyleTokens;
  pad: number;
  gap: number;
  a2: string;
}

function kit(t: StyleTokens): Kit {
  const pad = t.density === "airy" ? 40 : t.density === "dense" ? 20 : 30;
  return { t, pad, gap: t.density === "dense" ? 10 : 16, a2: t.accent2 ?? alpha(t.accent, 45) };
}

const radius = (t: StyleTokens, minus = 0) =>
  t.radius >= 999 ? "999px" : e(Math.max(t.radius - minus, 0));

function surface(t: StyleTokens, extra?: CSSProperties): CSSProperties {
  return {
    background: t.surface,
    border: t.borderWidth ? `${line(t.borderWidth)} solid ${t.border}` : undefined,
    borderRadius: t.radius >= 999 ? e(24) : e(t.radius),
    boxShadow: shadowValue(t, e),
    backdropFilter: t.glass ? `blur(${e(18)}) saturate(1.4)` : undefined,
    ...extra,
  };
}

function heading(t: StyleTokens, size: number, extra?: CSSProperties): CSSProperties {
  return {
    fontFamily: previewFonts[t.display],
    fontWeight: t.weight,
    fontStyle: t.italic ? "italic" : undefined,
    letterSpacing: `${t.tracking}em`,
    textTransform: t.uppercase ? "uppercase" : undefined,
    fontSize: e(size),
    lineHeight: 1.05,
    color: t.fg,
    margin: 0,
    textWrap: "balance",
    ...extra,
  };
}

function Button({ k, children, ghost, small }: { k: Kit; children: ReactNode; ghost?: boolean; small?: boolean }) {
  const { t } = k;
  const hard = t.shadow === "hard" || t.shadow === "bevel" || t.shadow === "clay" || t.shadow === "neu";
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        whiteSpace: "nowrap",
        height: e(small ? 26 : 34),
        padding: `0 ${e(small ? 12 : 18)}`,
        fontSize: e(small ? 11 : 13),
        fontWeight: 600,
        fontFamily: t.display === "pixel" || t.display === "terminal" ? previewFonts[t.display] : undefined,
        borderRadius: radius(t, 4),
        background: ghost ? "transparent" : t.accent,
        color: ghost ? t.fg : t.accentFg,
        border: ghost || t.borderWidth > 1 ? `${line(Math.max(t.borderWidth, 1))} solid ${ghost ? t.border : t.mode === "dark" ? t.border : t.fg}` : undefined,
        boxShadow: !ghost && hard ? shadowValue(t, e) : !ghost && t.shadow === "glow" ? shadowValue(t, e) : undefined,
      }}
    >
      {children}
    </span>
  );
}

/** Grey bars standing in for running text. */
function Bars({ k, widths, height = 6, color }: { k: Kit; widths: number[]; height?: number; color?: string }) {
  return (
    <span style={{ display: "grid", gap: e(height * 0.9) }}>
      {widths.map((width, i) => (
        <span
          key={i}
          style={{
            display: "block",
            width: `${width}%`,
            height: e(height),
            borderRadius: e(height / 2),
            background: color ?? alpha(k.t.muted, 32),
          }}
        />
      ))}
    </span>
  );
}

/** A picture placeholder in the style's colours. */
function Picture({ k, hue = 0, style }: { k: Kit; hue?: number; style?: CSSProperties }) {
  const { t } = k;
  const tones = [
    `linear-gradient(140deg, ${alpha(t.accent, 75)}, ${alpha(k.a2, 70)})`,
    `linear-gradient(160deg, ${alpha(k.a2, 80)}, ${alpha(t.fg, 18)})`,
    `linear-gradient(120deg, ${alpha(t.fg, 22)}, ${alpha(t.accent, 55)})`,
    `radial-gradient(80% 80% at 30% 30%, ${alpha(t.accent, 60)}, ${alpha(t.muted, 25)})`,
  ];
  return (
    <span
      style={{
        display: "block",
        background: tones[hue % tones.length],
        borderRadius: t.radius >= 999 ? e(20) : e(Math.max(t.radius - 4, 0)),
        border: t.borderWidth > 1 ? `${line(t.borderWidth)} solid ${t.border}` : undefined,
        ...style,
      }}
    />
  );
}

function Logo({ k, name }: { k: Kit; name: string }) {
  const { t } = k;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: e(8), fontWeight: 700, fontSize: e(14), color: t.fg, fontFamily: previewFonts[t.display], letterSpacing: t.uppercase ? "0.04em" : undefined, textTransform: t.uppercase ? "uppercase" : undefined }}>
      <span style={{ width: e(16), height: e(16), borderRadius: radius(t, 8) === "999px" ? "999px" : e(Math.min(t.radius, 5)), background: t.accent }} />
      {name}
    </span>
  );
}

/** Window title bar for the old desktop styles. */
function TitleBar({ k, title }: { k: Kit; title: string }) {
  if (!(k.t.shadow === "bevel" && k.t.radius === 0)) return null;
  return (
    <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: e(20), padding: `0 ${e(6)}`, margin: `${e(-2)} ${e(-2)} ${e(8)}`, background: k.t.accent, color: k.t.accentFg, fontSize: e(11), fontWeight: 700 }}>
      {title}
      <span style={{ display: "flex", gap: e(3) }}>
        {[0, 1, 2].map((i) => (
          <span key={i} style={{ width: e(12), height: e(11), background: k.t.surface, boxShadow: shadowValue(k.t, e) }} />
        ))}
      </span>
    </span>
  );
}

function Nav({ k, name, links }: { k: Kit; name: string; links: string[] }) {
  const { t } = k;
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: `${e(18)} ${e(k.pad)}` }}>
      <Logo k={k} name={name} />
      <span style={{ display: "flex", gap: e(22), fontSize: e(12), color: t.muted }}>
        {links.map((link) => (
          <span key={link}>{link}</span>
        ))}
      </span>
      <Button k={k} small>
        Get started
      </Button>
    </div>
  );
}

function Shapes({ k }: { k: Kit }) {
  const { t } = k;
  const base: CSSProperties = { position: "absolute", display: "block" };
  return (
    <>
      <span style={{ ...base, top: e(60), right: e(70), width: e(70), height: e(70), borderRadius: "999px", background: t.accent }} />
      <span style={{ ...base, top: e(170), right: e(30), width: e(60), height: e(52), background: k.a2, clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }} />
      <span style={{ ...base, bottom: e(40), left: e(380), width: e(110), height: e(16), background: `repeating-linear-gradient(135deg, ${t.fg} 0 ${e(4)}, transparent ${e(4)} ${e(10)})` }} />
      <span style={{ ...base, bottom: e(90), right: e(160), width: e(44), height: e(44), borderRadius: "999px", border: `${e(6)} solid ${t.fg}` }} />
      <span style={{ ...base, top: e(30), left: e(330), width: e(10), height: e(10), borderRadius: "999px", background: t.fg, boxShadow: `${e(24)} ${e(14)} 0 ${t.fg}, ${e(48)} 0 0 ${t.fg}` }} />
    </>
  );
}

/* ------------------------------- Screens -------------------------------- */

function Landing({ k }: { k: Kit }) {
  const { t } = k;
  const centred = t.align === "center";
  const headline = (
    <h3 style={heading(t, centred ? 48 : 46, { textAlign: centred ? "center" : "left" })}>
      Notes that keep up with your team
    </h3>
  );
  const actions = (
    <span style={{ display: "flex", gap: e(10), justifyContent: centred ? "center" : "flex-start" }}>
      <Button k={k}>Start writing</Button>
      <Button k={k} ghost>
        See how it works
      </Button>
    </span>
  );
  const eyebrow = (
    <span style={{ alignSelf: centred ? "center" : "flex-start", display: "inline-flex", alignItems: "center", gap: e(6), padding: `${e(4)} ${e(10)}`, borderRadius: "999px", fontSize: e(11), color: t.muted, border: `${line(1)} solid ${t.border}`, background: alpha(t.surface, 70) }}>
      <span style={{ width: e(6), height: e(6), borderRadius: "999px", background: t.accent }} />
      New: shared notebooks
    </span>
  );
  const product = (
    <div style={surface(t, { padding: e(16), display: "grid", gap: e(12) })}>
      <TitleBar k={k} title="Fieldnote" />
      <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: e(12), fontWeight: 600, color: t.fg }}>Weekly review</span>
        <span style={{ fontSize: e(10), color: t.muted }}>Edited now</span>
      </span>
      <Bars k={k} widths={[92, 80, 86, 54]} />
      <span style={{ display: "flex", alignItems: "flex-end", gap: e(6), height: e(70) }}>
        {[40, 62, 48, 78, 56, 90, 70].map((h, i) => (
          <span key={i} style={{ flex: 1, height: `${h}%`, borderRadius: e(Math.min(t.radius, 4)), background: i === 5 ? t.accent : alpha(t.fg, 12) }} />
        ))}
      </span>
    </div>
  );

  if (centred) {
    return (
      <>
        <Nav k={k} name="Fieldnote" links={["Product", "Pricing", "Docs"]} />
        <div style={{ display: "grid", justifyItems: "center", gap: e(16), padding: `${e(28)} ${e(110)} 0` }}>
          {eyebrow}
          {headline}
          <span style={{ width: "70%" }}>
            <Bars k={k} widths={[100, 76]} />
          </span>
          {actions}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr 1fr", gap: e(14), padding: `${e(32)} ${e(k.pad)} 0` }}>
          <Picture k={k} hue={1} style={{ height: e(150) }} />
          {product}
          <Picture k={k} hue={2} style={{ height: e(150) }} />
        </div>
      </>
    );
  }
  return (
    <>
      <Nav k={k} name="Fieldnote" links={["Product", "Pricing", "Docs"]} />
      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: e(32), alignItems: "center", padding: `${e(36)} ${e(k.pad)} 0` }}>
        <div style={{ display: "grid", gap: e(18) }}>
          {eyebrow}
          {headline}
          <Bars k={k} widths={[96, 84, 60]} />
          {actions}
        </div>
        {product}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: e(k.gap), padding: `${e(40)} ${e(k.pad)} 0` }}>
        {["Shared notebooks", "Weekly reviews", "Search everything"].map((title, i) => (
          <span key={title} style={{ display: "grid", gap: e(8), paddingTop: e(14), borderTop: `${line(1)} solid ${t.border}` }}>
            <span style={{ width: e(22), height: e(22), borderRadius: radius(t, 6), background: i === 0 ? t.accent : alpha(t.fg, 10) }} />
            <span style={{ fontSize: e(13), fontWeight: 600, color: t.fg }}>{title}</span>
            <Bars k={k} widths={[88, 64]} height={5} />
          </span>
        ))}
      </div>
    </>
  );
}

function Dashboard({ k }: { k: Kit }) {
  const { t } = k;
  const stats = [
    ["Revenue", "$48.2k"],
    ["Customers", "1,284"],
    ["Churn", "3.4%"],
    ["NPS", "62"],
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: `${e(160)} 1fr`, height: "100%" }}>
      <aside style={{ padding: e(18), display: "grid", alignContent: "start", gap: e(6), borderRight: `${line(1)} solid ${t.border}`, background: t.glass ? alpha(t.surface, 60) : alpha(t.surface, 55) }}>
        <span style={{ marginBottom: e(14) }}>
          <Logo k={k} name="Ledger" />
        </span>
        {["Overview", "Invoices", "Customers", "Reports", "Settings"].map((item, i) => (
          <span key={item} style={{ display: "flex", alignItems: "center", gap: e(8), padding: `${e(7)} ${e(8)}`, borderRadius: radius(t, 6), fontSize: e(12), color: i === 0 ? t.fg : t.muted, background: i === 0 ? alpha(t.accent, 16) : undefined, fontWeight: i === 0 ? 600 : 400 }}>
            <span style={{ width: e(10), height: e(10), borderRadius: e(3), background: i === 0 ? t.accent : alpha(t.muted, 40) }} />
            {item}
          </span>
        ))}
      </aside>
      <main style={{ padding: e(k.pad - 8), display: "grid", gap: e(k.gap), alignContent: "start" }}>
        <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h3 style={heading(t, 22)}>Overview</h3>
          <span style={{ display: "flex", gap: e(8) }}>
            <span style={{ width: e(150), height: e(28), borderRadius: radius(t, 4), border: `${line(1)} solid ${t.border}`, background: alpha(t.surface, 80) }} />
            <Button k={k} small>
              Export
            </Button>
          </span>
        </span>
        <span style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: e(k.gap) }}>
          {stats.map(([label, value], i) => (
            <span key={label} style={surface(t, { padding: e(14), display: "grid", gap: e(6) })}>
              <span style={{ fontSize: e(11), color: t.muted }}>{label}</span>
              <span style={{ fontSize: e(22), fontWeight: 650, color: t.fg, fontFamily: previewFonts[t.display === "serif" ? "sans" : t.display], fontVariantNumeric: "tabular-nums" }}>{value}</span>
              <span style={{ fontSize: e(10), color: i === 2 ? "#d14343" : t.mode === "dark" ? "#4ade80" : "#15803d" }}>{i === 2 ? "−0.4%" : "+12%"} vs last month</span>
            </span>
          ))}
        </span>
        <span style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: e(k.gap) }}>
          <span style={surface(t, { padding: e(16), display: "grid", gap: e(12) })}>
            <TitleBar k={k} title="Revenue" />
            <span style={{ fontSize: e(12), fontWeight: 600, color: t.fg }}>Revenue by week</span>
            <span style={{ display: "flex", alignItems: "flex-end", gap: e(5), height: e(110) }}>
              {[30, 45, 38, 60, 52, 70, 64, 82, 74, 90, 86, 96].map((h, i) => (
                <span key={i} style={{ flex: 1, height: `${h}%`, borderRadius: `${e(Math.min(t.radius, 4))} ${e(Math.min(t.radius, 4))} 0 0`, background: i > 8 ? t.accent : alpha(t.accent, 35) }} />
              ))}
            </span>
          </span>
          <span style={surface(t, { padding: e(16), display: "grid", gap: e(10), alignContent: "start" })}>
            <span style={{ fontSize: e(12), fontWeight: 600, color: t.fg }}>Latest invoices</span>
            {["Paid", "Paid", "Due", "Paid"].map((state, i) => (
              <span key={i} style={{ display: "flex", alignItems: "center", gap: e(8), paddingBottom: e(8), borderBottom: i < 3 ? `${line(1)} solid ${t.border}` : undefined }}>
                <span style={{ width: e(20), height: e(20), borderRadius: "999px", background: alpha(t.fg, 12) }} />
                <span style={{ flex: 1 }}>
                  <Bars k={k} widths={[70]} height={5} />
                </span>
                <span style={{ fontSize: e(10), padding: `${e(2)} ${e(6)}`, borderRadius: e(4), background: state === "Due" ? "rgba(234,179,8,0.16)" : alpha(t.accent, 16), color: state === "Due" ? (t.mode === "dark" ? "#facc15" : "#854d0e") : t.fg }}>{state}</span>
              </span>
            ))}
          </span>
        </span>
      </main>
    </div>
  );
}

function Pricing({ k }: { k: Kit }) {
  const { t } = k;
  const plans = [
    ["Free", "$0", "For trying it out"],
    ["Pro", "$12", "For individuals"],
    ["Team", "$32", "For growing teams"],
  ];
  return (
    <>
      <Nav k={k} name="Relay" links={["Product", "Pricing", "Docs"]} />
      <div style={{ display: "grid", justifyItems: "center", gap: e(10), paddingTop: e(16) }}>
        <h3 style={heading(t, 34, { textAlign: "center" })}>Simple pricing</h3>
        <span style={{ display: "inline-flex", padding: e(3), gap: e(2), borderRadius: radius(t), border: `${line(1)} solid ${t.border}`, fontSize: e(11) }}>
          <span style={{ padding: `${e(4)} ${e(12)}`, borderRadius: radius(t, 3), background: t.accent, color: t.accentFg }}>Monthly</span>
          <span style={{ padding: `${e(4)} ${e(12)}`, color: t.muted }}>Yearly</span>
        </span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: e(k.gap), padding: `${e(24)} ${e(k.pad + 20)} 0`, alignItems: "start" }}>
        {plans.map(([name, price, note], i) => {
          const featured = i === 1;
          return (
            <div
              key={name}
              style={surface(t, {
                padding: e(18),
                display: "grid",
                gap: e(12),
                marginTop: featured ? 0 : e(12),
                outline: featured ? `${line(2)} solid ${t.accent}` : undefined,
                outlineOffset: featured ? `-${line(2)}` : undefined,
              })}
            >
              <TitleBar k={k} title={name} />
              <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: e(13), fontWeight: 600, color: t.fg }}>{name}</span>
                {featured ? <span style={{ fontSize: e(9), padding: `${e(2)} ${e(6)}`, borderRadius: e(4), background: alpha(t.accent, 18), color: t.fg }}>Popular</span> : null}
              </span>
              <span style={{ display: "flex", alignItems: "baseline", gap: e(4) }}>
                <span style={heading(t, 30)}>{price}</span>
                <span style={{ fontSize: e(10), color: t.muted }}>/ month</span>
              </span>
              <span style={{ fontSize: e(11), color: t.muted }}>{note}</span>
              <span style={{ display: "grid", gap: e(8) }}>
                {[78, 64, 70, 56].slice(0, 2 + i).map((w, j) => (
                  <span key={j} style={{ display: "flex", alignItems: "center", gap: e(6) }}>
                    <span style={{ width: e(10), height: e(10), borderRadius: "999px", background: alpha(t.accent, 55), flexShrink: 0 }} />
                    <span style={{ flex: 1 }}>
                      <Bars k={k} widths={[w]} height={5} />
                    </span>
                  </span>
                ))}
              </span>
              <Button k={k} ghost={!featured} small>
                {i === 0 ? "Start free" : "Choose plan"}
              </Button>
            </div>
          );
        })}
      </div>
    </>
  );
}

function Mobile({ k }: { k: Kit }) {
  const { t } = k;
  const bezel = t.mode === "dark" ? "#2a2a2e" : "#111214";
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: e(40), height: "100%", padding: `0 ${e(70)}` }}>
      <div style={{ display: "grid", gap: e(16) }}>
        <Logo k={k} name="Pulse" />
        <h3 style={heading(t, 40)}>Move a little every day</h3>
        <Bars k={k} widths={[90, 70]} />
        <span style={{ display: "flex", gap: e(10) }}>
          <Button k={k}>Download</Button>
          <Button k={k} ghost>
            Learn more
          </Button>
        </span>
      </div>
      <div style={{ width: e(230), height: e(470), marginTop: e(80), borderRadius: e(38), padding: e(8), background: bezel, boxShadow: t.mode === "dark" ? `0 0 0 ${line(1)} ${t.border}` : `0 ${e(20)} ${e(40)} rgba(0,0,0,0.18)` }}>
        <div style={{ height: "100%", borderRadius: e(30), overflow: "hidden", background: t.bg, backgroundImage: t.glass ? backdropValue(t, e) : undefined, padding: `${e(14)} ${e(14)}`, display: "grid", alignContent: "start", gap: e(12) }}>
          <span style={{ display: "flex", justifyContent: "space-between", fontSize: e(10), color: t.fg, fontWeight: 600 }}>
            <span>9:41</span>
            <span style={{ width: e(60), height: e(14), borderRadius: "999px", background: bezel }} />
            <span>100%</span>
          </span>
          <span style={{ fontSize: e(11), color: t.muted }}>Good morning</span>
          <span style={heading(t, 20)}>Today</span>
          <span style={surface(t, { padding: e(14), display: "flex", alignItems: "center", gap: e(14) })}>
            <span style={{ width: e(64), height: e(64), borderRadius: "999px", background: `conic-gradient(${t.accent} 0 68%, ${alpha(t.fg, 12)} 68% 100%)`, display: "grid", placeItems: "center" }}>
              <span style={{ width: e(48), height: e(48), borderRadius: "999px", background: t.glass ? t.bg : t.surface, display: "grid", placeItems: "center", fontSize: e(12), fontWeight: 700, color: t.fg }}>68%</span>
            </span>
            <span style={{ display: "grid", gap: e(4) }}>
              <span style={{ fontSize: e(16), fontWeight: 700, color: t.fg }}>6,820</span>
              <span style={{ fontSize: e(10), color: t.muted }}>of 10,000 steps</span>
            </span>
          </span>
          {["Morning walk", "Stretching", "Evening run"].map((item, i) => (
            <span key={item} style={surface(t, { padding: e(10), display: "flex", alignItems: "center", gap: e(10), boxShadow: t.shadow === "neu" || t.shadow === "clay" ? shadowValue(t, e) : undefined })}>
              <span style={{ width: e(26), height: e(26), borderRadius: radius(t, 6), background: i === 0 ? t.accent : alpha(k.a2, 60) }} />
              <span style={{ flex: 1, fontSize: e(11), color: t.fg, fontWeight: 600 }}>{item}</span>
              <span style={{ fontSize: e(10), color: t.muted }}>{20 + i * 10}m</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Article({ k }: { k: Kit }) {
  const { t } = k;
  return (
    <div style={{ padding: `${e(20)} ${e(k.pad + 30)} 0` }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: e(10), borderBottom: `${line(t.borderWidth > 1 ? 3 : 2)} solid ${t.fg}` }}>
        <span style={{ fontSize: e(10), color: t.muted }}>Thursday, 4 December</span>
        <span style={heading(t, 26, { fontFamily: previewFonts[t.display === "condensed" || t.display === "pixel" ? t.display : "serif"] })}>The Margin</span>
        <span style={{ fontSize: e(10), color: t.muted }}>Subscribe</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: e(28), paddingTop: e(22) }}>
        <div style={{ display: "grid", gap: e(12), alignContent: "start" }}>
          <span style={{ fontSize: e(10), fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: t.accent === t.fg ? t.muted : t.accent }}>Design</span>
          <h3 style={heading(t, 38)}>Why the quiet interfaces win</h3>
          <span style={{ fontSize: e(11), color: t.muted }}>By Ana Ruiz · 8 min read</span>
          <Picture k={k} hue={0} style={{ height: e(130), marginTop: e(6) }} />
        </div>
        <div style={{ display: "grid", gap: e(16), alignContent: "start", paddingTop: e(26) }}>
          <Bars k={k} widths={[100, 96, 100, 88, 94, 70]} />
          <span style={{ borderLeft: `${e(3)} solid ${t.accent === t.fg ? t.fg : t.accent}`, paddingLeft: e(12), fontFamily: previewFonts[t.display], fontStyle: "italic", fontSize: e(16), lineHeight: 1.3, color: t.fg }}>
            “Calm is a feature, and users notice when it is missing.”
          </span>
          <Bars k={k} widths={[100, 92, 97, 60]} />
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: e(20), marginTop: e(26), paddingTop: e(16), borderTop: `${line(1)} solid ${t.border}` }}>
        {["The case for fewer colours", "Type that reads at night", "A grid you can see"].map((title, i) => (
          <span key={title} style={{ display: "grid", gridTemplateColumns: `${e(56)} 1fr`, gap: e(10), alignItems: "start" }}>
            <Picture k={k} hue={i + 1} style={{ height: e(44) }} />
            <span style={{ display: "grid", gap: e(4) }}>
              <span style={{ fontSize: e(12), fontWeight: 600, color: t.fg, lineHeight: 1.25 }}>{title}</span>
              <span style={{ fontSize: e(10), color: t.muted }}>{4 + i} min read</span>
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Store({ k }: { k: Kit }) {
  const { t } = k;
  const products = [
    ["Linen shirt", "$68"],
    ["Field jacket", "$184"],
    ["Wool beanie", "$32"],
    ["Canvas tote", "$45"],
  ];
  return (
    <>
      <Nav k={k} name="Common Goods" links={["New", "Men", "Women", "Home"]} />
      <div style={{ padding: `${e(8)} ${e(k.pad)} 0`, display: "grid", gap: e(16) }}>
        <span style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <h3 style={heading(t, 30)}>Autumn essentials</h3>
          <span style={{ display: "flex", gap: e(6) }}>
            {["All", "Tops", "Outerwear"].map((chip, i) => (
              <span key={chip} style={{ fontSize: e(11), padding: `${e(5)} ${e(12)}`, borderRadius: radius(t, 2), border: `${line(1)} solid ${i === 0 ? t.fg : t.border}`, color: i === 0 ? t.fg : t.muted }}>
                {chip}
              </span>
            ))}
          </span>
        </span>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: e(k.gap) }}>
          {products.map(([name, price], i) => (
            <div key={name} style={{ display: "grid", gap: e(8) }}>
              <span style={{ position: "relative", display: "block" }}>
                <Picture k={k} hue={i} style={{ height: e(220), boxShadow: t.shadow === "hard" || t.shadow === "clay" || t.shadow === "elevation" ? shadowValue(t, e) : undefined }} />
                {i === 1 ? (
                  <span style={{ position: "absolute", top: e(10), left: e(10), fontSize: e(9), padding: `${e(3)} ${e(7)}`, borderRadius: e(4), background: t.surface, color: t.fg, fontWeight: 600 }}>New</span>
                ) : null}
              </span>
              <span style={{ display: "flex", justifyContent: "space-between", fontSize: e(12), color: t.fg }}>
                <span style={{ fontWeight: 600 }}>{name}</span>
                <span style={{ fontVariantNumeric: "tabular-nums" }}>{price}</span>
              </span>
              {i === 0 ? (
                <Button k={k} small>
                  Add to bag
                </Button>
              ) : (
                <span style={{ fontSize: e(10), color: t.muted }}>{i + 2} colours</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function Chat({ k }: { k: Kit }) {
  const { t } = k;
  return (
    <div style={{ display: "grid", gridTemplateColumns: `${e(190)} 1fr`, height: "100%" }}>
      <aside style={{ padding: e(16), display: "grid", alignContent: "start", gap: e(6), borderRight: `${line(1)} solid ${t.border}`, background: alpha(t.surface, 55) }}>
        <span style={{ marginBottom: e(10) }}>
          <Logo k={k} name="Assistant" />
        </span>
        <Button k={k} ghost small>
          New chat
        </Button>
        <span style={{ fontSize: e(10), color: t.muted, margin: `${e(10)} 0 ${e(2)}` }}>Today</span>
        {["Plan the launch", "Fix the pricing page", "Summarise notes", "Draft the email"].map((item, i) => (
          <span key={item} style={{ fontSize: e(11), padding: `${e(7)} ${e(8)}`, borderRadius: radius(t, 6), color: i === 0 ? t.fg : t.muted, background: i === 0 ? alpha(t.fg, 8) : undefined, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {item}
          </span>
        ))}
      </aside>
      <main style={{ display: "grid", gridTemplateRows: "1fr auto", padding: `${e(22)} ${e(50)} ${e(20)}` }}>
        <div style={{ display: "grid", gap: e(14), alignContent: "start" }}>
          <span style={{ justifySelf: "end", maxWidth: "60%", padding: `${e(10)} ${e(14)}`, borderRadius: radius(t) === "999px" ? e(18) : e(Math.max(t.radius, 6)), background: t.accent, color: t.accentFg, fontSize: e(12) }}>
            Plan our launch week for the new app
          </span>
          <span style={{ display: "flex", gap: e(10), alignItems: "flex-start" }}>
            <span style={{ width: e(24), height: e(24), borderRadius: "999px", background: alpha(t.accent, 30), flexShrink: 0 }} />
            <span style={{ display: "grid", gap: e(10), flex: 1 }}>
              <Bars k={k} widths={[92, 86, 60]} />
              <span style={surface(t, { padding: e(12), display: "grid", gap: e(8) })}>
                {["Mon", "Wed", "Fri"].map((day, i) => (
                  <span key={day} style={{ display: "flex", gap: e(10), alignItems: "center", fontSize: e(11), color: t.fg }}>
                    <span style={{ width: e(30), color: t.muted }}>{day}</span>
                    <span style={{ flex: 1 }}>
                      <Bars k={k} widths={[80 - i * 12]} height={5} />
                    </span>
                  </span>
                ))}
              </span>
            </span>
          </span>
          <span style={{ display: "flex", gap: e(6), paddingLeft: e(34) }}>
            {["Make it shorter", "Add owners", "Export"].map((chip) => (
              <span key={chip} style={{ fontSize: e(10), padding: `${e(5)} ${e(10)}`, borderRadius: "999px", border: `${line(1)} solid ${t.border}`, color: t.muted }}>
                {chip}
              </span>
            ))}
          </span>
        </div>
        <span style={surface(t, { display: "flex", alignItems: "center", gap: e(10), padding: `${e(8)} ${e(8)} ${e(8)} ${e(14)}`, borderRadius: radius(t) === "999px" ? "999px" : e(Math.max(t.radius, 8)) })}>
          <span style={{ flex: 1, fontSize: e(12), color: t.muted }}>Ask anything…</span>
          <span style={{ width: e(28), height: e(28), borderRadius: radius(t, 4) === "999px" ? "999px" : e(Math.max(t.radius - 6, 4)), background: t.accent }} />
        </span>
      </main>
    </div>
  );
}

const screens: Record<ExampleKind, (props: { k: Kit }) => ReactNode> = {
  landing: Landing,
  dashboard: Dashboard,
  pricing: Pricing,
  mobile: Mobile,
  article: Article,
  store: Store,
  chat: Chat,
};

export function StyleScreen({
  tokens: full,
  kind,
  lite,
  className,
}: {
  tokens: StyleTokens;
  kind: ExampleKind;
  /** For grids: drops backdrop blur, which is costly to repaint while scrolling. */
  lite?: boolean;
  className?: string;
}) {
  const tokens = lite && full.glass ? { ...full, glass: false } : full;
  const k = kit(tokens);
  const Screen = screens[kind];
  return (
    <div aria-hidden className={cn("relative aspect-[16/10] overflow-hidden [container-type:inline-size]", className)}>
      <div
        className="absolute inset-0 overflow-hidden text-left select-none"
        style={{
          fontSize: "calc(100cqw / 50)",
          lineHeight: 1.4,
          background: tokens.bg,
          backgroundImage: backdropValue(tokens, e),
          color: tokens.fg,
          fontFamily: previewFonts[tokens.body],
          colorScheme: tokens.mode,
        }}
      >
        {tokens.backdrop === "shapes" ? <Shapes k={k} /> : null}
        <div className="relative h-full">
          <Screen k={k} />
        </div>
      </div>
    </div>
  );
}
