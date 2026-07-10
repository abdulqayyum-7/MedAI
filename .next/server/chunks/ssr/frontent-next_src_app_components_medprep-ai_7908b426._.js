module.exports = [
"[project]/frontent-next/src/app/components/medprep-ai/modes.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MEDPREP_MODES",
    ()=>MEDPREP_MODES,
    "getModeById",
    ()=>getModeById
]);
const MEDPREP_MODES = [
    {
        id: "let-me-drive",
        title: "Practice Mode",
        heroHeadline: "Master Clinical Skills Through Independent Practice",
        summary: "Independent practice sessions to develop your clinical skills. Work through cases at your own pace without guidance, focusing on building diagnostic reasoning and patient communication abilities.",
        highlights: [
            {
                title: "Independent Learning",
                subtitle: "Practice without guidance"
            },
            {
                title: "Self-Paced Practice",
                subtitle: "Learn at your own speed"
            },
            {
                title: "Skill Building",
                subtitle: "Develop clinical abilities"
            }
        ],
        ctaLabel: "Start Practice",
        standaloneAppPath: "/practice-mode"
    },
    {
        id: "qa",
        title: "Learning Mode",
        heroHeadline: "Master Clinical Skills Through Guided Practice",
        summary: "Guided learning sessions with AI support and educational feedback. Work through cases with real-time guidance, ask questions to AI doctors, and receive detailed explanations to enhance your clinical reasoning skills.",
        highlights: [
            {
                title: "Guided Learning",
                subtitle: "AI-supported education"
            },
            {
                title: "Interactive Cases",
                subtitle: "Real-time feedback"
            },
            {
                title: "Educational Support",
                subtitle: "Detailed explanations"
            }
        ],
        ctaLabel: "Start Learning",
        standaloneAppPath: "/learning-mode"
    },
    {
        id: "ai-evaluation",
        title: "AI Evaluation Mode",
        heroHeadline: "Master Clinical Skills Through AI-Powered Assessment",
        summary: "Comprehensive AI assessment of your clinical performance. Receive detailed scoring, feedback on your diagnostic reasoning, and personalized improvement suggestions to enhance your medical skills.",
        highlights: [
            {
                title: "AI Assessment",
                subtitle: "Comprehensive evaluation"
            },
            {
                title: "Detailed Scoring",
                subtitle: "A-F grade feedback"
            },
            {
                title: "Improvement Insights",
                subtitle: "Personalized suggestions"
            }
        ],
        ctaLabel: "Start Evaluation",
        standaloneAppPath: "/evaluation-mode"
    },
    {
        id: "shadow-mode",
        title: "Shadow Mode",
        heroHeadline: "Observe AI clinical reasoning and replay encounters",
        summary: "Watch an AI physician work through cases: questions, internal reasoning, differentials, and reports, then replay step-by-step for study. Ideal for pattern recognition without being in the hot seat.",
        highlights: [
            {
                title: "AI physician playthrough",
                subtitle: "See questions and reasoning"
            },
            {
                title: "Differentials & reports",
                subtitle: "Aligned with the encounter"
            },
            {
                title: "Replay timeline",
                subtitle: "Step through what happened"
            }
        ],
        ctaLabel: "Start Shadow",
        standaloneAppPath: "/shadow-mode"
    }
];
function getModeById(id) {
    return MEDPREP_MODES.find((m)=>m.id === id);
}
}),
"[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>MedPrepOverviewPage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/link.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$modes$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/modes.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$session$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-session-service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-user.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useBillingFeatures$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/hooks/useBillingFeatures.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$entitlements$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-entitlements.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/arrow-right.js [ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/book-open.js [ssr] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$check$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardCheck$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/clipboard-check.js [ssr] (ecmascript) <export default as ClipboardCheck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/clock.js [ssr] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$crown$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Crown$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/crown.js [ssr] (ecmascript) <export default as Crown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/eye.js [ssr] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$gift$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Gift$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/gift.js [ssr] (ecmascript) <export default as Gift>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/graduation-cap.js [ssr] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$dashboard$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutDashboard$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/layout-dashboard.js [ssr] (ecmascript) <export default as LayoutDashboard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/lock.js [ssr] (ecmascript) <export default as Lock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/message-circle.js [ssr] (ecmascript) <export default as MessageCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/play.js [ssr] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/sparkles.js [ssr] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/stethoscope.js [ssr] (ecmascript) <export default as Stethoscope>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/target.js [ssr] (ecmascript) <export default as Target>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/trending-up.js [ssr] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/cn.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/config/app-shell.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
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
;
const HIGHLIGHT_ICONS = {
    "let-me-drive": [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"]
    ],
    qa: [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"]
    ],
    "ai-evaluation": [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$check$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardCheck$3e$__["ClipboardCheck"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$crown$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Crown$3e$__["Crown"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"]
    ],
    "shadow-mode": [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"]
    ]
};
const MODE_THEME = {
    "let-me-drive": {
        topBar: "from-rose-500 via-orange-500 to-amber-500",
        iconWrap: "bg-rose-100 text-rose-700 ring-rose-200/80 dark:bg-rose-950/50 dark:text-rose-200 dark:ring-rose-800/50",
        highlightRing: "ring-rose-100 bg-white dark:ring-white/10 dark:bg-white/5",
        highlightIcon: "text-rose-600 dark:text-rose-300",
        cardBorder: "border-rose-100/90 dark:border-white/10",
        cardBg: "bg-gradient-to-b from-white to-rose-50/40 dark:from-white/[0.06] dark:to-slate-950/80",
        activeCta: "bg-gradient-to-r from-rose-600 to-orange-600 shadow-md shadow-rose-500/20",
        activeCtaHover: "hover:from-rose-700 hover:to-orange-700 hover:shadow-lg hover:shadow-rose-500/25",
        resumeBadge: "bg-rose-50 text-rose-800 border-rose-100 dark:bg-rose-950/40 dark:text-rose-100 dark:border-rose-800/50"
    },
    qa: {
        topBar: "from-emerald-500 via-teal-500 to-cyan-500",
        iconWrap: "bg-emerald-100 text-emerald-800 ring-emerald-200/80 dark:bg-emerald-950/45 dark:text-emerald-100 dark:ring-emerald-800/50",
        highlightRing: "ring-emerald-100 bg-white dark:ring-white/10 dark:bg-white/5",
        highlightIcon: "text-emerald-600 dark:text-emerald-300",
        cardBorder: "border-emerald-100/90 dark:border-white/10",
        cardBg: "bg-gradient-to-b from-white to-emerald-50/35 dark:from-white/[0.06] dark:to-slate-950/80",
        activeCta: "bg-gradient-to-r from-emerald-600 to-teal-600 shadow-md shadow-emerald-500/20",
        activeCtaHover: "hover:from-emerald-700 hover:to-teal-700 hover:shadow-lg hover:shadow-emerald-500/25",
        resumeBadge: "bg-emerald-50 text-emerald-900 border-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-100 dark:border-emerald-800/50"
    },
    "ai-evaluation": {
        topBar: "from-indigo-500 via-violet-500 to-purple-600",
        iconWrap: "bg-indigo-100 text-indigo-800 ring-indigo-200/80 dark:bg-indigo-950/45 dark:text-indigo-100 dark:ring-indigo-800/50",
        highlightRing: "ring-indigo-100 bg-white dark:ring-white/10 dark:bg-white/5",
        highlightIcon: "text-indigo-600 dark:text-indigo-300",
        cardBorder: "border-indigo-100/90 dark:border-white/10",
        cardBg: "bg-gradient-to-b from-white to-indigo-50/35 dark:from-white/[0.06] dark:to-slate-950/80",
        activeCta: "bg-gradient-to-r from-indigo-600 to-violet-600 shadow-md shadow-indigo-500/20",
        activeCtaHover: "hover:from-indigo-700 hover:to-violet-700 hover:shadow-lg hover:shadow-indigo-500/25",
        resumeBadge: "bg-indigo-50 text-indigo-900 border-indigo-100 dark:bg-indigo-950/40 dark:text-indigo-100 dark:border-indigo-800/50"
    },
    "shadow-mode": {
        topBar: "from-cyan-500 via-sky-600 to-blue-700",
        iconWrap: "bg-cyan-100 text-cyan-800 ring-cyan-200/80 dark:bg-cyan-950/45 dark:text-cyan-100 dark:ring-cyan-800/50",
        highlightRing: "ring-cyan-100 bg-white dark:ring-white/10 dark:bg-white/5",
        highlightIcon: "text-cyan-600 dark:text-cyan-300",
        cardBorder: "border-cyan-100/90 dark:border-white/10",
        cardBg: "bg-gradient-to-b from-white to-cyan-50/35 dark:from-white/[0.06] dark:to-slate-950/80",
        activeCta: "bg-gradient-to-r from-cyan-600 to-sky-700 shadow-md shadow-cyan-500/20",
        activeCtaHover: "hover:from-cyan-700 hover:to-sky-800 hover:shadow-lg hover:shadow-cyan-500/25",
        resumeBadge: "bg-cyan-50 text-cyan-900 border-cyan-100 dark:bg-cyan-950/40 dark:text-cyan-100 dark:border-cyan-800/50"
    }
};
function ModeCardIcon({ modeId }) {
    const Icon = modeId === "let-me-drive" ? __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__["Stethoscope"] : modeId === "qa" ? __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"] : modeId === "shadow-mode" ? __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"] : __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$check$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardCheck$3e$__["ClipboardCheck"];
    const t = MODE_THEME[modeId];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: `flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-2 ring-offset-2 ring-offset-white dark:ring-offset-gray-950 ${t.iconWrap}`,
        "aria-hidden": true,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(Icon, {
            className: "h-5 w-5",
            strokeWidth: 2
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
            lineNumber: 159,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
        lineNumber: 155,
        columnNumber: 5
    }, this);
}
function MedPrepOverviewPage() {
    const [sessions, setSessions] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [caseLimits, setCaseLimits] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const { entitlements, loading } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useBillingFeatures$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["default"])();
    const hasAccess = Boolean(entitlements["medprepai.access"]?.enabled ?? entitlements["medprepai.access"] ?? false);
    const accessOk = caseLimits !== null ? caseLimits.hasMedprepAccess : hasAccess;
    const slugAllowed = (slug)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$entitlements$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["isMedprepSlugAllowed"])(entitlements, slug, accessOk);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const user = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["authService"].getCurrentUser();
        const userId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getClinicalUserId"])(user);
        if (userId && userId !== "anonymous") {
            fetch(`/api/medprep/case-limits?userId=${encodeURIComponent(userId)}`).then((r)=>r.json()).then((j)=>{
                if (j?.success && j?.data) setCaseLimits(j.data);
            }).catch(()=>setCaseLimits(null));
        }
    }, []);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const load = ()=>{
            const user = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["authService"].getCurrentUser();
            const userId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getClinicalUserId"])(user) ?? "anonymous";
            __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$session$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["medprepSessionService"].listSessions(userId).then(setSessions).catch(()=>setSessions([]));
        };
        load();
        const onVisible = ()=>{
            if (document.visibilityState === "visible") load();
        };
        window.addEventListener("focus", load);
        document.addEventListener("visibilitychange", onVisible);
        return ()=>{
            window.removeEventListener("focus", load);
            document.removeEventListener("visibilitychange", onVisible);
        };
    }, []);
    const activeSessions = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>{
        const active = sessions.filter((session)=>session.status === "ACTIVE");
        const ent = entitlements;
        const resumable = active.filter((session)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$entitlements$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["isMedprepSlugAllowed"])(ent, (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$entitlements$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["medprepSessionModeToSlug"])(session.mode), accessOk));
        return resumable.slice(0, 6);
    }, [
        sessions,
        entitlements,
        accessOk
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["APP_PAGE_SHELL"], "min-h-full w-full"),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-white/10 dark:bg-white/5",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8 lg:py-10",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "max-w-2xl space-y-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                        className: "text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400",
                                        children: "Clinical simulation"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                        lineNumber: 233,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                                        className: "text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100",
                                        children: "MedPrepAI"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                        lineNumber: 236,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                        className: "text-base leading-relaxed text-slate-600 dark:text-slate-400",
                                        children: "Pick how you want to work through cases—solo practice, guided learning, or structured evaluation. Your progress and limits follow your subscription."
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                        lineNumber: 239,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                lineNumber: 232,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/dashboard",
                                className: "inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-white/15 dark:hover:bg-white/10",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$dashboard$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutDashboard$3e$__["LayoutDashboard"], {
                                        className: "h-4 w-4 text-slate-500 dark:text-slate-400"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                        lineNumber: 249,
                                        columnNumber: 15
                                    }, this),
                                    "Dashboard"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                lineNumber: 245,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                        lineNumber: 231,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                    lineNumber: 230,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                lineNumber: 229,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6 lg:px-8",
                children: [
                    activeSessions.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("section", {
                        "aria-labelledby": "resume-heading",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "mb-4 flex items-center justify-between gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                                        id: "resume-heading",
                                        className: "text-lg font-semibold text-slate-900 dark:text-slate-100",
                                        children: "Resume a session"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                        lineNumber: 260,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                        className: "text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500",
                                        children: "Active simulations"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                        lineNumber: 266,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                lineNumber: 259,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
                                children: activeSessions.map((session)=>{
                                    const slug = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$entitlements$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["medprepSessionModeToSlug"])(session.mode);
                                    const badge = MODE_THEME[slug]?.resumeBadge ?? "bg-slate-50 text-slate-800 border-slate-200 dark:bg-white/10 dark:text-slate-100 dark:border-white/10";
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$session$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["medprepSessionService"].getContinueUrl(session),
                                        className: "group flex flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm ring-1 ring-slate-950/5 transition-all hover:border-emerald-200/80 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:ring-white/5 dark:hover:border-emerald-500/30",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "flex items-start justify-between gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                        className: "min-w-0 text-sm font-semibold leading-snug text-slate-900 group-hover:text-emerald-800 dark:text-slate-100 dark:group-hover:text-emerald-300",
                                                        children: session.title || session.caseId || "Untitled case"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                        lineNumber: 283,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                        className: "h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-600 dark:group-hover:text-emerald-400"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                        lineNumber: 286,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                lineNumber: 282,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                className: `mt-3 inline-flex w-fit items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${badge}`,
                                                children: session.mode === "PRACTICE" ? "Practice" : session.mode === "LEARNING" ? "Learning" : session.mode === "SHADOW" ? "Shadow" : "Evaluation"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                lineNumber: 288,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, session.id, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                        lineNumber: 277,
                                        columnNumber: 19
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                lineNumber: 270,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                        lineNumber: 258,
                        columnNumber: 11
                    }, this) : null,
                    !loading && !accessOk && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "overflow-hidden rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50 to-orange-50/50 shadow-sm dark:border-amber-500/25 dark:from-amber-950/30 dark:to-orange-950/20 dark:backdrop-blur-md",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "flex gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-200",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                                className: "h-6 w-6"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                lineNumber: 311,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                            lineNumber: 310,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                                                    className: "text-lg font-semibold text-slate-900 dark:text-slate-100",
                                                    children: "MedPrepAI isn't on your current plan"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                    lineNumber: 314,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                    className: "mt-1 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400",
                                                    children: "Upgrade to unlock simulations, case generation, and usage aligned to your package."
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                    lineNumber: 317,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                            lineNumber: 313,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                    lineNumber: 309,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "flex shrink-0 flex-col gap-2 sm:items-end",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/landing-page#pricing",
                                            className: "inline-flex items-center justify-center rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800",
                                            children: "View plans"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                            lineNumber: 324,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/my-subscription",
                                            className: "text-center text-sm font-medium text-slate-700 underline-offset-4 hover:underline sm:text-right dark:text-slate-300",
                                            children: "Manage subscription"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                            lineNumber: 330,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                    lineNumber: 323,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                            lineNumber: 308,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                        lineNumber: 307,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("section", {
                        "aria-labelledby": "modes-heading",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "mb-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                                        id: "modes-heading",
                                        className: "text-lg font-semibold text-slate-900 dark:text-slate-100",
                                        children: "Modes"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                        lineNumber: 343,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                        className: "mt-1 text-sm text-slate-600 dark:text-slate-400",
                                        children: "Included modes depend on your subscription. Locked modes can be unlocked by upgrading."
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                        lineNumber: 349,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                lineNumber: 342,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "grid gap-8 sm:grid-cols-2 xl:grid-cols-4 lg:items-stretch",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$modes$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["MEDPREP_MODES"].map((mode)=>{
                                    const row = caseLimits?.modes?.find((m)=>m.slug === mode.id);
                                    const periodLabel = row?.limitPeriod === "DAY" ? "day" : row?.limitPeriod === "MONTH" ? "month" : "period";
                                    const atCap = !!row && row.enabled && row.limit !== null && row.limit !== undefined && row.used >= row.limit;
                                    const notEntitledToSlug = accessOk && !slugAllowed(mode.id);
                                    const rowBlocks = Boolean(row && !row.enabled);
                                    const modeNotOnPlan = rowBlocks || notEntitledToSlug;
                                    const linkDisabled = loading || !accessOk || notEntitledToSlug || atCap || rowBlocks;
                                    const t = MODE_THEME[mode.id];
                                    const icons = HIGHLIGHT_ICONS[mode.id];
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("article", {
                                        className: `relative flex h-full flex-col overflow-x-hidden rounded-2xl border shadow-sm ring-1 ring-slate-950/[0.04] backdrop-blur-sm dark:ring-white/5 ${t.cardBorder} ${t.cardBg}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: `h-1.5 w-full bg-gradient-to-r ${t.topBar}`,
                                                "aria-hidden": true
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                lineNumber: 384,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "flex flex-1 flex-col p-6 sm:p-7",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                        className: "flex items-start justify-between gap-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ModeCardIcon, {
                                                                modeId: mode.id
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                                lineNumber: 391,
                                                                columnNumber: 23
                                                            }, this),
                                                            modeNotOnPlan ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                className: "inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-100/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-slate-600",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                                                        className: "h-3 w-3"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                                        lineNumber: 394,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    "Locked"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                                lineNumber: 393,
                                                                columnNumber: 25
                                                            }, this) : atCap ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                className: "inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-amber-900",
                                                                children: "Limit reached"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                                lineNumber: 398,
                                                                columnNumber: 25
                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                className: "inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-emerald-800",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                                                        className: "h-3 w-3"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                                        lineNumber: 403,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    "Included"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                                lineNumber: 402,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                        lineNumber: 390,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                                        className: "mt-5 text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100",
                                                        children: mode.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                        lineNumber: 409,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                        className: "mt-2 text-sm font-medium leading-snug text-slate-700 dark:text-slate-300",
                                                        children: mode.heroHeadline
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                        lineNumber: 412,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                        className: "mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400",
                                                        children: mode.summary
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                        lineNumber: 415,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("ul", {
                                                        className: "mt-6 flex flex-col gap-3",
                                                        children: mode.highlights.map((h, i)=>{
                                                            const Hi = icons[i];
                                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                                                className: `flex min-h-[4.5rem] w-full gap-3 rounded-xl p-3.5 ring-1 ${t.highlightRing}`,
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                        className: `mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-50 dark:bg-white/10 ${t.highlightIcon}`,
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(Hi, {
                                                                            className: "h-4 w-4",
                                                                            strokeWidth: 2
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                                            lineNumber: 431,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                                        lineNumber: 428,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                        className: "min-w-0 flex-1 break-words",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                                className: "block text-sm font-semibold leading-snug text-slate-900 dark:text-slate-100",
                                                                                children: h.title
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                                                lineNumber: 434,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                                className: "mt-1 block text-xs leading-relaxed text-slate-600 dark:text-slate-400",
                                                                                children: h.subtitle
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                                                lineNumber: 437,
                                                                                columnNumber: 31
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                                        lineNumber: 433,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, h.title, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                                lineNumber: 424,
                                                                columnNumber: 27
                                                            }, this);
                                                        })
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                        lineNumber: 420,
                                                        columnNumber: 21
                                                    }, this),
                                                    row && accessOk && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                        className: "mt-5 text-xs text-slate-600 dark:text-slate-400",
                                                        children: [
                                                            "Cases this ",
                                                            periodLabel,
                                                            ":",
                                                            " ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                className: "font-semibold tabular-nums text-slate-900 dark:text-slate-100",
                                                                children: row.used
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                                lineNumber: 449,
                                                                columnNumber: 25
                                                            }, this),
                                                            row.limit !== null && row.limit !== undefined ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
                                                                children: [
                                                                    " ",
                                                                    "/",
                                                                    " ",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                        className: "tabular-nums",
                                                                        children: row.limit
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                                        lineNumber: 456,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                className: "text-slate-500",
                                                                children: " · Unlimited"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                                lineNumber: 459,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                        lineNumber: 447,
                                                        columnNumber: 23
                                                    }, this),
                                                    atCap && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                        className: "mt-3 rounded-lg border border-amber-100 bg-amber-50/90 px-3 py-2 text-xs font-medium leading-relaxed text-amber-950",
                                                        children: [
                                                            "You've used all distinct cases for this mode this",
                                                            " ",
                                                            periodLabel,
                                                            ". Limits reset when your billing period rolls over."
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                        lineNumber: 465,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                        className: "mt-auto flex flex-col gap-2 border-t border-slate-200/80 pt-6 dark:border-white/10",
                                                        children: !linkDisabled ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                            href: `/medprep-ai/${mode.id}`,
                                                            className: `inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white transition-all ${t.activeCta} ${t.activeCtaHover}`,
                                                            children: [
                                                                mode.ctaLabel,
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                    className: "h-4 w-4 opacity-90"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                                    lineNumber: 479,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                            lineNumber: 474,
                                                            columnNumber: 25
                                                        }, this) : loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                            className: "flex justify-center rounded-xl border border-slate-200 bg-slate-50 py-3 text-sm text-slate-500",
                                                            children: "Checking access…"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                            lineNumber: 482,
                                                            columnNumber: 25
                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                    className: "inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-100/90 px-4 py-3 text-sm font-semibold text-slate-500",
                                                                    "aria-disabled": true,
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
                                                                            className: "h-4 w-4"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                                            lineNumber: 491,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        modeNotOnPlan || rowBlocks ? "Not included in your plan" : atCap ? "Case limit reached" : "Unavailable"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                                    lineNumber: 487,
                                                                    columnNumber: 27
                                                                }, this),
                                                                (modeNotOnPlan || rowBlocks || !accessOk) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                    href: "/landing-page#pricing",
                                                                    className: "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-colors hover:bg-slate-50",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$gift$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Gift$3e$__["Gift"], {
                                                                            className: "h-4 w-4 text-slate-600"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                                            lineNumber: 503,
                                                                            columnNumber: 31
                                                                        }, this),
                                                                        "Compare plans"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                                    lineNumber: 499,
                                                                    columnNumber: 29
                                                                }, this),
                                                                accessOk && atCap && !modeNotOnPlan && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                    href: "/my-subscription",
                                                                    className: "text-center text-sm font-medium text-slate-700 underline-offset-4 hover:underline",
                                                                    children: "View usage and renewal date"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                                    lineNumber: 508,
                                                                    columnNumber: 29
                                                                }, this)
                                                            ]
                                                        }, void 0, true)
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                        lineNumber: 472,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                                lineNumber: 389,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, mode.id, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                        lineNumber: 380,
                                        columnNumber: 17
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                                lineNumber: 355,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                        lineNumber: 341,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
                lineNumber: 256,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx",
        lineNumber: 228,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "MedPrepSlugGate",
    ()=>MedPrepSlugGate
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/link.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useBillingFeatures$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/hooks/useBillingFeatures.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$entitlements$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-entitlements.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
;
;
function MedPrepSlugGate({ slug, modeLabel, children }) {
    const { entitlements, loading } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useBillingFeatures$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["default"])();
    const hasMedprepModuleAccess = Boolean(entitlements["medprepai.access"]?.enabled ?? entitlements["medprepai.access"] ?? false);
    const modeAllowed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$entitlements$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["isMedprepSlugAllowed"])(entitlements, slug, hasMedprepModuleAccess);
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "flex min-h-[40vh] flex-1 items-center justify-center bg-gray-50 p-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "h-10 w-10 animate-spin rounded-full border-b-2 border-blue-600"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx",
                lineNumber: 35,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx",
            lineNumber: 34,
            columnNumber: 7
        }, this);
    }
    if (!hasMedprepModuleAccess || !modeAllowed) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "flex min-h-[40vh] flex-1 items-center justify-center bg-gray-50 p-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "max-w-lg space-y-4 rounded-xl border border-gray-200 bg-white p-8 text-center shadow-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                        className: "text-xl font-semibold text-gray-900",
                        children: !hasMedprepModuleAccess ? "MedPrepAI isn’t included on your current plan" : `${modeLabel} isn’t included on your current plan`
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx",
                        lineNumber: 44,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                        className: "text-sm leading-relaxed text-gray-600",
                        children: !hasMedprepModuleAccess ? "Upgrade to unlock MedPrepAI modes and case practice." : `Your subscription lists other MedPrep modes, but not ${modeLabel}. Choose an included mode from MedPrep home, or upgrade your plan.`
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx",
                        lineNumber: 49,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap justify-center gap-2 pt-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/my-subscription",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    className: "bg-emerald-600 hover:bg-emerald-700",
                                    children: "View plans and subscription"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx",
                                    lineNumber: 56,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx",
                                lineNumber: 55,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: "/medprep-ai",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "outline",
                                    children: "MedPrep home"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx",
                                    lineNumber: 61,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx",
                                lineNumber: 60,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx",
                        lineNumber: 54,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx",
                lineNumber: 43,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx",
            lineNumber: 42,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
        children: children
    }, void 0, false);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/medprep-ai/LearningModePage.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "LearningModePage",
    ()=>LearningModePage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeLandingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeLandingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeLandingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
function LearningModePage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["MedPrepSlugGate"], {
        slug: "qa",
        modeLabel: "Learning Mode",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeLandingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["ModeLandingPage"], {
            config: {
                title: "Learning Mode",
                subtitle: "Master Clinical Skills Through Guided Practice",
                description: "Guided learning sessions with AI support and educational feedback. Work through cases with real-time guidance, ask questions to AI doctors, and receive detailed explanations to enhance your clinical reasoning skills.",
                highlight1Title: "Guided Learning",
                highlight1Subtitle: "AI-supported education",
                highlight2Title: "Interactive Cases",
                highlight2Subtitle: "Real-time feedback",
                highlight3Title: "Educational Support",
                highlight3Subtitle: "Detailed explanations",
                startLabel: "Start Learning",
                startingLabel: "Starting Learning...",
                startRoute: "/medprep-ai/learn-cases",
                directStartSuccessRoute: (caseId, specialty)=>`/medprep-ai/learn/${caseId}?specialty=${specialty}&generated=true`,
                directStartFallbackRoute: (caseId, specialty)=>`/medprep-ai/learn/${caseId}?specialty=${specialty}`,
                accent: {
                    pageGradient: "bg-gradient-to-br from-emerald-50 via-teal-50 to-green-100",
                    overlayGradient: "bg-gradient-to-r from-green-400/20 to-teal-400/20",
                    iconGradient: "bg-gradient-to-r from-green-500 to-teal-600",
                    subtitleText: "text-green-600",
                    h1Bg: "bg-green-100",
                    h2Bg: "bg-teal-100",
                    h3Bg: "bg-emerald-100",
                    h1Text: "text-green-600",
                    h2Text: "text-teal-600",
                    h3Text: "text-emerald-600",
                    buttonGradient: "bg-gradient-to-r from-green-500 to-teal-600",
                    buttonHoverGradient: "hover:from-green-600 hover:to-teal-700"
                }
            }
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningModePage.tsx",
            lineNumber: 9,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningModePage.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/medprep-ai/QaModePage.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "QaModePage",
    ()=>QaModePage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LearningModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/LearningModePage.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LearningModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LearningModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
function QaModePage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LearningModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["LearningModePage"], {}, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/QaModePage.tsx",
        lineNumber: 4,
        columnNumber: 10
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/medprep-ai/LetMeDriveModePage.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "LetMeDriveModePage",
    ()=>LetMeDriveModePage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeLandingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeLandingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeLandingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
function LetMeDriveModePage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["MedPrepSlugGate"], {
        slug: "let-me-drive",
        modeLabel: "Practice Mode",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeLandingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["ModeLandingPage"], {
            config: {
                title: "Practice Mode",
                subtitle: "Master Clinical Skills Through Independent Practice",
                description: "Independent practice sessions to develop your clinical skills. Work through cases at your own pace without guidance, focusing on building diagnostic reasoning and patient communication abilities.",
                highlight1Title: "Independent Learning",
                highlight1Subtitle: "Practice without guidance",
                highlight2Title: "Self-Paced Practice",
                highlight2Subtitle: "Learn at your own speed",
                highlight3Title: "Skill Building",
                highlight3Subtitle: "Develop clinical abilities",
                startLabel: "Start Practice",
                startingLabel: "Starting Practice...",
                startRoute: "/medprep-ai/practice-cases",
                directStartSuccessRoute: (caseId, specialty)=>`/medprep-ai/practice-nurse-report?caseId=${caseId}&specialty=${specialty}&generated=true`,
                directStartFallbackRoute: (caseId, specialty)=>`/medprep-ai/practice-nurse-report?caseId=${caseId}&specialty=${specialty}`,
                accent: {
                    pageGradient: "bg-gradient-to-br from-primary-50 via-primary-100/80 to-primary-100",
                    overlayGradient: "bg-gradient-to-r from-primary-400/20 to-primary-600/15",
                    iconGradient: "bg-gradient-to-r from-primary-500 to-primary-700",
                    subtitleText: "text-primary-600",
                    h1Bg: "bg-primary-100",
                    h2Bg: "bg-primary-100",
                    h3Bg: "bg-primary-50",
                    h1Text: "text-primary-600",
                    h2Text: "text-primary-600",
                    h3Text: "text-primary-600",
                    buttonGradient: "bg-gradient-to-r from-primary-500 to-primary-700",
                    buttonHoverGradient: "hover:from-primary-600 hover:to-primary-800"
                }
            }
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/LetMeDriveModePage.tsx",
            lineNumber: 9,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/LetMeDriveModePage.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/medprep-ai/PracticeCasesPage.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "PracticeCasesPage",
    ()=>PracticeCasesPage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
function PracticeCasesPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["MedPrepSlugGate"], {
        slug: "let-me-drive",
        modeLabel: "Practice Mode",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["ModeCasesPage"], {
            config: {
                modeTitle: "Practice Mode",
                chooseCaseSubtitle: "Choose Your Practice Case",
                generateDescription: "Generate a custom case for independent practice. Develop your clinical reasoning without guidance or supervision.",
                browseDescription: "Browse existing cases for self-paced practice. Work through cases independently to build your clinical skills.",
                casePurpose: "practice",
                backToModeLabel: "Back to Practice Mode",
                backToModeRoute: "/medprep-ai/let-me-drive",
                routeForGeneratedCase: (caseId)=>`/medprep-ai/practice-nurse-report?caseId=${caseId}&generated=true`,
                routeForSelectedCase: (caseId)=>`/medprep-ai/practice-nurse-report?caseId=${caseId}`,
                routeForChatbotGeneratedCase: (caseId)=>`/medprep-ai/practice-nurse-report?caseId=${caseId}&generated=true`,
                accent: {
                    pageGradient: "bg-gradient-to-br from-primary-50 via-primary-100/80 to-primary-100",
                    overlayGradient: "bg-gradient-to-r from-primary-400/20 to-primary-600/15",
                    iconGradient: "bg-gradient-to-r from-primary-500 to-primary-700",
                    subtitleText: "text-primary-600",
                    genOverlay: "bg-gradient-to-br from-primary-500/10 to-primary-600/10",
                    browseOverlay: "bg-gradient-to-br from-primary-500/10 to-primary-400/10",
                    genIcon: "bg-gradient-to-r from-primary-500 to-primary-700",
                    browseIcon: "bg-gradient-to-r from-primary-500 to-primary-700",
                    feature1Bg: "bg-primary-100",
                    feature1Text: "text-primary-600",
                    feature2Bg: "bg-primary-100",
                    feature2Text: "text-primary-600",
                    feature3Bg: "bg-primary-50",
                    feature3Text: "text-primary-600",
                    feature4Bg: "bg-primary-100",
                    feature4Text: "text-primary-600",
                    ctaGenerate: "bg-gradient-to-r from-primary-500 to-primary-700",
                    ctaGenerateHover: "hover:from-primary-600 hover:to-primary-800",
                    ctaBrowse: "bg-gradient-to-r from-primary-500 to-primary-700",
                    ctaBrowseHover: "hover:from-primary-600 hover:to-primary-800",
                    modeBadgeBg: "bg-primary-50",
                    modeBadgeText: "text-primary-700",
                    modeBadgeBorder: "border-primary-200",
                    hoverTitleText: "group-hover:text-primary-600"
                }
            }
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCasesPage.tsx",
            lineNumber: 9,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCasesPage.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/medprep-ai/PracticeNurseReportPage.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "PracticeNurseReportPage",
    ()=>PracticeNurseReportPage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
function PracticeNurseReportPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["MedPrepSlugGate"], {
        slug: "let-me-drive",
        modeLabel: "Practice Mode",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["ModeNurseReportPage"], {
            config: {
                medprepMode: "PRACTICE",
                modeLabel: "Practice Mode",
                backLabel: "Back to Practice Mode",
                backRoute: "/medprep-ai/let-me-drive",
                startRoute: (caseId)=>`/medprep-ai/case/${caseId}`,
                startButtonLabel: "Begin Practice Session",
                startingButtonLabel: "Starting Practice Session...",
                cardSubtitle: "Practice Case - Nurse Report",
                guidelinesTitle: "Practice Mode Guidelines",
                guidelinesLines: [
                    "• This is a practice session - take your time to think through your approach",
                    "• Focus on developing your clinical reasoning skills",
                    "• Ask questions systematically and build your differential diagnosis",
                    "• No time pressure - learn at your own pace",
                    "• Use this opportunity to practice patient communication",
                    "• Review your performance after completing the case"
                ],
                accent: {
                    spinnerBorder: "border-primary",
                    modeBadgeBg: "bg-primary-50",
                    modeBadgeText: "text-primary-700",
                    modeBadgeBorder: "border-primary-200",
                    headerGradient: "bg-gradient-to-r from-primary-50 to-primary-100/80",
                    headerIconBg: "bg-primary-100",
                    headerIconText: "text-primary-600",
                    headerCaseBadgeText: "text-primary-700",
                    headerCaseBadgeBorder: "border-primary-200",
                    patientSectionBg: "bg-primary-50",
                    patientTitleText: "text-primary-900",
                    patientLabelText: "text-primary-700",
                    patientValueText: "text-primary-900",
                    overviewIconText: "text-primary-600",
                    notesSectionBg: "bg-primary-50/80",
                    notesTitleText: "text-primary-900",
                    notesBodyText: "text-primary-800",
                    assessmentSectionBg: "bg-primary-50/80",
                    assessmentTitleText: "text-primary-900",
                    assessmentBodyText: "text-primary-800",
                    guidelinesSectionBg: "bg-primary-50/80",
                    guidelinesTitleText: "text-primary-900",
                    guidelinesBodyText: "text-primary-800",
                    buttonGradient: "bg-gradient-to-r from-primary-500 to-primary-700",
                    buttonHoverGradient: "hover:from-primary-600 hover:to-primary-800"
                }
            }
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeNurseReportPage.tsx",
            lineNumber: 9,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeNurseReportPage.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "PracticeCaseRoutePage",
    ()=>PracticeCaseRoutePage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/router.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/link.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$fyp$2f$case$2d$chat$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/data-models.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$database$2d$conversation$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/database-conversation-service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-user.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$session$2d$merge$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-session-merge.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/arrow-left.js [ssr] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/cn.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/config/app-shell.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$fyp$2f$case$2d$chat$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$fyp$2f$case$2d$chat$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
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
;
;
;
;
;
const ANON = {
    id: "anonymous",
    email: "student@local",
    name: "Student",
    role: "STUDENT",
    createdAt: new Date(),
    totalPoints: 0,
    level: 1,
    streak: 0,
    lastLogin: new Date()
};
function caseIdFromPathname(pathname) {
    const m = pathname.match(/^\/medprep-ai\/case\/([^/]+)/);
    return m ? decodeURIComponent(m[1]) : null;
}
/** `/medprep-ai/case` supports `?mode=evaluation` (evaluation UX on practice route) — gate by evaluation entitlement in that case. */ function PracticeCaseEntitlementGate({ children }) {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    if (!router.isReady) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["APP_PAGE_SHELL"], "flex flex-1 items-center justify-center p-8"),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "h-10 w-10 animate-spin rounded-full border-b-2 border-primary"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                lineNumber: 44,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
            lineNumber: 43,
            columnNumber: 7
        }, this);
    }
    const evaluationMode = router.query.mode === "evaluation";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["MedPrepSlugGate"], {
        slug: evaluationMode ? "ai-evaluation" : "let-me-drive",
        modeLabel: evaluationMode ? "AI Evaluation Mode" : "Practice Mode",
        children: children
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
        lineNumber: 50,
        columnNumber: 5
    }, this);
}
function CasePageInner() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>(router.asPath || "").split("?")[0] || "", [
        router.asPath
    ]);
    const caseId = caseIdFromPathname(pathname) || "";
    const evaluationMode = router.query.mode === "evaluation";
    const resumeConversationId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$session$2d$merge$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["trimMedprepConversationIdQuery"])(router.query.conversationId) || undefined;
    const [medicalCase, setMedicalCase] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [student, setStudent] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(ANON);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const u = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["authService"].getCurrentUser();
        const mapped = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["toMedPrepUser"])(u);
        setStudent(mapped || ANON);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (!router.isReady || !caseId) return;
        const loadCase = async ()=>{
            setLoading(true);
            setError(null);
            try {
                // Same-tick as auth: do not use React `student` here — it can still be the default ANON
                // from the previous render while `setStudent` from the other effect has not committed yet.
                // Wrong userId → backend 403 Forbidden for owned learning/practice sessions.
                const sessionUser = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["toMedPrepUser"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["authService"].getCurrentUser()) || ANON;
                let resolvedCaseId = caseId;
                if (resumeConversationId) {
                    const resumedConversation = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$database$2d$conversation$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["databaseConversationService"].getConversation(resumeConversationId, sessionUser.id);
                    if (resumedConversation?.caseId && (resolvedCaseId === "unknown" || !__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["sampleCases"].find((c)=>c.id === resolvedCaseId))) {
                        resolvedCaseId = resumedConversation.caseId;
                    }
                }
                const existingCase = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["sampleCases"].find((c)=>c.id === resolvedCaseId);
                if (existingCase) {
                    setMedicalCase(existingCase);
                    setLoading(false);
                    return;
                }
                if (sessionUser.id && sessionUser.id !== "anonymous") {
                    const { fetchResumeSession, caseSnapshotFromSession } = await __turbopack_context__.A("[project]/frontent-next/src/lib/fyp/medprep-persistence-service.ts [ssr] (ecmascript, async loader)");
                    const dbSession = await fetchResumeSession(sessionUser.id, "PRACTICE", resolvedCaseId);
                    const snap = dbSession ? caseSnapshotFromSession(dbSession) : null;
                    if (snap) {
                        setMedicalCase(snap);
                        setLoading(false);
                        return;
                    }
                }
                const response = await fetch(`/api/cases/get?caseId=${encodeURIComponent(resolvedCaseId)}`);
                if (response.ok) {
                    const rawText = await response.text();
                    let data;
                    try {
                        data = rawText ? JSON.parse(rawText) : null;
                    } catch  {
                        setError("Case not found");
                        return;
                    }
                    const payload = data?.caseData ?? data?.case ?? data;
                    if (payload && payload.id) {
                        setMedicalCase(payload);
                    } else {
                        setError("Case not found");
                    }
                } else {
                    setError("Case not found");
                }
            } catch (err) {
                console.error("Error loading case:", err);
                setError("Failed to load case");
            } finally{
                setLoading(false);
            }
        };
        void loadCase();
    // User id for resume is read inside loadCase via authService — not `student` state — to avoid a
    // stale ANON id on the same tick as route hydration (403 Forbidden on learning resume).
    }, [
        router.isReady,
        caseId,
        resumeConversationId
    ]);
    if (!router.isReady) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["APP_PAGE_SHELL"], "flex flex-1 items-center justify-center p-8"),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "h-10 w-10 animate-spin rounded-full border-b-2 border-primary"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                lineNumber: 162,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
            lineNumber: 161,
            columnNumber: 7
        }, this);
    }
    if (!caseId) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["APP_PAGE_SHELL"], "flex flex-1 items-center justify-center p-8"),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["CardTitle"], {
                                children: "Invalid case URL"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                                lineNumber: 172,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["CardDescription"], {
                                children: "Open a case from Practice (Let me drive) to start a session."
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                                lineNumber: 173,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                        lineNumber: 171,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/medprep-ai/let-me-drive",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                        className: "h-4 w-4 mr-2"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                                        lineNumber: 178,
                                        columnNumber: 17
                                    }, this),
                                    "Back to Practice"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                                lineNumber: 177,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                            lineNumber: 176,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                        lineNumber: 175,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                lineNumber: 170,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
            lineNumber: 169,
            columnNumber: 7
        }, this);
    }
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["APP_PAGE_SHELL"], "flex flex-1 items-center justify-center p-8"),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                    className: "p-8 text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-primary"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                            lineNumber: 193,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                            className: "text-gray-600 dark:text-slate-400",
                            children: "Loading case..."
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                            lineNumber: 194,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                    lineNumber: 192,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                lineNumber: 191,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
            lineNumber: 190,
            columnNumber: 7
        }, this);
    }
    if (error || !medicalCase) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["APP_PAGE_SHELL"], "flex flex-1 items-center justify-center p-8"),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["CardHeader"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["CardTitle"], {
                                children: "Case Not Found"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                                lineNumber: 206,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["CardDescription"], {
                                children: error || "The requested case could not be found."
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                                lineNumber: 207,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                        lineNumber: 205,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["CardContent"], {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/medprep-ai/let-me-drive",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                        className: "h-4 w-4 mr-2"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                                        lineNumber: 212,
                                        columnNumber: 17
                                    }, this),
                                    "Back to Practice"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                                lineNumber: 211,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                            lineNumber: 210,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                        lineNumber: 209,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                lineNumber: 204,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
            lineNumber: 203,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "flex h-full min-h-0 flex-1 flex-col",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$fyp$2f$case$2d$chat$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["CaseChat"], {
            medicalCase: medicalCase,
            student: student,
            evaluationMode: evaluationMode,
            resumeConversationId: resumeConversationId
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
            lineNumber: 224,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
        lineNumber: 223,
        columnNumber: 5
    }, this);
}
function PracticeCaseRoutePage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(PracticeCaseEntitlementGate, {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["Suspense"], {
            fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["APP_PAGE_SHELL"], "flex flex-1 items-center justify-center p-8"),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "h-10 w-10 animate-spin rounded-full border-b-2 border-primary"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                    lineNumber: 240,
                    columnNumber: 13
                }, void 0)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                lineNumber: 239,
                columnNumber: 11
            }, void 0),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(CasePageInner, {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
                lineNumber: 244,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
            lineNumber: 237,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx",
        lineNumber: 236,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "LearningCaseRoutePage",
    ()=>LearningCaseRoutePage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/router.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/link.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$learning$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/learning-service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$session$2d$merge$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-session-merge.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$institution$2d$case$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/institution-case.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$case$2d$validation$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/case-validation.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$fyp$2f$learning$2d$interface$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/arrow-left.js [ssr] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-user.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/cn.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/config/app-shell.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$learning$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$fyp$2f$learning$2d$interface$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$learning$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$fyp$2f$learning$2d$interface$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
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
;
;
;
;
;
function caseIdFromPathname(pathname) {
    const m = pathname.match(/^\/medprep-ai\/learn\/([^/]+)/);
    return m ? decodeURIComponent(m[1]) : null;
}
function LearningCaseRoutePage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["MedPrepSlugGate"], {
        slug: "qa",
        modeLabel: "Learning Mode",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(LearningCaseRoutePageInner, {}, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
            lineNumber: 27,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
function LearningCaseRoutePageInner() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>(router.asPath || "").split("?")[0] || "", [
        router.asPath
    ]);
    const caseId = caseIdFromPathname(pathname) || "";
    const conversationIdFromQuery = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>{
        const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$session$2d$merge$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["trimMedprepConversationIdQuery"])(router.query.conversationId);
        return id.length > 0 ? id : null;
    }, [
        router.query.conversationId
    ]);
    const [userId, setUserId] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("anonymous");
    const [session, setSession] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [medicalCase, setMedicalCase] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [hydratedFromDatabase, setHydratedFromDatabase] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const sync = ()=>{
            const u = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["authService"].getCurrentUser();
            setUserId((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getClinicalUserId"])(u) ?? "anonymous");
        };
        sync();
        const t = window.setTimeout(sync, 400);
        return ()=>clearTimeout(t);
    }, []);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (!router.isReady || !caseId) return;
        let cancelled = false;
        const run = async ()=>{
            setIsLoading(true);
            let resolved = userId && userId !== "anonymous" ? await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$institution$2d$case$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["resolveMedicalCase"])(caseId, {
                userId,
                mode: "LEARNING"
            }) : null;
            if (!resolved) {
                if (!cancelled) setIsLoading(false);
                return;
            }
            const mc = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$case$2d$validation$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["CaseValidationService"].validateAndFixCase(resolved);
            if (!cancelled) setMedicalCase(mc);
            if (conversationIdFromQuery && userId && userId !== "anonymous") {
                try {
                    const fromDb = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$learning$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["learningService"].getLearningSessionFromDatabase(conversationIdFromQuery, userId, mc);
                    if (!cancelled && fromDb) {
                        const sid = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$learning$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["learningService"].normalizeStudentId(userId);
                        if (sid) fromDb.studentId = sid;
                        setSession(fromDb);
                        setHydratedFromDatabase(true);
                        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$learning$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["learningService"].saveLearningSession(fromDb).catch(console.error);
                        setIsLoading(false);
                        return;
                    }
                } catch (e) {
                    console.error("Learning DB hydrate failed", e);
                }
            }
            if (cancelled) return;
            const fromDb = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$learning$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["learningService"].resolveLearningSessionFromDatabase(caseId, userId, conversationIdFromQuery, mc);
            if (fromDb) {
                const sid = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$learning$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["learningService"].normalizeStudentId(userId);
                if (sid) fromDb.studentId = sid;
                if (!cancelled) {
                    setSession(fromDb);
                    setHydratedFromDatabase(true);
                    setIsLoading(false);
                }
                return;
            }
            const sid = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$learning$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["learningService"].normalizeStudentId(userId);
            const newSession = {
                id: `learn_${caseId}`,
                caseId,
                disease: mc.disease,
                patientProfile: mc.patientProfile,
                conversation: [],
                isComplete: false,
                createdAt: new Date().toISOString(),
                studentId: sid
            };
            if (!cancelled) {
                setSession(newSession);
                setHydratedFromDatabase(false);
                if (sid) {
                    const { startMedprepSession } = await __turbopack_context__.A("[project]/frontent-next/src/lib/fyp/medprep-persistence-service.ts [ssr] (ecmascript, async loader)");
                    const started = await startMedprepSession({
                        userId: sid,
                        mode: "LEARNING",
                        caseId,
                        title: mc.title,
                        caseSnapshot: mc
                    });
                    if (started?.id) {
                        newSession.conversationId = started.id;
                        setSession({
                            ...newSession
                        });
                    }
                }
                void __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$learning$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["learningService"].saveLearningSession(newSession);
                setIsLoading(false);
            }
        };
        void run();
        return ()=>{
            cancelled = true;
        };
    }, [
        router.isReady,
        caseId,
        userId,
        conversationIdFromQuery
    ]);
    const handleSessionUpdate = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((updatedSession)=>{
        const sid = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$learning$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["learningService"].normalizeStudentId(userId);
        const next = sid && updatedSession.studentId !== sid ? {
            ...updatedSession,
            studentId: sid
        } : updatedSession;
        setSession(next);
        void __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$learning$2d$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["learningService"].saveLearningSession(next);
    }, [
        userId
    ]);
    if (!router.isReady) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["APP_PAGE_SHELL"], "flex flex-1 items-center justify-center p-8"),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "h-10 w-10 animate-spin rounded-full border-b-2 border-primary"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
                lineNumber: 175,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
            lineNumber: 174,
            columnNumber: 7
        }, this);
    }
    if (!caseId) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["APP_PAGE_SHELL"], "flex flex-1 items-center justify-center p-8"),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "max-w-md text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                        className: "mb-2 text-xl font-bold text-gray-900 dark:text-slate-100",
                        children: "Invalid learning URL"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
                        lineNumber: 189,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                        className: "mb-6 text-gray-600 dark:text-slate-400",
                        children: "Open a case from Learning (Q&A) to start a session."
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
                        lineNumber: 192,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/medprep-ai/qa",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                    className: "mr-2 h-4 w-4"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
                                    lineNumber: 197,
                                    columnNumber: 15
                                }, this),
                                "Back to Learning"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
                            lineNumber: 196,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
                        lineNumber: 195,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
                lineNumber: 188,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
            lineNumber: 182,
            columnNumber: 7
        }, this);
    }
    if (isLoading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["APP_PAGE_SHELL"], "flex flex-1 items-center justify-center"),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-primary"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
                        lineNumber: 215,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                        className: "text-gray-600 dark:text-slate-400",
                        children: "Loading learning session..."
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
                        lineNumber: 216,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
                lineNumber: 214,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
            lineNumber: 208,
            columnNumber: 7
        }, this);
    }
    if (!session) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["APP_PAGE_SHELL"], "flex flex-1 items-center justify-center"),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                        className: "mb-4 text-2xl font-bold text-gray-900 dark:text-slate-100",
                        children: "Case Not Found"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
                        lineNumber: 231,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                        className: "mb-6 text-gray-600 dark:text-slate-400",
                        children: "The requested learning case could not be found."
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
                        lineNumber: 234,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                        href: "/medprep-ai/qa",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                    className: "mr-2 h-4 w-4"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
                                    lineNumber: 239,
                                    columnNumber: 15
                                }, this),
                                "Back to Learning"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
                            lineNumber: 238,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
                        lineNumber: 237,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
                lineNumber: 230,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
            lineNumber: 224,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["APP_PAGE_SHELL"], "flex h-full min-h-0 flex-1 flex-col overflow-hidden"),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$fyp$2f$learning$2d$interface$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["LearningInterface"], {
            session: session,
            onSessionUpdate: handleSessionUpdate,
            medicalCase: medicalCase,
            hydratedFromDatabase: hydratedFromDatabase
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
            lineNumber: 255,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx",
        lineNumber: 249,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/medprep-ai/LearnCasesPage.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "LearnCasesPage",
    ()=>LearnCasesPage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
function LearnCasesPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["MedPrepSlugGate"], {
        slug: "qa",
        modeLabel: "Learning Mode",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["ModeCasesPage"], {
            config: {
                modeTitle: "Learning Mode",
                chooseCaseSubtitle: "Choose Your Learning Case",
                generateDescription: "Generate a custom case with AI guidance and educational support. Ask questions to AI doctors and receive detailed explanations.",
                browseDescription: "Browse existing cases with AI guidance. Learn from educational SOAP notes, ask questions to AI doctors, and receive real-time feedback.",
                casePurpose: "learning",
                backToModeLabel: "Back to Learning Mode",
                backToModeRoute: "/medprep-ai/learning-mode",
                routeForGeneratedCase: (caseId)=>`/medprep-ai/learning-nurse-report?caseId=${caseId}&generated=true`,
                routeForSelectedCase: (caseId)=>`/medprep-ai/learning-nurse-report?caseId=${caseId}`,
                routeForChatbotGeneratedCase: (caseId)=>`/medprep-ai/learn/${caseId}?generated=true`,
                accent: {
                    pageGradient: "bg-gradient-to-br from-emerald-50 via-teal-50 to-green-100",
                    overlayGradient: "bg-gradient-to-r from-green-400/20 to-teal-400/20",
                    iconGradient: "bg-gradient-to-r from-green-500 to-teal-600",
                    subtitleText: "text-green-600",
                    genOverlay: "bg-gradient-to-br from-teal-500/10 to-green-500/10",
                    browseOverlay: "bg-gradient-to-br from-green-500/10 to-blue-500/10",
                    genIcon: "bg-gradient-to-r from-teal-500 to-green-600",
                    browseIcon: "bg-gradient-to-r from-green-500 to-blue-600",
                    feature1Bg: "bg-teal-100",
                    feature1Text: "text-teal-600",
                    feature2Bg: "bg-green-100",
                    feature2Text: "text-green-600",
                    feature3Bg: "bg-blue-100",
                    feature3Text: "text-blue-600",
                    feature4Bg: "bg-purple-100",
                    feature4Text: "text-purple-600",
                    ctaGenerate: "bg-gradient-to-r from-teal-500 to-green-600",
                    ctaGenerateHover: "hover:from-teal-600 hover:to-green-700",
                    ctaBrowse: "bg-gradient-to-r from-green-500 to-blue-600",
                    ctaBrowseHover: "hover:from-green-600 hover:to-blue-700",
                    modeBadgeBg: "bg-green-50",
                    modeBadgeText: "text-green-700",
                    modeBadgeBorder: "border-green-200",
                    hoverTitleText: "group-hover:text-green-600"
                }
            }
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearnCasesPage.tsx",
            lineNumber: 9,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearnCasesPage.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/medprep-ai/LearningNurseReportPage.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "LearningNurseReportPage",
    ()=>LearningNurseReportPage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
function LearningNurseReportPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["MedPrepSlugGate"], {
        slug: "qa",
        modeLabel: "Learning Mode",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["ModeNurseReportPage"], {
            config: {
                medprepMode: "LEARNING",
                modeLabel: "Learning Mode",
                backLabel: "Back to Learning Cases",
                backRoute: "/medprep-ai/learn-cases",
                startRoute: (caseId)=>`/medprep-ai/learn/${caseId}`,
                startButtonLabel: "Begin Learning Session",
                startingButtonLabel: "Starting Learning Session...",
                cardSubtitle: "Learning Case - Nurse Report",
                guidelinesTitle: "Learning Mode Guidelines",
                guidelinesLines: [
                    "• This is a guided learning session with educational support",
                    "• Take time to think through your clinical reasoning process",
                    "• Ask questions systematically and build your knowledge",
                    "• Receive real-time feedback and educational insights",
                    "• Learn from each interaction and improve your skills",
                    "• Focus on understanding the underlying medical concepts",
                    "• Use this opportunity to develop your diagnostic approach"
                ],
                accent: {
                    spinnerBorder: "border-green-600",
                    modeBadgeBg: "bg-green-50",
                    modeBadgeText: "text-green-700",
                    modeBadgeBorder: "border-green-200",
                    headerGradient: "bg-gradient-to-r from-green-50 to-teal-50",
                    headerIconBg: "bg-green-100",
                    headerIconText: "text-green-600",
                    headerCaseBadgeText: "text-green-700",
                    headerCaseBadgeBorder: "border-green-200",
                    patientSectionBg: "bg-green-50",
                    patientTitleText: "text-green-900",
                    patientLabelText: "text-green-700",
                    patientValueText: "text-green-900",
                    overviewIconText: "text-green-600",
                    notesSectionBg: "bg-blue-50",
                    notesTitleText: "text-blue-900",
                    notesBodyText: "text-blue-800",
                    assessmentSectionBg: "bg-teal-50",
                    assessmentTitleText: "text-teal-900",
                    assessmentBodyText: "text-teal-800",
                    guidelinesSectionBg: "bg-purple-50",
                    guidelinesTitleText: "text-purple-900",
                    guidelinesBodyText: "text-purple-800",
                    buttonGradient: "bg-gradient-to-r from-green-500 to-teal-600",
                    buttonHoverGradient: "hover:from-green-600 hover:to-teal-700"
                }
            }
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningNurseReportPage.tsx",
            lineNumber: 9,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/LearningNurseReportPage.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/medprep-ai/EvaluationModePage.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "EvaluationModePage",
    ()=>EvaluationModePage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeLandingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeLandingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeLandingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
function EvaluationModePage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["MedPrepSlugGate"], {
        slug: "ai-evaluation",
        modeLabel: "AI Evaluation Mode",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeLandingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["ModeLandingPage"], {
            config: {
                title: "AI Evaluation Mode",
                subtitle: "Master Clinical Skills Through AI-Powered Assessment",
                description: "Comprehensive AI assessment of your clinical performance. Receive detailed scoring, feedback on your diagnostic reasoning, and personalized improvement suggestions to enhance your medical skills.",
                highlight1Title: "AI Assessment",
                highlight1Subtitle: "Comprehensive evaluation",
                highlight2Title: "Detailed Scoring",
                highlight2Subtitle: "A-F grade feedback",
                highlight3Title: "Improvement Insights",
                highlight3Subtitle: "Personalized suggestions",
                startLabel: "Start Evaluation",
                startingLabel: "Starting Evaluation...",
                startRoute: "/medprep-ai/evaluation-cases",
                directStartSuccessRoute: (caseId, specialty)=>`/medprep-ai/evaluation?caseId=${caseId}&specialty=${specialty}&generated=true`,
                directStartFallbackRoute: (caseId, specialty)=>`/medprep-ai/evaluation?caseId=${caseId}&specialty=${specialty}`,
                accent: {
                    pageGradient: "bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100",
                    overlayGradient: "bg-gradient-to-r from-blue-400/20 to-indigo-400/20",
                    iconGradient: "bg-gradient-to-r from-blue-500 to-indigo-600",
                    subtitleText: "text-blue-600",
                    h1Bg: "bg-blue-100",
                    h2Bg: "bg-indigo-100",
                    h3Bg: "bg-purple-100",
                    h1Text: "text-blue-600",
                    h2Text: "text-indigo-600",
                    h3Text: "text-purple-600",
                    buttonGradient: "bg-gradient-to-r from-blue-500 to-indigo-600",
                    buttonHoverGradient: "hover:from-blue-600 hover:to-indigo-700"
                }
            }
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/EvaluationModePage.tsx",
            lineNumber: 9,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/EvaluationModePage.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/medprep-ai/ShadowModePage.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "ShadowModePage",
    ()=>ShadowModePage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/brain.js [ssr] (ecmascript) <export default as Brain>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/eye.js [ssr] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$history$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__History$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/history.js [ssr] (ecmascript) <export default as History>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeLandingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeLandingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeLandingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
;
function ShadowModePage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["MedPrepSlugGate"], {
        slug: "shadow-mode",
        modeLabel: "Shadow Mode",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeLandingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["ModeLandingPage"], {
            config: {
                title: "Shadow Mode",
                subtitle: "Observe AI clinical reasoning and replay full encounters",
                description: "Follow an AI physician through a case: history, internal reasoning, differentials, investigations, and documentation—then step through a replay timeline to consolidate patterns. Ideal for learning clinical flow without being in the hot seat.",
                highlight1Title: "Physician playthrough",
                highlight1Subtitle: "Watch questions and reasoning unfold",
                highlight2Title: "Differentials & workups",
                highlight2Subtitle: "Aligned with each turn",
                highlight3Title: "Replay timeline",
                highlight3Subtitle: "Step through the encounter",
                startLabel: "Start Shadow Mode",
                startingLabel: "Opening Shadow Mode...",
                startRoute: "/medprep-ai/shadow-cases",
                topIcon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"],
                highlightIcons: [
                    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"],
                    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"],
                    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$history$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__History$3e$__["History"]
                ],
                directStartSuccessRoute: (caseId, specialty)=>`/medprep-ai/shadow-play?caseId=${encodeURIComponent(caseId)}&specialty=${encodeURIComponent(specialty)}&generated=true`,
                directStartFallbackRoute: (caseId, specialty)=>`/medprep-ai/shadow-play?caseId=${encodeURIComponent(caseId)}&specialty=${encodeURIComponent(specialty)}`,
                accent: {
                    pageGradient: "bg-gradient-to-br from-slate-50 via-zinc-50 to-slate-100",
                    overlayGradient: "bg-gradient-to-r from-slate-400/15 to-zinc-500/15",
                    iconGradient: "bg-gradient-to-r from-slate-600 to-zinc-700",
                    subtitleText: "text-slate-600",
                    h1Bg: "bg-slate-100",
                    h2Bg: "bg-zinc-100",
                    h3Bg: "bg-slate-50",
                    h1Text: "text-slate-700",
                    h2Text: "text-zinc-700",
                    h3Text: "text-slate-600",
                    buttonGradient: "bg-gradient-to-r from-slate-700 to-zinc-800",
                    buttonHoverGradient: "hover:from-slate-800 hover:to-zinc-900"
                }
            }
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/ShadowModePage.tsx",
            lineNumber: 10,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/ShadowModePage.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/medprep-ai/ShadowCasesPage.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "ShadowCasesPage",
    ()=>ShadowCasesPage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
function ShadowCasesPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["MedPrepSlugGate"], {
        slug: "shadow-mode",
        modeLabel: "Shadow Mode",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["ModeCasesPage"], {
            config: {
                modeTitle: "Shadow Mode",
                chooseCaseSubtitle: "Shadow Mode Learning",
                landingIntro: "Practice medical interviews with AI-powered patients. Choose how you'd like to begin your learning journey.",
                generateCardTitle: "Generate Custom Case",
                browseCardTitle: "Select Existing Case",
                generateCtaLabel: "Generate Case",
                browseCtaLabel: "Browse Cases",
                generateDescription: "Create a personalized medical case tailored to your learning needs and specialty focus.",
                browseDescription: "Choose from our curated collection of medical cases across different specialties and difficulty levels.",
                casePurpose: "shadow",
                casePurposeLabel: "Shadow Mode",
                backToModeLabel: "Back to Shadow Mode",
                backToModeRoute: "/medprep-ai/shadow-mode",
                routeForGeneratedCase: (caseId)=>`/medprep-ai/shadow-play?caseId=${encodeURIComponent(caseId)}&generated=true`,
                routeForSelectedCase: (caseId)=>`/medprep-ai/shadow-play?caseId=${encodeURIComponent(caseId)}`,
                routeForChatbotGeneratedCase: (caseId)=>`/medprep-ai/shadow-play?caseId=${encodeURIComponent(caseId)}&generated=true`,
                accent: {
                    pageGradient: "bg-gradient-to-br from-slate-50 via-zinc-50 to-slate-100",
                    overlayGradient: "bg-gradient-to-r from-slate-400/15 to-zinc-500/15",
                    iconGradient: "bg-gradient-to-r from-slate-600 to-zinc-700",
                    subtitleText: "text-slate-600",
                    genOverlay: "bg-gradient-to-br from-slate-500/10 to-zinc-600/10",
                    browseOverlay: "bg-gradient-to-br from-slate-500/10 to-zinc-500/10",
                    genIcon: "bg-gradient-to-r from-slate-600 to-zinc-700",
                    browseIcon: "bg-gradient-to-r from-slate-600 to-zinc-700",
                    feature1Bg: "bg-slate-100",
                    feature1Text: "text-slate-600",
                    feature2Bg: "bg-zinc-100",
                    feature2Text: "text-zinc-600",
                    feature3Bg: "bg-slate-50",
                    feature3Text: "text-slate-600",
                    feature4Bg: "bg-slate-100",
                    feature4Text: "text-slate-600",
                    ctaGenerate: "bg-gradient-to-r from-slate-700 to-zinc-800",
                    ctaGenerateHover: "hover:from-slate-800 hover:to-zinc-900",
                    ctaBrowse: "bg-gradient-to-r from-slate-700 to-zinc-800",
                    ctaBrowseHover: "hover:from-slate-800 hover:to-zinc-900",
                    modeBadgeBg: "bg-slate-50",
                    modeBadgeText: "text-slate-700",
                    modeBadgeBorder: "border-slate-200",
                    hoverTitleText: "group-hover:text-slate-600"
                }
            }
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/ShadowCasesPage.tsx",
            lineNumber: 9,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/ShadowCasesPage.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/medprep-ai/ShadowModePlayPage.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "ShadowModePlayPage",
    ()=>ShadowModePlayPage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$shadow$2d$mode$2d$content$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/shadow/shadow-mode-content.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$shadow$2d$mode$2d$content$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$shadow$2d$mode$2d$content$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
function ShadowModePlayPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["MedPrepSlugGate"], {
        slug: "shadow-mode",
        modeLabel: "Shadow Mode",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "flex min-h-[60vh] flex-1 flex-col overflow-auto",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$shadow$2d$mode$2d$content$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/ShadowModePlayPage.tsx",
                lineNumber: 11,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/ShadowModePlayPage.tsx",
            lineNumber: 10,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/ShadowModePlayPage.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/medprep-ai/EvaluationCasesPage.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "EvaluationCasesPage",
    ()=>EvaluationCasesPage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
function EvaluationCasesPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["MedPrepSlugGate"], {
        slug: "ai-evaluation",
        modeLabel: "AI Evaluation Mode",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["ModeCasesPage"], {
            config: {
                modeTitle: "Evaluation Mode",
                chooseCaseSubtitle: "Choose Your Evaluation Case",
                generateDescription: "Generate a custom case for AI assessment. Receive comprehensive evaluation with detailed scoring and improvement suggestions.",
                browseDescription: "Browse existing cases for AI evaluation. Get detailed scoring (A-F grades), feedback on question quality, and diagnostic reasoning assessment.",
                casePurpose: "evaluation",
                backToModeLabel: "Back to Evaluation Mode",
                backToModeRoute: "/medprep-ai/evaluation-mode",
                routeForGeneratedCase: (caseId)=>`/medprep-ai/evaluation-nurse-report?caseId=${caseId}&generated=true`,
                routeForSelectedCase: (caseId)=>`/medprep-ai/evaluation-nurse-report?caseId=${caseId}`,
                routeForChatbotGeneratedCase: (caseId)=>`/medprep-ai/evaluation-nurse-report?caseId=${caseId}&generated=true`,
                accent: {
                    pageGradient: "bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100",
                    overlayGradient: "bg-gradient-to-r from-blue-400/20 to-indigo-400/20",
                    iconGradient: "bg-gradient-to-r from-blue-500 to-indigo-600",
                    subtitleText: "text-blue-600",
                    genOverlay: "bg-gradient-to-br from-blue-500/10 to-indigo-500/10",
                    browseOverlay: "bg-gradient-to-br from-indigo-500/10 to-purple-500/10",
                    genIcon: "bg-gradient-to-r from-blue-500 to-indigo-600",
                    browseIcon: "bg-gradient-to-r from-indigo-500 to-purple-600",
                    feature1Bg: "bg-blue-100",
                    feature1Text: "text-blue-600",
                    feature2Bg: "bg-indigo-100",
                    feature2Text: "text-indigo-600",
                    feature3Bg: "bg-purple-100",
                    feature3Text: "text-purple-600",
                    feature4Bg: "bg-pink-100",
                    feature4Text: "text-pink-600",
                    ctaGenerate: "bg-gradient-to-r from-blue-500 to-indigo-600",
                    ctaGenerateHover: "hover:from-blue-600 hover:to-indigo-700",
                    ctaBrowse: "bg-gradient-to-r from-indigo-500 to-purple-600",
                    ctaBrowseHover: "hover:from-indigo-600 hover:to-purple-700",
                    modeBadgeBg: "bg-blue-50",
                    modeBadgeText: "text-blue-700",
                    modeBadgeBorder: "border-blue-200",
                    hoverTitleText: "group-hover:text-blue-600"
                }
            }
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/EvaluationCasesPage.tsx",
            lineNumber: 9,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/EvaluationCasesPage.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/medprep-ai/EvaluationNurseReportPage.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "EvaluationNurseReportPage",
    ()=>EvaluationNurseReportPage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
function EvaluationNurseReportPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["MedPrepSlugGate"], {
        slug: "ai-evaluation",
        modeLabel: "AI Evaluation Mode",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shared$2f$ModeNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["ModeNurseReportPage"], {
            config: {
                modeLabel: "AI Evaluation Mode",
                backLabel: "Back to Evaluation Cases",
                backRoute: "/medprep-ai/evaluation-cases",
                startRoute: (caseId, options)=>{
                    const generatedSuffix = options?.generated ? "&generated=true" : "";
                    return `/medprep-ai/evaluation?mode=evaluation&caseId=${caseId}${generatedSuffix}`;
                },
                startButtonLabel: "Begin Evaluation",
                startingButtonLabel: "Starting Evaluation...",
                cardSubtitle: "Evaluation Case - Nurse Report",
                guidelinesTitle: "Evaluation Mode Guidelines",
                guidelinesLines: [
                    "• This is a graded evaluation - perform to the best of your ability",
                    "• Approach the patient systematically and document thoroughly",
                    "• Build a complete differential diagnosis from your history-taking",
                    "• Receive an A-F grade with detailed feedback on your performance",
                    "• Question quality, diagnostic reasoning, and management will be scored",
                    "• Use this opportunity to demonstrate clinical mastery"
                ],
                accent: {
                    spinnerBorder: "border-blue-600",
                    modeBadgeBg: "bg-blue-50",
                    modeBadgeText: "text-blue-700",
                    modeBadgeBorder: "border-blue-200",
                    headerGradient: "bg-gradient-to-r from-blue-50 to-indigo-50",
                    headerIconBg: "bg-blue-100",
                    headerIconText: "text-blue-600",
                    headerCaseBadgeText: "text-blue-700",
                    headerCaseBadgeBorder: "border-blue-200",
                    patientSectionBg: "bg-blue-50",
                    patientTitleText: "text-blue-900",
                    patientLabelText: "text-blue-700",
                    patientValueText: "text-blue-900",
                    overviewIconText: "text-blue-600",
                    notesSectionBg: "bg-indigo-50",
                    notesTitleText: "text-indigo-900",
                    notesBodyText: "text-indigo-800",
                    assessmentSectionBg: "bg-purple-50",
                    assessmentTitleText: "text-purple-900",
                    assessmentBodyText: "text-purple-800",
                    guidelinesSectionBg: "bg-slate-50",
                    guidelinesTitleText: "text-slate-900",
                    guidelinesBodyText: "text-slate-700",
                    buttonGradient: "bg-gradient-to-r from-blue-500 to-indigo-600",
                    buttonHoverGradient: "hover:from-blue-600 hover:to-indigo-700"
                }
            }
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/EvaluationNurseReportPage.tsx",
            lineNumber: 9,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/EvaluationNurseReportPage.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=frontent-next_src_app_components_medprep-ai_7908b426._.js.map