(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/frontent-next/src/app/components/LandingPage2/landing-v2-layout.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Container",
    ()=>Container,
    "LANDING_V2_CSS",
    ()=>LANDING_V2_CSS,
    "LP",
    ()=>LP,
    "SectionHeader",
    ()=>SectionHeader,
    "container",
    ()=>container,
    "sectionPad",
    ()=>sectionPad
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
;
const LP = {
    /** Horizontal inset only — content spans the viewport between padding. */ padX: "clamp(28px, 5vw, 72px)",
    /** Max width for long-form prose blocks (not the page shell). */ prose: 720
};
const container = {
    width: "100%",
    maxWidth: "none",
    margin: 0,
    paddingLeft: LP.padX,
    paddingRight: LP.padX
};
const sectionPad = {
    paddingTop: "4.5rem",
    paddingBottom: "4.5rem"
};
function Container(param) {
    let { children, className = "", style } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "lp-container ".concat(className).trim(),
        style: {
            ...container,
            ...style
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-layout.tsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
_c = Container;
function SectionHeader(param) {
    let { children, align = "left" } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "lp-section-header".concat(align === "center" ? " lp-section-header--center" : ""),
        children: children
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-layout.tsx",
        lineNumber: 47,
        columnNumber: 5
    }, this);
}
_c1 = SectionHeader;
const LANDING_V2_CSS = "\n  @import url('https://fonts.googleapis.com/css2?family=Source+Sans+3:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap');\n\n  .medprep-landing-v2 {\n    width: 100%;\n    overflow-x: hidden;\n    font-family: 'Source Sans 3', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;\n    font-size: 17px;\n    color: var(--mkt-text);\n    -webkit-font-smoothing: antialiased;\n    letter-spacing: -0.011em;\n  }\n\n  .medprep-landing-v2 h1,\n  .medprep-landing-v2 h2,\n  .medprep-landing-v2 h3,\n  .medprep-landing-v2 h4 {\n    font-family: inherit;\n    font-weight: 600;\n    letter-spacing: -0.025em;\n    color: var(--mkt-text);\n    line-height: 1.25;\n  }\n\n  .medprep-landing-v2 p {\n    line-height: 1.6;\n  }\n\n  .lp-container {\n    box-sizing: border-box;\n  }\n\n  .lp-kicker {\n    display: block;\n    font-size: 1rem;\n    font-weight: 600;\n    color: var(--mkt-accent);\n    margin-bottom: 0.75rem;\n    letter-spacing: 0;\n    text-transform: none;\n  }\n\n  .lp-kicker--center {\n    text-align: center;\n  }\n\n  .lp-section-header {\n    max-width: none;\n    margin: 0 0 2.5rem;\n    text-align: left;\n  }\n\n  .lp-section-header--center {\n    text-align: center;\n    max-width: ".concat(LP.prose, "px;\n    margin-left: auto;\n    margin-right: auto;\n  }\n\n  .lp-section-header .lp-kicker--center {\n    text-align: center;\n  }\n\n  .lp-section-lead {\n    max-width: ").concat(LP.prose, 'px;\n  }\n\n  .lp-section-header--center .lp-section-lead {\n    margin-left: auto;\n    margin-right: auto;\n  }\n\n  .lp-section-header p,\n  .lp-section-lead {\n    margin: 0.75rem 0 0;\n    font-size: 1.125rem;\n    line-height: 1.65;\n    color: var(--mkt-text-muted);\n    font-weight: 400;\n  }\n\n  .lp-hero {\n    padding: 4.5rem 0 3.5rem;\n  }\n\n  .lp-hero-layout {\n    display: flex;\n    flex-direction: column;\n    align-items: stretch;\n    gap: 2.75rem;\n  }\n\n  .lp-hero-copy {\n    max-width: 42rem;\n    margin: 0 auto;\n    text-align: center;\n    width: 100%;\n  }\n\n  .lp-hero-title {\n    max-width: none;\n    margin-left: auto;\n    margin-right: auto;\n  }\n\n  .lp-hero-subtitle {\n    max-width: 36rem;\n    margin-left: auto;\n    margin-right: auto;\n  }\n\n  .lp-hero-kicker {\n    font-size: 1.0625rem;\n    font-weight: 600;\n    color: var(--mkt-accent);\n    margin-bottom: 1rem;\n  }\n\n  .lp-hero-title {\n    font-size: 2.375rem;\n    font-weight: 700;\n    line-height: 1.15;\n    margin: 0 0 1rem;\n    letter-spacing: -0.03em;\n  }\n\n  .lp-hero-subtitle {\n    font-size: 1.1875rem;\n    line-height: 1.65;\n    color: var(--mkt-text-muted);\n    margin: 0 0 1.25rem;\n    font-weight: 400;\n  }\n\n  .lp-hero-punchlines {\n    display: flex;\n    flex-wrap: wrap;\n    gap: 0.5rem 0.65rem;\n    justify-content: center;\n    margin: 0 auto 2rem;\n    max-width: 42rem;\n  }\n\n  .lp-hero-punchline {\n    display: inline-flex;\n    align-items: center;\n    gap: 0.4rem;\n    font-size: 0.9375rem;\n    font-weight: 600;\n    color: var(--mkt-text);\n    background: var(--mkt-bg-elevated);\n    border: 1px solid var(--mkt-border);\n    border-radius: 999px;\n    padding: 0.45rem 0.85rem;\n    letter-spacing: -0.01em;\n  }\n\n  .lp-hero-punchline-dot {\n    width: 6px;\n    height: 6px;\n    border-radius: 50%;\n    background: var(--mkt-accent);\n    flex-shrink: 0;\n  }\n\n  .lp-hero-stats {\n    display: flex;\n    width: 100%;\n    max-width: 52rem;\n    margin: 0 auto;\n    border: 1px solid var(--mkt-border);\n    border-radius: 8px;\n    overflow: hidden;\n  }\n\n  /* These boxes sit inside overflow:hidden bars (so corners stay rounded),\n     which means a translateY lift would get clipped — scale + brighten +\n     shadow instead, so hovering still visibly "pops" the box forward. */\n  .hero-stat,\n  .medprep-landing-v2 .lp-program .strip > div,\n  .medprep-landing-v2 .lp-program .stats-bar .stat-item {\n    transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.22s ease, background 0.22s ease;\n  }\n  .hero-stat:hover,\n  .medprep-landing-v2 .lp-program .strip > div:hover,\n  .medprep-landing-v2 .lp-program .stats-bar .stat-item:hover {\n    transform: scale(1.045);\n    box-shadow: 0 10px 26px rgba(15, 23, 42, 0.16);\n    background: var(--mkt-accent-soft, var(--mkt-bg-elevated));\n    position: relative;\n    z-index: 2;\n  }\n  @media (prefers-reduced-motion: reduce) {\n    .hero-stat, .medprep-landing-v2 .lp-program .strip > div, .medprep-landing-v2 .lp-program .stats-bar .stat-item,\n    .hero-stat:hover, .medprep-landing-v2 .lp-program .strip > div:hover, .medprep-landing-v2 .lp-program .stats-bar .stat-item:hover {\n      transform: none;\n      box-shadow: none;\n    }\n  }\n\n  .lp-mission {\n    max-width: none;\n    margin: 0;\n    padding-left: 1.25rem;\n    border-left: 3px solid var(--mkt-accent);\n  }\n\n  .lp-mission p {\n    max-width: 960px;\n  }\n\n  .lp-mission p {\n    font-size: 1.125rem;\n    line-height: 1.65;\n    font-weight: 400;\n    color: var(--mkt-text);\n    margin: 0;\n  }\n\n  .lp-faq {\n    max-width: none;\n    margin: 0;\n  }\n\n  .lp-cta-copy {\n    max-width: ').concat(LP.prose, "px;\n    margin: 0 auto;\n  }\n\n  .lp-step-card {\n    padding: 1.25rem 1.125rem;\n    background: var(--mkt-bg-elevated);\n    border: 1px solid var(--mkt-border);\n    border-radius: 8px;\n  }\n\n  .lp-step-num {\n    font-size: 0.9375rem;\n    font-weight: 700;\n    color: var(--mkt-accent);\n    font-variant-numeric: tabular-nums;\n    margin-bottom: 0.75rem;\n    letter-spacing: 0.02em;\n  }\n\n  .lp-section-title {\n    font-size: 1.625rem;\n    font-weight: 700;\n    line-height: 1.25;\n    margin: 0;\n    letter-spacing: -0.025em;\n  }\n\n  .lp-section-title--lg {\n    font-size: 1.875rem;\n  }\n\n  .lp-body-lg {\n    font-size: 1.125rem;\n    line-height: 1.65;\n    color: var(--mkt-text-muted);\n    max-width: ").concat(LP.prose, "px;\n  }\n\n  .lp-stat-num {\n    font-size: 2rem;\n    font-weight: 700;\n    color: var(--mkt-accent);\n    line-height: 1;\n    font-variant-numeric: tabular-nums;\n    letter-spacing: -0.02em;\n  }\n\n  .lp-stat-label {\n    font-size: 1rem;\n    color: var(--mkt-text-muted);\n    margin-top: 0.375rem;\n    line-height: 1.45;\n  }\n\n  .feature-item h4 {\n    font-size: 1rem;\n    font-weight: 600;\n    color: var(--mkt-text);\n    margin: 0;\n  }\n\n  .feature-item p {\n    font-size: 0.9375rem;\n    color: var(--mkt-text-muted);\n    line-height: 1.55;\n    margin: 0;\n  }\n\n  .lp-step-card h3 {\n    font-size: 1.0625rem;\n    font-weight: 600;\n    margin-bottom: 0.375rem;\n  }\n\n  .lp-step-card p {\n    font-size: 0.9375rem;\n    color: var(--mkt-text-muted);\n    line-height: 1.55;\n  }\n\n  .lp-pillar-card h3 {\n    font-size: 1.0625rem;\n    font-weight: 600;\n    margin-bottom: 0.5rem;\n    color: var(--mkt-text);\n  }\n\n  .lp-pillar-card p {\n    font-size: 0.9375rem;\n    color: var(--mkt-text-muted);\n    line-height: 1.55;\n  }\n\n  /* 3D depth on hover — cards lift and tilt slightly */\n  .medprep-landing-v2 .lp-pillar-card,\n  .medprep-landing-v2 .lp-highlight-card,\n  .medprep-landing-v2 .lp-step-card,\n  .medprep-landing-v2 .feature-item,\n  .medprep-landing-v2 .lp-program .resource-card {\n    transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.28s ease;\n    will-change: transform;\n  }\n  .medprep-landing-v2 .lp-pillar-card:hover,\n  .medprep-landing-v2 .lp-highlight-card:hover,\n  .medprep-landing-v2 .lp-step-card:hover,\n  .medprep-landing-v2 .feature-item:hover,\n  .medprep-landing-v2 .lp-program .resource-card:hover {\n    transform: perspective(800px) translateY(-6px) rotateX(3deg);\n    box-shadow: 0 20px 40px rgba(15, 23, 42, 0.14);\n  }\n  @media (prefers-reduced-motion: reduce) {\n    .medprep-landing-v2 .lp-pillar-card,\n    .medprep-landing-v2 .lp-highlight-card,\n    .medprep-landing-v2 .lp-step-card,\n    .medprep-landing-v2 .feature-item,\n    .medprep-landing-v2 .lp-program .resource-card,\n    .medprep-landing-v2 .lp-pillar-card:hover,\n    .medprep-landing-v2 .lp-highlight-card:hover,\n    .medprep-landing-v2 .lp-step-card:hover,\n    .medprep-landing-v2 .feature-item:hover,\n    .medprep-landing-v2 .lp-program .resource-card:hover {\n      transform: none;\n      transition: none;\n    }\n  }\n\n  .lp-grid-2 {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    gap: clamp(2rem, 4vw, 3.5rem);\n    align-items: start;\n  }\n\n  .lp-grid-2 > .lp-split-copy {\n    min-width: 0;\n  }\n\n  .lp-grid-2 > .lp-split-media {\n    min-width: 0;\n  }\n\n  .lp-hero-cta {\n    display: flex;\n    gap: 12px;\n    justify-content: center;\n    flex-wrap: wrap;\n    margin-top: 0.25rem;\n  }\n\n  .lp-grid-3 {\n    display: grid;\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: clamp(1rem, 2vw, 1.5rem);\n  }\n\n  .lp-grid-4 {\n    display: grid;\n    grid-template-columns: repeat(4, minmax(0, 1fr));\n    gap: clamp(1rem, 2vw, 1.25rem);\n  }\n\n  .lp-pillar-grid {\n    display: grid;\n    grid-template-columns: repeat(4, minmax(0, 1fr));\n    gap: clamp(1rem, 2vw, 1.25rem);\n  }\n\n  .lp-highlight-grid {\n    display: grid;\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n    gap: clamp(1rem, 2vw, 1.25rem);\n    margin-top: 2.5rem;\n  }\n\n  .lp-highlight-card {\n    padding: 1.375rem 1.25rem;\n    background: var(--mkt-bg-elevated);\n    border: 1px solid var(--mkt-border);\n    border-radius: 8px;\n    min-width: 0;\n  }\n\n  .lp-highlight-kicker {\n    display: block;\n    font-size: 0.8125rem;\n    font-weight: 600;\n    color: var(--mkt-accent);\n    margin-bottom: 0.625rem;\n    letter-spacing: 0.01em;\n  }\n\n  .lp-highlight-card h3 {\n    font-size: 1.0625rem;\n    font-weight: 700;\n    line-height: 1.35;\n    margin: 0 0 0.625rem;\n    letter-spacing: -0.02em;\n    color: var(--mkt-text);\n  }\n\n  .lp-highlight-card p {\n    font-size: 0.9375rem;\n    color: var(--mkt-text-muted);\n    line-height: 1.55;\n    margin: 0;\n  }\n\n  .lp-callout-band {\n    margin-top: 2.5rem;\n    padding: 1.5rem 1.75rem;\n    background: var(--mkt-bg);\n    border: 1px solid var(--mkt-border);\n    border-left: 3px solid var(--mkt-accent);\n    border-radius: 8px;\n  }\n\n  .lp-callout-band .lp-block-title {\n    margin-bottom: 0.625rem;\n  }\n\n  .feature-strip {\n    display: grid;\n    grid-template-columns: repeat(5, minmax(0, 1fr));\n    border: 1px solid var(--mkt-border);\n    border-radius: 8px;\n    overflow: hidden;\n    background: var(--mkt-bg-elevated);\n  }\n\n  .feature-item {\n    min-width: 0;\n  }\n\n  .lp-image-frame {\n    border-radius: 8px;\n    overflow: hidden;\n    border: 1px solid var(--mkt-border);\n  }\n\n  .lp-image-frame img {\n    width: 100%;\n    display: block;\n    max-height: 480px;\n    object-fit: cover;\n  }\n\n  @media (min-width: 1200px) {\n    .lp-image-frame img {\n      max-height: 560px;\n    }\n  }\n\n  .lp-block-title {\n    font-size: 1.375rem;\n    font-weight: 700;\n    line-height: 1.3;\n    margin-bottom: 0.75rem;\n    letter-spacing: -0.02em;\n    max-width: ").concat(LP.prose, 'px;\n  }\n\n  .lp-grid-2 .lp-block-title,\n  .lp-grid-2 .lp-body-lg {\n    max-width: none;\n  }\n\n  .tab-switcher-inner {\n    display: flex;\n    width: 100%;\n    max-width: none;\n    border-radius: 8px;\n    overflow: hidden;\n    border: 1px solid var(--mkt-border);\n    flex-wrap: wrap;\n  }\n\n  .tab-switcher-inner button {\n    flex: 1 1 200px;\n  }\n\n  @media (min-width: 900px) {\n    .lp-hero {\n      padding: 5rem 0 4rem;\n    }\n\n    .lp-hero-layout {\n      gap: 3rem;\n    }\n  }\n\n  @media (max-width: 899px) {\n    .lp-hero-copy {\n      text-align: center;\n    }\n\n    .lp-hero-title,\n    .lp-hero-subtitle {\n      max-width: none;\n      margin-left: auto;\n      margin-right: auto;\n    }\n\n    .lp-hero .cta-buttons {\n      justify-content: center !important;\n    }\n  }\n\n  @media (max-width: 768px) {\n    .lp-hero-title {\n      font-size: 1.875rem;\n    }\n\n    .lp-hero-subtitle {\n      font-size: 1.0625rem;\n    }\n\n    .lp-section-title--lg {\n      font-size: 1.5rem;\n    }\n  }\n\n  .feature-item:last-child {\n    border-right: none;\n  }\n\n  @media (max-width: 1100px) {\n    .feature-strip {\n      grid-template-columns: repeat(2, minmax(0, 1fr));\n    }\n    .feature-item {\n      border-right: none !important;\n      border-bottom: 1px solid var(--mkt-border) !important;\n    }\n    .lp-pillar-grid {\n      grid-template-columns: repeat(2, minmax(0, 1fr));\n    }\n    .lp-highlight-grid {\n      grid-template-columns: repeat(2, minmax(0, 1fr));\n    }\n    .lp-grid-4 {\n      grid-template-columns: repeat(2, minmax(0, 1fr));\n    }\n  }\n\n  @media (max-width: 768px) {\n    .nav-desktop { display: none !important; }\n    .nav-mobile-toggle { display: flex !important; }\n    .mobile-menu-overlay { display: block !important; }\n    .lp-hero { padding: 3.5rem 0 2.5rem; }\n    .lp-grid-2,\n    .lp-grid-3,\n    .lp-grid-4,\n    .lp-pillar-grid,\n    .lp-highlight-grid {\n      grid-template-columns: 1fr !important;\n    }\n    .feature-strip {\n      grid-template-columns: 1fr !important;\n    }\n    .program-tabs-hero {\n      grid-template-columns: 1fr !important;\n      padding: 2rem 1.5rem !important;\n      gap: 2rem !important;\n    }\n    .program-stats {\n      grid-template-columns: 1fr 1fr !important;\n    }\n    .footer-grid {\n      grid-template-columns: 1fr !important;\n    }\n    .hero-stats,\n    .lp-hero-stats {\n      flex-wrap: wrap !important;\n    }\n    .hero-stat {\n      flex: 1 1 45% !important;\n      border-right: none !important;\n      border-bottom: 1px solid var(--mkt-border) !important;\n    }\n    .cta-buttons {\n      flex-direction: column !important;\n      align-items: stretch !important;\n    }\n    .cta-buttons button,\n    .cta-buttons a {\n      width: 100% !important;\n      max-width: 320px !important;\n      margin: 0 auto !important;\n    }\n    .tab-switcher > div {\n      flex-direction: column !important;\n      width: 100% !important;\n    }\n    .tab-switcher button {\n      border-right: none !important;\n      border-bottom: 1px solid var(--mkt-border) !important;\n    }\n  }\n\n  @media (min-width: 769px) {\n    .nav-mobile-toggle { display: none !important; }\n    .nav-desktop { display: flex !important; }\n    .mobile-menu-overlay { display: none !important; }\n  }\n\n  /* ── FCPS / JCAT program brand pages ── */\n  .medprep-landing-v2 .lp-program .wrap {\n    max-width: 1120px;\n    margin: 0 auto;\n    padding: 0 24px;\n  }\n  .medprep-landing-v2 .lp-program .section { padding: 64px 24px; }\n  .medprep-landing-v2 .lp-program .section-surface { background: var(--mkt-bg-elevated); }\n  .medprep-landing-v2 .lp-program .section-head { text-align: center; margin-bottom: 40px; }\n  .medprep-landing-v2 .lp-program .section-head h2 {\n    font-family: Georgia, "Times New Roman", serif;\n    font-size: 1.9rem;\n    margin-bottom: 10px;\n    font-weight: 600;\n  }\n  .medprep-landing-v2 .lp-program .section-head p {\n    color: var(--mkt-text-muted);\n    max-width: 560px;\n    margin: 0 auto;\n    line-height: 1.7;\n  }\n  .medprep-landing-v2 .lp-program .eyebrow {\n    font-family: monospace;\n    font-size: 0.8rem;\n    font-weight: 700;\n    color: var(--mkt-accent);\n    text-transform: uppercase;\n    letter-spacing: 0.07em;\n    display: block;\n    margin-bottom: 12px;\n  }\n  .medprep-landing-v2 .lp-program .eyebrow.center { text-align: center; }\n  .medprep-landing-v2 .lp-program .eyebrow-pill {\n    display: inline-flex;\n    align-items: center;\n    gap: 8px;\n    font-family: monospace;\n    font-size: 0.75rem;\n    color: var(--mkt-accent-hover);\n    background: var(--mkt-badge-bg);\n    border: 1px solid var(--mkt-accent);\n    padding: 6px 14px;\n    border-radius: 100px;\n    margin-bottom: 20px;\n  }\n  .medprep-landing-v2 .lp-program .eyebrow-dot {\n    width: 6px;\n    height: 6px;\n    border-radius: 50%;\n    background: var(--mkt-accent);\n  }\n  .medprep-landing-v2 .lp-program .split {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    gap: 48px;\n    align-items: center;\n  }\n  .medprep-landing-v2 .lp-program .split h1,\n  .medprep-landing-v2 .lp-program .split h2 {\n    font-family: Georgia, "Times New Roman", serif;\n  }\n  .medprep-landing-v2 .lp-program .stats-bar {\n    display: grid;\n    grid-template-columns: repeat(4, 1fr);\n    gap: 24px;\n    margin-top: 40px;\n  }\n  .medprep-landing-v2 .lp-program .stat-num {\n    font-family: Georgia, serif;\n    font-size: 1.8rem;\n    color: var(--mkt-text);\n  }\n  .medprep-landing-v2 .lp-program .stat-label {\n    color: var(--mkt-text-muted);\n    font-size: 0.82rem;\n    margin-top: 2px;\n  }\n  .medprep-landing-v2 .lp-program .strip {\n    display: flex;\n    border: 1px solid var(--mkt-border);\n    border-radius: 14px;\n    overflow: hidden;\n  }\n  .medprep-landing-v2 .lp-program .strip > div {\n    flex: 1;\n    padding: 22px 16px;\n    text-align: left;\n    border-right: 1px solid var(--mkt-border);\n  }\n  .medprep-landing-v2 .lp-program .strip > div:last-child { border-right: none; }\n  .medprep-landing-v2 .lp-program .card-icon {\n    width: 32px;\n    height: 32px;\n    border-radius: 8px;\n    background: var(--mkt-badge-bg);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    margin-bottom: 12px;\n  }\n  .medprep-landing-v2 .lp-program .shot {\n    aspect-ratio: 16/10;\n    width: 100%;\n    overflow: hidden;\n    border-radius: 10px;\n    border: 1px solid var(--mkt-border);\n    background: var(--mkt-bg-elevated);\n  }\n  .medprep-landing-v2 .lp-program .shot img { width: 100%; height: 100%; object-fit: contain; }\n  .medprep-landing-v2 .lp-program .shot-4-3 { aspect-ratio: 4/3; }\n  .medprep-landing-v2 .lp-program .shot-frame { border-radius: 14px; overflow: hidden; }\n  .medprep-landing-v2 .lp-program .steps {\n    display: grid;\n    grid-template-columns: repeat(4, 1fr);\n    gap: 20px;\n  }\n  .medprep-landing-v2 .lp-program .step-num {\n    width: 36px;\n    height: 36px;\n    border-radius: 50%;\n    background: var(--mkt-accent);\n    color: #fff;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    font-weight: 700;\n    font-size: 0.9rem;\n    margin-bottom: 14px;\n  }\n  .medprep-landing-v2 .lp-program .resource-grid {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 24px;\n  }\n  .medprep-landing-v2 .lp-program .resource-card {\n    border: 1px solid var(--mkt-border);\n    border-radius: 14px;\n    overflow: hidden;\n    background: var(--mkt-bg);\n  }\n  .medprep-landing-v2 .lp-program .resource-card-body { padding: 20px 22px 24px; }\n  .medprep-landing-v2 .lp-program .resource-card-body h3 {\n    font-size: 1rem;\n    font-weight: 600;\n    margin-bottom: 8px;\n  }\n  .medprep-landing-v2 .lp-program .resource-card-body p {\n    color: var(--mkt-text-muted);\n    font-size: 0.86rem;\n    line-height: 1.6;\n  }\n  .medprep-landing-v2 .lp-program .review-card {\n    background: var(--mkt-bg);\n    border: 1px solid var(--mkt-border);\n    border-radius: 14px;\n    padding: 22px;\n  }\n  .medprep-landing-v2 .lp-program .review-quote {\n    color: var(--mkt-text);\n    font-size: 0.92rem;\n    line-height: 1.6;\n    margin: 10px 0 16px;\n  }\n  .medprep-landing-v2 .lp-program .review-foot {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n  }\n  .medprep-landing-v2 .lp-program .review-name { font-weight: 600; font-size: 0.88rem; }\n  .medprep-landing-v2 .lp-program .review-role { font-size: 0.78rem; color: var(--mkt-text-muted); }\n  .medprep-landing-v2 .lp-program .stars { display: flex; gap: 2px; }\n  .medprep-landing-v2 .lp-program .faq-item { border-bottom: 1px solid var(--mkt-border); }\n  .medprep-landing-v2 .lp-program .faq-q {\n    width: 100%;\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    background: none;\n    border: none;\n    cursor: pointer;\n    padding: 18px 4px;\n    text-align: left;\n    font-family: Georgia, serif;\n    font-size: 0.98rem;\n    font-weight: 500;\n    color: var(--mkt-text);\n  }\n  .medprep-landing-v2 .lp-program .faq-a {\n    color: var(--mkt-text-muted);\n    font-size: 0.9rem;\n    line-height: 1.7;\n    padding: 0 4px 18px;\n    margin: 0;\n  }\n  .medprep-landing-v2 .lp-program .cta {\n    text-align: center;\n    background: var(--mkt-bg-elevated);\n  }\n  .medprep-landing-v2 .lp-program .cta-preview {\n    max-width: 900px;\n    margin: 0 auto 28px;\n    border-radius: 14px;\n    overflow: hidden;\n    border: 1px solid var(--mkt-border);\n    box-shadow: 0 12px 30px rgba(15,23,42,0.12);\n  }\n  .medprep-landing-v2 .lp-program .cta-preview img { width: 100%; display: block; }\n  .medprep-landing-v2 .lp-program .cta-buttons {\n    display: flex;\n    gap: 12px;\n    justify-content: center;\n    flex-wrap: wrap;\n    margin-top: 24px;\n  }\n  .medprep-landing-v2 .lp-program .zoomable,\n  .medprep-landing-v2 .lp-program .cta-preview {\n    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;\n    will-change: transform;\n  }\n  .medprep-landing-v2 .lp-program .zoomable:hover,\n  .medprep-landing-v2 .lp-program .cta-preview:hover {\n    transform: perspective(1000px) rotateX(2deg) rotateY(-2deg) scale(1.015);\n    box-shadow: 0 24px 48px rgba(15, 23, 42, 0.18);\n  }\n  @media (prefers-reduced-motion: reduce) {\n    .medprep-landing-v2 .lp-program .zoomable:hover,\n    .medprep-landing-v2 .lp-program .cta-preview:hover {\n      transform: none;\n    }\n  }\n  .medprep-landing-v2 .lp-program .zoomable { position: relative; cursor: zoom-in; width: 100%; height: 100%; }\n  .medprep-landing-v2 .lp-program .zoomable--inline { pointer-events: none; }\n  .medprep-landing-v2 .lp-program .zoomable img { width: 100%; height: 100%; object-fit: cover; display: block; }\n  /* Resource-card screenshots pan slowly left↔right, LED-ticker style, so\n     content that would otherwise be cropped by object-fit: cover eventually\n     scrolls fully into view. */\n  .medprep-landing-v2 .lp-program .shot .zoomable img {\n    width: 148%;\n    max-width: none;\n    height: 100%;\n    object-fit: cover;\n    object-position: left center;\n    animation: shot-marquee-pan 17s ease-in-out infinite alternate;\n  }\n  .medprep-landing-v2 .lp-program .resource-card:hover .shot .zoomable img {\n    animation-play-state: paused;\n  }\n  @keyframes shot-marquee-pan {\n    0%, 8% { transform: translateX(0); }\n    92%, 100% { transform: translateX(-32.4%); }\n  }\n  @media (prefers-reduced-motion: reduce) {\n    .medprep-landing-v2 .lp-program .shot .zoomable img {\n      width: 100%;\n      animation: none;\n      transform: none;\n    }\n  }\n  .medprep-landing-v2 .lp-program .zoom-hint {\n    position: absolute;\n    bottom: 12px;\n    right: 12px;\n    width: 34px;\n    height: 34px;\n    border-radius: 50%;\n    background: rgba(15,23,42,0.75);\n    color: #fff;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    opacity: 0;\n    transition: opacity .15s;\n    pointer-events: none;\n  }\n  .medprep-landing-v2 .lp-program .zoomable:hover .zoom-hint { opacity: 1; }\n  .medprep-landing-v2 .lp-program .qbank-carousel { position: relative; display: flex; align-items: center; justify-content: center; padding: 0 60px; }\n  .medprep-landing-v2 .lp-program .qbank-stage { position: relative; width: 100%; max-width: 720px; height: 250px; display: flex; align-items: center; justify-content: center; }\n  .medprep-landing-v2 .lp-program .qbank-slide {\n    position: absolute;\n    border-radius: 14px;\n    border: 1px solid var(--mkt-border);\n    overflow: hidden;\n    cursor: pointer;\n    transition: all .4s ease;\n    background: var(--mkt-bg-elevated);\n  }\n  .medprep-landing-v2 .lp-program .qbank-slide img { width: 100%; height: 100%; display: block; object-fit: cover; }\n  .medprep-landing-v2 .lp-program .qbank-slide.is-center { width: 76%; aspect-ratio: 2.4/1; box-shadow: 0 18px 40px rgba(15,23,42,0.18); z-index: 3; cursor: zoom-in; transform: translateX(0) scale(1); opacity: 1; }\n  .medprep-landing-v2 .lp-program .qbank-slide.is-prev { width: 58%; aspect-ratio: 2.4/1; transform: translateX(-58%) scale(0.86); opacity: 0.55; z-index: 2; }\n  .medprep-landing-v2 .lp-program .qbank-slide.is-next { width: 58%; aspect-ratio: 2.4/1; transform: translateX(58%) scale(0.86); opacity: 0.55; z-index: 2; }\n  .medprep-landing-v2 .lp-program .qbank-slide.is-hidden { opacity: 0; pointer-events: none; z-index: 1; }\n  .medprep-landing-v2 .lp-program .qbank-arrow {\n    position: absolute;\n    top: 50%;\n    transform: translateY(-50%);\n    width: 42px;\n    height: 42px;\n    border-radius: 50%;\n    background: var(--mkt-bg);\n    border: 1px solid var(--mkt-border);\n    color: var(--mkt-text-muted);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    cursor: pointer;\n    z-index: 4;\n  }\n  .medprep-landing-v2 .lp-program .qbank-arrow.left { left: 0; }\n  .medprep-landing-v2 .lp-program .qbank-arrow.right { right: 0; }\n  .medprep-landing-v2 .lp-program .qbank-dots { display: flex; justify-content: center; gap: 8px; margin-top: 22px; }\n  .medprep-landing-v2 .lp-program .qbank-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--mkt-border); border: none; cursor: pointer; padding: 0; }\n  .medprep-landing-v2 .lp-program .qbank-dot.active { background: var(--mkt-accent); width: 20px; border-radius: 4px; }\n  .medprep-landing-v2 .lp-program .testi-carousel { display: flex; align-items: center; gap: 16px; }\n  .medprep-landing-v2 .lp-program .testi-track { flex: 1; overflow: hidden; }\n  .medprep-landing-v2 .lp-program .testi-page { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }\n  .medprep-landing-v2 .lp-program .testi-arrow {\n    flex-shrink: 0;\n    width: 40px;\n    height: 40px;\n    border-radius: 50%;\n    background: var(--mkt-bg);\n    border: 1px solid var(--mkt-border);\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    cursor: pointer;\n  }\n  .medprep-landing-v2 .lp-program .testi-dots { display: flex; justify-content: center; gap: 8px; margin-top: 28px; }\n  .medprep-landing-v2 .lp-program .testi-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--mkt-border); border: none; cursor: pointer; padding: 0; }\n  .medprep-landing-v2 .lp-program .testi-dot.active { background: var(--mkt-accent); width: 20px; border-radius: 4px; }\n  .medprep-landing-v2 .lp-program .modal-overlay {\n    position: fixed;\n    inset: 0;\n    background: rgba(15,23,42,0.55);\n    z-index: 100;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    padding: 20px;\n  }\n  .medprep-landing-v2 .lp-program .modal-card {\n    background: var(--mkt-bg);\n    border-radius: 14px;\n    width: 100%;\n    max-width: 480px;\n    padding: 36px 32px;\n    position: relative;\n    box-shadow: 0 20px 60px rgba(15,23,42,0.25);\n  }\n  .medprep-landing-v2 .lp-program .modal-close {\n    position: absolute;\n    top: 16px;\n    right: 16px;\n    background: none;\n    border: none;\n    cursor: pointer;\n    color: var(--mkt-text-muted);\n  }\n  .medprep-landing-v2 .lp-program .modal-brand { display: flex; align-items: center; justify-content: center; gap: 10px; margin-bottom: 22px; }\n  .medprep-landing-v2 .lp-program .modal-title { font-size: 1.15rem; text-align: center; margin-bottom: 24px; line-height: 1.4; font-family: Georgia, serif; }\n  .medprep-landing-v2 .lp-program .field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 14px; }\n  .medprep-landing-v2 .lp-program .field label { display: block; font-size: 0.82rem; color: var(--mkt-text-muted); font-weight: 500; }\n  .medprep-landing-v2 .lp-program .field input,\n  .medprep-landing-v2 .lp-program .field select {\n    width: 100%;\n    padding: 10px 12px;\n    border-radius: 8px;\n    border: 1px solid var(--mkt-border);\n    font-family: inherit;\n    font-size: 0.9rem;\n    color: var(--mkt-text);\n    background: var(--mkt-bg);\n    margin-top: 6px;\n  }\n  .medprep-landing-v2 .lp-program .required { color: #DC2626; }\n  .medprep-landing-v2 .lp-program .brand-mark {\n    width: 30px;\n    height: 30px;\n    border-radius: 8px;\n    background: var(--mkt-accent);\n    display: inline-block;\n  }\n  .medprep-landing-v2 .nav-link-active { color: var(--mkt-text) !important; font-weight: 600; }\n\n  @media (max-width: 900px) {\n    .medprep-landing-v2 .lp-program .stats-bar { grid-template-columns: repeat(2, 1fr); }\n    .medprep-landing-v2 .lp-program .resource-grid { grid-template-columns: 1fr; }\n    .medprep-landing-v2 .lp-program .testi-page { grid-template-columns: 1fr 1fr; }\n    .medprep-landing-v2 .lp-program .split { grid-template-columns: 1fr; gap: 28px; }\n    .medprep-landing-v2 .lp-program .steps { grid-template-columns: 1fr 1fr; }\n  }\n  @media (max-width: 640px) {\n    .medprep-landing-v2 .lp-program .strip { flex-direction: column; }\n    .medprep-landing-v2 .lp-program .strip > div { border-right: none; border-bottom: 1px solid var(--mkt-border); }\n    .medprep-landing-v2 .lp-program .testi-page { grid-template-columns: 1fr; }\n    .medprep-landing-v2 .lp-program .field-row { grid-template-columns: 1fr; }\n    .medprep-landing-v2 .lp-program .qbank-carousel { padding: 0 44px; }\n    .medprep-landing-v2 .lp-program .qbank-stage { height: 190px; }\n  }\n\n  .medprep-landing-v2 .lp-program .faq-chevron {\n    transition: transform .2s;\n    display: inline-flex;\n  }\n  .medprep-landing-v2 .lp-program .faq-chevron.open { transform: rotate(90deg); }\n\n  .medprep-landing-v2 .lightbox-overlay {\n    position: fixed;\n    inset: 0;\n    background: rgba(15,23,42,0.88);\n    z-index: 200;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    padding: 24px;\n  }\n  .medprep-landing-v2 .lightbox-close {\n    position: fixed;\n    top: 20px;\n    right: 20px;\n    background: rgba(255,255,255,0.12);\n    border: none;\n    border-radius: 50%;\n    width: 44px;\n    height: 44px;\n    color: #fff;\n    cursor: pointer;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    z-index: 201;\n  }\n  .medprep-landing-v2 .lightbox-frame { max-width: min(1100px, 96vw); max-height: 90vh; }\n  .medprep-landing-v2 .lightbox-img { max-width: 100%; max-height: 90vh; display: block; border-radius: 10px; }\n\n  /* ── iMac-style monitor mockup (program hero + lightbox; global BEM so portal dialog matches) ── */\n  .monitor-mockup {\n    position: relative;\n    width: 100%;\n    max-width: 560px;\n    margin: 0 auto;\n    padding: 8px 4px 0;\n  }\n  .monitor-mockup__shell {\n    background: linear-gradient(165deg, #f2f2f4 0%, #e2e2e6 42%, #cbcbd1 100%);\n    border-radius: 20px 20px 0 0;\n    padding: 11px 11px 0;\n    box-shadow:\n      0 1px 0 rgba(255,255,255,0.75) inset,\n      0 22px 44px rgba(15,23,42,0.16);\n  }\n  .monitor-mockup__bezel {\n    background: #12151a;\n    border-radius: 8px 8px 0 0;\n    padding: 6px 6px 0;\n    box-shadow: 0 0 0 1px rgba(255,255,255,0.05) inset;\n  }\n  .monitor-mockup__screen {\n    overflow: hidden;\n    border-radius: 3px 3px 0 0;\n    background: #fff;\n    line-height: 0;\n  }\n  .monitor-mockup__screen img {\n    width: 100%;\n    height: auto;\n    display: block;\n    vertical-align: top;\n  }\n  .monitor-mockup__chin {\n    height: 26px;\n    background: linear-gradient(180deg, #dddde2 0%, #b9b9c0 100%);\n    border-radius: 0 0 16px 16px;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n  }\n  .monitor-mockup__camera {\n    width: 5px;\n    height: 5px;\n    border-radius: 50%;\n    background: #8b919a;\n    box-shadow: 0 0 0 1px rgba(0,0,0,0.15);\n  }\n  .monitor-mockup__neck {\n    width: 84px;\n    height: 58px;\n    background: linear-gradient(90deg, #aeb0b6 0%, #ececf0 38%, #fafafc 50%, #ececf0 62%, #aeb0b6 100%);\n    clip-path: polygon(16% 0%, 84% 0%, 100% 100%, 0% 100%);\n    margin-top: -1px;\n  }\n  .monitor-mockup__foot {\n    width: 168px;\n    height: 14px;\n    background: linear-gradient(180deg, #c9c9cf 0%, #a3a3aa 100%);\n    border-radius: 0 0 50% 50% / 0 0 100% 100%;\n    box-shadow: 0 8px 18px rgba(15,23,42,0.14);\n  }\n  .medprep-landing-v2 .monitor-mockup-wrap {\n    position: relative;\n    padding: 12px 0 24px;\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    perspective: 1600px;\n    animation: monitor-idle-float 6s ease-in-out infinite;\n  }\n  @keyframes monitor-idle-float {\n    0%, 100% { transform: translateY(0); }\n    50% { transform: translateY(-10px); }\n  }\n  @media (prefers-reduced-motion: reduce) {\n    .medprep-landing-v2 .monitor-mockup-wrap { animation: none; }\n  }\n  .medprep-landing-v2 .monitor-mockup-wrap .monitor-mockup {\n    transition: transform 0.15s ease-out;\n    transform-style: preserve-3d;\n    will-change: transform;\n  }\n  .medprep-landing-v2 .monitor-mockup-wrap::before {\n    content: "";\n    position: absolute;\n    inset: 0;\n    background:\n      radial-gradient(ellipse 90% 70% at 15% 40%, rgba(var(--color-primary-400-rgb),0.07) 0%, transparent 58%),\n      radial-gradient(ellipse 80% 60% at 88% 65%, rgba(100,116,139,0.06) 0%, transparent 52%);\n    pointer-events: none;\n    z-index: 0;\n  }\n  .monitor-mockup__stand {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n  }\n  .monitor-mockup__shadow {\n    position: absolute;\n    left: 50%;\n    bottom: 4px;\n    transform: translateX(-50%);\n    width: 68%;\n    height: 16px;\n    background: radial-gradient(ellipse at center, rgba(15,23,42,0.2) 0%, transparent 72%);\n    pointer-events: none;\n  }\n  .medprep-landing-v2 .monitor-mockup-wrap .monitor-mockup {\n    position: relative;\n    z-index: 1;\n  }\n\n  .monitor-mockup-trigger {\n    display: block;\n    width: 100%;\n    max-width: 560px;\n    margin: 0 auto;\n    padding: 0;\n    border: none;\n    background: none;\n    cursor: zoom-in;\n    position: relative;\n    font: inherit;\n    text-align: inherit;\n  }\n\n  .monitor-mockup-trigger:focus-visible {\n    outline: 2px solid var(--mkt-accent);\n    outline-offset: 4px;\n    border-radius: 12px;\n  }\n\n  .monitor-mockup-zoom-hint {\n    position: absolute;\n    bottom: 18%;\n    right: 8%;\n    width: 36px;\n    height: 36px;\n    border-radius: 50%;\n    background: rgba(15, 23, 42, 0.78);\n    color: #fff;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    opacity: 0;\n    transition: opacity 0.15s ease;\n    pointer-events: none;\n    z-index: 2;\n  }\n\n  .monitor-mockup-trigger:hover .monitor-mockup-zoom-hint,\n  .monitor-mockup-trigger:focus-visible .monitor-mockup-zoom-hint {\n    opacity: 1;\n  }\n\n  .monitor-mockup--lightbox {\n    max-width: min(1000px, 92vw);\n    margin: 0 auto;\n    padding-top: 0;\n  }\n\n  .monitor-mockup-dialog {\n    overflow: visible;\n    width: min(calc(100vw - 2rem), 1200px) !important;\n    max-width: min(calc(100vw - 2rem), 1200px) !important;\n  }\n\n  .landing-v2-lightbox-close {\n    position: fixed;\n    top: 1.25rem;\n    right: 1.25rem;\n    z-index: 102;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    width: 2.75rem;\n    height: 2.75rem;\n    padding: 0;\n    margin: 0;\n    border: none;\n    border-radius: 999px;\n    background: rgba(15, 23, 42, 0.72);\n    color: #fff;\n    cursor: pointer;\n    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.25);\n    transition: background 0.15s ease, transform 0.15s ease;\n  }\n\n  .landing-v2-lightbox-close:hover {\n    background: rgba(15, 23, 42, 0.88);\n    transform: scale(1.04);\n  }\n\n  .landing-v2-lightbox-close:focus-visible {\n    outline: 2px solid #fff;\n    outline-offset: 2px;\n  }\n\n  .landing-v2-lightbox-close svg {\n    display: block;\n    width: 1.25rem;\n    height: 1.25rem;\n    flex-shrink: 0;\n  }\n\n  .landing-v2-image-dialog {\n    overflow: visible;\n  }\n\n  .landing-v2-gallery-dialog {\n    overflow: visible;\n    width: min(calc(100vw - 2rem), 1440px) !important;\n    max-width: min(calc(100vw - 2rem), 1440px) !important;\n    max-height: 96vh;\n  }\n\n  .landing-v2-gallery-dialog--nav {\n    width: min(calc(100vw - 1rem), 1520px) !important;\n    max-width: min(calc(100vw - 1rem), 1520px) !important;\n  }\n\n  .landing-v2-lightbox-shell {\n    display: flex;\n    align-items: center;\n    gap: 14px;\n    width: 100%;\n  }\n\n  .landing-v2-lightbox-shell.has-nav .landing-v2-lightbox-main {\n    flex: 1;\n    min-width: 0;\n  }\n\n  .landing-v2-lightbox-main {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 10px;\n    width: 100%;\n  }\n\n  .landing-v2-lightbox-scroll {\n    width: 100%;\n    max-height: min(92vh, calc(100vh - 2rem));\n    overflow-y: auto;\n    overflow-x: auto;\n    overscroll-behavior: contain;\n    -webkit-overflow-scrolling: touch;\n    border-radius: 8px;\n    background: rgba(255, 255, 255, 0.04);\n  }\n\n  .landing-v2-lightbox-scroll img {\n    display: block;\n    width: 100%;\n    max-width: 100%;\n    height: auto;\n    margin: 0 auto;\n    object-fit: contain;\n  }\n\n  .landing-v2-lightbox-arrow {\n    position: relative;\n    flex-shrink: 0;\n    align-self: center;\n    z-index: 1;\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    width: 2.75rem;\n    height: 2.75rem;\n    padding: 0;\n    margin: 0;\n    border: none;\n    border-radius: 999px;\n    background: rgba(15, 23, 42, 0.72);\n    color: #fff;\n    cursor: pointer;\n    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.25);\n    transition: background 0.15s ease, transform 0.15s ease;\n  }\n\n  .landing-v2-lightbox-arrow:hover {\n    background: rgba(15, 23, 42, 0.88);\n    transform: scale(1.04);\n  }\n\n  .landing-v2-lightbox-arrow:focus-visible {\n    outline: 2px solid #fff;\n    outline-offset: 2px;\n  }\n\n  .landing-v2-lightbox-counter {\n    padding: 0.35rem 0.75rem;\n    border-radius: 999px;\n    background: rgba(15, 23, 42, 0.72);\n    color: #fff;\n    font-size: 0.82rem;\n    font-weight: 600;\n    letter-spacing: 0.02em;\n    pointer-events: none;\n  }\n\n  @media (max-width: 640px) {\n    .landing-v2-lightbox-shell {\n      gap: 8px;\n    }\n    .landing-v2-lightbox-arrow {\n      width: 2.25rem;\n      height: 2.25rem;\n    }\n  }\n\n  @media (max-width: 900px) {\n    .monitor-mockup { max-width: 440px; }\n    .monitor-mockup__neck { height: 44px; width: 64px; }\n    .monitor-mockup__foot { width: 128px; }\n    .monitor-mockup--lightbox { max-width: min(92vw, 640px); }\n  }\n\n  /* Let the cinematic scroll background show through; sections become frosted glass panels.\n     Placed last on purpose so it wins over the opaque .section-surface rule above. */\n  .medprep-landing-v2 {\n    background: transparent !important;\n  }\n  .medprep-landing-v2 .lp-program .section,\n  .medprep-landing-v2 .lp-program .section-surface {\n    background: rgba(255, 255, 255, 0.72) !important;\n    backdrop-filter: blur(10px);\n    -webkit-backdrop-filter: blur(10px);\n  }\n  .dark .medprep-landing-v2 .lp-program .section,\n  .dark .medprep-landing-v2 .lp-program .section-surface {\n    background: rgba(15, 23, 42, 0.6) !important;\n  }\n\n  /* ── Premium FX (magnetic cards, buttons, scroll reveal, shine) ── */\n  .fx-magnetic-card {\n    position: relative;\n    transition: transform 0.2s ease-out, box-shadow 0.2s ease;\n    transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));\n  }\n  .fx-magnetic-card::after {\n    content: "";\n    position: absolute;\n    inset: 0;\n    border-radius: inherit;\n    pointer-events: none;\n    opacity: 0;\n    transition: opacity 0.25s ease;\n    background: radial-gradient(180px circle at var(--mx, 50%) var(--my, 50%), rgba(var(--color-primary-400-rgb), 0.16), transparent 70%);\n  }\n  .fx-magnetic-card:hover::after { opacity: 1; }\n  .fx-magnetic-card:hover {\n    box-shadow: 0 22px 44px rgba(15, 23, 42, 0.16);\n  }\n\n  .fx-magnetic-btn {\n    transition: transform 0.12s ease-out;\n    position: relative;\n    overflow: hidden;\n  }\n  .fx-ripple {\n    position: absolute;\n    width: 10px;\n    height: 10px;\n    margin: -5px;\n    border-radius: 50%;\n    background: rgba(255, 255, 255, 0.55);\n    transform: scale(0);\n    animation: fx-ripple-anim 0.6s ease-out;\n    pointer-events: none;\n  }\n  @keyframes fx-ripple-anim {\n    to { transform: scale(16); opacity: 0; }\n  }\n\n  .fx-reveal-section > .wrap > *,\n  .fx-reveal-section.lp-hero > * > .lp-hero-layout > *,\n  .fx-reveal-section > .lp-container > *,\n  .fx-reveal-section > .lp-container > [class*="lp-grid"] > * {\n    opacity: 0;\n    transform: translateY(22px);\n    transition: opacity 0.6s ease var(--fx-delay, 0ms), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) var(--fx-delay, 0ms);\n  }\n  .fx-reveal-section.fx-revealed > .wrap > *,\n  .fx-reveal-section.fx-revealed.lp-hero > * > .lp-hero-layout > *,\n  .fx-reveal-section.fx-revealed > .lp-container > *,\n  .fx-reveal-section.fx-revealed > .lp-container > [class*="lp-grid"] > * {\n    opacity: 1;\n    transform: translateY(0);\n  }\n\n  .fx-shine,\n  .fx-sweep {\n    position: relative;\n    overflow: hidden;\n  }\n  .fx-shine::before,\n  .fx-sweep::before {\n    content: "";\n    position: absolute;\n    top: 0;\n    left: -60%;\n    width: 40%;\n    height: 100%;\n    background: linear-gradient(115deg, transparent, rgba(255, 255, 255, 0.35), transparent);\n    transform: skewX(-20deg);\n    transition: left 0.7s ease;\n    pointer-events: none;\n  }\n  .fx-shine:hover::before,\n  .fx-sweep:hover::before {\n    left: 130%;\n  }\n\n  @media (prefers-reduced-motion: reduce) {\n    .fx-magnetic-card,\n    .fx-magnetic-btn,\n    .fx-reveal-section > * > *,\n    .fx-reveal-section > * {\n      transform: none !important;\n      transition: none !important;\n      opacity: 1 !important;\n    }\n    .fx-shine::before { display: none; }\n  }\n  .medprep-landing-v2 .lp-pillar-card:hover,\n  .medprep-landing-v2 .lp-highlight-card:hover,\n  .medprep-landing-v2 .lp-step-card:hover,\n  .medprep-landing-v2 .feature-item:hover,\n  .medprep-landing-v2 .lp-program .resource-card:hover {\n    transform: perspective(900px) rotateX(var(--rx, 3deg)) rotateY(var(--ry, 0deg)) translateY(-6px);\n    box-shadow: 0 22px 44px rgba(15, 23, 42, 0.16);\n  }\n\n  /* Pop-forward hover for the remaining box-style elements: testimonial\n     cards, the callout band, and the fx-sweep boxes used by the program\n     "what you get" strip and the How It Works steps. */\n  .medprep-landing-v2 .lp-testimonial-card,\n  .medprep-landing-v2 .lp-callout-band,\n  .medprep-landing-v2 .fx-sweep {\n    transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.28s ease;\n    will-change: transform;\n  }\n  .medprep-landing-v2 .lp-testimonial-card:hover,\n  .medprep-landing-v2 .lp-callout-band:hover,\n  .medprep-landing-v2 .fx-sweep:hover {\n    transform: translateY(-6px) scale(1.02);\n    box-shadow: 0 20px 40px rgba(15, 23, 42, 0.16);\n    position: relative;\n    z-index: 2;\n  }\n  @media (prefers-reduced-motion: reduce) {\n    .medprep-landing-v2 .lp-testimonial-card,\n    .medprep-landing-v2 .lp-callout-band,\n    .medprep-landing-v2 .fx-sweep,\n    .medprep-landing-v2 .lp-testimonial-card:hover,\n    .medprep-landing-v2 .lp-callout-band:hover,\n    .medprep-landing-v2 .fx-sweep:hover {\n      transform: none;\n      box-shadow: none;\n    }\n  }\n\n  /* Custom dark-teal visual updates (appended rules) */\n  .medprep-landing-v2 {\n    background: var(--mkt-bg);\n    position: relative;\n    z-index: 1;\n  }\n\n  .medprep-landing-v2::after {\n    content: "";\n    position: fixed;\n    inset: 0;\n    pointer-events: none;\n    z-index: 0;\n    opacity: 0.35;\n    background-image: radial-gradient(rgba(var(--color-primary-400-rgb), 0.35) 1px, transparent 1px);\n    background-size: 26px 26px;\n    animation: dot-grid-drift 40s linear infinite;\n  }\n  @keyframes dot-grid-drift {\n    from { background-position: 0 0; }\n    to { background-position: 260px 260px; }\n  }\n  @media (prefers-reduced-motion: reduce) {\n    .medprep-landing-v2::after { animation: none; }\n  }\n\n  .dark .medprep-landing-v2::before {\n    content: "";\n    position: fixed;\n    inset: 0;\n    pointer-events: none;\n    background:\n      radial-gradient(60% 40% at 30% 18%, rgba(var(--color-primary-400-rgb),0.10), transparent 18%),\n      radial-gradient(50% 35% at 82% 12%, rgba(var(--color-primary-400-rgb),0.06), transparent 20%),\n      linear-gradient(180deg, rgba(6,16,20,0.4), rgba(6,16,20,0.65));\n    mix-blend-mode: overlay;\n    z-index: 0;\n  }\n\n  .medprep-landing-v2 > * { position: relative; z-index: 1; }\n\n  .medprep-landing-v2 .lp-highlight-card,\n  .medprep-landing-v2 .lp-step-card,\n  .medprep-landing-v2 .lp-pillar-card,\n  .medprep-landing-v2 .feature-item,\n  .medprep-landing-v2 .lp-callout-band,\n  .medprep-landing-v2 .lp-program .resource-card,\n  .medprep-landing-v2 .lp-program .review-card {\n    background: var(--mkt-bg-elevated);\n    border: 1px solid var(--mkt-border);\n    box-shadow: 0 12px 30px rgba(2,6,10,0.08);\n    color: var(--mkt-text);\n  }\n  .dark .medprep-landing-v2 .lp-highlight-card,\n  .dark .medprep-landing-v2 .lp-step-card,\n  .dark .medprep-landing-v2 .lp-pillar-card,\n  .dark .medprep-landing-v2 .feature-item,\n  .dark .medprep-landing-v2 .lp-callout-band,\n  .dark .medprep-landing-v2 .lp-program .resource-card,\n  .dark .medprep-landing-v2 .lp-program .review-card {\n    background: #0f1a1f;\n    border: 1px solid rgba(var(--color-primary-400-rgb), 0.12);\n    box-shadow: 0 12px 30px rgba(2,6,10,0.6);\n  }\n\n  .lp-stat { display:flex; flex-direction:column; align-items:center; gap:6px; }\n  .lp-stat .stat-icon { width:36px; height:36px; display:flex; align-items:center; justify-content:center; color: var(--mkt-accent); }\n  .lp-stat .lp-stat-num { color: var(--mkt-accent); }\n\n  .lp-hero { position: relative; overflow: visible; }\n  .lp-hero::before,\n  .lp-hero::after {\n    content: "";\n    position: absolute;\n    width: 320px;\n    height: 320px;\n    opacity: 0.12;\n    filter: blur(36px);\n    pointer-events: none;\n    mix-blend-mode: screen;\n    z-index:0;\n  }\n  .lp-hero::before { left: -6%; top: -6%; background: radial-gradient(circle at 30% 30%, rgba(var(--color-primary-400-rgb),0.14), rgba(0,0,0,0) 40%); transform: rotate(-6deg); }\n  .lp-hero::after { right: -6%; top: -4%; background: radial-gradient(circle at 70% 30%, rgba(var(--color-primary-400-rgb),0.10), rgba(0,0,0,0) 40%); transform: rotate(8deg); }\n\n  .lp-cta-panel,\n  .medprep-landing-v2 .lp-cta {\n    background: linear-gradient(135deg, rgba(var(--color-primary-700-rgb),0.14), rgba(var(--color-primary-500-rgb),0.06));\n    border: 1px solid rgba(var(--color-primary-400-rgb),0.12);\n    padding: 28px;\n    border-radius: 14px;\n  }\n\n  @keyframes slide-in-lr {\n    from { transform: translateX(-18px); opacity: 0; }\n    to { transform: translateX(0); opacity: 1; }\n  }\n  @keyframes slide-in-rl {\n    from { transform: translateX(18px); opacity: 0; }\n    to { transform: translateX(0); opacity: 1; }\n  }\n  .lp-image-frame img,\n  .lp-highlight-card,\n  .lp-pillar-card,\n  .lp-step-card,\n  .feature-item {\n    animation: slide-in-lr 640ms cubic-bezier(0.2,0.9,0.2,1) both;\n  }\n  .lp-image-frame img:nth-child(even),\n  .lp-highlight-card:nth-child(even),\n  .lp-pillar-card:nth-child(even),\n  .lp-step-card:nth-child(even),\n  .feature-item:nth-child(even) {\n    animation-name: slide-in-rl;\n  }\n\n  .fx-magnetic-card::after {\n    background: radial-gradient(180px circle at var(--mx,50%) var(--my,50%), rgba(var(--color-primary-500-rgb),0.14), transparent 70%);\n  }\n\n  .dark .medprep-landing-v2 .lp-program .section,\n  .dark .medprep-landing-v2 .lp-program .section-surface {\n    background: linear-gradient(180deg, rgba(5,12,16,0.72), rgba(9,18,22,0.5));\n    border: 1px solid rgba(var(--color-primary-400-rgb),0.08);\n    backdrop-filter: blur(8px);\n  }\n\n  @media (prefers-reduced-motion: reduce) {\n    .lp-image-frame img,\n    .lp-highlight-card,\n    .lp-pillar-card,\n    .lp-step-card,\n    .feature-item { animation: none !important; transform: none !important; }\n  }\n\n  /* Decorative hero corner accents (use images in /public/demo/images/landing-v2/ if present) */\n  .lp-hero-decor { position: absolute; width: 180px; height: 180px; opacity: 0.16; pointer-events: none; filter: grayscale(100%) contrast(0.9) brightness(0.95); mix-blend-mode: screen; z-index: 0; }\n  .lp-hero-decor--tl { left: 2%; top: -2%; background-position: left top; background-size: contain; background-repeat: no-repeat; }\n  .lp-hero-decor--tr { right: 3%; top: -6%; background-position: right top; background-size: contain; background-repeat: no-repeat; }\n  /* If images are available, place them here (not added by default): */\n  .lp-hero-decor--tl { background-image: url(\'/demo/images/landing-v2/stethoscope.png\'); }\n  .lp-hero-decor--tr { background-image: url(\'/demo/images/landing-v2/dna-helix.png\'); }\n  \n  /* Enhance interactive program/carousel areas with hover + motion effects */\n  .medprep-landing-v2 .lp-program .qbank-stage { perspective: 1200px; }\n  .medprep-landing-v2 .lp-program .qbank-slide {\n    will-change: transform, opacity;\n    transition: transform 420ms cubic-bezier(.2,.9,.2,1), opacity 420ms ease, box-shadow 420ms ease;\n    transform-origin: center center;\n  }\n  .medprep-landing-v2 .lp-program .qbank-slide:hover {\n    transform: translateY(-8px) scale(1.02) rotateZ(-0.6deg);\n    box-shadow: 0 28px 60px rgba(2,6,10,0.6);\n    z-index: 6 !important;\n    opacity: 1 !important;\n  }\n  /* When container hovered, nudge side slides to give a flowing motion */\n  .medprep-landing-v2 .lp-program .qbank-stage:hover .qbank-slide.is-prev { transform: translateX(-68%) scale(0.82) rotateY(6deg) translateY(-6px); opacity: .6; }\n  .medprep-landing-v2 .lp-program .qbank-stage:hover .qbank-slide.is-next { transform: translateX(68%) scale(0.82) rotateY(-6deg) translateY(-6px); opacity: .6; }\n\n  /* Auto-flow option: add class \'qbank-auto\' to parent to enable smooth continuous pan */\n  @keyframes qbank-pan {\n    0% { transform: translateX(0); }\n    100% { transform: translateX(-20%); }\n  }\n  .medprep-landing-v2 .lp-program .qbank-stage.qbank-auto .qbank-slide {\n    animation: qbank-pan 12s linear infinite alternate;\n    opacity: 0.95;\n  }\n\n  /* Shots and resource cards: subtle lift + shine on hover */\n  .medprep-landing-v2 .lp-program .shot,\n  .medprep-landing-v2 .lp-program .resource-card,\n  .medprep-landing-v2 .lp-program .review-card {\n    transition: transform .36s cubic-bezier(.2,.9,.2,1), box-shadow .36s ease, border-color .36s ease;\n    will-change: transform;\n  }\n  .medprep-landing-v2 .lp-program .shot:hover,\n  .medprep-landing-v2 .lp-program .resource-card:hover,\n  .medprep-landing-v2 .lp-program .review-card:hover {\n    transform: translateY(-10px) scale(1.01);\n    box-shadow: 0 28px 60px rgba(2,6,10,0.55);\n    border-color: rgba(var(--color-primary-400-rgb),0.12);\n  }\n\n  /* Testimonial track: gentle auto-scroll when .testi-auto is present */\n  @keyframes testi-scroll {\n    0% { transform: translateX(0); }\n    100% { transform: translateX(-33%); }\n  }\n  .medprep-landing-v2 .lp-program .testi-track.testi-auto .testi-page { display: flex; gap: 20px; animation: testi-scroll 18s linear infinite; }\n\n  /* Respect reduced motion */\n  @media (prefers-reduced-motion: reduce) {\n    .medprep-landing-v2 .lp-program .qbank-stage.qbank-auto .qbank-slide,\n    .medprep-landing-v2 .lp-program .testi-track.testi-auto .testi-page { animation: none !important; }\n    .medprep-landing-v2 .lp-program .qbank-slide:hover,\n    .medprep-landing-v2 .lp-program .shot:hover,\n    .medprep-landing-v2 .lp-program .resource-card:hover,\n    .medprep-landing-v2 .lp-program .review-card:hover { transform: none; box-shadow: none; }\n  }\n\n');
var _c, _c1;
__turbopack_context__.k.register(_c, "Container");
__turbopack_context__.k.register(_c1, "SectionHeader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/config/ui.config.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "COLOR_SCHEMES_EXCLUDED_IN_DARK",
    ()=>COLOR_SCHEMES_EXCLUDED_IN_DARK,
    "DEFAULT_UI_CONFIG",
    ()=>DEFAULT_UI_CONFIG,
    "UIConfigService",
    ()=>UIConfigService,
    "UI_CONFIG_KEY",
    ()=>UI_CONFIG_KEY,
    "useUIConfig",
    ()=>useUIConfig
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
// Import React for the hook
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
const DEFAULT_UI_CONFIG = {
    menuLayout: "vertical",
    menuStyle: "sidebar",
    theme: "dark",
    colorScheme: "violet",
    fontSize: "small",
    typographyPreset: "system",
    enableAnimations: true,
    enableNotifications: true
};
const UI_CONFIG_KEY = "ui-config";
const COLOR_SCHEMES_EXCLUDED_IN_DARK = new Set([
    "slate",
    "zinc"
]);
function normalizeStoredConfig(raw) {
    const { borderRadius: _ignored, ...rest } = raw;
    return rest;
}
class UIConfigService {
    static getInstance() {
        if (!UIConfigService.instance) {
            UIConfigService.instance = new UIConfigService();
        }
        return UIConfigService.instance;
    }
    subscribe(listener) {
        this.listeners.add(listener);
        return ()=>{
            this.listeners.delete(listener);
        };
    }
    notifyListeners() {
        this.listeners.forEach((listener)=>listener(this.config));
    }
    loadConfig() {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        try {
            const stored = localStorage.getItem(UI_CONFIG_KEY);
            if (stored) {
                const parsed = JSON.parse(stored);
                return {
                    ...DEFAULT_UI_CONFIG,
                    ...normalizeStoredConfig(parsed)
                };
            }
        } catch (error) {
            console.warn("Failed to load UI config from localStorage:", error);
        }
        return DEFAULT_UI_CONFIG;
    }
    getConfig() {
        return {
            ...this.config
        };
    }
    updateConfig(updates) {
        this.config = {
            ...this.config,
            ...updates
        };
        this.saveConfig();
        this.notifyListeners();
    }
    setMenuLayout(layout) {
        this.updateConfig({
            menuLayout: layout
        });
    }
    setMenuStyle(style) {
        this.updateConfig({
            menuStyle: style
        });
    }
    /** Single UX control: left sidebar vs top navigation bar. */ setNavbarPosition(position) {
        if (position === "left") {
            this.updateConfig({
                menuLayout: "vertical",
                menuStyle: "sidebar"
            });
        } else {
            this.updateConfig({
                menuLayout: "horizontal",
                menuStyle: "topbar"
            });
        }
    }
    setTheme(theme) {
        const updates = {
            theme,
            themeUpdatedAt: Date.now()
        };
        if (theme === "dark" && COLOR_SCHEMES_EXCLUDED_IN_DARK.has(this.config.colorScheme)) {
            updates.colorScheme = "emerald";
        }
        this.updateConfig(updates);
    }
    setColorScheme(colorScheme) {
        this.updateConfig({
            colorScheme
        });
    }
    setFontSize(fontSize) {
        this.updateConfig({
            fontSize
        });
    }
    setTypographyPreset(typographyPreset) {
        this.updateConfig({
            typographyPreset
        });
    }
    saveConfig() {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        try {
            localStorage.setItem(UI_CONFIG_KEY, JSON.stringify(this.config));
        } catch (error) {
            console.warn("Failed to save UI config to localStorage:", error);
        }
    }
    resetConfig() {
        this.config = {
            ...DEFAULT_UI_CONFIG
        };
        this.saveConfig();
        this.notifyListeners();
    }
    constructor(){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "config", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "listeners", new Set());
        this.config = this.loadConfig();
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(UIConfigService, "instance", void 0);
const useUIConfig = ()=>{
    _s();
    const [config, setConfig] = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useState({
        "useUIConfig.useState": ()=>UIConfigService.getInstance().getConfig()
    }["useUIConfig.useState"]);
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useEffect({
        "useUIConfig.useEffect": ()=>{
            const unsubscribe = UIConfigService.getInstance().subscribe(setConfig);
            return unsubscribe;
        }
    }["useUIConfig.useEffect"], []);
    const updateConfig = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useUIConfig.useCallback[updateConfig]": (updates)=>{
            UIConfigService.getInstance().updateConfig(updates);
        }
    }["useUIConfig.useCallback[updateConfig]"], []);
    const setMenuLayout = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useUIConfig.useCallback[setMenuLayout]": (layout)=>{
            UIConfigService.getInstance().setMenuLayout(layout);
        }
    }["useUIConfig.useCallback[setMenuLayout]"], []);
    const setMenuStyle = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useUIConfig.useCallback[setMenuStyle]": (style)=>{
            UIConfigService.getInstance().setMenuStyle(style);
        }
    }["useUIConfig.useCallback[setMenuStyle]"], []);
    const setNavbarPosition = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useUIConfig.useCallback[setNavbarPosition]": (position)=>{
            UIConfigService.getInstance().setNavbarPosition(position);
        }
    }["useUIConfig.useCallback[setNavbarPosition]"], []);
    const setTheme = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useUIConfig.useCallback[setTheme]": (theme)=>{
            UIConfigService.getInstance().setTheme(theme);
        }
    }["useUIConfig.useCallback[setTheme]"], []);
    const setColorScheme = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useUIConfig.useCallback[setColorScheme]": (colorScheme)=>{
            UIConfigService.getInstance().setColorScheme(colorScheme);
        }
    }["useUIConfig.useCallback[setColorScheme]"], []);
    const setFontSize = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useUIConfig.useCallback[setFontSize]": (fontSize)=>{
            UIConfigService.getInstance().setFontSize(fontSize);
        }
    }["useUIConfig.useCallback[setFontSize]"], []);
    const setTypographyPreset = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useUIConfig.useCallback[setTypographyPreset]": (typographyPreset)=>{
            UIConfigService.getInstance().setTypographyPreset(typographyPreset);
        }
    }["useUIConfig.useCallback[setTypographyPreset]"], []);
    const resetConfig = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useUIConfig.useCallback[resetConfig]": ()=>{
            UIConfigService.getInstance().resetConfig();
        }
    }["useUIConfig.useCallback[resetConfig]"], []);
    return {
        config,
        updateConfig,
        setMenuLayout,
        setMenuStyle,
        setNavbarPosition,
        setTheme,
        setColorScheme,
        setFontSize,
        setTypographyPreset,
        resetConfig
    };
};
_s(useUIConfig, "9TnLVxSzZ/9U9WhgV1/A2rvx0QY=");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/config/theme.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "COLOR_SCHEMES",
    ()=>COLOR_SCHEMES,
    "ThemeService",
    ()=>ThemeService,
    "getColorSchemeKeysForTheme",
    ()=>getColorSchemeKeysForTheme
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/config/ui.config.ts [client] (ecmascript)");
;
;
function getColorSchemeKeysForTheme(theme) {
    const keys = Object.keys(COLOR_SCHEMES);
    if (theme === "dark") {
        return keys.filter((k)=>!__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["COLOR_SCHEMES_EXCLUDED_IN_DARK"].has(k));
    }
    return keys;
}
const COLOR_SCHEMES = {
    blue: {
        name: "Blue",
        primary: {
            50: "#eff6ff",
            100: "#dbeafe",
            200: "#bfdbfe",
            300: "#93c5fd",
            400: "#60a5fa",
            500: "#3b82f6",
            600: "#2563eb",
            700: "#1d4ed8",
            800: "#1e40af",
            900: "#1e3a8a"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    green: {
        name: "Green",
        primary: {
            50: "#f0fdf4",
            100: "#dcfce7",
            200: "#bbf7d0",
            300: "#86efac",
            400: "#4ade80",
            500: "#22c55e",
            600: "#16a34a",
            700: "#15803d",
            800: "#166534",
            900: "#14532d"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    purple: {
        name: "Purple",
        primary: {
            50: "#faf5ff",
            100: "#f3e8ff",
            200: "#e9d5ff",
            300: "#d8b4fe",
            400: "#c084fc",
            500: "#a855f7",
            600: "#9333ea",
            700: "#7c3aed",
            800: "#6b21a8",
            900: "#581c87"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    red: {
        name: "Red",
        primary: {
            50: "#fef2f2",
            100: "#fee2e2",
            200: "#fecaca",
            300: "#fca5a5",
            400: "#f87171",
            500: "#ef4444",
            600: "#dc2626",
            700: "#b91c1c",
            800: "#991b1b",
            900: "#7f1d1d"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    orange: {
        name: "Orange",
        primary: {
            50: "#fff7ed",
            100: "#ffedd5",
            200: "#fed7aa",
            300: "#fdba74",
            400: "#fb923c",
            500: "#f97316",
            600: "#ea580c",
            700: "#c2410c",
            800: "#9a3412",
            900: "#7c2d12"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    indigo: {
        name: "Indigo",
        primary: {
            50: "#eef2ff",
            100: "#e0e7ff",
            200: "#c7d2fe",
            300: "#a5b4fc",
            400: "#818cf8",
            500: "#6366f1",
            600: "#4f46e5",
            700: "#4338ca",
            800: "#3730a3",
            900: "#312e81"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    pink: {
        name: "Pink",
        primary: {
            50: "#fdf2f8",
            100: "#fce7f3",
            200: "#fbcfe8",
            300: "#f9a8d4",
            400: "#f472b6",
            500: "#ec4899",
            600: "#db2777",
            700: "#be185d",
            800: "#9d174d",
            900: "#831843"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    teal: {
        name: "Teal",
        primary: {
            50: "#f0fdfa",
            100: "#ccfbf1",
            200: "#99f6e4",
            300: "#5eead4",
            400: "#2dd4bf",
            500: "#14b8a6",
            600: "#0d9488",
            700: "#0f766e",
            800: "#115e59",
            900: "#134e4a"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    cyan: {
        name: "Cyan",
        primary: {
            50: "#ecfeff",
            100: "#cffafe",
            200: "#a5f3fc",
            300: "#67e8f9",
            400: "#22d3ee",
            500: "#06b6d4",
            600: "#0891b2",
            700: "#0e7490",
            800: "#155e75",
            900: "#164e63"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    emerald: {
        name: "Emerald",
        primary: {
            50: "#ecfdf5",
            100: "#d1fae5",
            200: "#a7f3d0",
            300: "#6ee7b7",
            400: "#34d399",
            500: "#10b981",
            600: "#059669",
            700: "#047857",
            800: "#065f46",
            900: "#064e3b"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    violet: {
        name: "Violet",
        primary: {
            50: "#f5f3ff",
            100: "#ede9fe",
            200: "#ddd6fe",
            300: "#c4b5fd",
            400: "#a78bfa",
            500: "#8b5cf6",
            600: "#7c3aed",
            700: "#6d28d9",
            800: "#5b21b6",
            900: "#4c1d95"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    rose: {
        name: "Rose",
        primary: {
            50: "#fff1f2",
            100: "#ffe4e6",
            200: "#fecdd3",
            300: "#fda4af",
            400: "#fb7185",
            500: "#f43f5e",
            600: "#e11d48",
            700: "#be123c",
            800: "#9f1239",
            900: "#881337"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    amber: {
        name: "Amber",
        primary: {
            50: "#fffbeb",
            100: "#fef3c7",
            200: "#fde68a",
            300: "#fcd34d",
            400: "#fbbf24",
            500: "#f59e0b",
            600: "#d97706",
            700: "#b45309",
            800: "#92400e",
            900: "#78350f"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    lime: {
        name: "Lime",
        primary: {
            50: "#f7fee7",
            100: "#ecfccb",
            200: "#d9f99d",
            300: "#bef264",
            400: "#a3e635",
            500: "#84cc16",
            600: "#65a30d",
            700: "#4d7c0f",
            800: "#3f6212",
            900: "#365314"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    slate: {
        name: "Slate",
        primary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    zinc: {
        name: "Zinc",
        primary: {
            50: "#fafafa",
            100: "#f4f4f5",
            200: "#e4e4e7",
            300: "#d4d4d8",
            400: "#a1a1aa",
            500: "#71717a",
            600: "#52525b",
            700: "#3f3f46",
            800: "#27272a",
            900: "#18181b"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    sky: {
        name: "Sky",
        primary: {
            50: "#f0f9ff",
            100: "#e0f2fe",
            200: "#bae6fd",
            300: "#7dd3fc",
            400: "#38bdf8",
            500: "#0ea5e9",
            600: "#0284c7",
            700: "#0369a1",
            800: "#075985",
            900: "#0c4a6e"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    fuchsia: {
        name: "Fuchsia",
        primary: {
            50: "#fdf4ff",
            100: "#fae8ff",
            200: "#f5d0fe",
            300: "#f0abfc",
            400: "#e879f9",
            500: "#d946ef",
            600: "#c026d3",
            700: "#a21caf",
            800: "#86198f",
            900: "#701a75"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    }
};
class ThemeService {
    static getInstance() {
        if (!ThemeService.instance) {
            ThemeService.instance = new ThemeService();
        }
        return ThemeService.instance;
    }
    applyTheme(config) {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        const root = document.documentElement;
        const isDarkMode = config.theme === "dark";
        if (isDarkMode) {
            root.classList.add("dark");
        } else {
            root.classList.remove("dark");
        }
        var _COLOR_SCHEMES_config_colorScheme;
        const colorScheme = (_COLOR_SCHEMES_config_colorScheme = COLOR_SCHEMES[config.colorScheme]) !== null && _COLOR_SCHEMES_config_colorScheme !== void 0 ? _COLOR_SCHEMES_config_colorScheme : COLOR_SCHEMES.emerald;
        if (colorScheme) {
            Object.entries(colorScheme.primary).forEach((param)=>{
                let [key, value] = param;
                root.style.setProperty("--color-primary-".concat(key), value);
                const rgb = this.hexToRgb(value);
                if (rgb) {
                    root.style.setProperty("--color-primary-".concat(key, "-rgb"), "".concat(rgb.r, ", ").concat(rgb.g, ", ").concat(rgb.b));
                }
            });
            Object.entries(colorScheme.secondary).forEach((param)=>{
                let [key, value] = param;
                root.style.setProperty("--color-secondary-".concat(key), value);
            });
            const p = colorScheme.primary;
            root.style.setProperty("--sidebar-bg", p["900"]);
            root.style.setProperty("--sidebar-fg", p["50"]);
            root.style.setProperty("--sidebar-muted", p["200"]);
            root.style.setProperty("--sidebar-border", p["800"]);
            root.style.setProperty("--sidebar-item-hover", isDarkMode ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.12)");
            root.style.setProperty("--sidebar-item-active", isDarkMode ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.22)");
            root.style.setProperty("--sidebar-scrollbar-track", p["900"]);
            root.style.setProperty("--sidebar-scrollbar-thumb", p["600"]);
        }
        if (isDarkMode) {
            root.style.setProperty("--app-bg", "#09090b");
            root.style.setProperty("--app-surface", "#18181b");
            root.style.setProperty("--app-elevated", "#27272a");
            root.style.setProperty("--app-text", "#fafafa");
            root.style.setProperty("--app-muted", "#a1a1aa");
            root.style.setProperty("--app-border", "#27272a");
        } else {
            root.style.setProperty("--app-bg", "#f4f4f5");
            root.style.setProperty("--app-surface", "#ffffff");
            root.style.setProperty("--app-elevated", "#fafafa");
            root.style.setProperty("--app-text", "#18181b");
            root.style.setProperty("--app-muted", "#71717a");
            root.style.setProperty("--app-border", "#e4e4e7");
        }
        const fontSizeMap = {
            small: "14px",
            medium: "15px",
            large: "16px"
        };
        root.style.setProperty("--base-font-size", fontSizeMap[config.fontSize]);
        const preset = config.typographyPreset || "system";
        const fontStacks = {
            system: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            comfort: 'Charter, "Bitstream Charter", "Sitka Text", Cambria, "Noto Serif", Georgia, serif',
            compact: "ui-sans-serif, system-ui, sans-serif"
        };
        root.style.setProperty("--font-sans-stack", fontStacks[preset] || fontStacks.system);
        const presetLineHeight = {
            system: "1.5",
            comfort: "1.65",
            compact: "1.35"
        };
        root.style.setProperty("--app-line-height", presetLineHeight[preset] || presetLineHeight.system);
        root.style.setProperty("--base-border-radius", "0.5rem");
        root.style.fontFamily = fontStacks[preset] || fontStacks.system;
        root.style.fontSize = fontSizeMap[config.fontSize];
        root.style.lineHeight = presetLineHeight[preset] || presetLineHeight.system;
        this.applyMarketingTokens(isDarkMode, colorScheme);
    }
    /** Marketing / landing / auth surfaces — same palette as the app shell. */ applyMarketingTokens(isDarkMode, colorScheme) {
        const root = document.documentElement;
        const p = colorScheme.primary;
        // Dark-navy base with teal-tinted elevated surfaces for landing/marketing
        root.style.setProperty("--mkt-bg", isDarkMode ? "#021018" : "#f4f4f5");
        root.style.setProperty("--mkt-bg-elevated", isDarkMode ? "#0f1a1f" : "#ffffff");
        root.style.setProperty("--mkt-bg-muted", isDarkMode ? "rgba(15,23,42,0.45)" : "#f1f5f9");
        root.style.setProperty("--mkt-text", isDarkMode ? "#f6fbfa" : "#18181b");
        root.style.setProperty("--mkt-text-muted", isDarkMode ? "#9aa6a3" : "#71717a");
        root.style.setProperty("--mkt-text-subtle", isDarkMode ? "#6f7e7b" : "#a1a1aa");
        root.style.setProperty("--mkt-border", this.rgbaFromHex(p["400"], isDarkMode ? 0.10 : 0.08));
        root.style.setProperty("--mkt-accent", p["600"]);
        root.style.setProperty("--mkt-accent-hover", p["700"]);
        root.style.setProperty("--mkt-accent-muted", p["500"]);
        root.style.setProperty("--mkt-accent-soft", this.rgbaFromHex(p["600"], isDarkMode ? 0.18 : 0.1));
        root.style.setProperty("--mkt-accent-ring", this.rgbaFromHex(p["600"], isDarkMode ? 0.36 : 0.22));
        root.style.setProperty("--mkt-header-bg", isDarkMode ? "rgba(2,4,6,0.88)" : "rgba(255, 255, 255, 0.92)");
        root.style.setProperty("--mkt-overlay-bg", isDarkMode ? "rgba(2,6,8,0.95)" : "rgba(255, 255, 255, 0.98)");
        root.style.setProperty("--mkt-badge-bg", this.rgbaFromHex(p["500"], isDarkMode ? 0.12 : 0.08));
        root.style.setProperty("--mkt-card-hover", this.rgbaFromHex(p["600"], isDarkMode ? 0.12 : 0.06));
        root.style.setProperty("--mkt-stat-bg", isDarkMode ? "rgba(255, 255, 255, 0.03)" : "#f8fafc");
        root.style.setProperty("--mkt-stat-border", isDarkMode ? this.rgbaFromHex(p["400"], 0.10) : "#e4e4e7");
        root.style.setProperty("--mkt-footer-text", isDarkMode ? "#c9d6d3" : "#334155");
        root.style.setProperty("--mkt-footer-muted", isDarkMode ? "#97a5a2" : "#64748b");
        root.style.setProperty("--mkt-footer-dim", isDarkMode ? "#83908e" : "#94a3b8");
        root.style.setProperty("--mkt-shadow", isDarkMode ? "rgba(0, 0, 0, 0.48)" : "rgba(15, 23, 42, 0.08)");
        root.style.setProperty("--mkt-input-bg", isDarkMode ? "rgba(15,23,27,0.6)" : "#ffffff");
        root.style.setProperty("--mkt-hero-gradient-from", isDarkMode ? "#021018" : "#f4f4f5");
        root.style.setProperty("--mkt-hero-gradient-via", isDarkMode ? "#081821" : p["50"]);
        root.style.setProperty("--mkt-glow", this.rgbaFromHex(p["400"], isDarkMode ? 0.22 : 0.12));
    }
    rgbaFromHex(hex, alpha) {
        const rgb = this.hexToRgb(hex);
        if (!rgb) return "rgba(0, 0, 0, ".concat(alpha, ")");
        return "rgba(".concat(rgb.r, ", ").concat(rgb.g, ", ").concat(rgb.b, ", ").concat(alpha, ")");
    }
    getColorScheme(colorSchemeName) {
        return COLOR_SCHEMES[colorSchemeName];
    }
    getAllColorSchemes() {
        return Object.values(COLOR_SCHEMES);
    }
    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    }
    constructor(){}
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(ThemeService, "instance", void 0);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/base/api-http-error.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Thrown by {@link BaseApiService} for non-OK HTTP responses so UI can
 * distinguish quota/forbidden (403) from generic failures without treating
 * them as React “runtime” crashes.
 */ __turbopack_context__.s([
    "ApiHttpError",
    ()=>ApiHttpError,
    "getApiErrorMessage",
    ()=>getApiErrorMessage,
    "isSubscriptionUpgradeRequiredError",
    ()=>isSubscriptionUpgradeRequiredError,
    "subscriptionGateFromApiError",
    ()=>subscriptionGateFromApiError,
    "toastApiError",
    ()=>toastApiError,
    "userFacingApiMessage",
    ()=>userFacingApiMessage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
;
class ApiHttpError extends Error {
    static is(e) {
        return e instanceof ApiHttpError;
    }
    constructor(message, status, payload){
        super(message), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "status", void 0), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "payload", void 0);
        this.name = "ApiHttpError";
        this.status = status;
        this.payload = payload;
    }
}
function rawApiMessage(e) {
    var _e_message, _e_message1;
    if (ApiHttpError.is(e)) return ((_e_message = e.message) === null || _e_message === void 0 ? void 0 : _e_message.trim()) || undefined;
    if (e instanceof Error && ((_e_message1 = e.message) === null || _e_message1 === void 0 ? void 0 : _e_message1.trim())) return e.message.trim();
    return undefined;
}
function looksLikeGenericTransportFailure(raw) {
    return /^request failed \(\d+\)$/i.test(raw.trim());
}
function statusFallback(status, fallback) {
    switch(status){
        case 400:
            return "We couldn’t complete that action. Check your input and try again.";
        case 401:
            return "Please sign in again to continue.";
        case 403:
            return "You don’t have access to that. It may be limited by your plan or permissions.";
        case 404:
            return "We couldn’t find that. It may have been removed or the link is outdated.";
        case 409:
            return "That conflicts with the latest data. Refresh the page and try again.";
        case 422:
            return "Some information isn’t valid. Check the form and try again.";
        case 429:
            return "Too many requests. Please wait a moment and try again.";
        case 0:
            return "We couldn’t reach the server. Check your connection and try again.";
        default:
            if (status !== undefined && status >= 500) {
                return "Something went wrong on our side. Please try again in a few minutes.";
            }
            return fallback;
    }
}
function userFacingApiMessage(e) {
    let fallback = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "Something went wrong. Please try again.";
    const raw = rawApiMessage(e) || "";
    const status = ApiHttpError.is(e) ? e.status : undefined;
    if (!raw || looksLikeGenericTransportFailure(raw)) {
        return statusFallback(status, fallback);
    }
    const lower = raw.toLowerCase();
    // Study groups
    if (/owner cannot leave|transfer ownership or delete/i.test(raw)) {
        return "You’re the group owner, so you can’t leave until you transfer ownership to another member or delete the group.";
    }
    // Auth / session
    if (/token has been revoked/i.test(lower)) {
        return "Your session was signed out for security. Please sign in again.";
    }
    if (/invalid credentials/i.test(lower)) {
        return "Email or password doesn’t match our records.";
    }
    if (/user not authenticated|user id not found/i.test(lower)) {
        return "Please sign in again to continue.";
    }
    // Ownership / permissions
    if (/\bnot yours\b/i.test(raw) || /you can only (edit|delete) your own/i.test(lower)) {
        return "You don’t have permission to do that with this content.";
    }
    // Not found (common Nest messages)
    if (/\bnot found\b/i.test(lower) && (/(discussion|report|flashcard|note|session|attempt|exam|paper)\b/i.test(lower) || /question paper/i.test(lower))) {
        return "That item wasn’t found. It may have been removed.";
    }
    if (/system with id/i.test(lower) && /not found/i.test(lower)) {
        return "That item wasn’t found.";
    }
    // Mock exams / attempts
    if (/already completed/i.test(lower)) {
        return "That attempt is already finished.";
    }
    if (/not available/i.test(lower) && status === 403) {
        return "That isn’t available on your account.";
    }
    // MedPrep / quotas
    if (/no case quota/i.test(lower)) {
        return "You’ve used your case quota for this mode. Upgrade your plan or try again later.";
    }
    // Registration
    if (/email already exists|account with this email already exists/i.test(lower)) {
        return "An account with this email already exists. Try signing in instead.";
    }
    if (/invalid email format/i.test(lower)) {
        return "Please enter a valid email address.";
    }
    // Conflicts
    if (/system name is required|name is required/i.test(lower)) {
        return "Please fill in the required name field.";
    }
    // Default: trust concise API messages; replace noisy internals
    if (raw.length > 400 && status && status >= 500) {
        return statusFallback(status, fallback);
    }
    return raw;
}
function getApiErrorMessage(e) {
    let fallback = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "Something went wrong. Please try again.";
    return userFacingApiMessage(e, fallback);
}
function toastApiError(toast, e) {
    let title = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "Something went wrong";
    toast({
        variant: "destructive",
        title,
        description: userFacingApiMessage(e)
    });
}
function isSubscriptionUpgradeRequiredError(e) {
    if (!ApiHttpError.is(e) || e.status !== 403) return false;
    const msg = (e.message || "").toLowerCase();
    return msg.includes("entitlement") || msg.includes("missing entitlements") || msg.includes("missing features") || msg.includes("upgrade your subscription") || msg.includes("access denied") || msg.includes("required features") || msg.includes("qbank") || msg.includes("please upgrade");
}
function subscriptionGateFromApiError(e) {
    const detail = ApiHttpError.is(e) ? e.message : undefined;
    const msg = (detail || "").toLowerCase();
    if (msg.includes("qbank") || msg.includes("question bank")) {
        return {
            title: "Question bank access required",
            description: "Loading this test needs access to the question bank on your account. Your current plan doesn’t include that feature yet.",
            detail
        };
    }
    if (ApiHttpError.is(e) && e.status === 403) {
        return {
            title: "Your plan doesn’t include this feature",
            description: "Upgrade your subscription to unlock the tools needed here. Nothing else in your account was changed.",
            detail
        };
    }
    return {
        title: "Something went wrong",
        description: detail || "Please try again in a moment.",
        detail
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BaseApiService",
    ()=>BaseApiService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/frontent-next/node_modules/next/dist/build/polyfills/process.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/api-http-error.ts [client] (ecmascript)");
;
;
const API_BASE_URL = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_API_URL || "http://localhost:43817";
/** NestJS often returns `{ message: string | string[] }` — flatten for UI + ApiHttpError. */ function normalizeApiErrorBodyMessage(errorData, status) {
    if (typeof errorData !== "object" || errorData === null) {
        return "Request failed (".concat(status, ")");
    }
    const o = errorData;
    const raw = o.message;
    if (typeof raw === "string" && raw.trim()) return raw.trim();
    if (Array.isArray(raw)) {
        const parts = raw.filter((x)=>typeof x === "string");
        if (parts.length) return parts.join(". ");
    }
    if (typeof o.error === "string" && o.error.trim()) return o.error.trim();
    return "Request failed (".concat(status, ")");
}
/** HTTP statuses that are normal “business rule” outcomes — avoid noisy dev logs. */ const QUIET_HTTP_STATUSES = new Set([
    400,
    401,
    403,
    404,
    409,
    422,
    429
]);
class BaseApiService {
    // Generic request method with common functionality
    async request(endpoint) {
        let options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        const url = "".concat(this.baseURL).concat(endpoint);
        const config = {
            headers: {
                "Content-Type": "application/json",
                ...options.headers
            },
            ...options
        };
        // Add auth token if available
        if ("TURBOPACK compile-time truthy", 1) {
            const token = localStorage.getItem("authToken");
            if (token) {
                config.headers = {
                    ...config.headers,
                    Authorization: "Bearer ".concat(token)
                };
            }
        }
        try {
            const response = await fetch(url, config);
            if (!response.ok) {
                const errorData = await response.json().catch(()=>({}));
                const msg = normalizeApiErrorBodyMessage(errorData, response.status);
                if (!QUIET_HTTP_STATUSES.has(response.status)) {
                    console.error("API request failed with status ".concat(response.status, ":"), errorData);
                }
                // Handle 401 Unauthorized - clear invalid token
                if (response.status === 401) {
                    if ("TURBOPACK compile-time truthy", 1) {
                        localStorage.removeItem("authToken");
                        localStorage.removeItem("userData");
                    }
                }
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ApiHttpError"](msg, response.status, errorData);
            }
            const text = await response.text();
            // Handle empty responses
            if (!text.trim()) {
                // Empty response received
                return null;
            }
            try {
                return JSON.parse(text);
            } catch (parseError) {
                console.error("Failed to parse JSON response from ".concat(url, ":"), text);
                const errorMessage = parseError instanceof Error ? parseError.message : "Unknown parsing error";
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ApiHttpError"]("Invalid JSON response from server: ".concat(errorMessage), response.status || 500);
            }
        } catch (error) {
            if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ApiHttpError"]) {
                throw error;
            }
            console.error("API request failed:", error);
            if (error instanceof TypeError && error.message.includes("fetch")) {
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ApiHttpError"]("Unable to connect to API server. Please ensure the backend is running.", 0, error);
            }
            throw error;
        }
    }
    // Common GET method
    async get(endpoint, params) {
        let url = endpoint;
        let hasCacheBuster = false;
        if (params) {
            const searchParams = new URLSearchParams();
            Object.entries(params).forEach((param)=>{
                let [key, value] = param;
                // Filter out internal cache-busting parameters that shouldn't be sent to backend
                if (key === "_t") {
                    hasCacheBuster = true;
                    return;
                }
                // Filter out other internal parameters that start with underscore
                if (key.startsWith("_")) {
                    return;
                }
                if (value !== undefined && value !== null && value !== "") {
                    searchParams.append(key, String(value));
                }
            });
            if (searchParams.toString()) {
                url += "?".concat(searchParams.toString());
            }
        }
        // Use cache control headers for cache-busting instead of query parameters
        const requestOptions = {
            method: "GET",
            cache: hasCacheBuster ? "no-store" : "default"
        };
        return this.request(url, requestOptions);
    }
    // Common POST method
    async post(endpoint, data) {
        return this.request(endpoint, {
            method: "POST",
            body: data ? JSON.stringify(data) : undefined
        });
    }
    // Common PATCH method
    async patch(endpoint, data) {
        return this.request(endpoint, {
            method: "PATCH",
            body: data ? JSON.stringify(data) : undefined
        });
    }
    // Common PUT method
    async put(endpoint, data) {
        return this.request(endpoint, {
            method: "PUT",
            body: data ? JSON.stringify(data) : undefined
        });
    }
    // Common DELETE method
    async delete(endpoint) {
        return this.request(endpoint, {
            method: "DELETE"
        });
    }
    constructor(){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "baseURL", void 0);
        this.baseURL = API_BASE_URL;
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/marketing/marketing-theme.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MARKETING_THEME_CSS",
    ()=>MARKETING_THEME_CSS,
    "MarketingThemeShell",
    ()=>MarketingThemeShell,
    "MarketingThemeToggle",
    ()=>MarketingThemeToggle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/moon.js [client] (ecmascript) <export default as Moon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/sun.js [client] (ecmascript) <export default as Sun>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useTheme$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/hooks/useTheme.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/cn.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const MARKETING_THEME_CSS = "\n  @import url('https://fonts.googleapis.com/css2?family=Source+Sans+3:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap');\n\n  .marketing-surface {\n    font-family: 'Source Sans 3', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;\n    letter-spacing: -0.011em;\n    /* --mkt-* tokens are set on :root by ThemeService (shared with the app shell) */\n  }\n\n  .mkt-theme-toggle {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    width: 2.25rem;\n    height: 2.25rem;\n    border-radius: 8px;\n    border: 1px solid var(--mkt-border);\n    background: transparent;\n    color: var(--mkt-text-muted);\n    cursor: pointer;\n    transition: color 0.18s ease, background 0.18s ease, border-color 0.18s ease;\n  }\n\n  .mkt-theme-toggle:hover {\n    color: var(--mkt-text);\n    background: var(--mkt-accent-soft);\n    border-color: var(--mkt-accent-muted);\n  }\n\n  /* Auth — centered card layout aligned with Landing Page 2 */\n  .mkt-auth-page {\n    font-family: \"Source Sans 3\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n    font-size: 16px;\n    letter-spacing: -0.011em;\n    -webkit-font-smoothing: antialiased;\n  }\n\n  .mkt-auth-shell {\n    background: var(--mkt-bg);\n    color: var(--mkt-text);\n  }\n\n  .mkt-auth-shell-header {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    padding: 0.875rem 1.25rem;\n    max-width: 72rem;\n    margin: 0 auto;\n    width: 100%;\n  }\n\n  .mkt-auth-shell-back {\n    display: inline-flex;\n    align-items: center;\n    gap: 0.4rem;\n    font-size: 0.875rem;\n    font-weight: 500;\n    color: var(--mkt-text-muted);\n    text-decoration: none;\n    padding: 0.35rem 0.5rem;\n    margin-left: -0.5rem;\n    border-radius: 6px;\n    transition: color 0.15s ease, background 0.15s ease;\n  }\n\n  .mkt-auth-shell-back:hover {\n    color: var(--mkt-text);\n    background: var(--mkt-accent-soft);\n  }\n\n  .mkt-auth-shell-back svg {\n    width: 1rem;\n    height: 1rem;\n  }\n\n  .mkt-auth-shell-main {\n    flex: 1;\n    display: flex;\n    flex-direction: column;\n    min-height: 0;\n  }\n\n  .mkt-auth-layout {\n    position: relative;\n    flex: 1;\n    display: flex;\n    align-items: center;\n    justify-content: center;\n    padding: 1.5rem 1.25rem 2.5rem;\n    min-height: calc(100dvh - 3.25rem);\n  }\n\n  .mkt-auth-bg {\n    position: absolute;\n    inset: 0;\n    background:\n      radial-gradient(ellipse 80% 60% at 50% -10%, var(--mkt-glow), transparent 55%),\n      linear-gradient(180deg, var(--mkt-bg) 0%, var(--mkt-bg-muted) 100%);\n    pointer-events: none;\n  }\n\n  .mkt-auth-card {\n    position: relative;\n    z-index: 1;\n    width: 100%;\n    max-width: 26rem;\n    padding: 1.75rem 1.5rem 1.5rem;\n    background: var(--mkt-bg-elevated);\n    border: 1px solid var(--mkt-border);\n    border-radius: 12px;\n    box-shadow: 0 4px 24px var(--mkt-shadow);\n  }\n\n  .mkt-auth-card--signup {\n    max-width: 28rem;\n  }\n\n  .mkt-auth-card-header {\n    text-align: center;\n    margin-bottom: 1.25rem;\n  }\n\n  .mkt-auth-brand {\n    display: inline-flex;\n    align-items: center;\n    gap: 0.5rem;\n    text-decoration: none;\n    margin-bottom: 1.25rem;\n  }\n\n  .mkt-auth-brand-mark {\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    width: 2rem;\n    height: 2rem;\n    border-radius: 7px;\n    background: var(--mkt-accent);\n    flex-shrink: 0;\n  }\n\n  .mkt-auth-brand-mark img {\n    width: 1.125rem;\n    height: 1.125rem;\n    object-fit: contain;\n  }\n\n  .mkt-auth-brand-name {\n    font-size: 1rem;\n    font-weight: 600;\n    color: var(--mkt-text);\n    letter-spacing: -0.02em;\n  }\n\n  .mkt-auth-card-title {\n    font-size: 1.5rem;\n    font-weight: 700;\n    line-height: 1.2;\n    letter-spacing: -0.03em;\n    margin: 0 0 0.5rem;\n    color: var(--mkt-text);\n  }\n\n  .mkt-auth-card-lead {\n    font-size: 0.9375rem;\n    line-height: 1.55;\n    color: var(--mkt-text-muted);\n    margin: 0;\n    max-width: 22rem;\n    margin-left: auto;\n    margin-right: auto;\n  }\n\n  .mkt-auth-tabs {\n    display: flex;\n    gap: 0;\n    border-bottom: 1px solid var(--mkt-border);\n    margin-bottom: 1.25rem;\n  }\n\n  .mkt-auth-tab {\n    flex: 1;\n    padding: 0.625rem 0.5rem;\n    border: none;\n    border-bottom: 2px solid transparent;\n    margin-bottom: -1px;\n    background: transparent;\n    color: var(--mkt-text-muted);\n    font-size: 0.875rem;\n    font-weight: 600;\n    font-family: inherit;\n    cursor: pointer;\n    transition: color 0.15s ease, border-color 0.15s ease;\n  }\n\n  .mkt-auth-tab:hover {\n    color: var(--mkt-text);\n  }\n\n  .mkt-auth-tab--active {\n    color: var(--mkt-accent);\n    border-bottom-color: var(--mkt-accent);\n  }\n\n  .mkt-auth-alert {\n    margin-bottom: 1rem;\n    padding: 0.65rem 0.75rem;\n    border-radius: 8px;\n    border: 1px solid rgba(239, 68, 68, 0.35);\n    background: rgba(239, 68, 68, 0.08);\n    color: #b91c1c;\n    font-size: 0.8125rem;\n    line-height: 1.45;\n    font-weight: 500;\n  }\n\n  .dark .mkt-auth-alert {\n    color: #fca5a5;\n    background: rgba(239, 68, 68, 0.12);\n  }\n\n  .mkt-auth-field {\n    display: flex;\n    flex-direction: column;\n    gap: 0.35rem;\n  }\n\n  .mkt-auth-name-row {\n    display: grid;\n    grid-template-columns: 1fr 1fr;\n    gap: 0.75rem;\n  }\n\n  .mkt-auth-form-stack {\n    display: flex;\n    flex-direction: column;\n    gap: 0.875rem;\n  }\n\n  .mkt-auth-label {\n    color: var(--mkt-text);\n    font-size: 0.8125rem;\n    font-weight: 500;\n    letter-spacing: -0.01em;\n  }\n\n  .mkt-auth-label-optional {\n    font-weight: 400;\n    color: var(--mkt-text-subtle);\n  }\n\n  .mkt-auth-hint {\n    font-size: 0.75rem;\n    line-height: 1.45;\n    color: var(--mkt-text-subtle);\n    margin: 0.15rem 0 0;\n  }\n\n  .mkt-auth-page .mkt-auth-input,\n  .mkt-auth-page input.mkt-auth-input,\n  .mkt-auth-page [data-slot=\"input\"].mkt-auth-input {\n    height: 2.5rem !important;\n    min-height: 2.5rem !important;\n    max-height: 2.5rem !important;\n    border-radius: 8px;\n    border: 1px solid var(--mkt-border);\n    background: var(--mkt-input-bg);\n    color: var(--mkt-text);\n    padding: 0 0.75rem !important;\n    font-size: 0.9375rem !important;\n    line-height: 1.4;\n    box-shadow: none;\n    transition: border-color 0.18s ease, box-shadow 0.18s ease;\n  }\n\n  .mkt-auth-page .mkt-auth-input-toggle {\n    position: absolute;\n    right: 0.25rem;\n    top: 50%;\n    transform: translateY(-50%);\n    display: inline-flex;\n    align-items: center;\n    justify-content: center;\n    width: 2rem;\n    height: 2rem;\n    padding: 0;\n    border: none;\n    border-radius: 6px;\n    background: transparent;\n    color: var(--mkt-text-muted);\n    cursor: pointer;\n  }\n\n  .mkt-auth-page .mkt-auth-input-toggle:hover:not(:disabled) {\n    background: var(--mkt-accent-soft);\n    color: var(--mkt-text);\n  }\n\n  .mkt-auth-page .mkt-auth-input-toggle svg {\n    width: 1rem;\n    height: 1rem;\n  }\n\n  .mkt-auth-input::placeholder {\n    color: var(--mkt-text-subtle);\n  }\n\n  .mkt-auth-input:focus-visible {\n    outline: none;\n    border-color: var(--mkt-accent-muted);\n    box-shadow: 0 0 0 3px var(--mkt-accent-ring);\n  }\n\n  .mkt-auth-btn-primary {\n    height: 2.625rem;\n    width: 100%;\n    margin-top: 0.25rem;\n    border-radius: 8px;\n    border: none;\n    background: var(--mkt-accent);\n    color: #fff;\n    font-size: 0.9375rem;\n    font-weight: 600;\n    font-family: inherit;\n    cursor: pointer;\n    transition: background 0.15s ease;\n    box-shadow: none;\n  }\n\n  .mkt-auth-btn-primary:hover:not(:disabled) {\n    background: var(--mkt-accent-hover);\n  }\n\n  .mkt-auth-btn-primary:disabled {\n    opacity: 0.55;\n    cursor: not-allowed;\n  }\n\n  .mkt-auth-btn-secondary {\n    height: 2.25rem;\n    width: 100%;\n    border-radius: 8px;\n    border: 1px dashed var(--mkt-border);\n    background: var(--mkt-bg-muted);\n    color: var(--mkt-text-muted);\n    font-size: 0.8125rem;\n    font-weight: 500;\n    font-family: inherit;\n    cursor: pointer;\n    transition: background 0.15s ease, color 0.15s ease;\n  }\n\n  .mkt-auth-btn-secondary:hover:not(:disabled) {\n    background: var(--mkt-accent-soft);\n    color: var(--mkt-text);\n  }\n\n  .mkt-auth-btn-secondary:disabled {\n    opacity: 0.5;\n    cursor: not-allowed;\n  }\n\n  .mkt-auth-switch {\n    margin: 1.25rem 0 0;\n    text-align: center;\n    font-size: 0.875rem;\n    line-height: 1.5;\n    color: var(--mkt-text-muted);\n  }\n\n  .mkt-auth-link {\n    color: var(--mkt-accent);\n    font-weight: 600;\n    font-size: inherit;\n    background: none;\n    border: none;\n    cursor: pointer;\n    font-family: inherit;\n    padding: 0;\n  }\n\n  .mkt-auth-link:hover {\n    color: var(--mkt-accent-hover);\n    text-decoration: underline;\n    text-underline-offset: 3px;\n  }\n\n  .mkt-auth-dev {\n    margin-top: 1rem;\n    padding-top: 1rem;\n    border-top: 1px solid var(--mkt-border);\n  }\n\n  .mkt-auth-fine-print {\n    margin: 1.25rem 0 0;\n    padding-top: 1rem;\n    border-top: 1px solid var(--mkt-border);\n    text-align: center;\n    font-size: 0.75rem;\n    line-height: 1.5;\n    color: var(--mkt-text-subtle);\n  }\n\n  .mkt-auth-muted {\n    color: var(--mkt-text-muted);\n  }\n\n  .mkt-auth-loading {\n    position: relative;\n    z-index: 1;\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    gap: 1rem;\n  }\n\n  .mkt-auth-loading p {\n    font-size: 0.875rem;\n    font-weight: 500;\n    color: var(--mkt-text-muted);\n    margin: 0;\n  }\n\n  .mkt-auth-loading-spinner {\n    width: 2rem;\n    height: 2rem;\n    border-radius: 50%;\n    border: 2px solid var(--mkt-accent-ring);\n    border-top-color: var(--mkt-accent);\n    animation: mkt-auth-spin 0.7s linear infinite;\n  }\n\n  @keyframes mkt-auth-spin {\n    to { transform: rotate(360deg); }\n  }\n\n  @media (max-width: 480px) {\n    .mkt-auth-card {\n      padding: 1.5rem 1.125rem 1.25rem;\n      border-radius: 10px;\n    }\n\n    .mkt-auth-name-row {\n      grid-template-columns: 1fr;\n    }\n\n    .mkt-auth-card-title {\n      font-size: 1.375rem;\n    }\n  }\n";
function MarketingThemeShell(param) {
    let { children, className } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: MARKETING_THEME_CSS
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/marketing/marketing-theme.tsx",
                lineNumber: 470,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])("marketing-surface min-h-screen w-full", className),
                style: {
                    background: "var(--mkt-bg)",
                    color: "var(--mkt-text)"
                },
                children: children
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/marketing/marketing-theme.tsx",
                lineNumber: 471,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_c = MarketingThemeShell;
function MarketingThemeToggle(param) {
    let { className } = param;
    _s();
    const { config, setTheme } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useTheme$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useTheme"])();
    const [mounted, setMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MarketingThemeToggle.useEffect": ()=>{
            setMounted(true);
        }
    }["MarketingThemeToggle.useEffect"], []);
    const isDark = config.theme === "dark";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])("mkt-theme-toggle", className),
        onClick: ()=>setTheme(isDark ? "light" : "dark"),
        "aria-label": isDark ? "Switch to light mode" : "Switch to dark mode",
        title: isDark ? "Light mode" : "Dark mode",
        children: mounted ? isDark ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__["Sun"], {
            size: 18,
            strokeWidth: 1.75
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/marketing/marketing-theme.tsx",
            lineNumber: 500,
            columnNumber: 18
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"], {
            size: 18,
            strokeWidth: 1.75
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/marketing/marketing-theme.tsx",
            lineNumber: 500,
            columnNumber: 57
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"], {
            size: 18,
            strokeWidth: 1.75
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/marketing/marketing-theme.tsx",
            lineNumber: 502,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/marketing/marketing-theme.tsx",
        lineNumber: 492,
        columnNumber: 5
    }, this);
}
_s(MarketingThemeToggle, "5YySn4fZIDSYNXoA19/kp1xtkag=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useTheme$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useTheme"]
    ];
});
_c1 = MarketingThemeToggle;
var _c, _c1;
__turbopack_context__.k.register(_c, "MarketingThemeShell");
__turbopack_context__.k.register(_c1, "MarketingThemeToggle");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LandingV2Chrome",
    ()=>LandingV2Chrome
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/link.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/router.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/LandingPage2/landing-v2-layout.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$marketing$2f$marketing$2d$theme$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/marketing/marketing-theme.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const logoIcon = "/images/landing-v2/logo-icon.png";
const T = {
    ink: "var(--mkt-text)",
    slate: "var(--mkt-text-muted)",
    line: "var(--mkt-border)",
    teal: "var(--mkt-accent)",
    tealDeep: "var(--mkt-accent-hover)"
};
function LogoBadge(param) {
    let { size = 34 } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            width: size,
            height: size,
            borderRadius: size * 0.26,
            background: "var(--mkt-accent)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
            src: logoIcon,
            alt: "MedPrepAI",
            style: {
                width: "62%",
                height: "62%",
                objectFit: "contain"
            }
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
            lineNumber: 43,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
_c = LogoBadge;
function ChromeBtn(param) {
    let { variant = "primary", children, onClick, fullWidth } = param;
    _s();
    const [hovered, setHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const isPrimary = variant === "primary";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: onClick,
        onMouseEnter: ()=>setHovered(true),
        onMouseLeave: ()=>setHovered(false),
        style: {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            borderRadius: 6,
            fontWeight: 500,
            cursor: "pointer",
            border: isPrimary ? "none" : "1px solid ".concat(hovered ? T.teal : T.line),
            background: isPrimary ? hovered ? T.tealDeep : T.teal : "transparent",
            color: isPrimary ? "#fff" : T.ink,
            padding: "10px 20px",
            fontSize: "0.9375rem",
            fontFamily: "inherit",
            width: fullWidth ? "100%" : "auto",
            transition: "background .15s ease, border-color .15s ease"
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
        lineNumber: 62,
        columnNumber: 5
    }, this);
}
_s(ChromeBtn, "V8YbV+gTZxGliGj1g0fftBlvsq4=");
_c1 = ChromeBtn;
const Icon = {
    menu: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        width: "24",
        height: "24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "3",
                y1: "12",
                x2: "21",
                y2: "12"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                lineNumber: 93,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "3",
                y1: "6",
                x2: "21",
                y2: "6"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                lineNumber: 94,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "3",
                y1: "18",
                x2: "21",
                y2: "18"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                lineNumber: 95,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
        lineNumber: 92,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    close: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        width: "24",
        height: "24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "18",
                y1: "6",
                x2: "6",
                y2: "18"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                lineNumber: 100,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "6",
                y1: "6",
                x2: "18",
                y2: "18"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                lineNumber: 101,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
        lineNumber: 99,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0))
};
function NavLink(param) {
    let { href, children, onClick, active } = param;
    _s1();
    const [hov, setHov] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        href: href,
        onClick: onClick,
        className: "fx-nav-link".concat(active ? " nav-link-active" : ""),
        style: {
            color: active || hov ? T.ink : T.slate,
            textDecoration: "none",
            fontSize: "1rem",
            fontWeight: active ? 600 : 400,
            transition: "color .15s",
            cursor: "pointer",
            padding: "4px 0"
        },
        onMouseEnter: ()=>setHov(true),
        onMouseLeave: ()=>setHov(false),
        children: children
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
        lineNumber: 119,
        columnNumber: 5
    }, this);
}
_s1(NavLink, "9/uAcqUQPQAY6db9qMgZXXwbOpM=");
_c2 = NavLink;
function NavButton(param) {
    let { children, onClick, active } = param;
    _s2();
    const [hov, setHov] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: onClick,
        className: "fx-nav-link".concat(active ? " nav-link-active" : ""),
        style: {
            background: "none",
            border: "none",
            cursor: "pointer",
            fontFamily: "inherit",
            fontSize: "1rem",
            fontWeight: active ? 600 : 400,
            color: active || hov ? T.ink : T.slate,
            padding: 0,
            textAlign: "left",
            transition: "color .15s"
        },
        onMouseEnter: ()=>setHov(true),
        onMouseLeave: ()=>setHov(false),
        children: children
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
        lineNumber: 151,
        columnNumber: 5
    }, this);
}
_s2(NavButton, "9/uAcqUQPQAY6db9qMgZXXwbOpM=");
_c3 = NavButton;
function LandingV2Chrome(param) {
    let { activePage, actions, children, footerBlurb = "Smart exam preparation for learners who want clarity — not cramming. Every option explained. Built for serious study.", footerBottomNote = "Built for learners who refuse to guess · Pakistan" } = param;
    _s3();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [mobileMenuOpen, setMobileMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const closeMobile = ()=>setMobileMenuOpen(false);
    const goHome = ()=>{
        closeMobile();
        void router.push("/landing-page");
    };
    const goProgram = (track)=>{
        closeMobile();
        actions.onNavigateToProgram(track);
    };
    const homeHref = activePage === "home" ? "#home" : "/landing-page#home";
    const howHref = "#how-it-works";
    const faqHref = "#faq";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: "\n        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }\n        html { scroll-behavior: smooth; }\n        body { background: var(--mkt-bg); color: var(--mkt-text); }\n        ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["LANDING_V2_CSS"], "\n      ")
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                lineNumber: 210,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                style: {
                    position: "sticky",
                    top: 0,
                    zIndex: 100,
                    background: "var(--mkt-header-bg)",
                    backdropFilter: "blur(10px)",
                    borderBottom: "1px solid ".concat(T.line)
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Container"], {
                        style: {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            paddingTop: 18,
                            paddingBottom: 18
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/landing-page",
                                onClick: closeMobile,
                                style: {
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 10,
                                    fontWeight: 600,
                                    fontSize: "1.0625rem",
                                    color: T.ink,
                                    textDecoration: "none"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LogoBadge, {
                                        size: 32
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                        lineNumber: 233,
                                        columnNumber: 13
                                    }, this),
                                    " MedPrepAI"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                lineNumber: 228,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "nav-desktop",
                                style: {
                                    display: "flex",
                                    gap: 28,
                                    fontSize: "1rem",
                                    alignItems: "center"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NavLink, {
                                        href: homeHref,
                                        active: activePage === "home",
                                        onClick: activePage === "home" ? closeMobile : undefined,
                                        children: "Home"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                        lineNumber: 237,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NavButton, {
                                        onClick: ()=>goProgram("fcps"),
                                        active: activePage === "fcps",
                                        children: "FCPS-1"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                        lineNumber: 240,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NavButton, {
                                        onClick: ()=>goProgram("jcat"),
                                        active: activePage === "jcat",
                                        children: "JCAT (MDMS)"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                        lineNumber: 243,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NavLink, {
                                        href: howHref,
                                        children: "How It Works"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                        lineNumber: 246,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NavLink, {
                                        href: faqHref,
                                        children: "FAQ"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                        lineNumber: 247,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                lineNumber: 236,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "nav-desktop",
                                style: {
                                    display: "flex",
                                    gap: 14,
                                    alignItems: "center"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$marketing$2f$marketing$2d$theme$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["MarketingThemeToggle"], {}, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                        lineNumber: 251,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ChromeBtn, {
                                        variant: "primary",
                                        onClick: actions.onLogin,
                                        children: actions.primaryCtaLabel
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                        lineNumber: 252,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                lineNumber: 250,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: "nav-mobile-toggle",
                                onClick: ()=>setMobileMenuOpen(!mobileMenuOpen),
                                style: {
                                    background: "none",
                                    border: "none",
                                    cursor: "pointer",
                                    color: T.ink,
                                    display: "none",
                                    padding: "4px"
                                },
                                "aria-label": mobileMenuOpen ? "Close menu" : "Open menu",
                                children: mobileMenuOpen ? Icon.close : Icon.menu
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                lineNumber: 257,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                        lineNumber: 227,
                        columnNumber: 9
                    }, this),
                    mobileMenuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mobile-menu-overlay",
                        style: {
                            position: "absolute",
                            top: "100%",
                            left: 0,
                            right: 0,
                            background: "var(--mkt-overlay-bg)",
                            backdropFilter: "blur(10px)",
                            borderBottom: "1px solid ".concat(T.line),
                            padding: "20px 0",
                            display: "block"
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Container"], {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: 16
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NavLink, {
                                        href: homeHref,
                                        active: activePage === "home",
                                        onClick: goHome,
                                        children: "Home"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                        lineNumber: 285,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NavButton, {
                                        onClick: ()=>goProgram("fcps"),
                                        active: activePage === "fcps",
                                        children: "FCPS-1"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                        lineNumber: 288,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NavButton, {
                                        onClick: ()=>goProgram("jcat"),
                                        active: activePage === "jcat",
                                        children: "JCAT (MDMS)"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                        lineNumber: 291,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NavLink, {
                                        href: howHref,
                                        onClick: closeMobile,
                                        children: "How It Works"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                        lineNumber: 294,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NavLink, {
                                        href: faqHref,
                                        onClick: closeMobile,
                                        children: "FAQ"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                        lineNumber: 297,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: "flex",
                                            flexDirection: "column",
                                            gap: 12,
                                            marginTop: 8
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: "flex",
                                                    justifyContent: "center"
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$marketing$2f$marketing$2d$theme$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["MarketingThemeToggle"], {}, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                                    lineNumber: 302,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                                lineNumber: 301,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ChromeBtn, {
                                                variant: "primary",
                                                fullWidth: true,
                                                onClick: ()=>{
                                                    actions.onLogin();
                                                    closeMobile();
                                                },
                                                children: actions.primaryCtaLabel
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                                lineNumber: 304,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                        lineNumber: 300,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                lineNumber: 284,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                            lineNumber: 283,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                        lineNumber: 269,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                lineNumber: 217,
                columnNumber: 7
            }, this),
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                style: {
                    background: "var(--mkt-bg)",
                    color: "var(--mkt-footer-text)",
                    padding: "64px 0 32px",
                    borderTop: "1px solid ".concat(T.line)
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Container"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "footer-grid",
                            style: {
                                display: "grid",
                                gridTemplateColumns: "2fr 1fr 1fr",
                                gap: 40,
                                marginBottom: 48
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 10,
                                                fontWeight: 600,
                                                color: "var(--mkt-text)",
                                                fontSize: "1.0625rem",
                                                marginBottom: 14
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LogoBadge, {
                                                    size: 28
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                                    lineNumber: 328,
                                                    columnNumber: 17
                                                }, this),
                                                "MedPrepAI"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                            lineNumber: 327,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            style: {
                                                fontSize: "1rem",
                                                maxWidth: 360,
                                                color: "var(--mkt-footer-muted)",
                                                lineHeight: 1.65
                                            },
                                            children: footerBlurb
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                            lineNumber: 331,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                    lineNumber: 326,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                            style: {
                                                color: "var(--mkt-text)",
                                                fontSize: "1rem",
                                                marginBottom: 12,
                                                fontWeight: 600
                                            },
                                            children: "Programs"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                            lineNumber: 336,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            style: {
                                                listStyle: "none"
                                            },
                                            children: [
                                                [
                                                    "FCPS-1",
                                                    "fcps"
                                                ],
                                                [
                                                    "JCAT (MDMS)",
                                                    "jcat"
                                                ]
                                            ].map((param)=>{
                                                let [label, id] = param;
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    style: {
                                                        marginBottom: 10,
                                                        fontSize: "1rem"
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>actions.onNavigateToProgram(id),
                                                        style: {
                                                            background: "none",
                                                            border: "none",
                                                            cursor: "pointer",
                                                            color: "var(--mkt-footer-text)",
                                                            fontFamily: "inherit",
                                                            fontSize: "1rem",
                                                            padding: 0,
                                                            textAlign: "left"
                                                        },
                                                        children: label
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                                        lineNumber: 345,
                                                        columnNumber: 21
                                                    }, this)
                                                }, label, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                                    lineNumber: 344,
                                                    columnNumber: 19
                                                }, this);
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                            lineNumber: 337,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                    lineNumber: 335,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                            style: {
                                                color: "var(--mkt-text)",
                                                fontSize: "1rem",
                                                marginBottom: 12,
                                                fontWeight: 600
                                            },
                                            children: "Account"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                            lineNumber: 357,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            style: {
                                                listStyle: "none"
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    style: {
                                                        marginBottom: 10,
                                                        fontSize: "1rem"
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: actions.onLogin,
                                                        style: {
                                                            background: "none",
                                                            border: "none",
                                                            cursor: "pointer",
                                                            color: "var(--mkt-footer-text)",
                                                            fontFamily: "inherit",
                                                            fontSize: "1rem",
                                                            padding: 0
                                                        },
                                                        children: "Sign in"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                                        lineNumber: 360,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                                    lineNumber: 359,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    style: {
                                                        marginBottom: 10,
                                                        fontSize: "1rem"
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        href: faqHref,
                                                        style: {
                                                            color: "var(--mkt-footer-text)",
                                                            textDecoration: "none"
                                                        },
                                                        children: "FAQ"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                                        lineNumber: 369,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                                    lineNumber: 368,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                            lineNumber: 358,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                    lineNumber: 356,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                            lineNumber: 325,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                borderTop: "1px solid var(--mkt-border)",
                                paddingTop: 24,
                                display: "flex",
                                justifyContent: "space-between",
                                flexWrap: "wrap",
                                gap: 10,
                                fontSize: "0.875rem",
                                color: "var(--mkt-footer-dim)"
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: "© 2026 MedPrepAI. All rights reserved."
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                    lineNumber: 388,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: footerBottomNote
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                                    lineNumber: 389,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                            lineNumber: 376,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                    lineNumber: 324,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx",
                lineNumber: 323,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_s3(LandingV2Chrome, "Fap6JDUrJJPCFwpmH+KbvaDQQaA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c4 = LandingV2Chrome;
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "LogoBadge");
__turbopack_context__.k.register(_c1, "ChromeBtn");
__turbopack_context__.k.register(_c2, "NavLink");
__turbopack_context__.k.register(_c3, "NavButton");
__turbopack_context__.k.register(_c4, "LandingV2Chrome");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/LandingPage2/scroll-cinematic-bg.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ScrollCinematicBackground",
    ()=>ScrollCinematicBackground
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
/**
 * Optional real video sources. Drop matching files at these paths (any
 * length/resolution) and the engine automatically switches from the
 * procedural fallback to true scroll-scrubbed video frames — same scroll
 * math either way, so nothing else needs to change.
 */ const VIDEO_SRC = {
    home: "/videos/3d-home-scroll.mp4",
    fcps: "/videos/3d-fcps-scroll.mp4",
    jcat: "/videos/3d-jcat-scroll.mp4"
};
/**
 * Draws one frame of the procedural fallback scene for a given progress
 * value (0 = top of page, 1 = bottom of page). Each variant is a self
 * contained animator; all three share the same canvas size / clear logic.
 */ function drawHome(ctx, w, h, t, particles, accentRgb) {
    ctx.clearRect(0, 0, w, h);
    const camZ = 1 + t * 1.4;
    const accent = "rgba(".concat(accentRgb, ", OPA)");
    for (const p of particles){
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
    }
    ctx.lineWidth = 1;
    for(let i = 0; i < particles.length; i++){
        for(let j = i + 1; j < particles.length; j++){
            const a = particles[i];
            const b = particles[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dist = Math.hypot(dx, dy);
            const maxDist = 140 * camZ;
            if (dist < maxDist) {
                const op = (1 - dist / maxDist) * 0.35;
                ctx.strokeStyle = accent.replace("OPA", op.toFixed(3));
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
            }
        }
    }
    for (const p of particles){
        const size = 1.6 + Math.sin((p.x + p.y + t * 400) * 0.02) * 0.8;
        ctx.fillStyle = accent.replace("OPA", "0.85");
        ctx.beginPath();
        ctx.arc(p.x, p.y, size * camZ * 0.6, 0, Math.PI * 2);
        ctx.fill();
    }
}
function hexToRgba(hex, alpha) {
    const clean = hex.trim().replace("#", "");
    if (clean.length !== 6) return "rgba(2, 16, 24, ".concat(alpha, ")");
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return "rgba(".concat(r, ", ").concat(g, ", ").concat(b, ", ").concat(alpha, ")");
}
function drawFcps(ctx, w, h, t, accentRgb, time) {
    var _getComputedStyle_getPropertyValue;
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2;
    const turns = 5;
    const amplitude = Math.min(w, 520) * 0.16;
    // Scroll drives most of the spin; a slow, gentle idle spin keeps it alive
    // even when the page isn't being scrolled.
    const idleSpin = time * 0.00012;
    const rotation = t * Math.PI * 2.2 + idleSpin;
    const step = 6;
    for(let strand = 0; strand < 2; strand++){
        ctx.beginPath();
        for(let y = -step; y <= h + step; y += step){
            const angle = y / h * Math.PI * 2 * turns + rotation + strand * Math.PI;
            const x = cx + Math.sin(angle) * amplitude;
            const depth = (Math.cos(angle) + 1) / 2;
            const op = 0.05 + depth * 0.22;
            ctx.strokeStyle = "rgba(".concat(accentRgb, ", ").concat(op.toFixed(3), ")");
            ctx.lineWidth = 0.75 + depth * 1.5;
            if (y === -step) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();
    }
    for(let y = 0; y < h; y += 26){
        const angle = y / h * Math.PI * 2 * turns + rotation;
        const x1 = cx + Math.sin(angle) * amplitude;
        const x2 = cx + Math.sin(angle + Math.PI) * amplitude;
        const depth = (Math.cos(angle) + 1) / 2;
        ctx.strokeStyle = "rgba(".concat(accentRgb, ", ").concat((0.03 + depth * 0.12).toFixed(3), ")");
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.stroke();
    }
    // Fade the upper portion toward the page background so the hero copy sits
    // on a clean, uncluttered area and the helix reads as a subtle accent
    // rather than a bold shape competing with the headline.
    const bg = ((_getComputedStyle_getPropertyValue = getComputedStyle(document.documentElement).getPropertyValue("--mkt-bg")) === null || _getComputedStyle_getPropertyValue === void 0 ? void 0 : _getComputedStyle_getPropertyValue.trim()) || "#021018";
    const fadeHeight = h * 0.62;
    const fade = ctx.createLinearGradient(0, 0, 0, fadeHeight);
    fade.addColorStop(0, hexToRgba(bg, 0.97));
    fade.addColorStop(0.55, hexToRgba(bg, 0.55));
    fade.addColorStop(1, hexToRgba(bg, 0));
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, w, fadeHeight);
}
function drawJcat(ctx, w, h, t, accentRgb) {
    ctx.clearRect(0, 0, w, h);
    const midY = h * 0.55;
    const speed = t * w * 3;
    ctx.strokeStyle = "rgba(".concat(accentRgb, ", 0.55)");
    ctx.lineWidth = 2;
    ctx.beginPath();
    for(let x = -50; x < w + 50; x += 2){
        const phase = (x + speed) % 260;
        let y = midY;
        if (phase < 20) y = midY - phase * 3.4;
        else if (phase < 34) y = midY - 68 + (phase - 20) * 6.4;
        else if (phase < 46) y = midY + 18 - (phase - 34) * 8.2;
        else if (phase < 60) y = midY - 80 + (phase - 46) * 5.7;
        if (x === -50) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    }
    ctx.stroke();
    const nodeCount = 7;
    for(let i = 0; i < nodeCount; i++){
        const fx = (i + t * 1.6) % 1 * w;
        const fy = h * (0.2 + 0.15 * (i * 37 % 5));
        const pulse = 3 + Math.sin(t * 10 + i) * 1.4;
        ctx.fillStyle = "rgba(".concat(accentRgb, ", 0.5)");
        ctx.beginPath();
        ctx.arc(fx, fy, 5 + pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(".concat(accentRgb, ", 0.5)");
        ctx.lineWidth = 1;
        ctx.strokeRect(fx - 22, fy - 14, 44, 28);
    }
}
function makeParticles(w, h, count) {
    return Array.from({
        length: count
    }, ()=>({
            x: Math.random() * w,
            y: Math.random() * h,
            z: Math.random(),
            vx: (Math.random() - 0.5) * 0.3,
            vy: (Math.random() - 0.5) * 0.3
        }));
}
function ScrollCinematicBackground(param) {
    let { variant } = param;
    _s();
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const videoRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const progressRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const rafRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const particlesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ScrollCinematicBackground.useEffect": ()=>{
            const canvas = canvasRef.current;
            if (!canvas) return;
            const ctx = canvas.getContext("2d");
            if (!ctx) return;
            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            function resize() {
                if (!canvas) return;
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;
                particlesRef.current = makeParticles(canvas.width, canvas.height, 46);
            }
            resize();
            window.addEventListener("resize", resize);
            function onScroll() {
                const doc = document.documentElement;
                const max = doc.scrollHeight - window.innerHeight;
                progressRef.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
            }
            onScroll();
            window.addEventListener("scroll", onScroll, {
                passive: true
            });
            let running = true;
            function frame(time) {
                if (!running || !canvas) return;
                const c = canvas;
                const context = ctx;
                const w = c.width;
                const h = c.height;
                const t = progressRef.current;
                const video = videoRef.current;
                if (video && video.readyState >= 2 && video.duration && !Number.isNaN(video.duration)) {
                    video.currentTime = t * video.duration;
                    context.clearRect(0, 0, w, h);
                    context.drawImage(video, 0, 0, w, h);
                } else {
                    var _getComputedStyle_getPropertyValue;
                    // Use theme marketing color if available (falls back to teal)
                    const cs = ((_getComputedStyle_getPropertyValue = getComputedStyle(document.documentElement).getPropertyValue("--color-primary-400-rgb")) === null || _getComputedStyle_getPropertyValue === void 0 ? void 0 : _getComputedStyle_getPropertyValue.trim()) || "45, 212, 191";
                    const accentRgb = cs.replace(/\s+/g, "");
                    // Home now shares the same rotating DNA helix as FCPS — it rotates
                    // continuously and winds forward/backward as the page scrolls down/up.
                    if (variant === "home") drawFcps(context, w, h, t, accentRgb, time);
                    else if (variant === "fcps") drawFcps(context, w, h, t, accentRgb, time);
                    else drawJcat(context, w, h, t, accentRgb);
                }
                if (!reduceMotion) {
                    rafRef.current = requestAnimationFrame(frame);
                }
            }
            rafRef.current = requestAnimationFrame(frame);
            if (reduceMotion) frame(0);
            return ({
                "ScrollCinematicBackground.useEffect": ()=>{
                    running = false;
                    window.removeEventListener("resize", resize);
                    window.removeEventListener("scroll", onScroll);
                    if (rafRef.current) cancelAnimationFrame(rafRef.current);
                }
            })["ScrollCinematicBackground.useEffect"];
        }
    }["ScrollCinematicBackground.useEffect"], [
        variant
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        style: {
            position: "fixed",
            inset: 0,
            zIndex: -2,
            overflow: "hidden",
            pointerEvents: "none"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                ref: videoRef,
                src: VIDEO_SRC[variant],
                muted: true,
                playsInline: true,
                preload: "auto",
                style: {
                    display: "none"
                }
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/scroll-cinematic-bg.tsx",
                lineNumber: 255,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                ref: canvasRef,
                style: {
                    width: "100%",
                    height: "100%",
                    display: "block"
                }
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/scroll-cinematic-bg.tsx",
                lineNumber: 256,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: "absolute",
                    inset: 0,
                    background: "radial-gradient(ellipse at center, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.55) 100%)",
                    backdropFilter: "blur(8px)",
                    WebkitBackdropFilter: "blur(8px)"
                }
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/scroll-cinematic-bg.tsx",
                lineNumber: 257,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: "absolute",
                    inset: 0,
                    opacity: 0.05,
                    mixBlendMode: "overlay",
                    backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                    backgroundSize: "120px 120px"
                }
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/scroll-cinematic-bg.tsx",
                lineNumber: 269,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/scroll-cinematic-bg.tsx",
        lineNumber: 245,
        columnNumber: 5
    }, this);
}
_s(ScrollCinematicBackground, "NseURNiWF4ROQS/vijdgSPw+D5A=");
_c = ScrollCinematicBackground;
var _c;
__turbopack_context__.k.register(_c, "ScrollCinematicBackground");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene-lazy.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Hero3DLazy",
    ()=>Hero3DLazy
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dynamic$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/dynamic.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
;
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const Hero3DScene = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dynamic$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"])(()=>__turbopack_context__.A("[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx [client] (ecmascript, next/dynamic entry, async loader)").then((m)=>m.Hero3DScene), {
    loadableGenerated: {
        modules: [
            "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene.tsx [client] (ecmascript, next/dynamic entry)"
        ]
    },
    ssr: false,
    loading: ()=>null
});
_c = Hero3DScene;
function Hero3DLazy(param) {
    let { variant } = param;
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Hero3DLazy.useEffect": ()=>{
            const el = ref.current;
            if (!el) return;
            const observer = new IntersectionObserver({
                "Hero3DLazy.useEffect": (param)=>{
                    let [entry] = param;
                    if (entry.isIntersecting) {
                        setVisible(true);
                        observer.disconnect();
                    }
                }
            }["Hero3DLazy.useEffect"], {
                rootMargin: "200px"
            });
            observer.observe(el);
            return ({
                "Hero3DLazy.useEffect": ()=>observer.disconnect()
            })["Hero3DLazy.useEffect"];
        }
    }["Hero3DLazy.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        children: visible && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Hero3DScene, {
            variant: variant
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene-lazy.tsx",
            lineNumber: 36,
            columnNumber: 37
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene-lazy.tsx",
        lineNumber: 36,
        columnNumber: 10
    }, this);
}
_s(Hero3DLazy, "F7BtIAxVh3vOWU1Jr24RYsj9CHc=");
_c1 = Hero3DLazy;
var _c, _c1;
__turbopack_context__.k.register(_c, "Hero3DScene");
__turbopack_context__.k.register(_c1, "Hero3DLazy");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/LandingPage2/premium-fx.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PremiumFX",
    ()=>PremiumFX
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
const CARD_SELECTOR = ".lp-pillar-card, .lp-highlight-card, .lp-step-card, .feature-item, .lp-program .resource-card, .lp-testimonial-card, .review-card";
const BUTTON_SELECTOR = ".medprep-landing-v2 button";
const REVEAL_SELECTOR = ".medprep-landing-v2 .section, .medprep-landing-v2 section, .medprep-landing-v2 .lp-hero";
const STAT_SELECTOR = ".lp-stat-num, .stat-num, [data-count-target]";
function prefersReducedMotion() {
    return "object" !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
/** Cursor-follow tilt + glow position, driven by CSS custom properties (--mx/--my/--rx/--ry). */ function setupMagneticCards(reduced) {
    const cards = document.querySelectorAll(CARD_SELECTOR);
    const cleanups = [];
    cards.forEach((card)=>{
        card.classList.add("fx-magnetic-card");
        if (reduced) return;
        function onMove(e) {
            const rect = card.getBoundingClientRect();
            const px = (e.clientX - rect.left) / rect.width;
            const py = (e.clientY - rect.top) / rect.height;
            card.style.setProperty("--mx", "".concat((px * 100).toFixed(1), "%"));
            card.style.setProperty("--my", "".concat((py * 100).toFixed(1), "%"));
            card.style.setProperty("--ry", "".concat(((px - 0.5) * 10).toFixed(2), "deg"));
            card.style.setProperty("--rx", "".concat(((0.5 - py) * 8).toFixed(2), "deg"));
        }
        function onLeave() {
            card.style.setProperty("--rx", "0deg");
            card.style.setProperty("--ry", "0deg");
        }
        card.addEventListener("mousemove", onMove);
        card.addEventListener("mouseleave", onLeave);
        cleanups.push(()=>{
            card.removeEventListener("mousemove", onMove);
            card.removeEventListener("mouseleave", onLeave);
        });
    });
    return ()=>cleanups.forEach((fn)=>fn());
}
/** Buttons shift a few px toward the cursor when it's nearby, even before hover. */ function setupMagneticButtons(reduced) {
    if (reduced) return ()=>{};
    const buttons = document.querySelectorAll(BUTTON_SELECTOR);
    const RADIUS = 90;
    const STRENGTH = 0.28;
    function onMove(e) {
        buttons.forEach((btn)=>{
            const rect = btn.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = e.clientX - cx;
            const dy = e.clientY - cy;
            const dist = Math.hypot(dx, dy);
            if (dist < RADIUS) {
                const pull = 1 - dist / RADIUS;
                btn.style.transform = "translate(".concat((dx * STRENGTH * pull).toFixed(1), "px, ").concat((dy * STRENGTH * pull).toFixed(1), "px)");
            } else {
                btn.style.transform = "translate(0, 0)";
            }
        });
    }
    window.addEventListener("mousemove", onMove, {
        passive: true
    });
    function onClick(e) {
        var _ref;
        const btn = (_ref = e.currentTarget) !== null && _ref !== void 0 ? _ref : null;
        if (!btn) return;
        const ripple = document.createElement("span");
        ripple.className = "fx-ripple";
        const rect = btn.getBoundingClientRect();
        ripple.style.left = "".concat(e.clientX - rect.left, "px");
        ripple.style.top = "".concat(e.clientY - rect.top, "px");
        btn.appendChild(ripple);
        setTimeout(()=>ripple.remove(), 650);
    }
    buttons.forEach((btn)=>{
        btn.classList.add("fx-magnetic-btn");
        btn.addEventListener("click", onClick);
    });
    return ()=>{
        window.removeEventListener("mousemove", onMove);
        buttons.forEach((btn)=>btn.removeEventListener("click", onClick));
    };
}
/** Fades + slides sections and their direct children in, staggered, as they scroll into view. */ function setupScrollReveal(reduced) {
    const sections = document.querySelectorAll(REVEAL_SELECTOR);
    if (reduced) {
        sections.forEach((s)=>s.classList.add("fx-revealed"));
        return ()=>{};
    }
    sections.forEach((section)=>{
        section.classList.add("fx-reveal-section");
        const children = Array.from(section.querySelectorAll(":scope > .wrap > *, :scope > * > .lp-hero-layout > *, :scope > .lp-container > *, :scope > .lp-container > [class*='lp-grid'] > *"));
        children.slice(0, 12).forEach((child, i)=>{
            child.style.setProperty("--fx-delay", "".concat(Math.min(i * 70, 420), "ms"));
        });
    });
    const observer = new IntersectionObserver((entries)=>{
        entries.forEach((entry)=>{
            if (entry.isIntersecting) {
                entry.target.classList.add("fx-revealed");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: "0px 0px -80px 0px"
    });
    sections.forEach((s)=>observer.observe(s));
    return ()=>observer.disconnect();
}
/** Animates stat numbers counting up from 0 once scrolled into view. */ function setupCountUp(reduced) {
    const nodes = document.querySelectorAll(STAT_SELECTOR);
    if (nodes.length === 0) return ()=>{};
    function animate(el) {
        var _el_textContent;
        const raw = (_el_textContent = el.textContent) !== null && _el_textContent !== void 0 ? _el_textContent : "";
        const match = raw.match(/[\d,]+/);
        if (!match) return;
        const target = parseInt(match[0].replace(/,/g, ""), 10);
        if (Number.isNaN(target) || reduced) return;
        const prefix = raw.slice(0, match.index);
        var _match_index;
        const suffix = raw.slice(((_match_index = match.index) !== null && _match_index !== void 0 ? _match_index : 0) + match[0].length);
        const duration = 2800;
        const start = performance.now();
        function tick(now) {
            const t = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - t, 3);
            const value = Math.round(target * eased);
            el.textContent = "".concat(prefix).concat(value.toLocaleString()).concat(suffix);
            if (t < 1) requestAnimationFrame(tick);
            else el.textContent = raw;
        }
        requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver((entries)=>{
        entries.forEach((entry)=>{
            if (entry.isIntersecting) {
                animate(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.6
    });
    nodes.forEach((n)=>observer.observe(n));
    return ()=>observer.disconnect();
}
/** Adds a one-shot diagonal shine sweep class on hover for screenshots/carousel slides. */ function setupShineSweep() {
    const targets = document.querySelectorAll(".lp-program .zoomable, .lp-program .cta-preview, .qbank-slide");
    targets.forEach((el)=>el.classList.add("fx-shine"));
}
function PremiumFX() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PremiumFX.useEffect": ()=>{
            const reduced = prefersReducedMotion();
            const id = requestAnimationFrame({
                "PremiumFX.useEffect.id": ()=>{
                    const cleanups = [
                        setupMagneticCards(reduced),
                        setupMagneticButtons(reduced),
                        setupScrollReveal(reduced),
                        setupCountUp(reduced)
                    ];
                    setupShineSweep();
                    window.__fxCleanup = cleanups;
                }
            }["PremiumFX.useEffect.id"]);
            return ({
                "PremiumFX.useEffect": ()=>{
                    cancelAnimationFrame(id);
                    const cleanups = window.__fxCleanup;
                    cleanups === null || cleanups === void 0 ? void 0 : cleanups.forEach({
                        "PremiumFX.useEffect": (fn)=>fn()
                    }["PremiumFX.useEffect"]);
                }
            })["PremiumFX.useEffect"];
        }
    }["PremiumFX.useEffect"], []);
    return null;
}
_s(PremiumFX, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = PremiumFX;
var _c;
__turbopack_context__.k.register(_c, "PremiumFX");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MedPrepAILanding",
    ()=>MedPrepAILanding
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/LandingPage2/landing-v2-layout.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$chrome$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$scroll$2d$cinematic$2d$bg$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/LandingPage2/scroll-cinematic-bg.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$hero$2d$3d$2d$scene$2d$lazy$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene-lazy.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$premium$2d$fx$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/LandingPage2/premium-fx.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
// ── Design tokens (theme-aware via marketing CSS variables) ─────
const T = {
    ink: "var(--mkt-text)",
    paper: "var(--mkt-bg)",
    surface: "var(--mkt-bg-elevated)",
    teal: "var(--mkt-accent)",
    tealDeep: "var(--mkt-accent-hover)",
    gold: "var(--mkt-accent-muted)",
    slate: "var(--mkt-text-muted)",
    line: "var(--mkt-border)",
    radius: "8px"
};
// ── Logo badge (hero eyebrow only) ──────────────────────────────
const Icon = {
    layers: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        width: "20",
        height: "20",
        fill: "none",
        stroke: T.teal,
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 2L2 7l10 5 10-5-10-5z"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M2 17l10 5 10-5"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 41,
                columnNumber: 45
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M2 12l10 5 10-5"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 41,
                columnNumber: 73
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    clock: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        width: "20",
        height: "20",
        fill: "none",
        stroke: T.teal,
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "12",
                r: "10"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 8v4l3 3"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 46,
                columnNumber: 40
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
        lineNumber: 45,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    check: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        width: "20",
        height: "20",
        fill: "none",
        stroke: T.teal,
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M9 11l3 3L22 4"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 51,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 51,
                columnNumber: 34
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
        lineNumber: 50,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    monitor: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        width: "20",
        height: "20",
        fill: "none",
        stroke: T.teal,
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "2",
                y: "3",
                width: "20",
                height: "14",
                rx: "2"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M8 21h8M12 17v4"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 56,
                columnNumber: 57
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
        lineNumber: 55,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    pulse: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        width: "20",
        height: "20",
        fill: "none",
        stroke: T.teal,
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
            points: "22 12 18 12 15 21 9 3 6 12 2 12"
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
            lineNumber: 61,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
        lineNumber: 60,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    book: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        width: "20",
        height: "20",
        fill: "none",
        stroke: T.teal,
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M4 19.5A2.5 2.5 0 016.5 17H20"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 66,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 66,
                columnNumber: 48
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
        lineNumber: 65,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    brain: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        width: "20",
        height: "20",
        fill: "none",
        stroke: T.teal,
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M9.5 2A2.5 2.5 0 0112 4.5v15a2.5 2.5 0 01-4.96-.46 2.5 2.5 0 01-1.07-4.69 3 3 0 01.34-5.58 2.5 2.5 0 013.2-3.77z"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 71,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M14.5 2A2.5 2.5 0 0112 4.5v15a2.5 2.5 0 004.96-.46 2.5 2.5 0 001.07-4.69 3 3 0 00-.34-5.58 2.5 2.5 0 00-3.2-3.77z"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 72,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
        lineNumber: 70,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    chart: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        width: "20",
        height: "20",
        fill: "none",
        stroke: T.teal,
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "18",
                y1: "20",
                x2: "18",
                y2: "10"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 77,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "12",
                y1: "20",
                x2: "12",
                y2: "4"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 77,
                columnNumber: 46
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "6",
                y1: "20",
                x2: "6",
                y2: "14"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 77,
                columnNumber: 84
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "2",
                y1: "20",
                x2: "22",
                y2: "20"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 77,
                columnNumber: 121
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
        lineNumber: 76,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    shield: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        width: "20",
        height: "20",
        fill: "none",
        stroke: T.teal,
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
            lineNumber: 82,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
        lineNumber: 81,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    menu: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        width: "24",
        height: "24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "3",
                y1: "12",
                x2: "21",
                y2: "12"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 87,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "3",
                y1: "6",
                x2: "21",
                y2: "6"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 87,
                columnNumber: 45
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "3",
                y1: "18",
                x2: "21",
                y2: "18"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 87,
                columnNumber: 81
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
        lineNumber: 86,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    close: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        width: "24",
        height: "24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "18",
                y1: "6",
                x2: "6",
                y2: "18"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 92,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                x1: "6",
                y1: "6",
                x2: "18",
                y2: "18"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 92,
                columnNumber: 44
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
        lineNumber: 91,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0))
};
// ── Shared Button component ────────────────────────────────────
function Btn(param) {
    let { variant = "primary", size = "md", children, onClick, href, style, fullWidth } = param;
    _s();
    const [hovered, setHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const base = {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        borderRadius: 6,
        fontWeight: 500,
        cursor: "pointer",
        border: "none",
        transition: "background .15s ease, border-color .15s ease",
        textDecoration: "none",
        fontFamily: "inherit",
        padding: size === "lg" ? "12px 24px" : "10px 20px",
        fontSize: size === "lg" ? "1rem" : "0.9375rem",
        width: fullWidth ? "100%" : "auto"
    };
    const variants = {
        primary: {
            background: hovered ? T.tealDeep : T.teal,
            color: "#fff",
            boxShadow: "none"
        },
        gold: {
            background: hovered ? T.tealDeep : T.teal,
            color: "#fff",
            boxShadow: "none"
        },
        ghost: {
            background: "transparent",
            color: T.ink,
            border: "1px solid ".concat(hovered ? T.teal : T.line)
        },
        ghostDark: {
            background: hovered ? "var(--mkt-accent-soft)" : "transparent",
            color: "var(--mkt-text)",
            border: "1px solid var(--mkt-border)"
        }
    };
    const combined = {
        ...base,
        ...variants[variant],
        ...style
    };
    const props = {
        style: combined,
        onMouseEnter: ()=>setHovered(true),
        onMouseLeave: ()=>setHovered(false)
    };
    return href ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
        href: href,
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
        lineNumber: 150,
        columnNumber: 7
    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        onClick: onClick,
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
        lineNumber: 151,
        columnNumber: 7
    }, this);
}
_s(Btn, "V8YbV+gTZxGliGj1g0fftBlvsq4=");
_c = Btn;
function SectionKicker(param) {
    let { children, center } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "lp-kicker".concat(center ? " lp-kicker--center" : ""),
        children: children
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
        lineNumber: 156,
        columnNumber: 5
    }, this);
}
_c1 = SectionKicker;
// ── Feature item ───────────────────────────────────────────────
function FeatItem(param) {
    let { icon, title, desc, last } = param;
    _s1();
    const [hov, setHov] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        onMouseEnter: ()=>setHov(true),
        onMouseLeave: ()=>setHov(false),
        className: "feature-item",
        style: {
            padding: "26px 22px",
            background: hov ? "var(--mkt-card-hover)" : T.surface,
            borderRight: last ? "none" : "1px solid ".concat(T.line),
            display: "flex",
            flexDirection: "column",
            gap: 10,
            minWidth: 0,
            transition: "background .2s",
            cursor: "default"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    width: 40,
                    height: 40,
                    borderRadius: 8,
                    background: hov ? "var(--mkt-accent-soft)" : "var(--mkt-badge-bg)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "background .2s"
                },
                children: icon
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 186,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                children: title
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 187,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: desc
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 188,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
        lineNumber: 174,
        columnNumber: 5
    }, this);
}
_s1(FeatItem, "9/uAcqUQPQAY6db9qMgZXXwbOpM=");
_c2 = FeatItem;
// ── DATA ───────────────────────────────────────────────────────
const PLATFORM_FEATURES = [
    {
        icon: Icon.layers,
        title: "Deep Question Banks",
        desc: "Thousands of practice questions at exam-level difficulty — organised by subject and topic so you always know what to study next."
    },
    {
        icon: Icon.clock,
        title: "Every Option Explained",
        desc: "See why each answer is right or wrong. No more guessing — just clear reasoning you can apply on test day."
    },
    {
        icon: Icon.check,
        title: "Scenario-Based Learning",
        desc: "Real-world case scenarios with full option-level breakdowns that build thinking skills, not flashcard habits."
    },
    {
        icon: Icon.monitor,
        title: "Exam-Like Interface",
        desc: "Practice in an environment that mirrors high-stakes test conditions — so nothing feels unfamiliar when it counts."
    },
    {
        icon: Icon.pulse,
        title: "Performance Analytics",
        desc: "Track scores, spot weak topics, and watch your progress climb session by session."
    }
];
const HERO_PUNCHLINES = [
    "Every option explained",
    "Zero guesswork",
    "Exam-day ready"
];
const PILLAR_CARDS = [
    {
        iconPaths: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M4 19.5A2.5 2.5 0 016.5 17H20"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                    lineNumber: 210,
                    columnNumber: 18
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                    lineNumber: 210,
                    columnNumber: 59
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true),
        title: "Built for High-Stakes Exams",
        body: "Content matches real exam difficulty and format — so every practice session feels like the real thing, not a warm-up."
    },
    {
        iconPaths: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                    cx: "12",
                    cy: "12",
                    r: "10"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                    lineNumber: 215,
                    columnNumber: 18
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M12 8v4l3 3"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                    lineNumber: 215,
                    columnNumber: 50
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true),
        title: "Every Option Explained",
        body: "Each question breaks down every choice — correct and incorrect — so you build understanding, not memorisation."
    },
    {
        iconPaths: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                    lineNumber: 220,
                    columnNumber: 18
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M9 12l2 2 4-4"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                    lineNumber: 220,
                    columnNumber: 73
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true),
        title: "Reasoning Over Rote Learning",
        body: "Scenario-based questions train you to think through problems — the skill that separates top scorers from the rest."
    },
    {
        iconPaths: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                    x1: "18",
                    y1: "20",
                    x2: "18",
                    y2: "10"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                    lineNumber: 225,
                    columnNumber: 18
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                    x1: "12",
                    y1: "20",
                    x2: "12",
                    y2: "4"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                    lineNumber: 225,
                    columnNumber: 57
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                    x1: "6",
                    y1: "20",
                    x2: "6",
                    y2: "14"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                    lineNumber: 225,
                    columnNumber: 95
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                    x1: "2",
                    y1: "20",
                    x2: "22",
                    y2: "20"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                    lineNumber: 225,
                    columnNumber: 132
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true),
        title: "Analytics That Show the Gap",
        body: "Live dashboards reveal exactly where you're strong, where you're slipping, and what to tackle before exam day."
    }
];
const HIGHLIGHT_CARDS = [
    {
        kicker: "Interactive Practice",
        title: "Learn by Doing, Not Cramming",
        body: "Work through real scenarios with instant feedback — a study flow that feels like deliberate practice, not a pop quiz you're failing."
    },
    {
        kicker: "Full Transparency",
        title: "Every Option, Explained In Full",
        body: "Wrong answers aren't failures — they're untaught lessons. We break down why each choice is right or wrong so the logic sticks."
    },
    {
        kicker: "Performance, Visualised",
        title: "See Exactly Where You Stand",
        body: "Scores become a clear study plan. Dashboards show subject trends, weak spots, and improvement over time — so you always know what to tackle next."
    }
];
function HighlightCard(param) {
    let { kicker, title, body } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "lp-highlight-card",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "lp-highlight-kicker",
                children: kicker
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 252,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: title
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 253,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: body
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 254,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
        lineNumber: 251,
        columnNumber: 5
    }, this);
}
_c3 = HighlightCard;
function PlatformSection() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "platform",
        style: {
            scrollMarginTop: 80
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Container"], {
            style: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["sectionPad"],
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SectionHeader"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionKicker, {
                            children: "The Platform"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                            lineNumber: 264,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "lp-section-title lp-section-title--lg",
                            children: [
                                "Everything You Need to ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        color: T.teal
                                    },
                                    children: "Prepare With Clarity"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 266,
                                    columnNumber: 36
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                            lineNumber: 265,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "lp-section-lead",
                            children: "One platform for serious learners — question banks, explanations, and analytics in a single, focused workflow."
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                            lineNumber: 268,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                    lineNumber: 263,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "feature-strip",
                    children: PLATFORM_FEATURES.map((f, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FeatItem, {
                            icon: f.icon,
                            title: f.title,
                            desc: f.desc,
                            last: i === PLATFORM_FEATURES.length - 1
                        }, f.title, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                            lineNumber: 275,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                    lineNumber: 273,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "lp-highlight-grid",
                    children: HIGHLIGHT_CARDS.map((card)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(HighlightCard, {
                            ...card
                        }, card.title, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                            lineNumber: 281,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                    lineNumber: 279,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
            lineNumber: 262,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
        lineNumber: 261,
        columnNumber: 5
    }, this);
}
_c4 = PlatformSection;
// ── FAQ ────────────────────────────────────────────────────────
const FAQ_DATA = [
    {
        q: "What is MedPrepAI?",
        a: "MedPrepAI is an AI-powered exam preparation platform. We combine scenario-based question banks with full option-level explanations and performance analytics — so you understand the material, not just the answers."
    },
    {
        q: "What does 'Every Option Explained' mean?",
        a: "For every question, we explain not only the correct answer but each incorrect option as well. You learn why something is wrong — not just what to pick."
    },
    {
        q: "How many questions are available?",
        a: "Our question banks contain over 3,000 fully explained questions, all set at exam-level difficulty and organised by subject and topic."
    },
    {
        q: "Is a free trial available?",
        a: "Yes. You can access a curated selection of sample questions at no cost before committing to a full subscription plan."
    },
    {
        q: "What does the performance analytics feature include?",
        a: "Analytics include subject-wise breakdowns, time-per-question tracking, and improvement trends across sessions — giving you a clear, actionable picture of your progress."
    }
];
function FAQ() {
    _s2();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "faq",
        style: {
            scrollMarginTop: 80
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Container"], {
            style: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["sectionPad"],
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SectionHeader"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionKicker, {
                            children: "Frequently Asked Questions"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                            lineNumber: 304,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "lp-section-title",
                            children: [
                                "Common ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        color: T.teal
                                    },
                                    children: "Questions"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 306,
                                    columnNumber: 20
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                            lineNumber: 305,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "lp-section-lead",
                            children: "Answers to the questions learners ask most before they start preparing."
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                            lineNumber: 308,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                    lineNumber: 303,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "lp-faq",
                    children: FAQ_DATA.map((item, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "faq-item",
                            style: {
                                borderBottom: "1px solid ".concat(T.line),
                                borderTop: i === 0 ? "1px solid ".concat(T.line) : "none"
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setOpen(open === i ? -1 : i),
                                    style: {
                                        width: "100%",
                                        textAlign: "left",
                                        background: "none",
                                        border: "none",
                                        cursor: "pointer",
                                        padding: "18px 4px",
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        fontSize: "1.0625rem",
                                        fontWeight: 600,
                                        color: T.ink
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "faq-question",
                                            children: item.q
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                            lineNumber: 320,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                fontSize: "1.25rem",
                                                fontWeight: 400,
                                                color: T.slate,
                                                transition: "transform .2s",
                                                display: "inline-block",
                                                transform: open === i ? "rotate(45deg)" : "none",
                                                flexShrink: 0,
                                                marginLeft: 16
                                            },
                                            children: "+"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                            lineNumber: 321,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 315,
                                    columnNumber: 15
                                }, this),
                                open === i && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "lp-body-lg",
                                    style: {
                                        padding: "0 4px 22px",
                                        margin: 0
                                    },
                                    children: item.a
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 329,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, i, true, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                            lineNumber: 314,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                    lineNumber: 312,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
            lineNumber: 302,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
        lineNumber: 301,
        columnNumber: 5
    }, this);
}
_s2(FAQ, "kwOYwiAlGcf16u2JaFl+OYF7OQ8=");
_c5 = FAQ;
// ── Pillar Card ──────────────────────────────────────────────────
function PillarCard(param) {
    let { iconPaths, title, body } = param;
    _s3();
    const [hov, setHov] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        onMouseEnter: ()=>setHov(true),
        onMouseLeave: ()=>setHov(false),
        className: "pillar-card lp-pillar-card",
        style: {
            background: T.surface,
            border: "1px solid ".concat(hov ? T.teal : T.line),
            borderRadius: T.radius,
            padding: "1.25rem 1.125rem",
            cursor: "default",
            transition: "border-color .15s ease"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    width: 40,
                    height: 40,
                    borderRadius: 6,
                    background: hov ? "var(--mkt-accent-soft)" : "var(--mkt-stat-bg)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 14,
                    transition: "background .15s ease"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    viewBox: "0 0 24 24",
                    width: "20",
                    height: "20",
                    fill: "none",
                    stroke: hov ? T.teal : T.slate,
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: iconPaths
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                    lineNumber: 371,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 365,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: title
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 376,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: body
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 377,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
        lineNumber: 353,
        columnNumber: 5
    }, this);
}
_s3(PillarCard, "9/uAcqUQPQAY6db9qMgZXXwbOpM=");
_c6 = PillarCard;
// ── Testimonial Card ────────────────────────────────────────────
function TestimonialCard(param) {
    let { text, name, role } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "lp-testimonial-card fx-sweep",
        style: {
            background: T.surface,
            border: "1px solid ".concat(T.line),
            borderRadius: T.radius,
            padding: "1.25rem 1.125rem",
            display: "flex",
            flexDirection: "column",
            gap: 16
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                style: {
                    fontSize: "1rem",
                    color: T.ink,
                    flex: 1,
                    lineHeight: 1.6
                },
                children: text
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 404,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    borderTop: "1px solid ".concat(T.line),
                    paddingTop: 12
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            fontWeight: 600,
                            fontSize: "0.9375rem"
                        },
                        children: name
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                        lineNumber: 406,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            fontSize: "0.875rem",
                            color: T.slate,
                            marginTop: 2
                        },
                        children: role
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                        lineNumber: 407,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 405,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
        lineNumber: 393,
        columnNumber: 5
    }, this);
}
_c7 = TestimonialCard;
function MedPrepAILanding(param) {
    let { actions } = param;
    const scrollTo = (id)=>{
        var _document_getElementById;
        (_document_getElementById = document.getElementById(id)) === null || _document_getElementById === void 0 ? void 0 : _document_getElementById.scrollIntoView({
            behavior: "smooth"
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$chrome$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["LandingV2Chrome"], {
        activePage: "home",
        actions: actions,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$scroll$2d$cinematic$2d$bg$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ScrollCinematicBackground"], {
                variant: "home"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 421,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$premium$2d$fx$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["PremiumFX"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 422,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "home",
                className: "lp-hero",
                style: {
                    position: "relative"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            height: 320,
                            zIndex: 0,
                            pointerEvents: "none",
                            background: "radial-gradient(circle at 50% 30%, rgba(139,92,246,0.05), transparent 20%), radial-gradient(circle at 80% 20%, rgba(167,139,250,0.04), transparent 25%)"
                        }
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                        lineNumber: 426,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": "true",
                        style: {
                            position: "absolute",
                            top: -10,
                            right: "2%",
                            width: 320,
                            height: 320,
                            zIndex: 0,
                            opacity: 0.55,
                            pointerEvents: "none",
                            maskImage: "radial-gradient(circle at 60% 40%, black 55%, transparent 78%)",
                            WebkitMaskImage: "radial-gradient(circle at 60% 40%, black 55%, transparent 78%)"
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$hero$2d$3d$2d$scene$2d$lazy$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Hero3DLazy"], {
                            variant: "home"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                            lineNumber: 455,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                        lineNumber: 440,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lp-hero-decor lp-hero-decor--tl",
                        "aria-hidden": true
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                        lineNumber: 457,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lp-hero-decor lp-hero-decor--tr",
                        "aria-hidden": true
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                        lineNumber: 458,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Container"], {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lp-hero-layout",
                            style: {
                                position: "relative",
                                zIndex: 1
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "lp-hero-copy",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            className: "lp-hero-title",
                                            children: [
                                                "Stop Guessing.",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                                    lineNumber: 463,
                                                    columnNumber: 31
                                                }, this),
                                                "Start Understanding."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                            lineNumber: 462,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "lp-hero-subtitle",
                                            children: [
                                                "3,000+ questions with a full explanation for ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                    style: {
                                                        color: T.ink,
                                                        fontWeight: 600
                                                    },
                                                    children: "every single option"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                                    lineNumber: 466,
                                                    columnNumber: 62
                                                }, this),
                                                " — so you learn deeply, score higher, and walk in confident."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                            lineNumber: 465,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "lp-hero-punchlines",
                                            children: HERO_PUNCHLINES.map((line)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "lp-hero-punchline",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "lp-hero-punchline-dot",
                                                            "aria-hidden": true
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                                            lineNumber: 471,
                                                            columnNumber: 21
                                                        }, this),
                                                        line
                                                    ]
                                                }, line, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                                    lineNumber: 470,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                            lineNumber: 468,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "cta-buttons lp-hero-cta",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Btn, {
                                                    variant: "primary",
                                                    size: "lg",
                                                    onClick: actions.onStartTrial,
                                                    children: "Dashboard"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                                    lineNumber: 477,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Btn, {
                                                    variant: "ghost",
                                                    size: "lg",
                                                    onClick: ()=>scrollTo("how-it-works"),
                                                    children: "See How It Works"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                                    lineNumber: 480,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                            lineNumber: 476,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 461,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "lp-hero-stats hero-stats",
                                    children: [
                                        {
                                            num: "3,000+",
                                            label: "Exam-Level Questions"
                                        },
                                        {
                                            num: "100%",
                                            label: "Options Explained"
                                        },
                                        {
                                            num: "Real",
                                            label: "Exam Interface"
                                        },
                                        {
                                            num: "Live",
                                            label: "Progress Tracking"
                                        }
                                    ].map((param, i)=>{
                                        let { num, label } = param;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "hero-stat",
                                            style: {
                                                flex: 1,
                                                padding: "20px 16px",
                                                background: T.surface,
                                                borderRight: i < 3 ? "1px solid ".concat(T.line) : "none",
                                                textAlign: "center"
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "lp-stat-num",
                                                    children: num
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                                    lineNumber: 504,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "lp-stat-label",
                                                    children: label
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                                    lineNumber: 505,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, label, true, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                            lineNumber: 493,
                                            columnNumber: 17
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 486,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                            lineNumber: 460,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                        lineNumber: 459,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 424,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    borderTop: "1px solid ".concat(T.line),
                    borderBottom: "1px solid ".concat(T.line),
                    padding: "44px 0"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Container"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lp-mission",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    fontFamily: "monospace",
                                    fontSize: "0.8rem",
                                    fontWeight: 700,
                                    color: T.teal,
                                    letterSpacing: "0.06em",
                                    display: "block",
                                    marginBottom: 16
                                },
                                children: "OUR MISSION"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                lineNumber: 517,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Confidence comes from understanding — not from cramming the night before."
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                lineNumber: 520,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                        lineNumber: 516,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                    lineNumber: 515,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 514,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "why-us",
                style: {
                    background: T.surface,
                    scrollMarginTop: 80
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Container"], {
                    style: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["sectionPad"],
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SectionHeader"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionKicker, {
                                    children: "Our Distinction"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 529,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "lp-section-title lp-section-title--lg",
                                    children: [
                                        "What Sets ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                color: T.teal
                                            },
                                            children: "MedPrepAI"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                            lineNumber: 531,
                                            columnNumber: 25
                                        }, this),
                                        " Apart"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 530,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "lp-section-lead",
                                    children: "Four reasons learners switch — and stay."
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 533,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                            lineNumber: 528,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lp-pillar-grid",
                            children: PILLAR_CARDS.map((param)=>{
                                let { iconPaths, title, body } = param;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PillarCard, {
                                    iconPaths: iconPaths,
                                    title: title,
                                    body: body
                                }, title, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 538,
                                    columnNumber: 15
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                            lineNumber: 536,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lp-callout-band",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionKicker, {
                                    children: "Collaborative By Design"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 543,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "lp-block-title",
                                    children: [
                                        "Instructors and Learners, ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                color: T.teal
                                            },
                                            children: "On the Same Page"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                            lineNumber: 545,
                                            columnNumber: 41
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 544,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "lp-body-lg",
                                    style: {
                                        margin: 0
                                    },
                                    children: "One shared view of progress — so coaching is grounded in data, not guesswork."
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 547,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                            lineNumber: 542,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                    lineNumber: 527,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 526,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PlatformSection, {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 555,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "how-it-works",
                style: {
                    background: T.surface,
                    scrollMarginTop: 80
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Container"], {
                    style: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["sectionPad"],
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SectionHeader"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionKicker, {
                                    children: "Preparation Workflow"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 561,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "lp-section-title",
                                    children: [
                                        "How ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                color: T.teal
                                            },
                                            children: "MedPrepAI"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                            lineNumber: 563,
                                            columnNumber: 19
                                        }, this),
                                        " Works"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 562,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "lp-section-lead",
                                    children: "Four steps from sign-up to exam-day confidence."
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 565,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                            lineNumber: 560,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lp-grid-4",
                            children: [
                                {
                                    n: "01",
                                    title: "Create Your Account",
                                    body: "Register and set up your study profile in under a minute."
                                },
                                {
                                    n: "02",
                                    title: "Practice Questions",
                                    body: "Work through scenario-based questions with every option explained at real exam difficulty."
                                },
                                {
                                    n: "03",
                                    title: "Review Explanations",
                                    body: "Study the reasoning behind every correct and incorrect answer until the logic sticks."
                                },
                                {
                                    n: "04",
                                    title: "Track Your Progress",
                                    body: "Use live dashboards to find weak spots, measure improvement, and focus where it matters."
                                }
                            ].map((param)=>{
                                let { n, title, body } = param;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "lp-step-card",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "lp-step-num",
                                            children: n
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                            lineNumber: 577,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            children: title
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                            lineNumber: 578,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            children: body
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                            lineNumber: 579,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, n, true, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 576,
                                    columnNumber: 15
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                            lineNumber: 569,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                    lineNumber: 559,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 558,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Container"], {
                    style: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["sectionPad"],
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SectionHeader"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionKicker, {
                                    children: "Testimonials"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 590,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "lp-section-title",
                                    children: "Trusted by Serious Learners"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 591,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "lp-section-lead",
                                    children: "Real results from people who stopped guessing and started understanding."
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 592,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                            lineNumber: 589,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lp-grid-3",
                            children: [
                                {
                                    text: "The every-option-explained approach changed how I study. I finally understand why wrong answers are wrong — not just which bubble to fill.",
                                    name: "Ayesha K.",
                                    role: "Exam Candidate"
                                },
                                {
                                    text: "The question bank feels exactly like the real test. My confidence shot up after just a few weeks of daily practice.",
                                    name: "Hassan R.",
                                    role: "Advanced Learner"
                                },
                                {
                                    text: "Analytics showed me my weakest subjects in the first week. I focused there and saw a measurable score jump within a month.",
                                    name: "Fatima N.",
                                    role: "Dedicated Prep Student"
                                }
                            ].map((param)=>{
                                let { text, name, role } = param;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TestimonialCard, {
                                    text: text,
                                    name: name,
                                    role: role
                                }, name, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 600,
                                    columnNumber: 15
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                            lineNumber: 594,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                    lineNumber: 588,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 587,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                id: "pricing",
                style: {
                    background: T.surface,
                    textAlign: "center",
                    scrollMarginTop: 80
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Container"], {
                    style: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["sectionPad"],
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$layout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SectionHeader"], {
                            align: "center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionKicker, {
                                    center: true,
                                    children: "Ready when you are"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 610,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "lp-section-title",
                                    children: "Your Next Score Starts Here"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 611,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "lp-section-lead",
                                    children: "Join thousands of learners who prep with clarity — not chaos."
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 612,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                            lineNumber: 609,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "cta-buttons",
                            style: {
                                display: "flex",
                                gap: 14,
                                justifyContent: "center",
                                flexWrap: "wrap"
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Btn, {
                                    variant: "primary",
                                    size: "lg",
                                    onClick: actions.onStartTrial,
                                    children: actions.isAuthenticated ? "Open question bank" : "Start Free Today"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 615,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Btn, {
                                    variant: "ghost",
                                    size: "lg",
                                    onClick: ()=>scrollTo("platform"),
                                    children: "Explore the Platform"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                                    lineNumber: 618,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                            lineNumber: 614,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                    lineNumber: 608,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 607,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FAQ, {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
                lineNumber: 626,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx",
        lineNumber: 420,
        columnNumber: 5
    }, this);
}
_c8 = MedPrepAILanding;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8;
__turbopack_context__.k.register(_c, "Btn");
__turbopack_context__.k.register(_c1, "SectionKicker");
__turbopack_context__.k.register(_c2, "FeatItem");
__turbopack_context__.k.register(_c3, "HighlightCard");
__turbopack_context__.k.register(_c4, "PlatformSection");
__turbopack_context__.k.register(_c5, "FAQ");
__turbopack_context__.k.register(_c6, "PillarCard");
__turbopack_context__.k.register(_c7, "TestimonialCard");
__turbopack_context__.k.register(_c8, "MedPrepAILanding");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/LandingPage2/landing-v2-lightbox-close.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LandingLightboxClose",
    ()=>LandingLightboxClose
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
"use client";
;
function LandingLightboxClose(param) {
    let { onClick } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        className: "landing-v2-lightbox-close",
        onClick: onClick,
        "aria-label": "Close preview",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            viewBox: "0 0 24 24",
            width: 20,
            height: 20,
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": true,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M18 6L6 18M6 6l12 12"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-lightbox-close.tsx",
                lineNumber: 22,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-lightbox-close.tsx",
            lineNumber: 11,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-lightbox-close.tsx",
        lineNumber: 5,
        columnNumber: 5
    }, this);
}
_c = LandingLightboxClose;
var _c;
__turbopack_context__.k.register(_c, "LandingLightboxClose");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/LandingPage2/landing-v2-image-lightbox.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LandingImageLightbox",
    ()=>LandingImageLightbox
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/dialog.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$lightbox$2d$close$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/LandingPage2/landing-v2-lightbox-close.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function LightboxArrow(param) {
    let { direction, onClick, label } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        className: "landing-v2-lightbox-arrow landing-v2-lightbox-arrow--".concat(direction),
        onClick: onClick,
        "aria-label": label,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
            viewBox: "0 0 24 24",
            width: 22,
            height: 22,
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": true,
            children: direction === "prev" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M15 18l-6-6 6-6"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-image-lightbox.tsx",
                lineNumber: 26,
                columnNumber: 33
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M9 18l6-6-6-6"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-image-lightbox.tsx",
                lineNumber: 26,
                columnNumber: 64
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-image-lightbox.tsx",
            lineNumber: 25,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-image-lightbox.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
_c = LightboxArrow;
function LandingImageLightbox(param) {
    let { open, onOpenChange, images, index, onIndexChange } = param;
    _s();
    const len = images.length;
    const safeIndex = len > 0 ? (index % len + len) % len : 0;
    const current = images[safeIndex];
    const hasNav = len > 1 && onIndexChange;
    const go = (dir)=>{
        if (!onIndexChange || len <= 1) return;
        onIndexChange((safeIndex + dir + len) % len);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LandingImageLightbox.useEffect": ()=>{
            if (!open || !onIndexChange || len <= 1) return;
            const onKey = {
                "LandingImageLightbox.useEffect.onKey": (e)=>{
                    if (e.key === "ArrowLeft") onIndexChange((safeIndex - 1 + len) % len);
                    if (e.key === "ArrowRight") onIndexChange((safeIndex + 1) % len);
                }
            }["LandingImageLightbox.useEffect.onKey"];
            window.addEventListener("keydown", onKey);
            return ({
                "LandingImageLightbox.useEffect": ()=>window.removeEventListener("keydown", onKey)
            })["LandingImageLightbox.useEffect"];
        }
    }["LandingImageLightbox.useEffect"], [
        open,
        onIndexChange,
        safeIndex,
        len
    ]);
    if (!current) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Dialog"], {
        open: open,
        onOpenChange: onOpenChange,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DialogContent"], {
            className: "landing-v2-gallery-dialog border-0 bg-transparent p-0 shadow-none".concat(hasNav ? " landing-v2-gallery-dialog--nav" : ""),
            showCloseButton: false,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$lightbox$2d$close$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["LandingLightboxClose"], {
                    onClick: ()=>onOpenChange(false)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-image-lightbox.tsx",
                    lineNumber: 75,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "landing-v2-lightbox-shell".concat(hasNav ? " has-nav" : ""),
                    children: [
                        hasNav && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LightboxArrow, {
                            direction: "prev",
                            onClick: ()=>go(-1),
                            label: "Previous image"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-image-lightbox.tsx",
                            lineNumber: 77,
                            columnNumber: 22
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "landing-v2-lightbox-main",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "landing-v2-lightbox-scroll",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: current.src,
                                        alt: current.alt
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-image-lightbox.tsx",
                                        lineNumber: 80,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-image-lightbox.tsx",
                                    lineNumber: 79,
                                    columnNumber: 13
                                }, this),
                                hasNav && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "landing-v2-lightbox-counter",
                                    "aria-live": "polite",
                                    children: [
                                        safeIndex + 1,
                                        " / ",
                                        len
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-image-lightbox.tsx",
                                    lineNumber: 83,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-image-lightbox.tsx",
                            lineNumber: 78,
                            columnNumber: 11
                        }, this),
                        hasNav && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LightboxArrow, {
                            direction: "next",
                            onClick: ()=>go(1),
                            label: "Next image"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-image-lightbox.tsx",
                            lineNumber: 88,
                            columnNumber: 22
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-image-lightbox.tsx",
                    lineNumber: 76,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-image-lightbox.tsx",
            lineNumber: 69,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-image-lightbox.tsx",
        lineNumber: 68,
        columnNumber: 5
    }, this);
}
_s(LandingImageLightbox, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c1 = LandingImageLightbox;
var _c, _c1;
__turbopack_context__.k.register(_c, "LightboxArrow");
__turbopack_context__.k.register(_c1, "LandingImageLightbox");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DemoModal",
    ()=>DemoModal,
    "FeatureStrip",
    ()=>FeatureStrip,
    "ProgramBtn",
    ()=>ProgramBtn,
    "ProgramFAQ",
    ()=>ProgramFAQ,
    "ProgramHowItWorks",
    ()=>ProgramHowItWorks,
    "ProgramIcon",
    ()=>ProgramIcon,
    "ProgramTestimonials",
    ()=>ProgramTestimonials,
    "QBankCarousel",
    ()=>QBankCarousel,
    "ResourceGrid",
    ()=>ResourceGrid,
    "StatsBar",
    ()=>StatsBar,
    "ZoomableImage",
    ()=>ZoomableImage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$image$2d$lightbox$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/LandingPage2/landing-v2-image-lightbox.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature();
"use client";
;
;
function ProgramIcon(param) {
    let { name, size = 18 } = param;
    const stroke = {
        width: size,
        height: size,
        fill: "none",
        stroke: "var(--mkt-accent)",
        strokeWidth: 2.4,
        strokeLinecap: "round",
        strokeLinejoin: "round"
    };
    switch(name){
        case "check":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 24 24",
                ...stroke,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M20 6L9 17l-5-5"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                    lineNumber: 20,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                lineNumber: 19,
                columnNumber: 9
            }, this);
        case "star":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 24 24",
                width: size,
                height: size,
                fill: "var(--mkt-accent-muted)",
                stroke: "none",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                    lineNumber: 26,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                lineNumber: 25,
                columnNumber: 9
            }, this);
        case "left":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 24 24",
                width: size + 2,
                height: size + 2,
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M15 18l-6-6 6-6"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                    lineNumber: 32,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                lineNumber: 31,
                columnNumber: 9
            }, this);
        case "right":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 24 24",
                width: size + 2,
                height: size + 2,
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M9 18l6-6-6-6"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                    lineNumber: 38,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                lineNumber: 37,
                columnNumber: 9
            }, this);
        case "close":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 24 24",
                width: size,
                height: size,
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M18 6L6 18M6 6l12 12"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                    lineNumber: 44,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                lineNumber: 43,
                columnNumber: 9
            }, this);
        case "zoom":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 24 24",
                width: size,
                height: size,
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "11",
                        cy: "11",
                        r: "7"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                        lineNumber: 50,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M21 21l-4.3-4.3M11 8v6M8 11h6"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                        lineNumber: 51,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                lineNumber: 49,
                columnNumber: 9
            }, this);
        case "quote":
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 24 24",
                width: size + 4,
                height: size + 4,
                fill: "var(--mkt-border)",
                stroke: "none",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M9.5 7C6.5 8.2 5 10.4 5 13.2c0 2.4 1.6 4 3.6 4 1.7 0 3-1.3 3-3s-1.2-2.8-2.7-2.8c-.2 0-.4 0-.6.1.3-1.6 1.7-3 3.4-3.6L9.5 7zm9 0c-3 1.2-4.5 3.4-4.5 6.2 0 2.4 1.6 4 3.6 4 1.7 0 3-1.3 3-3s-1.2-2.8-2.7-2.8c-.2 0-.4 0-.6.1.3-1.6 1.7-3 3.4-3.6L18.5 7z"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                    lineNumber: 57,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                lineNumber: 56,
                columnNumber: 9
            }, this);
        default:
            return null;
    }
}
_c = ProgramIcon;
function ProgramBtn(param) {
    let { variant = "primary", size = "md", children, onClick, fullWidth } = param;
    _s();
    const [hovered, setHovered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const isPrimary = variant === "primary";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: onClick,
        onMouseEnter: ()=>setHovered(true),
        onMouseLeave: ()=>setHovered(false),
        style: {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            borderRadius: 8,
            fontWeight: 600,
            cursor: "pointer",
            border: isPrimary ? "none" : "1px solid ".concat(hovered ? "var(--mkt-accent)" : "var(--mkt-border)"),
            background: isPrimary ? hovered ? "var(--mkt-accent-hover)" : "var(--mkt-accent)" : hovered ? "var(--mkt-bg-elevated)" : "transparent",
            color: isPrimary ? "#fff" : "var(--mkt-text)",
            padding: size === "lg" ? "14px 28px" : "11px 22px",
            fontSize: size === "lg" ? "0.98rem" : "0.92rem",
            fontFamily: "inherit",
            width: fullWidth ? "100%" : "auto",
            transition: "all .18s ease"
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
        lineNumber: 81,
        columnNumber: 5
    }, this);
}
_s(ProgramBtn, "V8YbV+gTZxGliGj1g0fftBlvsq4=");
_c1 = ProgramBtn;
function ZoomableImage(param) {
    let { src, alt } = param;
    _s1();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "zoomable",
                onClick: ()=>setOpen(true),
                role: "button",
                tabIndex: 0,
                onKeyDown: (e)=>{
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setOpen(true);
                    }
                },
                "aria-label": "Enlarge image: ".concat(alt),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: src,
                        alt: alt
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                        lineNumber: 133,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "zoom-hint",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProgramIcon, {
                            name: "zoom",
                            size: 16
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 135,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                        lineNumber: 134,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                lineNumber: 120,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$image$2d$lightbox$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["LandingImageLightbox"], {
                open: open,
                onOpenChange: setOpen,
                images: [
                    {
                        src,
                        alt
                    }
                ],
                index: 0
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                lineNumber: 138,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_s1(ZoomableImage, "xG1TONbKtDWtdOTrXaTAsNhPg/Q=");
_c2 = ZoomableImage;
function QBankCarousel(param) {
    let { images } = param;
    _s2();
    const [index, setIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [lightboxOpen, setLightboxOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [lightboxIndex, setLightboxIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const paused = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const len = images.length;
    const go = (dir)=>setIndex((i)=>(i + dir + len) % len);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "QBankCarousel.useEffect": ()=>{
            if (len <= 1) return;
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
            const id = setInterval({
                "QBankCarousel.useEffect.id": ()=>{
                    if (!paused.current && !lightboxOpen) setIndex({
                        "QBankCarousel.useEffect.id": (i)=>(i + 1) % len
                    }["QBankCarousel.useEffect.id"]);
                }
            }["QBankCarousel.useEffect.id"], 3800);
            return ({
                "QBankCarousel.useEffect": ()=>clearInterval(id)
            })["QBankCarousel.useEffect"];
        }
    }["QBankCarousel.useEffect"], [
        len,
        lightboxOpen
    ]);
    const openLightbox = (i)=>{
        setLightboxIndex(i);
        setIndex(i);
        setLightboxOpen(true);
    };
    const relPosition = (i)=>{
        let offset = i - index;
        if (offset > len / 2) offset -= len;
        if (offset < -len / 2) offset += len;
        return offset;
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "qbank-carousel",
                onMouseEnter: ()=>paused.current = true,
                onMouseLeave: ()=>paused.current = false,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "qbank-arrow left",
                        onClick: ()=>go(-1),
                        "aria-label": "Previous screenshot",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProgramIcon, {
                            name: "left"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 183,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                        lineNumber: 182,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "qbank-stage",
                        children: images.map((img, i)=>{
                            const rel = relPosition(i);
                            let cls = "qbank-slide is-hidden";
                            if (rel === 0) cls = "qbank-slide is-center";
                            else if (rel === -1) cls = "qbank-slide is-prev";
                            else if (rel === 1) cls = "qbank-slide is-next";
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: cls,
                                onClick: ()=>rel === 0 ? openLightbox(i) : setIndex(i),
                                onDoubleClick: ()=>openLightbox(i),
                                role: "button",
                                tabIndex: 0,
                                onKeyDown: (e)=>{
                                    if (e.key === "Enter" || e.key === " ") {
                                        e.preventDefault();
                                        openLightbox(i);
                                    }
                                },
                                "aria-label": rel === 0 ? "Enlarge: ".concat(img.alt) : "Show screenshot: ".concat(img.alt),
                                children: rel === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "zoomable zoomable--inline",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: img.src,
                                            alt: img.alt
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                            lineNumber: 211,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "zoom-hint",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProgramIcon, {
                                                name: "zoom",
                                                size: 16
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                                lineNumber: 213,
                                                columnNumber: 23
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                            lineNumber: 212,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                    lineNumber: 210,
                                    columnNumber: 19
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: img.src,
                                    alt: img.alt
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                    lineNumber: 217,
                                    columnNumber: 19
                                }, this)
                            }, img.src, false, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                lineNumber: 194,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                        lineNumber: 185,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "qbank-arrow right",
                        onClick: ()=>go(1),
                        "aria-label": "Next screenshot",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProgramIcon, {
                            name: "right"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 224,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                        lineNumber: 223,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                lineNumber: 181,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "qbank-dots",
                children: images.map((img, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        className: "qbank-dot ".concat(i === index ? "active" : ""),
                        onClick: ()=>setIndex(i),
                        "aria-label": "Go to screenshot ".concat(i + 1)
                    }, img.src, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                        lineNumber: 229,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                lineNumber: 227,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$image$2d$lightbox$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["LandingImageLightbox"], {
                open: lightboxOpen,
                onOpenChange: setLightboxOpen,
                images: images,
                index: lightboxIndex,
                onIndexChange: (i)=>{
                    setLightboxIndex(i);
                    setIndex(i);
                }
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                lineNumber: 238,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
        lineNumber: 180,
        columnNumber: 5
    }, this);
}
_s2(QBankCarousel, "ciTsmgRBQx3irlktYMvM3YX0Twk=");
_c3 = QBankCarousel;
function StatsBar(param) {
    let { stats } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "stats-bar",
        children: stats.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "stat-item",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "stat-num",
                        children: s.num
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                        lineNumber: 257,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "stat-label",
                        children: s.label
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                        lineNumber: 258,
                        columnNumber: 11
                    }, this)
                ]
            }, s.label, true, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                lineNumber: 256,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
        lineNumber: 254,
        columnNumber: 5
    }, this);
}
_c4 = StatsBar;
function ResourceGrid(param) {
    let { items } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "resource-grid",
        children: items.map((it)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "resource-card",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "shot",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ZoomableImage, {
                            src: it.img,
                            alt: it.alt
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 271,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                        lineNumber: 270,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "resource-card-body",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: it.title
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                lineNumber: 274,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: it.desc
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                lineNumber: 275,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                        lineNumber: 273,
                        columnNumber: 11
                    }, this)
                ]
            }, it.title, true, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                lineNumber: 269,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
        lineNumber: 267,
        columnNumber: 5
    }, this);
}
_c5 = ResourceGrid;
function FeatureStrip(param) {
    let { items } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "strip",
        children: items.map((it)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fx-sweep",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "card-icon",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProgramIcon, {
                            name: "check"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 289,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                        lineNumber: 288,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            fontSize: "0.85rem",
                            fontWeight: 600
                        },
                        children: it.title
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                        lineNumber: 291,
                        columnNumber: 11
                    }, this)
                ]
            }, it.title, true, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                lineNumber: 287,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
        lineNumber: 285,
        columnNumber: 5
    }, this);
}
_c6 = FeatureStrip;
function ProgramHowItWorks() {
    const steps = [
        {
            title: "Create your account",
            desc: "Pick FCPS-1 or JCAT (MDMS) and set up your profile."
        },
        {
            title: "Practice questions",
            desc: "Work through scenario MCQs at exam difficulty."
        },
        {
            title: "Read explanations",
            desc: "Review why each option is right or wrong."
        },
        {
            title: "Track progress",
            desc: "Use dashboards to spot weak areas and trends."
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "section",
        id: "how-it-works",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "wrap",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "section-head",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "eyebrow center",
                            children: "Getting Started"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 309,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: "How it works"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 310,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "From sign-up to exam day."
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 311,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                    lineNumber: 308,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "steps",
                    children: steps.map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "fx-sweep",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "step-num",
                                    children: i + 1
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                    lineNumber: 316,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    style: {
                                        fontSize: "1rem",
                                        marginBottom: 6
                                    },
                                    children: s.title
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                    lineNumber: 317,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    style: {
                                        color: "var(--mkt-text-muted)",
                                        fontSize: "0.88rem",
                                        lineHeight: 1.6
                                    },
                                    children: s.desc
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                    lineNumber: 318,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, s.title, true, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 315,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                    lineNumber: 313,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
            lineNumber: 307,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
        lineNumber: 306,
        columnNumber: 5
    }, this);
}
_c7 = ProgramHowItWorks;
const TESTI_PAGE_SIZE = 3;
function ProgramTestimonials(param) {
    let { items, heading } = param;
    _s3();
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const pageCount = Math.ceil(items.length / TESTI_PAGE_SIZE);
    const visible = items.slice(page * TESTI_PAGE_SIZE, page * TESTI_PAGE_SIZE + TESTI_PAGE_SIZE);
    const go = (dir)=>setPage((p)=>(p + dir + pageCount) % pageCount);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "section section-surface",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "wrap",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "section-head",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "eyebrow center",
                            children: "From Candidates"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 345,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: heading
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 346,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "stars",
                            style: {
                                justifyContent: "center",
                                marginTop: 8
                            },
                            children: [
                                Array.from({
                                    length: 5
                                }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProgramIcon, {
                                        name: "star"
                                    }, i, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                        lineNumber: 349,
                                        columnNumber: 15
                                    }, this)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        color: "var(--mkt-text-muted)",
                                        fontSize: "0.85rem",
                                        marginLeft: 6
                                    },
                                    children: [
                                        "(",
                                        items.length,
                                        "+ reviews)"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                    lineNumber: 351,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 347,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                    lineNumber: 344,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "testi-carousel",
                    children: [
                        pageCount > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "testi-arrow",
                            onClick: ()=>go(-1),
                            "aria-label": "Previous reviews",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProgramIcon, {
                                name: "left"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                lineNumber: 359,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 358,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "testi-track",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "testi-page",
                                children: visible.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "review-card",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProgramIcon, {
                                                name: "quote"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                                lineNumber: 366,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "review-quote",
                                                children: r.text
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                                lineNumber: 367,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "review-foot",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "review-name",
                                                                children: r.name
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                                                lineNumber: 370,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "review-role",
                                                                children: [
                                                                    r.city,
                                                                    ", Pakistan"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                                                lineNumber: 371,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                                        lineNumber: 369,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "stars",
                                                        children: Array.from({
                                                            length: 5
                                                        }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProgramIcon, {
                                                                name: "star",
                                                                size: 14
                                                            }, i, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                                                lineNumber: 375,
                                                                columnNumber: 25
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                                        lineNumber: 373,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                                lineNumber: 368,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, r.name, true, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                        lineNumber: 365,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                lineNumber: 363,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 362,
                            columnNumber: 11
                        }, this),
                        pageCount > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "testi-arrow",
                            onClick: ()=>go(1),
                            "aria-label": "Next reviews",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProgramIcon, {
                                name: "right"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                lineNumber: 385,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 384,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                    lineNumber: 356,
                    columnNumber: 9
                }, this),
                pageCount > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "testi-dots",
                    children: Array.from({
                        length: pageCount
                    }).map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "testi-dot ".concat(i === page ? "active" : ""),
                            onClick: ()=>setPage(i),
                            "aria-label": "Go to review page ".concat(i + 1)
                        }, i, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 392,
                            columnNumber: 15
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                    lineNumber: 390,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
            lineNumber: 343,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
        lineNumber: 342,
        columnNumber: 5
    }, this);
}
_s3(ProgramTestimonials, "54dVtaqv/8WouJ+rx2t67oLHEmc=");
_c8 = ProgramTestimonials;
function ProgramFAQ(param) {
    let { items, eyebrow } = param;
    _s4();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "section",
        id: "faq",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "wrap",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "section-head",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "eyebrow center",
                            children: eyebrow
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 413,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: "Common questions"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 414,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                    lineNumber: 412,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        maxWidth: 760,
                        margin: "0 auto"
                    },
                    children: items.map((item, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "faq-item",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "faq-q",
                                    onClick: ()=>setOpen(open === i ? -1 : i),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: item.q
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                            lineNumber: 420,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "faq-chevron ".concat(open === i ? "open" : ""),
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProgramIcon, {
                                                name: "right",
                                                size: 16
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                                lineNumber: 422,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                            lineNumber: 421,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                    lineNumber: 419,
                                    columnNumber: 15
                                }, this),
                                open === i && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "faq-a",
                                    children: item.a
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                    lineNumber: 425,
                                    columnNumber: 30
                                }, this)
                            ]
                        }, item.q, true, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 418,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                    lineNumber: 416,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
            lineNumber: 411,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
        lineNumber: 410,
        columnNumber: 5
    }, this);
}
_s4(ProgramFAQ, "kwOYwiAlGcf16u2JaFl+OYF7OQ8=");
_c9 = ProgramFAQ;
function DemoModal(param) {
    let { badge, onClose, onSubmit } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "modal-overlay",
        onClick: onClose,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "modal-card",
            onClick: (e)=>e.stopPropagation(),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    className: "modal-close",
                    onClick: onClose,
                    "aria-label": "Close",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProgramIcon, {
                        name: "close"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                        lineNumber: 439,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                    lineNumber: 438,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "modal-brand",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "brand-mark"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 442,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                fontFamily: "Georgia, serif",
                                fontWeight: 600
                            },
                            children: "MedPrepAI"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 443,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                    lineNumber: 441,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                    className: "modal-title",
                    children: [
                        "Complete the form to explore MedPrepAI's ",
                        badge,
                        " demo"
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                    lineNumber: 445,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "field-row",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "field",
                            children: [
                                "First Name ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "required",
                                    children: "*"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                    lineNumber: 448,
                                    columnNumber: 24
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {}, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                    lineNumber: 449,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 447,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "field",
                            children: [
                                "Last Name ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "required",
                                    children: "*"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                    lineNumber: 452,
                                    columnNumber: 23
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {}, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                    lineNumber: 453,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 451,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                    lineNumber: 446,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "field-row",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "field",
                            children: [
                                "Email ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "required",
                                    children: "*"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                    lineNumber: 458,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "email"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                    lineNumber: 459,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 457,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "field",
                            children: [
                                "Graduating Year ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "required",
                                    children: "*"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                    lineNumber: 462,
                                    columnNumber: 29
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                    defaultValue: "",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "",
                                            disabled: true,
                                            children: "Please select..."
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                            lineNumber: 464,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            children: "2026"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                            lineNumber: 467,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            children: "2027"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                            lineNumber: 468,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            children: "2028"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                            lineNumber: 469,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            children: "2029"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                            lineNumber: 470,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            children: "Already Graduated"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                            lineNumber: 471,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                    lineNumber: 463,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 461,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                    lineNumber: 456,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                    className: "field",
                    style: {
                        marginBottom: 22,
                        display: "block"
                    },
                    children: [
                        "Country",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                            defaultValue: "",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    value: "",
                                    disabled: true,
                                    children: "Please select..."
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                    lineNumber: 478,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    children: "Pakistan"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                    lineNumber: 481,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                    children: "Other"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                                    lineNumber: 482,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                            lineNumber: 477,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                    lineNumber: 475,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProgramBtn, {
                    size: "lg",
                    onClick: ()=>{
                        onSubmit === null || onSubmit === void 0 ? void 0 : onSubmit();
                        onClose();
                    },
                    children: "Submit"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
                    lineNumber: 485,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
            lineNumber: 437,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx",
        lineNumber: 436,
        columnNumber: 5
    }, this);
}
_c10 = DemoModal;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10;
__turbopack_context__.k.register(_c, "ProgramIcon");
__turbopack_context__.k.register(_c1, "ProgramBtn");
__turbopack_context__.k.register(_c2, "ZoomableImage");
__turbopack_context__.k.register(_c3, "QBankCarousel");
__turbopack_context__.k.register(_c4, "StatsBar");
__turbopack_context__.k.register(_c5, "ResourceGrid");
__turbopack_context__.k.register(_c6, "FeatureStrip");
__turbopack_context__.k.register(_c7, "ProgramHowItWorks");
__turbopack_context__.k.register(_c8, "ProgramTestimonials");
__turbopack_context__.k.register(_c9, "ProgramFAQ");
__turbopack_context__.k.register(_c10, "DemoModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/LandingPage2/landing-v2-data.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PROGRAMS",
    ()=>PROGRAMS,
    "PROGRAM_FAQS",
    ()=>PROGRAM_FAQS,
    "PROGRAM_QBANK_CAROUSEL",
    ()=>PROGRAM_QBANK_CAROUSEL,
    "PROGRAM_RESOURCE_IMAGES_BY_INDEX",
    ()=>PROGRAM_RESOURCE_IMAGES_BY_INDEX,
    "PROGRAM_SHARED_IMAGE_BASE",
    ()=>PROGRAM_SHARED_IMAGE_BASE,
    "PROGRAM_TESTIMONIALS",
    ()=>PROGRAM_TESTIMONIALS,
    "programImageBase",
    ()=>programImageBase
]);
const PROGRAMS = {
    fcps: {
        slug: "fcps",
        badge: "FCPS-1",
        heroSubtitle: "Thousands of postgraduate candidates rely on our platform for focused, high-yield FCPS-1 preparation. We combine a rigorous question bank with in-depth explanations to develop lasting clinical knowledge and exam confidence.",
        stats: [
            {
                num: "3,000+",
                label: "Questions at Exam-Level Difficulty"
            },
            {
                num: "100%",
                label: "Options Explained for Every MCQ"
            },
            {
                num: "Scenario",
                label: "Based QBank with Full Explanations"
            },
            {
                num: "Live",
                label: "Analytics to Track Your Performance"
            }
        ],
        cards: [
            {
                title: "3,000+ Options Explained",
                desc: "Every MCQ option explained at real FCPS-1 exam difficulty, covering the complete syllabus."
            },
            {
                title: "Every Option Explained",
                desc: "Understand precisely why each answer is correct or incorrect, not merely which option to select."
            },
            {
                title: "Scenario-Based QBank",
                desc: "Clinical case scenarios with complete option-level explanations, mirroring FCPS-1 exam format."
            },
            {
                title: "Exam-Like Interface",
                desc: "Practice within an interface that replicates the actual FCPS-1 examination environment."
            },
            {
                title: "Performance Analytics",
                desc: "Monitor your scores, identify weak topics, and track measurable improvement across sessions."
            }
        ],
        qbankHeading: "What to Expect from Your FCPS-1 Question Bank",
        qbankText: "Our FCPS-1 QBank gives you full control over what you study and how you study it. Build custom tests from 3,000+ practice questions and get comfortable with what you'll face on exam day.",
        resourcesHeading: "FCPS-1 Resources to Boost Your Confidence",
        resourcesText: "Fill in knowledge gaps and sharpen your clinical reasoning as you build toward exam day.",
        resources: [
            {
                title: "Realistic Exam-Style Testing Interface",
                desc: "Timed practice blocks that mirror the real FCPS-1 screen, so nothing feels unfamiliar on test day."
            },
            {
                title: "Step-by-Step Reasoning for Every Question",
                desc: "Full walkthroughs, not just answer keys, so you understand the logic behind every option."
            },
            {
                title: "Visual Explanations with Labeled Diagrams",
                desc: "Charts, tables, and labeled illustrations that make complex clinical concepts easier to retain."
            }
        ]
    },
    jcat: {
        slug: "jcat",
        badge: "JCAT (MDMS)",
        heroSubtitle: "Purpose-built for candidates sitting the MDMS entrance exam. Scenario-heavy questions and full answer breakdowns build the clinical reasoning JCAT (MDMS) tests for.",
        stats: [
            {
                num: "3,000+",
                label: "Questions at Exam-Level Difficulty"
            },
            {
                num: "100%",
                label: "Options Explained for Every MCQ"
            },
            {
                num: "Scenario",
                label: "Based QBank with Full Explanations"
            },
            {
                num: "Live",
                label: "Analytics to Track Your Performance"
            }
        ],
        cards: [
            {
                title: "3,000+ Options Explained",
                desc: "Every MCQ option explained at real JCAT (MDMS) exam difficulty, covering the complete syllabus."
            },
            {
                title: "Every Option Explained",
                desc: "Understand precisely why each answer is correct or incorrect, not merely which option to select."
            },
            {
                title: "Scenario-Based QBank",
                desc: "Clinical case scenarios with complete option-level explanations, mirroring the MDMS entrance format."
            },
            {
                title: "Exam-Like Interface",
                desc: "Practice within an interface that replicates the actual JCAT (MDMS) examination environment."
            },
            {
                title: "Performance Analytics",
                desc: "Monitor your scores, identify weak topics, and track measurable improvement across sessions."
            }
        ],
        qbankHeading: "What to Expect from Your JCAT (MDMS) Question Bank",
        qbankText: "Our JCAT (MDMS) QBank gives you full control over what you study and how you study it. Build custom tests from 3,000+ practice questions and get comfortable with what you'll face on exam day.",
        resourcesHeading: "JCAT (MDMS) Resources to Boost Your Confidence",
        resourcesText: "Fill in knowledge gaps and sharpen your clinical reasoning as you build toward exam day.",
        resources: [
            {
                title: "Realistic Exam-Style Testing Interface",
                desc: "Timed practice blocks that mirror the real JCAT (MDMS) screen, so nothing feels unfamiliar on test day."
            },
            {
                title: "Step-by-Step Reasoning for Every Question",
                desc: "Full walkthroughs, not just answer keys, so you understand the logic behind every option."
            },
            {
                title: "Visual Explanations with Labeled Diagrams",
                desc: "Charts, tables, and labeled illustrations that make complex clinical concepts easier to retain."
            }
        ]
    }
};
const PROGRAM_FAQS = {
    fcps: [
        {
            q: "How many practice questions does the FCPS-1 QBank include?",
            a: "The FCPS-1 QBank includes 3,000+ questions written at or above real exam difficulty, covering every subject in the syllabus."
        },
        {
            q: "Are the questions similar to the real FCPS-1 exam?",
            a: "Yes. Every question is scenario-based and reviewed against the current FCPS-1 exam pattern, so difficulty and style closely mirror the real test."
        },
        {
            q: "Can I track my performance by subject?",
            a: "Yes. Your dashboard breaks down accuracy and time spent by subject and system, so you always know where to focus next."
        },
        {
            q: "Is there a free demo available?",
            a: "Yes, tap \"View Sample Questions\" above and fill in the short form to get instant access to a sample block of FCPS-1 questions."
        }
    ],
    jcat: [
        {
            q: "What does the JCAT (MDMS) QBank cover?",
            a: "It includes 3,000+ scenario-based questions purpose-built for the MDMS entrance exam's format and difficulty level."
        },
        {
            q: "How is JCAT prep different from FCPS-1 prep?",
            a: "JCAT (MDMS) questions are tuned to the entrance exam's specific scenario style and time pressure, separate from the FCPS-1 question set."
        },
        {
            q: "Does the QBank include full-length mock tests?",
            a: "Yes, timed mock tests replicate the real JCAT exam-day experience, including block timing and interface."
        },
        {
            q: "Is there a free demo available?",
            a: "Yes, tap \"View Sample Questions\" above and fill in the short form to try a sample set of JCAT questions."
        }
    ]
};
const PROGRAM_TESTIMONIALS = {
    fcps: [
        {
            name: "Ayesha Raza",
            city: "Lahore",
            text: "Explanations are so clear I stopped needing separate reference books. My score jumped a full grade."
        },
        {
            name: "Hamza Sheikh",
            city: "Karachi",
            text: "Scenario-based MCQs feel exactly like the real paper. Best FCPS-1 prep I've used."
        },
        {
            name: "Sana Malik",
            city: "Islamabad",
            text: "The performance tracker showed exactly which subjects I was weak in. Huge time saver."
        },
        {
            name: "Usman Tariq",
            city: "Faisalabad",
            text: "The exam-like interface removed all the surprises on test day. I knew exactly what to expect."
        },
        {
            name: "Fatima Noor",
            city: "Multan",
            text: "Every wrong option gets explained too, not just the right one. That's what finally made concepts stick."
        },
        {
            name: "Bilal Hussain",
            city: "Peshawar",
            text: "I compared three QBanks before choosing this one. The explanations here are genuinely more thorough."
        },
        {
            name: "Mehak Aslam",
            city: "Rawalpindi",
            text: "Went from failing mocks to a comfortable pass. The subject-wise breakdown made my last month count."
        },
        {
            name: "Danish Iqbal",
            city: "Sialkot",
            text: "Clinical scenarios read like real cases, not textbook trivia. That made the material easier to remember."
        },
        {
            name: "Kiran Yousaf",
            city: "Hyderabad",
            text: "Simple, focused, and exam-accurate. Exactly what I needed during a short dedicated study period."
        }
    ],
    jcat: [
        {
            name: "Zainab Qureshi",
            city: "Lahore",
            text: "The scenario-heavy format matched JCAT perfectly. Felt fully prepared walking in."
        },
        {
            name: "Ali Hassan",
            city: "Rawalpindi",
            text: "Subject-wise breakdown helped me focus my last two weeks on exactly the right topics."
        },
        {
            name: "Mahnoor Iqbal",
            city: "Karachi",
            text: "Clear visuals in the explanations made tough concepts click much faster."
        },
        {
            name: "Saad Malik",
            city: "Multan",
            text: "The mock tests replicated the real block timing almost exactly. No surprises on exam day."
        },
        {
            name: "Hira Shahid",
            city: "Faisalabad",
            text: "I liked that every option was explained — it forced me to actually understand, not memorize."
        },
        {
            name: "Tayyab Riaz",
            city: "Peshawar",
            text: "Went through the whole QBank twice. My accuracy on weak subjects improved a lot by the second pass."
        },
        {
            name: "Areeba Nadeem",
            city: "Islamabad",
            text: "The interface is close enough to the real JCAT screen that test day felt familiar."
        },
        {
            name: "Junaid Baig",
            city: "Sialkot",
            text: "Analytics made it obvious where I was losing marks. Fixed two weak subjects in ten days."
        },
        {
            name: "Noor Fatima",
            city: "Hyderabad",
            text: "Straightforward, well-organized, and the explanations are genuinely detailed. Would recommend."
        }
    ]
};
function programImageBase(track) {
    return "/images/landing-v2/".concat(track);
}
const PROGRAM_SHARED_IMAGE_BASE = "/images/landing-v2/shared";
const PROGRAM_QBANK_CAROUSEL = [
    {
        src: "".concat(PROGRAM_SHARED_IMAGE_BASE, "/scroller-2.jpeg"),
        alt: "Question and explanation split-screen view"
    },
    {
        src: "".concat(PROGRAM_SHARED_IMAGE_BASE, "/scroller-3.jpeg"),
        alt: "Exam-style question interface"
    },
    {
        src: "".concat(PROGRAM_SHARED_IMAGE_BASE, "/per-answer-explanation.jpeg"),
        alt: "Per-answer explanation breakdown"
    }
];
const PROGRAM_RESOURCE_IMAGES_BY_INDEX = {
    0: "".concat(PROGRAM_SHARED_IMAGE_BASE, "/dd.jpeg"),
    1: "".concat(PROGRAM_SHARED_IMAGE_BASE, "/per-answer-explanation.jpeg"),
    2: "".concat(PROGRAM_SHARED_IMAGE_BASE, "/visual-explanations.jpeg")
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MonitorMockup",
    ()=>MonitorMockup,
    "PROGRAM_HERO_SCREEN",
    ()=>PROGRAM_HERO_SCREEN
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/dialog.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$lightbox$2d$close$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/LandingPage2/landing-v2-lightbox-close.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
"use client";
;
;
;
/**
 * Live 3D tilt that follows the cursor and eases back to flat on mouse leave.
 * Respects prefers-reduced-motion. Applied directly to the monitor element
 * (not a wrapper div) so it doesn't disturb the existing CSS selectors.
 */ function useTilt() {
    _s();
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const onMouseMove = (e)=>{
        const el = ref.current;
        if (!el) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rotateY = (px - 0.5) * 14; // left/right, up to ±7deg
        const rotateX = (0.5 - py) * 10; // up/down, up to ±5deg
        el.style.transform = "perspective(1600px) rotateX(".concat(rotateX, "deg) rotateY(").concat(rotateY, "deg)");
    };
    const onMouseLeave = ()=>{
        const el = ref.current;
        if (!el) return;
        el.style.transform = "perspective(1600px) rotateX(0deg) rotateY(0deg)";
    };
    return {
        ref,
        onMouseMove,
        onMouseLeave
    };
}
_s(useTilt, "QMBuJFIdzLIeqBcFwhMf246mjOM=");
const PROGRAM_HERO_SCREEN = "/images/landing-v2/computer-screen.jpeg";
function ZoomIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        width: 16,
        height: 16,
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": true,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "11",
                cy: "11",
                r: "7"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M21 21l-4.3-4.3M11 8v6M8 11h6"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
_c = ZoomIcon;
function MonitorFrame(param) {
    let { screenSrc, alt, className = "", tilt = true } = param;
    _s1();
    const { ref, onMouseMove, onMouseLeave } = useTilt();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: tilt ? ref : undefined,
        className: "monitor-mockup ".concat(className).trim(),
        onMouseMove: tilt ? onMouseMove : undefined,
        onMouseLeave: tilt ? onMouseLeave : undefined,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "monitor-mockup__shell",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "monitor-mockup__bezel",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "monitor-mockup__screen",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: screenSrc,
                                alt: alt
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
                                lineNumber: 70,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
                            lineNumber: 69,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
                        lineNumber: 68,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "monitor-mockup__chin",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "monitor-mockup__camera"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
                            lineNumber: 74,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
                        lineNumber: 73,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
                lineNumber: 67,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "monitor-mockup__stand",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "monitor-mockup__neck"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
                        lineNumber: 78,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "monitor-mockup__foot"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
                        lineNumber: 79,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
                lineNumber: 77,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "monitor-mockup__shadow"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
                lineNumber: 81,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
        lineNumber: 61,
        columnNumber: 5
    }, this);
}
_s1(MonitorFrame, "1VInTr7lmhGUOGt6rEx8hqWty2U=", false, function() {
    return [
        useTilt
    ];
});
_c1 = MonitorFrame;
function MonitorMockup(param) {
    let { screenSrc = PROGRAM_HERO_SCREEN, alt = "Question bank interface on desktop monitor", zoomable = true } = param;
    _s2();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    if (!zoomable) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MonitorFrame, {
            screenSrc: screenSrc,
            alt: alt
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
            lineNumber: 98,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                className: "monitor-mockup-trigger",
                onClick: ()=>setOpen(true),
                "aria-label": "Enlarge preview: ".concat(alt),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MonitorFrame, {
                        screenSrc: screenSrc,
                        alt: alt
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
                        lineNumber: 109,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "monitor-mockup-zoom-hint",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ZoomIcon, {}, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
                            lineNumber: 111,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
                        lineNumber: 110,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
                lineNumber: 103,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Dialog"], {
                open: open,
                onOpenChange: setOpen,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DialogContent"], {
                    className: "monitor-mockup-dialog border-0 bg-transparent p-3 shadow-none",
                    showCloseButton: false,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$lightbox$2d$close$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["LandingLightboxClose"], {
                            onClick: ()=>setOpen(false)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
                            lineNumber: 120,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MonitorFrame, {
                            screenSrc: screenSrc,
                            alt: alt,
                            className: "monitor-mockup--lightbox",
                            tilt: false
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
                            lineNumber: 121,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
                    lineNumber: 116,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx",
                lineNumber: 115,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_s2(MonitorMockup, "xG1TONbKtDWtdOTrXaTAsNhPg/Q=");
_c2 = MonitorMockup;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "ZoomIcon");
__turbopack_context__.k.register(_c1, "MonitorFrame");
__turbopack_context__.k.register(_c2, "MonitorMockup");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProgramBrandLanding",
    ()=>ProgramBrandLanding
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$program$2d$ui$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/LandingPage2/landing-v2-program-ui.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$data$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/LandingPage2/landing-v2-data.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$chrome$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/LandingPage2/landing-v2-chrome.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$monitor$2d$mockup$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/LandingPage2/monitor-mockup.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$scroll$2d$cinematic$2d$bg$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/LandingPage2/scroll-cinematic-bg.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$hero$2d$3d$2d$scene$2d$lazy$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/LandingPage2/hero-3d-scene-lazy.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$premium$2d$fx$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/LandingPage2/premium-fx.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
function ProgramCTASection(param) {
    let { track, actions } = param;
    const base = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$data$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["programImageBase"])(track);
    const p = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$data$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["PROGRAMS"][track];
    const title = track === "fcps" ? "FCPS-1 question bank" : "JCAT (MDMS) question bank";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "section cta",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "wrap",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "cta-preview",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$program$2d$ui$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ZoomableImage"], {
                        src: "".concat(base, "/cta-preview.png"),
                        alt: "".concat(p.badge, " QBank preview")
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                        lineNumber: 50,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                    lineNumber: 49,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "eyebrow center",
                    children: "Start Preparing"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                    lineNumber: 52,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    style: {
                        fontSize: "1.9rem",
                        marginBottom: 10,
                        fontFamily: "Georgia, serif",
                        textAlign: "center"
                    },
                    children: title
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                    lineNumber: 53,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    style: {
                        color: "var(--mkt-text-muted)",
                        textAlign: "center"
                    },
                    children: "Full explanations for every option."
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                    lineNumber: 54,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "cta-buttons",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$program$2d$ui$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ProgramBtn"], {
                            size: "lg",
                            onClick: actions.onBeginPrep,
                            children: track === "fcps" ? "Begin FCPS-1 Preparation" : "Begin JCAT (MDMS) Preparation"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                            lineNumber: 56,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$program$2d$ui$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ProgramBtn"], {
                            variant: "ghost",
                            size: "lg",
                            onClick: ()=>actions.onNavigateToProgram(track === "fcps" ? "jcat" : "fcps"),
                            children: track === "fcps" ? "Explore JCAT (MDMS)" : "Explore FCPS-1"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                            lineNumber: 59,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                    lineNumber: 55,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
            lineNumber: 48,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
        lineNumber: 47,
        columnNumber: 5
    }, this);
}
_c = ProgramCTASection;
function ProgramBrandLanding(param) {
    let { track, actions } = param;
    _s();
    const [demoOpen, setDemoOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const p = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$data$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["PROGRAMS"][track];
    const base = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$data$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["programImageBase"])(track);
    const qbankImages = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$data$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["PROGRAM_QBANK_CAROUSEL"].map((img)=>({
            src: img.src,
            alt: "".concat(p.badge, " — ").concat(img.alt)
        }));
    const resourceItems = p.resources.map((r, i)=>{
        var _PROGRAM_RESOURCE_IMAGES_BY_INDEX_i;
        return {
            ...r,
            img: (_PROGRAM_RESOURCE_IMAGES_BY_INDEX_i = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$data$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["PROGRAM_RESOURCE_IMAGES_BY_INDEX"][i]) !== null && _PROGRAM_RESOURCE_IMAGES_BY_INDEX_i !== void 0 ? _PROGRAM_RESOURCE_IMAGES_BY_INDEX_i : "".concat(base, "/resource-").concat(i + 1, ".png"),
            alt: r.title
        };
    });
    const beginLabel = track === "fcps" ? "Begin FCPS-1 Preparation" : "Begin JCAT (MDMS) Preparation";
    const pageTitle = track === "fcps" ? "FCPS-1 preparation" : "JCAT (MDMS) preparation";
    const testimonialHeading = track === "fcps" ? "What FCPS-1 candidates say" : "What JCAT (MDMS) candidates say";
    const faqEyebrow = track === "fcps" ? "FCPS-1 FAQ" : "JCAT (MDMS) FAQ";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$chrome$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["LandingV2Chrome"], {
        activePage: track,
        actions: actions,
        footerBlurb: "Postgraduate medical examination preparation for FCPS-1 and JCAT (MDMS). Every option explained. Built for clinical excellence.",
        footerBottomNote: "Trusted for FCPS-1 & JCAT Preparation · Pakistan",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "lp-program",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$scroll$2d$cinematic$2d$bg$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ScrollCinematicBackground"], {
                    variant: track
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                    lineNumber: 103,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$premium$2d$fx$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["PremiumFX"], {}, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                    lineNumber: 104,
                    columnNumber: 9
                }, this),
                demoOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$program$2d$ui$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DemoModal"], {
                    badge: p.badge,
                    onClose: ()=>setDemoOpen(false),
                    onSubmit: actions.onBeginPrep
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                    lineNumber: 106,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "section",
                    style: {
                        paddingBottom: 24
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "wrap",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "eyebrow-pill",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "eyebrow-dot"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                        lineNumber: 116,
                                        columnNumber: 15
                                    }, this),
                                    p.badge,
                                    " · Medicine & Allied"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                lineNumber: 115,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "split",
                                style: {
                                    alignItems: "center"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                style: {
                                                    fontSize: "2.6rem",
                                                    lineHeight: 1.1,
                                                    marginBottom: 18,
                                                    fontFamily: "Georgia, serif"
                                                },
                                                children: pageTitle
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                                lineNumber: 121,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                style: {
                                                    color: "var(--mkt-text-muted)",
                                                    marginBottom: 28,
                                                    lineHeight: 1.7
                                                },
                                                children: p.heroSubtitle
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                                lineNumber: 122,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: "flex",
                                                    gap: 12,
                                                    flexWrap: "wrap"
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$program$2d$ui$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ProgramBtn"], {
                                                        size: "lg",
                                                        onClick: actions.onBeginPrep,
                                                        children: beginLabel
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                                        lineNumber: 124,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$program$2d$ui$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ProgramBtn"], {
                                                        variant: "ghost",
                                                        size: "lg",
                                                        onClick: ()=>setDemoOpen(true),
                                                        children: "View Sample Questions"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                                        lineNumber: 127,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                                lineNumber: 123,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                        lineNumber: 120,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "monitor-mockup-wrap",
                                        style: {
                                            position: "relative"
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    position: "absolute",
                                                    inset: 0,
                                                    zIndex: 0,
                                                    pointerEvents: "none"
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$hero$2d$3d$2d$scene$2d$lazy$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Hero3DLazy"], {
                                                    variant: track
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                                    lineNumber: 134,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                                lineNumber: 133,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    position: "relative",
                                                    zIndex: 1
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$monitor$2d$mockup$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["MonitorMockup"], {
                                                    alt: "".concat(p.badge, " QBank interface on desktop monitor")
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                                    lineNumber: 137,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                                lineNumber: 136,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                        lineNumber: 132,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                lineNumber: 119,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$program$2d$ui$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["StatsBar"], {
                                stats: p.stats
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                lineNumber: 141,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                        lineNumber: 114,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                    lineNumber: 113,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "section section-surface",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "wrap",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "section-head",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "eyebrow center",
                                        children: "Inside The Question Bank"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                        lineNumber: 148,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        children: p.qbankHeading
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                        lineNumber: 149,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: p.qbankText
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                        lineNumber: 150,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                lineNumber: 147,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$program$2d$ui$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["QBankCarousel"], {
                                images: qbankImages
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                lineNumber: 152,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                        lineNumber: 146,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                    lineNumber: 145,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "section",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "wrap",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "section-head",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "eyebrow center",
                                        children: "Study Resources"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                        lineNumber: 159,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        children: p.resourcesHeading
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                        lineNumber: 160,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: p.resourcesText
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                        lineNumber: 161,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                lineNumber: 158,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$program$2d$ui$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ResourceGrid"], {
                                items: resourceItems
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                lineNumber: 163,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                        lineNumber: 157,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                    lineNumber: 156,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "section section-surface",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "wrap",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "section-head",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "eyebrow center",
                                        children: "Built Into Every Question"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                        lineNumber: 170,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        children: "What you get with each item"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                        lineNumber: 171,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                lineNumber: 169,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$program$2d$ui$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["FeatureStrip"], {
                                items: p.cards
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                                lineNumber: 173,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                        lineNumber: 168,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                    lineNumber: 167,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$program$2d$ui$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ProgramHowItWorks"], {}, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                    lineNumber: 177,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$program$2d$ui$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ProgramTestimonials"], {
                    items: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$data$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["PROGRAM_TESTIMONIALS"][track],
                    heading: testimonialHeading
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                    lineNumber: 178,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProgramCTASection, {
                    track: track,
                    actions: actions
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                    lineNumber: 179,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$program$2d$ui$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ProgramFAQ"], {
                    items: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$landing$2d$v2$2d$data$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["PROGRAM_FAQS"][track],
                    eyebrow: faqEyebrow
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
                    lineNumber: 180,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
            lineNumber: 102,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx",
        lineNumber: 96,
        columnNumber: 5
    }, this);
}
_s(ProgramBrandLanding, "4ng6odNWQ+tDewqubbTZv364jEM=");
_c1 = ProgramBrandLanding;
var _c, _c1;
__turbopack_context__.k.register(_c, "ProgramCTASection");
__turbopack_context__.k.register(_c1, "ProgramBrandLanding");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/config/menu.config.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MENU_CONFIG",
    ()=>MENU_CONFIG
]);
const MENU_CONFIG = {
    items: [
        {
            id: "dashboard",
            label: "menu.dashboard",
            icon: "🏠",
            path: "/dashboard",
            roles: [
                "SUPERADMIN",
                "ADMIN",
                "FACULTY",
                "STUDENT",
                "INSTITUTION_MANAGER"
            ]
        },
        {
            id: "faculty-workspace",
            label: "Faculty Workspace",
            icon: "🎓",
            path: "/faculty",
            roles: [
                "FACULTY",
                "INSTITUTION_MANAGER"
            ]
        },
        {
            id: "institution-assignments",
            label: "Assignments",
            icon: "📋",
            path: "/assignments",
            roles: [
                "STUDENT"
            ]
        },
        {
            id: "faculty-messages-student",
            label: "Faculty Messages",
            icon: "✉️",
            path: "/messages",
            roles: [
                "STUDENT"
            ]
        },
        {
            id: "content",
            label: "menu.content",
            icon: "📚",
            path: "/admin/content",
            roles: [
                "SUPERADMIN",
                "ADMIN"
            ],
            submenu: [
                {
                    id: "categories",
                    label: "menu.categories",
                    icon: "🏗️",
                    path: "/admin/categories",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "products-list",
                    label: "menu.products",
                    icon: "📦",
                    path: "/admin/products",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "systems",
                    label: "Systems",
                    icon: "🏷️",
                    path: "/admin/systems",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "topics",
                    label: "menu.topics",
                    icon: "📖",
                    path: "/admin/content/topics",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "subtopics",
                    label: "Subtopics",
                    icon: "📝",
                    path: "/admin/content/subtopics",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "questions",
                    label: "menu.questions",
                    icon: "❓",
                    path: "/admin/content/questions",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "question-choices",
                    label: "menu.questionChoices",
                    icon: "⭕",
                    path: "/admin/content/question-choices",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                }
            ]
        },
        {
            id: "billing-admin",
            label: "Billing",
            icon: "💳",
            path: "/admin/billing/plans",
            roles: [
                "SUPERADMIN",
                "ADMIN"
            ],
            submenu: [
                {
                    id: "billing-plans",
                    label: "Plans",
                    icon: "📦",
                    path: "/admin/billing/plans",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "billing-promotions",
                    label: "Promotions",
                    icon: "🏷️",
                    path: "/admin/billing/promotions",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                }
            ]
        },
        {
            id: "billing",
            label: "Billing",
            icon: "💳",
            path: "/billing",
            roles: [
                "STUDENT",
                "INSTITUTION_MANAGER",
                "FACULTY"
            ]
        },
        {
            id: "achievements",
            label: "menu.achievements",
            icon: "🏆",
            path: "/achievements",
            roles: [
                "SUPERADMIN",
                "ADMIN",
                "STUDENT",
                "FACULTY",
                "INSTITUTION_MANAGER"
            ]
        },
        {
            id: "study",
            label: "menu.study",
            icon: "📚",
            path: "/study",
            roles: [
                "SUPERADMIN",
                "ADMIN",
                "STUDENT",
                "FACULTY",
                "INSTITUTION_MANAGER"
            ],
            submenu: [
                {
                    id: "question-bank",
                    label: "menu.questionBank",
                    icon: "🗂️",
                    path: "/study/question-bank",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "flashcards",
                    label: "menu.flashcards",
                    icon: "🃏",
                    path: "/study/flashcards",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "notes",
                    label: "menu.notes",
                    icon: "📝",
                    path: "/study/notes",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "study-planner",
                    label: "menu.studyPlanner",
                    icon: "📅",
                    path: "/study-planner",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "goals",
                    label: "menu.goals",
                    icon: "🎯",
                    path: "/goals",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                }
            ]
        },
        {
            id: "ai-tutor",
            label: "menu.aiTutor",
            icon: "✨",
            path: "/ai-tutor",
            navBadge: "ai",
            roles: [
                "SUPERADMIN",
                "ADMIN",
                "STUDENT",
                "FACULTY",
                "INSTITUTION_MANAGER"
            ]
        },
        {
            id: "medprep-ai",
            label: "menu.medPrepAI",
            icon: "🧠",
            path: "/medprep-ai",
            roles: [
                "SUPERADMIN",
                "ADMIN",
                "STUDENT",
                "FACULTY",
                "INSTITUTION_MANAGER"
            ],
            submenu: [
                {
                    id: "medprep-practice",
                    label: "menu.medPrepPractice",
                    icon: "🎯",
                    path: "/medprep-ai/let-me-drive",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "medprep-learning",
                    label: "menu.medPrepLearning",
                    icon: "💬",
                    path: "/medprep-ai/qa",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "medprep-ai-evaluation",
                    label: "menu.medPrepAIEvaluation",
                    icon: "📋",
                    path: "/medprep-ai/ai-evaluation",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "medprep-shadow",
                    label: "menu.medPrepShadow",
                    icon: "👁️",
                    path: "/medprep-ai/shadow-mode",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                }
            ]
        },
        {
            id: "test-creation",
            label: "menu.testCreation",
            icon: "✏️",
            path: "/test-creation",
            roles: [
                "SUPERADMIN",
                "ADMIN",
                "FACULTY",
                "STUDENT",
                "INSTITUTION_MANAGER"
            ],
            submenu: [
                {
                    id: "study-create-test",
                    label: "menu.studyCreateTest",
                    icon: "📝",
                    path: "/test-creation/study-create",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "FACULTY",
                        "STUDENT",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "previous-tests",
                    label: "menu.previousTests",
                    icon: "📊",
                    path: "/previous-tests",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "mock-exams",
                    label: "menu.mockExams",
                    icon: "📝",
                    path: "/mock-exams",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "FACULTY",
                        "STUDENT",
                        "INSTITUTION_MANAGER"
                    ]
                }
            ]
        },
        {
            id: "community",
            label: "menu.community",
            icon: "👥",
            path: "/discussions",
            roles: [
                "SUPERADMIN",
                "ADMIN",
                "STUDENT",
                "FACULTY",
                "INSTITUTION_MANAGER"
            ],
            submenu: [
                {
                    id: "discussions",
                    label: "menu.discussions",
                    icon: "💬",
                    path: "/discussions",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "study-groups",
                    label: "menu.studyGroups",
                    icon: "👥",
                    path: "/study-groups",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                }
            ]
        },
        {
            id: "support",
            label: "menu.helpAndSupport",
            icon: "🆘",
            path: "/feedback",
            roles: [
                "SUPERADMIN",
                "ADMIN",
                "STUDENT",
                "FACULTY",
                "INSTITUTION_MANAGER"
            ],
            submenu: [
                {
                    id: "feedback",
                    label: "menu.feedback",
                    icon: "📨",
                    path: "/feedback",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "my-reports",
                    label: "menu.myReports",
                    icon: "🚩",
                    path: "/my-reports",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "notifications-page",
                    label: "menu.notifications",
                    icon: "🔔",
                    path: "/notifications",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                }
            ]
        },
        {
            id: "profile",
            label: "menu.profile",
            icon: "👤",
            path: "/profile",
            roles: [
                "SUPERADMIN",
                "ADMIN",
                "STUDENT",
                "FACULTY",
                "INSTITUTION_MANAGER"
            ]
        },
        {
            id: "settings",
            label: "menu.settings",
            icon: "⚙️",
            path: "/settings",
            roles: [
                "SUPERADMIN",
                "ADMIN",
                "STUDENT",
                "FACULTY",
                "INSTITUTION_MANAGER"
            ]
        },
        {
            id: "admin",
            label: "menu.admin",
            icon: "⚙️",
            path: "/admin",
            roles: [
                "SUPERADMIN",
                "ADMIN"
            ],
            submenu: [
                {
                    id: "users",
                    label: "menu.users",
                    icon: "👥",
                    path: "/admin/users",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "roles",
                    label: "menu.roles",
                    icon: "🔐",
                    path: "/admin/roles",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "activity-logs",
                    label: "menu.activityLogs",
                    icon: "📝",
                    path: "/admin/activity-logs",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "system-settings",
                    label: "menu.systemSettings",
                    icon: "⚙️",
                    path: "/admin/settings",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "tables",
                    label: "menu.tables",
                    icon: "📊",
                    path: "/admin/tables",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                }
            ]
        },
        {
            id: "assessments",
            label: "menu.assessments",
            icon: "🛡️",
            path: "/admin/assessments",
            roles: [
                "SUPERADMIN",
                "ADMIN"
            ],
            submenu: [
                {
                    id: "question-papers",
                    label: "menu.questionPapers",
                    icon: "📄",
                    path: "/admin/assessments/question-papers",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "question-paper-questions",
                    label: "menu.questionPaperQuestions",
                    icon: "❓",
                    path: "/admin/assessments/question-paper-questions",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                }
            ]
        },
        {
            id: "question-generator",
            label: "menu.questionGenerator",
            icon: "⚡",
            path: "/question-generator",
            roles: [
                "SUPERADMIN",
                "ADMIN"
            ],
            navBadge: "ai"
        },
        {
            id: "chat",
            label: "menu.messages",
            icon: "💬",
            path: "/chat",
            roles: [
                "SUPERADMIN"
            ],
            submenu: [
                {
                    id: "chat-rooms",
                    label: "menu.chat",
                    icon: "💬",
                    path: "/chat/rooms",
                    roles: [
                        "SUPERADMIN"
                    ]
                },
                {
                    id: "support",
                    label: "menu.support",
                    icon: "🆘",
                    path: "/chat/support",
                    roles: [
                        "SUPERADMIN"
                    ]
                },
                {
                    id: "notifications",
                    label: "menu.notifications",
                    icon: "🔔",
                    path: "/chat/notifications",
                    roles: [
                        "SUPERADMIN"
                    ]
                }
            ]
        },
        {
            id: "development",
            label: "Development",
            icon: "🛠️",
            path: "/development",
            roles: [
                "SUPERADMIN"
            ],
            submenu: [
                {
                    id: "menu-manager",
                    label: "Menu Manager",
                    icon: "📋",
                    path: "/development/menu-manager",
                    roles: [
                        "SUPERADMIN"
                    ]
                },
                {
                    id: "ref-design",
                    label: "Ref Design",
                    icon: "🎨",
                    path: "/development/ref-design",
                    roles: [
                        "SUPERADMIN"
                    ]
                },
                {
                    id: "adv-db-view",
                    label: "Advanced DB Viewer",
                    icon: "🗄️",
                    path: "/development/adv-db-view",
                    roles: [
                        "SUPERADMIN"
                    ]
                },
                {
                    id: "org-chart",
                    label: "Org Chart",
                    icon: "📊",
                    path: "/development/org-chart",
                    roles: [
                        "SUPERADMIN"
                    ]
                }
            ]
        }
    ],
    /*
     

  */ permissions: {
        SUPERADMIN: {
            canAccessAll: true,
            canManageUsers: true,
            canManageRoles: true,
            canViewAnalytics: true,
            canManageFleet: true,
            canViewReports: true,
            canManageRides: true,
            canManagePayments: true
        },
        ADMIN: {
            canAccessAll: false,
            canManageUsers: true,
            canManageRoles: false,
            canViewAnalytics: true,
            canManageFleet: false,
            canViewReports: true,
            canManageRides: false,
            canManagePayments: false
        },
        FACULTY: {
            canAccessAll: false,
            canManageUsers: false,
            canManageRoles: false,
            canViewAnalytics: true,
            canManageFleet: false,
            canViewReports: true,
            canManageRides: false,
            canManagePayments: false
        },
        STUDENT: {
            canAccessAll: false,
            canManageUsers: false,
            canManageRoles: false,
            canViewAnalytics: false,
            canManageFleet: false,
            canViewReports: false,
            canManageRides: false,
            canManagePayments: false
        },
        INSTITUTION_MANAGER: {
            canAccessAll: false,
            canManageUsers: false,
            canManageRoles: false,
            canViewAnalytics: true,
            canManageFleet: false,
            canViewReports: true,
            canManageRides: false,
            canManagePayments: false
        }
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/types/menu.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getAccessiblePaths",
    ()=>getAccessiblePaths,
    "getMenuItemsForRole",
    ()=>getMenuItemsForRole,
    "hasPermission",
    ()=>hasPermission
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$menu$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/config/menu.config.ts [client] (ecmascript)");
;
function getMenuItemsForRole(userRoles) {
    if (!userRoles || userRoles.length === 0) return [];
    // Normalize roles to string array
    const normalizedRoles = userRoles.map((role)=>{
        var _role_role;
        return typeof role === 'string' ? role : ((_role_role = role.role) === null || _role_role === void 0 ? void 0 : _role_role.name) || role.name || role;
    }).filter(Boolean);
    // SUPERADMIN has access to everything - return all menu items
    if (normalizedRoles.includes('SUPERADMIN')) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$menu$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MENU_CONFIG"].items.map((item)=>({
                ...item,
                submenu: item.submenu || null
            }));
    }
    // For other roles (including ADMIN), filter based on role permissions
    const filteredItems = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$menu$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MENU_CONFIG"].items.filter((item)=>{
        const hasAccess = item.roles.some((role)=>normalizedRoles.includes(role));
        return hasAccess;
    }).map((item)=>({
            ...item,
            submenu: item.submenu ? item.submenu.filter((subItem)=>{
                const hasSubAccess = subItem.roles.some((role)=>normalizedRoles.includes(role));
                return hasSubAccess;
            }) : null
        }));
    return filteredItems;
}
function hasPermission(userRoles, permission) {
    if (!userRoles || userRoles.length === 0) return false;
    return userRoles.some((role)=>{
        const rolePermissions = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$menu$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MENU_CONFIG"].permissions[role];
        return rolePermissions && rolePermissions[permission];
    });
}
function getAccessiblePaths(userRoles) {
    const items = getMenuItemsForRole(userRoles);
    const paths = [];
    const extractPaths = (items)=>{
        items.forEach((item)=>{
            paths.push(item.path);
            if (item.submenu) {
                extractPaths(item.submenu);
            }
        });
    };
    extractPaths(items);
    return paths;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/config/navSections.config.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Sidebar section grouping: maps each section to top-level menu item ids from MENU_CONFIG.
 * Order here defines display order in the navigation panel.
 */ __turbopack_context__.s([
    "NAV_SIDEBAR_SECTIONS",
    ()=>NAV_SIDEBAR_SECTIONS
]);
const NAV_SIDEBAR_SECTIONS = [
    {
        id: "overview",
        labelKey: "nav.section.overview",
        /** Dashboard + student entry points; keep students from an empty Overview section */ menuItemIds: [
            "dashboard",
            "billing",
            "achievements"
        ]
    },
    {
        id: "content",
        labelKey: "nav.section.content",
        menuItemIds: [
            "content",
            "subscriptions"
        ]
    },
    {
        id: "learning",
        labelKey: "nav.section.learning",
        menuItemIds: [
            "study",
            "test-creation",
            "ai-tutor",
            "medprep-ai",
            "community",
            "assessments"
        ]
    },
    {
        id: "tools",
        labelKey: "nav.section.tools",
        menuItemIds: [
            "question-generator",
            "admin",
            "support",
            "settings"
        ]
    },
    {
        id: "platform",
        labelKey: "nav.section.platform",
        menuItemIds: [
            "chat",
            "payments",
            "development"
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/types.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Shared TypeScript types for the launch modules.
// Mirrors the backend Prisma models.
// ─── Notifications ──────────────────────────────────────────────────────────
__turbopack_context__.s([]);
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/notification-bus.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Tiny browser-side event bus so any component can react to a freshly
 * pushed notification (delivered via SSE in NotificationBell).
 *
 * Usage:
 *   useEffect(() => {
 *     return onNotification((n) => { if (n.data?.ticketId === id) reload(); });
 *   }, [id]);
 */ __turbopack_context__.s([
    "emitNotification",
    ()=>emitNotification,
    "onNotification",
    ()=>onNotification
]);
const EVENT_NAME = "app:notification";
function emitNotification(n) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    window.dispatchEvent(new CustomEvent(EVENT_NAME, {
        detail: n
    }));
}
function onNotification(handler) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const wrapped = (e)=>{
        const ce = e;
        if (ce === null || ce === void 0 ? void 0 : ce.detail) handler(ce.detail);
    };
    window.addEventListener(EVENT_NAME, wrapped);
    return ()=>window.removeEventListener(EVENT_NAME, wrapped);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/notifications.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LaunchNotificationsService",
    ()=>LaunchNotificationsService,
    "launchNotificationsService",
    ()=>launchNotificationsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
;
class LaunchNotificationsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    async listMine() {
        let opts = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
        return this.get("".concat(this.endpoint, "/me"), {
            unreadOnly: opts.unreadOnly ? "true" : undefined,
            take: opts.take
        });
    }
    async unreadCount() {
        return this.get("".concat(this.endpoint, "/me/unread-count"));
    }
    async markAsRead(id) {
        return this.patch("".concat(this.endpoint, "/").concat(id, "/read"), {});
    }
    async markAllRead() {
        return this.patch("".concat(this.endpoint, "/me/read-all"), {});
    }
    async remove(id) {
        return this.delete("".concat(this.endpoint, "/").concat(id));
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/notifications");
    }
}
const launchNotificationsService = new LaunchNotificationsService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/achievements.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AchievementsService",
    ()=>AchievementsService,
    "achievementsService",
    ()=>achievementsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
;
class AchievementsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    async list() {
        return this.get(this.endpoint);
    }
    async overview() {
        return this.get("".concat(this.endpoint, "/me"));
    }
    async leaderboard() {
        let limit = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 10;
        return this.get("".concat(this.endpoint, "/leaderboard"), {
            limit
        });
    }
    async record(metric, amount) {
        return this.post("".concat(this.endpoint, "/record"), {
            metric,
            amount
        });
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/achievements");
    }
}
const achievementsService = new AchievementsService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/discussions.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DiscussionsService",
    ()=>DiscussionsService,
    "discussionsService",
    ()=>discussionsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
;
class DiscussionsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    async list() {
        let params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
        return this.get(this.endpoint, params);
    }
    async findOne(id) {
        return this.get("".concat(this.endpoint, "/").concat(id));
    }
    async create(payload) {
        return this.post(this.endpoint, payload);
    }
    async update(id, payload) {
        return this.patch("".concat(this.endpoint, "/").concat(id), payload);
    }
    async remove(id) {
        return this.delete("".concat(this.endpoint, "/").concat(id));
    }
    async reply(id, body) {
        let isAnswer = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
        return this.post("".concat(this.endpoint, "/").concat(id, "/replies"), {
            body,
            isAnswer
        });
    }
    async vote(id, vote) {
        return this.post("".concat(this.endpoint, "/").concat(id, "/vote"), {
            vote
        });
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/discussions");
    }
}
const discussionsService = new DiscussionsService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/ai-tutor.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AiTutorService",
    ()=>AiTutorService,
    "aiTutorService",
    ()=>aiTutorService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
;
class AiTutorService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    async listConversations() {
        return this.get("".concat(this.endpoint, "/conversations"));
    }
    async createConversation(payload) {
        return this.post("".concat(this.endpoint, "/conversations"), payload);
    }
    async getConversation(id) {
        return this.get("".concat(this.endpoint, "/conversations/").concat(id));
    }
    async updateConversation(id, payload) {
        return this.patch("".concat(this.endpoint, "/conversations/").concat(id), payload);
    }
    async deleteConversation(id) {
        return this.delete("".concat(this.endpoint, "/conversations/").concat(id));
    }
    async sendMessage(conversationId, content) {
        return this.post("".concat(this.endpoint, "/conversations/").concat(conversationId, "/messages"), {
            content
        });
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/ai-tutor");
    }
}
const aiTutorService = new AiTutorService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/mock-exams.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MockExamsService",
    ()=>MockExamsService,
    "mockExamsService",
    ()=>mockExamsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
;
class MockExamsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    async list() {
        let includeUnpublished = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : false;
        return this.get(this.endpoint, {
            includeUnpublished: includeUnpublished ? "true" : undefined
        });
    }
    async findOne(id) {
        return this.get("".concat(this.endpoint, "/").concat(id));
    }
    async create(payload) {
        return this.post(this.endpoint, payload);
    }
    async update(id, payload) {
        return this.patch("".concat(this.endpoint, "/").concat(id), payload);
    }
    async remove(id) {
        return this.delete("".concat(this.endpoint, "/").concat(id));
    }
    async start(id) {
        return this.post("".concat(this.endpoint, "/").concat(id, "/start"), {});
    }
    async submit(attemptId, payload) {
        return this.post("".concat(this.endpoint, "/attempts/").concat(attemptId, "/submit"), payload);
    }
    async myAttempts() {
        return this.get("".concat(this.endpoint, "/my-attempts"));
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/mock-exams");
    }
}
const mockExamsService = new MockExamsService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/study-groups.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StudyGroupsService",
    ()=>StudyGroupsService,
    "studyGroupsService",
    ()=>studyGroupsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
;
class StudyGroupsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    async list() {
        let opts = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
        return this.get(this.endpoint, {
            mine: opts.mineOnly ? "true" : undefined
        });
    }
    async findOne(id) {
        return this.get("".concat(this.endpoint, "/").concat(id));
    }
    async create(payload) {
        return this.post(this.endpoint, payload);
    }
    async update(id, payload) {
        return this.patch("".concat(this.endpoint, "/").concat(id), payload);
    }
    async remove(id) {
        return this.delete("".concat(this.endpoint, "/").concat(id));
    }
    async join(id) {
        return this.post("".concat(this.endpoint, "/").concat(id, "/join"), {});
    }
    async joinByCode(inviteCode) {
        return this.post("".concat(this.endpoint, "/join-code"), {
            inviteCode
        });
    }
    async leave(id) {
        return this.post("".concat(this.endpoint, "/").concat(id, "/leave"), {});
    }
    async transferOwnership(id, newOwnerUserId) {
        return this.post("".concat(this.endpoint, "/").concat(id, "/transfer-ownership"), {
            newOwnerUserId
        });
    }
    async listPosts(id) {
        return this.get("".concat(this.endpoint, "/").concat(id, "/posts"));
    }
    async createPost(id, payload) {
        return this.post("".concat(this.endpoint, "/").concat(id, "/posts"), payload);
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/study-groups");
    }
}
const studyGroupsService = new StudyGroupsService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/goals.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GoalsService",
    ()=>GoalsService,
    "goalsService",
    ()=>goalsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
;
class GoalsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    async list() {
        return this.get(this.endpoint);
    }
    async findOne(id) {
        return this.get("".concat(this.endpoint, "/").concat(id));
    }
    async create(payload) {
        return this.post(this.endpoint, payload);
    }
    async update(id, payload) {
        return this.patch("".concat(this.endpoint, "/").concat(id), payload);
    }
    async remove(id) {
        return this.delete("".concat(this.endpoint, "/").concat(id));
    }
    async record(metric) {
        let amount = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1;
        return this.post("".concat(this.endpoint, "/record"), {
            metric,
            amount
        });
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/goals");
    }
}
const goalsService = new GoalsService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/feedback.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FeedbackService",
    ()=>FeedbackService,
    "feedbackService",
    ()=>feedbackService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
;
class FeedbackService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    async listMine() {
        return this.get("".concat(this.endpoint, "/me"));
    }
    async listAll(status) {
        return this.get(this.endpoint, {
            status
        });
    }
    async findOne(id) {
        return this.get("".concat(this.endpoint, "/").concat(id));
    }
    async create(payload) {
        return this.post(this.endpoint, payload);
    }
    async update(id, payload) {
        return this.patch("".concat(this.endpoint, "/").concat(id), payload);
    }
    async reply(id, body, attachmentUrl) {
        return this.post("".concat(this.endpoint, "/").concat(id, "/replies"), {
            body,
            attachmentUrl
        });
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/feedback");
    }
}
const feedbackService = new FeedbackService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/question-reports.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "QuestionReportsService",
    ()=>QuestionReportsService,
    "questionReportsService",
    ()=>questionReportsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
;
class QuestionReportsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    async listMine() {
        return this.get("".concat(this.endpoint, "/me"));
    }
    async listAll() {
        let opts = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
        return this.get(this.endpoint, opts);
    }
    async findOne(id) {
        return this.get("".concat(this.endpoint, "/").concat(id));
    }
    async create(payload) {
        return this.post(this.endpoint, payload);
    }
    async update(id, payload) {
        return this.patch("".concat(this.endpoint, "/").concat(id), payload);
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/question-reports");
    }
}
const questionReportsService = new QuestionReportsService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/index.ts [client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$types$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/types.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$notification$2d$bus$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/notification-bus.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$notifications$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/notifications.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$achievements$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/achievements.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$discussions$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/discussions.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$ai$2d$tutor$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/ai-tutor.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$mock$2d$exams$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/mock-exams.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$study$2d$groups$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/study-groups.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$goals$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/goals.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$feedback$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/feedback.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$question$2d$reports$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/question-reports.service.ts [client] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/realtime/socket.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "disconnectSocket",
    ()=>disconnectSocket,
    "getSocket",
    ()=>getSocket,
    "joinRoom",
    ()=>joinRoom
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/frontent-next/node_modules/next/dist/build/polyfills/process.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$socket$2e$io$2d$client$2f$build$2f$esm$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/socket.io-client/build/esm/index.js [client] (ecmascript) <locals>");
"use client";
;
const API_BASE_URL = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_API_URL || "http://localhost:43817";
let socket = null;
let lastToken = null;
function getSocket() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const token = localStorage.getItem("authToken");
    if (!token) {
        if (socket) {
            socket.disconnect();
            socket = null;
            lastToken = null;
        }
        return null;
    }
    if (socket && lastToken === token && socket.connected) {
        return socket;
    }
    if (socket && lastToken !== token) {
        socket.disconnect();
        socket = null;
    }
    if (!socket) {
        socket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$socket$2e$io$2d$client$2f$build$2f$esm$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["io"])("".concat(API_BASE_URL, "/realtime"), {
            auth: {
                token
            },
            transports: [
                "websocket",
                "polling"
            ],
            reconnection: true,
            reconnectionAttempts: Infinity,
            reconnectionDelay: 1500,
            reconnectionDelayMax: 10_000,
            timeout: 10_000,
            autoConnect: true
        });
        lastToken = token;
    }
    return socket;
}
function disconnectSocket() {
    if (socket) {
        socket.disconnect();
        socket = null;
        lastToken = null;
    }
}
function joinRoom(kind, id) {
    const s = getSocket();
    if (!s) return {
        leave: ()=>undefined
    };
    const send = ()=>s.emit("room:join", {
            kind,
            id
        });
    if (s.connected) send();
    s.on("connect", send);
    return {
        leave: ()=>{
            s.off("connect", send);
            try {
                s.emit("room:leave", {
                    kind,
                    id
                });
            } catch (e) {
            /* noop */ }
        }
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/config/brand.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Product branding — single source of truth for display name.
 * Override with NEXT_PUBLIC_APP_NAME in env (e.g. MedPrepAI).
 */ __turbopack_context__.s([
    "APP_DISPLAY_NAME",
    ()=>APP_DISPLAY_NAME,
    "appPageTitle",
    ()=>appPageTitle
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/frontent-next/node_modules/next/dist/build/polyfills/process.js [client] (ecmascript)");
var _process_env_NEXT_PUBLIC_APP_NAME;
const APP_DISPLAY_NAME = ((_process_env_NEXT_PUBLIC_APP_NAME = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_APP_NAME) === null || _process_env_NEXT_PUBLIC_APP_NAME === void 0 ? void 0 : _process_env_NEXT_PUBLIC_APP_NAME.trim()) || "MedPrepAI";
function appPageTitle(page) {
    return "".concat(page, " - ").concat(APP_DISPLAY_NAME);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/billing/billing.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BillingService",
    ()=>BillingService,
    "billingService",
    ()=>billingService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
class BillingService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    async getPublicPlans() {
        return this.get("/billing/plans/public");
    }
    async getAdminPlans() {
        return this.get("/billing/plans");
    }
    async createPlan(data) {
        return this.post("/billing/plans", data);
    }
    async updatePlan(id, data) {
        return this.patch("/billing/plans/".concat(id), data);
    }
    async deletePlan(id) {
        await this.delete("/billing/plans/".concat(id));
    }
    async getMyBilling() {
        return this.get("/billing/me");
    }
    async getMyFeatures() {
        const res = await this.get("/billing/me/features");
        return res.features;
    }
    async createSetupIntent() {
        return this.post("/billing/setup-intent");
    }
    async getPromotionQuote(planId, billingInterval, promotionCode) {
        return this.post("/billing/promotions/quote", {
            planId,
            billingInterval,
            promotionCode
        });
    }
    async subscribe(planId, billingInterval, options) {
        return this.post("/billing/subscribe", {
            planId,
            billingInterval,
            paymentMethodId: options === null || options === void 0 ? void 0 : options.paymentMethodId,
            promotionCode: options === null || options === void 0 ? void 0 : options.promotionCode
        });
    }
    async getPromotions(params) {
        const qs = params ? "?".concat(new URLSearchParams(params)) : "";
        return this.get("/billing/promotions".concat(qs));
    }
    async createPromotion(data) {
        return this.post("/billing/promotions", data);
    }
    async updatePromotion(id, data) {
        return this.patch("/billing/promotions/".concat(id), data);
    }
    async archivePromotion(id) {
        return this.delete("/billing/promotions/".concat(id));
    }
    async duplicatePromotion(id) {
        return this.post("/billing/promotions/".concat(id, "/duplicate"));
    }
    async getPromotionRedemptions(id) {
        return this.get("/billing/promotions/".concat(id, "/redemptions"));
    }
    /** @deprecated use subscribe with options */ async subscribeLegacy(planId, paymentMethodId, billingInterval) {
        return this.subscribe(planId, billingInterval, {
            paymentMethodId
        });
    }
    async cancel() {
        return this.post("/billing/cancel");
    }
    async resume() {
        return this.post("/billing/resume");
    }
    async changePlan(planId, billingInterval) {
        return this.post("/billing/change-plan", {
            planId,
            billingInterval
        });
    }
    async updatePaymentMethod(paymentMethodId) {
        return this.post("/billing/payment-method", {
            paymentMethodId
        });
    }
    async getAdminSubscriptions() {
        return this.get("/billing/admin/subscriptions");
    }
}
const billingService = new BillingService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/base/api-types.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Common API response types and interfaces
__turbopack_context__.s([]);
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/base/base-data.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BaseDataService",
    ()=>BaseDataService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
class BaseDataService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    /**
   * Get all items with optional filtering and pagination
   */ async getAll(params) {
        return this.get(this.endpoint, params ? params : undefined);
    }
    /**
   * Get a specific item by ID
   */ async getById(id) {
        return this.get("".concat(this.endpoint, "/").concat(id));
    }
    /**
   * Create a new item
   */ async create(data) {
        return this.post(this.endpoint, data);
    }
    /**
   * Update an existing item
   */ async update(id, data) {
        return this.patch("".concat(this.endpoint, "/").concat(id), data);
    }
    /**
   * Soft delete (typically sets inactive / isActive false)
   */ async delete(id) {
        return super.delete("".concat(this.endpoint, "/").concat(id));
    }
    /**
   * Permanently remove an item (hard delete). Backend route: DELETE {endpoint}/permanent/:id
   */ async deletePermanent(id) {
        return super.delete("".concat(this.endpoint, "/permanent/").concat(id));
    }
    /**
   * Get statistics (optional - override in subclasses if needed)
   */ async getStats() {
        return this.get("".concat(this.endpoint, "/stats"));
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/users/users.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UsersService",
    ()=>UsersService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-data.service.ts [client] (ecmascript)");
;
;
class UsersService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$data$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseDataService"] {
    /**
   * Get users with optional filtering and pagination
   */ async getUsers(params) {
        return this.getAll(params);
    }
    /**
   * Get a specific user by ID
   */ async getUser(id) {
        return this.getById(id);
    }
    /**
   * Create a new user
   */ async createUser(userData) {
        return this.create(userData);
    }
    /**
   * Update an existing user
   */ async updateUser(id, userData) {
        return this.update(id, userData);
    }
    /**
   * Get user statistics
   */ async getUserStats() {
        return this.get("".concat(this.endpoint, "/stats"));
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/users");
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/users/users.types.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/index.ts [client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

// Base services
__turbopack_context__.s([
    "api",
    ()=>api
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$types$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/api-types.ts [client] (ecmascript)");
// Auth services - using shared auth service
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [client] (ecmascript)");
// Billing services
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/billing/billing.service.ts [client] (ecmascript)");
// Users services
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$users$2f$users$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/users/users.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$users$2f$users$2e$types$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/users/users.types.ts [client] (ecmascript)");
;
;
;
;
;
;
;
;
const api = {
    auth: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"],
    billing: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["billingService"]
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/types/dashboard.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/LandingPage2/use-landing-v2-actions.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useLandingV2Actions",
    ()=>useLandingV2Actions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/router.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$index$2e$ts__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/index.ts [client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$auth$2f$post$2d$login$2d$route$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/auth/post-login-route.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function useLandingV2Actions() {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [isAuthenticated, setIsAuthenticated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useLandingV2Actions.useEffect": ()=>{
            const checkAuth = {
                "useLandingV2Actions.useEffect.checkAuth": ()=>setIsAuthenticated(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].isAuthenticated())
            }["useLandingV2Actions.useEffect.checkAuth"];
            checkAuth();
            const interval = setInterval(checkAuth, 2000);
            return ({
                "useLandingV2Actions.useEffect": ()=>clearInterval(interval)
            })["useLandingV2Actions.useEffect"];
        }
    }["useLandingV2Actions.useEffect"], []);
    const goToAuth = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useLandingV2Actions.useCallback[goToAuth]": (opts)=>{
            const q = {};
            if ((opts === null || opts === void 0 ? void 0 : opts.mode) === "signup") q.mode = "signup";
            const search = new URLSearchParams(q).toString();
            void router.push(search ? "/auth?".concat(search) : "/auth");
        }
    }["useLandingV2Actions.useCallback[goToAuth]"], [
        router
    ]);
    const openApp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useLandingV2Actions.useCallback[openApp]": ()=>{
            const user = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getCurrentUser();
            const dest = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$auth$2f$post$2d$login$2d$route$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["routeAfterLogin"])(user === null || user === void 0 ? void 0 : user.roles);
            void router.push(dest);
        }
    }["useLandingV2Actions.useCallback[openApp]"], [
        router
    ]);
    const navigateToProgram = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useLandingV2Actions.useCallback[navigateToProgram]": (program)=>{
            void router.push("/landing-page/".concat(program));
        }
    }["useLandingV2Actions.useCallback[navigateToProgram]"], [
        router
    ]);
    const beginPrep = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useLandingV2Actions.useCallback[beginPrep]": ()=>{
            if (isAuthenticated) {
                void router.push("/study/question-bank");
                return;
            }
            goToAuth();
        }
    }["useLandingV2Actions.useCallback[beginPrep]"], [
        goToAuth,
        isAuthenticated,
        router
    ]);
    const homeActions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useLandingV2Actions.useMemo[homeActions]": ()=>({
                isAuthenticated,
                loginLabel: isAuthenticated ? "Open app" : "Sign in",
                primaryCtaLabel: isAuthenticated ? "Go to dashboard" : "Sign in",
                onLogin: ({
                    "useLandingV2Actions.useMemo[homeActions]": ()=>{
                        if (isAuthenticated) openApp();
                        else goToAuth();
                    }
                })["useLandingV2Actions.useMemo[homeActions]"],
                onSignup: ({
                    "useLandingV2Actions.useMemo[homeActions]": ()=>{
                        if (isAuthenticated) openApp();
                        else goToAuth({
                            mode: "signup"
                        });
                    }
                })["useLandingV2Actions.useMemo[homeActions]"],
                onStartTrial: ({
                    "useLandingV2Actions.useMemo[homeActions]": ()=>{
                        if (isAuthenticated) openApp();
                        else goToAuth({
                            mode: "signup"
                        });
                    }
                })["useLandingV2Actions.useMemo[homeActions]"],
                onNavigateToProgram: navigateToProgram
            })
    }["useLandingV2Actions.useMemo[homeActions]"], [
        goToAuth,
        isAuthenticated,
        navigateToProgram,
        openApp
    ]);
    const programActions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useLandingV2Actions.useCallback[programActions]": ()=>({
                isAuthenticated,
                primaryCtaLabel: isAuthenticated ? "Go to dashboard" : "Sign in",
                onLogin: ({
                    "useLandingV2Actions.useCallback[programActions]": ()=>{
                        if (isAuthenticated) openApp();
                        else goToAuth();
                    }
                })["useLandingV2Actions.useCallback[programActions]"],
                onNavigateToProgram: navigateToProgram,
                onBeginPrep: beginPrep
            })
    }["useLandingV2Actions.useCallback[programActions]"], [
        beginPrep,
        goToAuth,
        isAuthenticated,
        navigateToProgram,
        openApp
    ]);
    return {
        homeActions,
        programActions
    };
}
_s(useLandingV2Actions, "8W82BMoPFVNi6Lm0fx7mIR/UUIg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/LandingPage2/LandingPage2.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LandingPage2",
    ()=>LandingPage2,
    "LandingPage2Program",
    ()=>LandingPage2Program,
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$MedPrepAILanding$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/LandingPage2/MedPrepAILanding.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$ProgramBrandLanding$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/LandingPage2/ProgramBrandLanding.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$use$2d$landing$2d$v2$2d$actions$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/LandingPage2/use-landing-v2-actions.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$marketing$2f$marketing$2d$theme$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/marketing/marketing-theme.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function LandingPage2() {
    _s();
    const { homeActions } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$use$2d$landing$2d$v2$2d$actions$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useLandingV2Actions"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$marketing$2f$marketing$2d$theme$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["MarketingThemeShell"], {
        className: "medprep-landing-v2",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$MedPrepAILanding$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["MedPrepAILanding"], {
            actions: homeActions
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/LandingPage2/LandingPage2.tsx",
            lineNumber: 14,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/LandingPage2.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
_s(LandingPage2, "IEGomJ/n/F9KU9yD+xmCD/PJjeQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$use$2d$landing$2d$v2$2d$actions$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useLandingV2Actions"]
    ];
});
_c = LandingPage2;
function LandingPage2Program(param) {
    let { track } = param;
    _s1();
    const { programActions } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$use$2d$landing$2d$v2$2d$actions$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useLandingV2Actions"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$marketing$2f$marketing$2d$theme$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["MarketingThemeShell"], {
        className: "medprep-landing-v2",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$ProgramBrandLanding$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ProgramBrandLanding"], {
            track: track,
            actions: programActions()
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/LandingPage2/LandingPage2.tsx",
            lineNumber: 24,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/LandingPage2/LandingPage2.tsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
_s1(LandingPage2Program, "htOmt0z25vtk/MWwVeYNTt14eBs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$LandingPage2$2f$use$2d$landing$2d$v2$2d$actions$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useLandingV2Actions"]
    ];
});
_c1 = LandingPage2Program;
const __TURBOPACK__default__export__ = LandingPage2;
var _c, _c1;
__turbopack_context__.k.register(_c, "LandingPage2");
__turbopack_context__.k.register(_c1, "LandingPage2Program");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=frontent-next_src_app_6b1ce0ab._.js.map