(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ModeLandingPage",
    ()=>ModeLandingPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/book-open.js [client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/graduation-cap.js [client] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/clock.js [client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/target.js [client] (ecmascript) <export default as Target>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/link.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/router.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$session$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-session-service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-user.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/cn.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/config/app-shell.ts [client] (ecmascript)");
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
;
;
function resumeModeFromStartRoute(startRoute) {
    if (startRoute.includes("shadow-play") || startRoute.includes("shadow-session") || startRoute.includes("shadow-cases") || startRoute.includes("shadow-mode")) {
        return "SHADOW";
    }
    if (startRoute.includes("evaluation")) return "EVALUATION";
    if (startRoute.includes("learn") || startRoute.includes("qa") || startRoute.includes("learn-cases")) {
        return "LEARNING";
    }
    return "PRACTICE";
}
function ModeLandingPage(param) {
    let { config } = param;
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [isNavigating, setIsNavigating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [resumeSessions, setResumeSessions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    var _config_topIcon;
    const TopIcon = (_config_topIcon = config.topIcon) !== null && _config_topIcon !== void 0 ? _config_topIcon : __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"];
    var _config_highlightIcons;
    const [Icon1, Icon2, Icon3] = (_config_highlightIcons = config.highlightIcons) !== null && _config_highlightIcons !== void 0 ? _config_highlightIcons : [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"]
    ];
    var _config_backHref;
    const backHref = (_config_backHref = config.backHref) !== null && _config_backHref !== void 0 ? _config_backHref : "/dashboard";
    const decorativeCircle = {
        background: "radial-gradient(circle at center, rgba(var(--color-primary-500-rgb, 16, 185, 129), 0.18) 0%, rgba(var(--color-primary-500-rgb, 16, 185, 129), 0.08) 45%, rgba(var(--color-primary-500-rgb, 16, 185, 129), 0) 75%)"
    };
    const themedButton = {
        background: "linear-gradient(180deg, var(--color-primary-600) 0%, var(--color-primary-700) 100%)",
        boxShadow: "0 10px 24px -8px rgba(var(--color-primary-700-rgb, 4, 120, 87), 0.55)"
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ModeLandingPage.useEffect": ()=>{
            if (!router.isReady) return;
            const caseId = typeof router.query.caseId === "string" ? router.query.caseId : null;
            const directStart = router.query.directStart;
            const specialty = typeof router.query.specialty === "string" ? router.query.specialty : "general";
            if (caseId && directStart === "true") {
                setIsNavigating(true);
                const caseDataFromChatbot = sessionStorage.getItem("currentCase");
                if (caseDataFromChatbot) {
                    try {
                        JSON.parse(caseDataFromChatbot);
                        localStorage.setItem("generatedCase", caseDataFromChatbot);
                        sessionStorage.removeItem("currentCase");
                    } catch (error) {
                        console.error("Error parsing case data:", error);
                    }
                    router.push(config.directStartSuccessRoute(caseId, specialty));
                } else {
                    fetch("/api/cases/get?caseId=".concat(caseId)).then({
                        "ModeLandingPage.useEffect": (response)=>response.json()
                    }["ModeLandingPage.useEffect"]).then({
                        "ModeLandingPage.useEffect": (data)=>{
                            if (data.success && data.caseData) {
                                sessionStorage.setItem("currentCase", JSON.stringify(data.caseData));
                                router.push(config.directStartSuccessRoute(caseId, specialty));
                            } else {
                                router.push(config.directStartFallbackRoute(caseId, specialty));
                            }
                        }
                    }["ModeLandingPage.useEffect"]).catch({
                        "ModeLandingPage.useEffect": ()=>{
                            router.push(config.directStartFallbackRoute(caseId, specialty));
                        }
                    }["ModeLandingPage.useEffect"]);
                }
            }
        }
    }["ModeLandingPage.useEffect"], [
        config,
        router
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ModeLandingPage.useEffect": ()=>{
            const mode = resumeModeFromStartRoute(config.startRoute);
            const loadResume = {
                "ModeLandingPage.useEffect.loadResume": ()=>{
                    const user = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getCurrentUser();
                    var _getClinicalUserId;
                    const userId = (_getClinicalUserId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getClinicalUserId"])(user)) !== null && _getClinicalUserId !== void 0 ? _getClinicalUserId : "anonymous";
                    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$session$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["medprepSessionService"].listSessions(userId).then({
                        "ModeLandingPage.useEffect.loadResume": (sessions)=>{
                            setResumeSessions(sessions.filter({
                                "ModeLandingPage.useEffect.loadResume": (session)=>session.mode === mode && session.status === "ACTIVE"
                            }["ModeLandingPage.useEffect.loadResume"]).slice(0, 6));
                        }
                    }["ModeLandingPage.useEffect.loadResume"]).catch({
                        "ModeLandingPage.useEffect.loadResume": ()=>setResumeSessions([])
                    }["ModeLandingPage.useEffect.loadResume"]);
                }
            }["ModeLandingPage.useEffect.loadResume"];
            loadResume();
            const onVisible = {
                "ModeLandingPage.useEffect.onVisible": ()=>{
                    if (document.visibilityState === "visible") loadResume();
                }
            }["ModeLandingPage.useEffect.onVisible"];
            window.addEventListener("focus", loadResume);
            document.addEventListener("visibilitychange", onVisible);
            return ({
                "ModeLandingPage.useEffect": ()=>{
                    window.removeEventListener("focus", loadResume);
                    document.removeEventListener("visibilitychange", onVisible);
                }
            })["ModeLandingPage.useEffect"];
        }
    }["ModeLandingPage.useEffect"], [
        config.startRoute
    ]);
    const highlights = [
        {
            title: config.highlight1Title,
            subtitle: config.highlight1Subtitle,
            icon: Icon1
        },
        {
            title: config.highlight2Title,
            subtitle: config.highlight2Subtitle,
            icon: Icon2
        },
        {
            title: config.highlight3Title,
            subtitle: config.highlight3Subtitle,
            icon: Icon3
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["APP_PAGE_SHELL"], "relative min-h-screen overflow-x-hidden"),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": true,
                className: "pointer-events-none absolute -top-48 -left-48 h-[520px] w-[520px] rounded-full mp-float-slow",
                style: decorativeCircle
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                lineNumber: 197,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": true,
                className: "pointer-events-none absolute -right-56 -bottom-56 h-[620px] w-[620px] rounded-full mp-float-slower",
                style: decorativeCircle
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                lineNumber: 202,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": true,
                className: "pointer-events-none absolute top-24 right-24 h-[110px] w-[110px] rounded-full mp-pulse-glow",
                style: {
                    background: "radial-gradient(circle, rgba(var(--color-primary-500-rgb, 16, 185, 129), 0.32) 0%, rgba(var(--color-primary-500-rgb, 16, 185, 129), 0) 70%)"
                }
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                lineNumber: 207,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": true,
                className: "pointer-events-none absolute bottom-20 left-20 h-[80px] w-[80px] rounded-full mp-pulse-glow",
                style: {
                    background: "radial-gradient(circle, rgba(var(--color-primary-500-rgb, 16, 185, 129), 0.30) 0%, rgba(var(--color-primary-500-rgb, 16, 185, 129), 0) 70%)",
                    animationDelay: "1.5s"
                }
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                lineNumber: 215,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative container mx-auto flex min-h-screen flex-col justify-start px-6 py-14 md:py-20",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mx-auto w-full max-w-3xl text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-8 flex justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])("flex h-16 w-16 items-center justify-center rounded-2xl", "bg-gradient-to-b from-white to-primary-50", "shadow-[0_8px_24px_-8px_rgba(0,0,0,0.08),inset_0_0_0_1px_rgba(255,255,255,0.6)]", "dark:from-primary-900/55 dark:to-primary-900/30", "dark:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.45),inset_0_0_0_1px_rgba(255,255,255,0.1)]"),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TopIcon, {
                                    className: "h-7 w-7 text-primary-600 dark:text-primary-300",
                                    strokeWidth: 1.75
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                                    lineNumber: 238,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                                lineNumber: 229,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                            lineNumber: 228,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "mb-4 font-serif text-5xl leading-[1.05] font-bold tracking-tight text-gray-900 md:text-6xl dark:text-slate-100",
                            children: config.title
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                            lineNumber: 246,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mb-8 text-base text-gray-600 md:text-[17px] dark:text-slate-400",
                            children: config.subtitle
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                            lineNumber: 251,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mx-auto mb-10 max-w-2xl text-[15px] leading-relaxed text-gray-600 md:text-base dark:text-slate-400",
                            children: config.description
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                            lineNumber: 256,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3",
                            children: highlights.map((param)=>{
                                let { title, subtitle, icon: Icon } = param;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "rounded-2xl border border-black/5 bg-white px-5 py-4 text-left shadow-[0_2px_10px_-4px_rgba(0,0,0,0.06)] dark:border-white/10 dark:bg-white/5 dark:backdrop-blur-md",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-start gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])("flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl", "bg-primary-100/90 ring-1 ring-primary-500/15", "dark:bg-primary-500/20 dark:ring-primary-400/25"),
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                    className: "h-[18px] w-[18px] text-primary-700 dark:text-primary-200",
                                                    strokeWidth: 1.75,
                                                    "aria-hidden": true
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                                                    lineNumber: 275,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                                                lineNumber: 268,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "min-w-0",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-[15px] leading-tight font-semibold text-gray-900 dark:text-slate-100",
                                                        children: title
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                                                        lineNumber: 282,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mt-1.5 text-[13px] leading-snug text-gray-500 dark:text-slate-400",
                                                        children: subtitle
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                                                        lineNumber: 285,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                                                lineNumber: 281,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                                        lineNumber: 267,
                                        columnNumber: 17
                                    }, this)
                                }, title, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                                    lineNumber: 263,
                                    columnNumber: 15
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                            lineNumber: 261,
                            columnNumber: 11
                        }, this),
                        resumeSessions.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-10 rounded-2xl border border-primary-200/80 bg-white/90 p-4 text-left shadow-sm dark:border-white/15 dark:bg-slate-900/70 dark:shadow-none",
                            role: "region",
                            "aria-label": "Resume active sessions",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-center text-sm font-semibold text-primary-900 dark:text-slate-100",
                                    children: "Resume an active session"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                                    lineNumber: 300,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-3 space-y-2",
                                    children: resumeSessions.map((session)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$session$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["medprepSessionService"].getContinueUrl(session),
                                            className: "block rounded-lg border border-primary-200/90 bg-primary-50/80 px-3 py-2.5 text-sm font-medium text-primary-950 shadow-sm transition-colors hover:border-primary-400 hover:bg-primary-100 dark:border-slate-600 dark:bg-slate-800/90 dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-slate-800",
                                            children: session.title || session.caseId || "Untitled case"
                                        }, session.id, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                                            lineNumber: 305,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                                    lineNumber: 303,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                            lineNumber: 295,
                            columnNumber: 13
                        }, this) : null,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col items-center gap-5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: ()=>{
                                        setIsNavigating(true);
                                        router.push(config.startRoute);
                                    },
                                    disabled: isNavigating,
                                    size: "lg",
                                    style: themedButton,
                                    className: "rounded-xl px-10 py-6 text-[15px] font-semibold text-white transition-all duration-200 hover:brightness-105 hover:opacity-95 disabled:opacity-70",
                                    children: isNavigating ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mr-2 h-4 w-4 animate-spin rounded-full border-b-2 border-white"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                                                lineNumber: 331,
                                                columnNumber: 19
                                            }, this),
                                            config.startingLabel
                                        ]
                                    }, void 0, true) : config.startLabel
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                                    lineNumber: 319,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: backHref,
                                    className: "text-sm text-gray-500 transition-colors hover:text-gray-800 dark:text-slate-400 dark:hover:text-slate-200",
                                    children: "Back to Dashboard"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                                    lineNumber: 339,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                            lineNumber: 318,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                    lineNumber: 226,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
                lineNumber: 225,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeLandingPage.tsx",
        lineNumber: 195,
        columnNumber: 5
    }, this);
}
_s(ModeLandingPage, "XDKDudtnNda9FgNXFlGFLPdNV54=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = ModeLandingPage;
var _c;
__turbopack_context__.k.register(_c, "ModeLandingPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ModeCasesPage",
    ()=>ModeCasesPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/data-models.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/select.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$switch$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/switch.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/label.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/sparkles.js [client] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/file-text.js [client] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/stethoscope.js [client] (ecmascript) <export default as Stethoscope>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$line$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LineChart$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/chart-line.js [client] (ecmascript) <export default as LineChart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$toggle$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ToggleRight$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/toggle-right.js [client] (ecmascript) <export default as ToggleRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$grid$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutGrid$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/layout-grid.js [client] (ecmascript) <export default as LayoutGrid>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/database.js [client] (ecmascript) <export default as Database>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sliders$2d$horizontal$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SlidersHorizontal$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/sliders-horizontal.js [client] (ecmascript) <export default as SlidersHorizontal>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/globe.js [client] (ecmascript) <export default as Globe>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/star.js [client] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/link.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/router.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$session$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-session-service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$institution$2d$case$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/institution-case.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$faculty$2f$student$2d$institution$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/faculty/student-institution-api.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$persistence$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-persistence-service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-user.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/cn.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/config/app-shell.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$UIConfigContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/contexts/UIConfigContext.tsx [client] (ecmascript)");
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
function ModeCasesPage(param) {
    let { config } = param;
    var _this = this;
    _s();
    var _config_landingIntro;
    const landingIntro = (_config_landingIntro = config.landingIntro) !== null && _config_landingIntro !== void 0 ? _config_landingIntro : "Select how you want to practice today";
    var _config_generateCardTitle;
    const generateCardTitle = (_config_generateCardTitle = config.generateCardTitle) !== null && _config_generateCardTitle !== void 0 ? _config_generateCardTitle : "Generate New Case";
    var _config_browseCardTitle;
    const browseCardTitle = (_config_browseCardTitle = config.browseCardTitle) !== null && _config_browseCardTitle !== void 0 ? _config_browseCardTitle : "Browse Cases";
    var _config_generateCtaLabel;
    const generateCtaLabel = (_config_generateCtaLabel = config.generateCtaLabel) !== null && _config_generateCtaLabel !== void 0 ? _config_generateCtaLabel : "Create Custom Case";
    var _config_browseCtaLabel;
    const browseCtaLabel = (_config_browseCtaLabel = config.browseCtaLabel) !== null && _config_browseCtaLabel !== void 0 ? _config_browseCtaLabel : "Explore Case Library";
    const { config: uiConfig } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$UIConfigContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["useUIConfigContext"])();
    const isDarkTheme = uiConfig.theme === "dark";
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [currentStep, setCurrentStep] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("landing");
    const [isGeneratingCase, setIsGeneratingCase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [generationError, setGenerationError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [resumeSessions, setResumeSessions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [institutionCases, setInstitutionCases] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [caseFormData, setCaseFormData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        specialty: "random",
        difficultyLevel: "intermediate",
        rareCase: false,
        caseType: "any"
    });
    const decorativeCircle = {
        background: "radial-gradient(circle at center, rgba(var(--color-primary-500-rgb, 16, 185, 129), 0.18) 0%, rgba(var(--color-primary-500-rgb, 16, 185, 129), 0.08) 45%, rgba(var(--color-primary-500-rgb, 16, 185, 129), 0) 75%)"
    };
    const iconTile = {
        background: "linear-gradient(180deg, var(--color-primary-500) 0%, var(--color-primary-700) 100%)",
        boxShadow: "0 8px 20px -8px rgba(var(--color-primary-700-rgb, 4, 120, 87), 0.55)"
    };
    const themedSolidButton = {
        background: "linear-gradient(180deg, var(--color-primary-600) 0%, var(--color-primary-700) 100%)",
        boxShadow: "0 10px 24px -10px rgba(var(--color-primary-700-rgb, 4, 120, 87), 0.55)"
    };
    const persistGeneratedCase = (caseData)=>{
        const serialized = JSON.stringify(caseData);
        try {
            localStorage.setItem("generatedCase", serialized);
            return true;
        } catch (error) {
            // Storage can be full from unrelated app data; reclaim safe keys and retry once.
            if (!(error instanceof DOMException) || error.name !== "QuotaExceededError") {
                console.error("Failed to persist generated case:", error);
                return false;
            }
            console.warn("Local storage quota exceeded. Attempting cleanup and retry...");
            const reclaimKeys = [
                "generatedCase",
                "currentCase",
                "learning_sessions",
                "practice_sessions",
                "evaluation_sessions"
            ];
            for (const key of reclaimKeys){
                try {
                    localStorage.removeItem(key);
                } catch (e) {
                // ignore
                }
            }
            try {
                localStorage.setItem("generatedCase", serialized);
                return true;
            } catch (retryError) {
                console.error("Failed to persist generated case after cleanup:", retryError);
                return false;
            }
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ModeCasesPage.useEffect": ()=>{
            const generatedCaseData = sessionStorage.getItem("currentCase");
            if (!generatedCaseData) return;
            try {
                const caseData = JSON.parse(generatedCaseData);
                const persisted = persistGeneratedCase(caseData);
                sessionStorage.removeItem("currentCase");
                if (persisted) {
                    router.push(config.routeForChatbotGeneratedCase(caseData.id));
                } else {
                    setGenerationError("Unable to save generated case in local storage.");
                }
            } catch (e) {
                sessionStorage.removeItem("currentCase");
            }
        }
    }["ModeCasesPage.useEffect"], [
        config,
        router
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ModeCasesPage.useEffect": ()=>{
            const mode = config.casePurpose === "learning" ? "LEARNING" : config.casePurpose === "evaluation" ? "EVALUATION" : config.casePurpose === "shadow" ? "SHADOW" : "PRACTICE";
            const loadResume = {
                "ModeCasesPage.useEffect.loadResume": ()=>{
                    const user = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getCurrentUser();
                    var _getClinicalUserId;
                    const userId = (_getClinicalUserId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getClinicalUserId"])(user)) !== null && _getClinicalUserId !== void 0 ? _getClinicalUserId : "anonymous";
                    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$session$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["medprepSessionService"].listSessions(userId).then({
                        "ModeCasesPage.useEffect.loadResume": (sessions)=>setResumeSessions(sessions.filter({
                                "ModeCasesPage.useEffect.loadResume": (session)=>session.mode === mode && session.status === "ACTIVE"
                            }["ModeCasesPage.useEffect.loadResume"]).slice(0, 3))
                    }["ModeCasesPage.useEffect.loadResume"]).catch({
                        "ModeCasesPage.useEffect.loadResume": ()=>setResumeSessions([])
                    }["ModeCasesPage.useEffect.loadResume"]);
                }
            }["ModeCasesPage.useEffect.loadResume"];
            loadResume();
            const onVisible = {
                "ModeCasesPage.useEffect.onVisible": ()=>{
                    if (document.visibilityState === "visible") loadResume();
                }
            }["ModeCasesPage.useEffect.onVisible"];
            window.addEventListener("focus", loadResume);
            document.addEventListener("visibilitychange", onVisible);
            return ({
                "ModeCasesPage.useEffect": ()=>{
                    window.removeEventListener("focus", loadResume);
                    document.removeEventListener("visibilitychange", onVisible);
                }
            })["ModeCasesPage.useEffect"];
        }
    }["ModeCasesPage.useEffect"], [
        config.casePurpose
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ModeCasesPage.useEffect": ()=>{
            if (currentStep !== "select") return;
            const mode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$institution$2d$case$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["casePurposeToMedprepMode"])(config.casePurpose);
            void __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$faculty$2f$student$2d$institution$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["studentInstitutionApiService"].listCases(mode).then({
                "ModeCasesPage.useEffect": (rows)=>{
                    const list = Array.isArray(rows) ? rows : [];
                    setInstitutionCases(list.map({
                        "ModeCasesPage.useEffect": (r)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$institution$2d$case$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["institutionCaseToMedicalCase"])(r)
                    }["ModeCasesPage.useEffect"]));
                }
            }["ModeCasesPage.useEffect"]).catch({
                "ModeCasesPage.useEffect": ()=>setInstitutionCases([])
            }["ModeCasesPage.useEffect"]);
        }
    }["ModeCasesPage.useEffect"], [
        currentStep,
        config.casePurpose
    ]);
    const handleGenerateCase = async ()=>{
        setGenerationError(null);
        setIsGeneratingCase(true);
        try {
            var _data_cases;
            const response = await fetch("/api/cases/generate", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    count: 1,
                    specialty: caseFormData.specialty === "random" ? "" : caseFormData.specialty,
                    difficulty: caseFormData.difficultyLevel,
                    forceRare: caseFormData.rareCase,
                    rareProbability: caseFormData.rareCase ? 1.0 : 0.08,
                    caseType: caseFormData.caseType === "any" ? "outpatient" : caseFormData.caseType,
                    useLLM: true
                })
            });
            if (!response.ok) {
                const errorData = await response.json().catch(()=>({}));
                throw new Error("Failed to generate case: ".concat(errorData.details || errorData.error || "Unknown error"));
            }
            const data = await response.json();
            if ((_data_cases = data.cases) === null || _data_cases === void 0 ? void 0 : _data_cases.length) {
                const generatedCase = data.cases[0];
                const user = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getCurrentUser();
                const userId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getClinicalUserId"])(user);
                const mode = config.casePurpose === "learning" ? "LEARNING" : config.casePurpose === "evaluation" ? "EVALUATION" : config.casePurpose === "shadow" ? "SHADOW" : "PRACTICE";
                if (userId) {
                    const { startMedprepSession } = await __turbopack_context__.A("[project]/frontent-next/src/lib/fyp/medprep-persistence-service.ts [client] (ecmascript, async loader)");
                    await startMedprepSession({
                        userId,
                        mode,
                        caseId: generatedCase.id,
                        title: generatedCase.title,
                        isGeneratedCase: true,
                        caseSnapshot: generatedCase
                    });
                }
                router.push(config.routeForGeneratedCase(generatedCase.id));
                return;
            }
            throw new Error("No cases generated");
        } catch (error) {
            console.error("Case generation failed:", error);
            setGenerationError(error instanceof Error ? error.message : "Case generation failed.");
            return;
        } finally{
            setIsGeneratingCase(false);
        }
    };
    const handleCaseSelection = async (caseItem)=>{
        setIsGeneratingCase(true);
        try {
            const user = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getCurrentUser();
            const userId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getClinicalUserId"])(user);
            const mode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$institution$2d$case$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["casePurposeToMedprepMode"])(config.casePurpose);
            const assignmentId = typeof router.query.assignmentId === "string" ? router.query.assignmentId : undefined;
            if (userId) {
                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$persistence$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["startMedprepSession"])({
                    userId,
                    mode,
                    caseId: caseItem.id,
                    title: caseItem.title,
                    caseSnapshot: caseItem,
                    metadata: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$institution$2d$case$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["assignmentStartMetadata"])({
                        assignmentId,
                        institutionCaseId: caseItem.id
                    })
                });
                if (assignmentId) {
                    await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$faculty$2f$student$2d$institution$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["studentInstitutionApiService"].updateAssignmentProgress(assignmentId, {
                        status: "IN_PROGRESS",
                        institutionCaseId: caseItem.id
                    }).catch(()=>undefined);
                }
            }
            let route = config.routeForSelectedCase(caseItem.id);
            if (assignmentId) {
                route += "".concat(route.includes("?") ? "&" : "?", "assignmentId=").concat(encodeURIComponent(assignmentId));
            }
            router.push(route);
        } finally{
            setIsGeneratingCase(false);
        }
    };
    const renderCaseCard = (caseItem, badge)=>{
        const durationLabel = caseItem.difficulty === "beginner" ? "~20m" : caseItem.difficulty === "intermediate" ? "~30m" : "~45m";
        const visibleSymptoms = caseItem.symptoms.slice(0, 3);
        const extraCount = Math.max(caseItem.symptoms.length - 3, 0);
        const difficultyLabel = caseItem.difficulty.charAt(0).toUpperCase() + caseItem.difficulty.slice(1).toLowerCase();
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: ()=>void handleCaseSelection(caseItem),
            disabled: isGeneratingCase,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])("group relative flex h-full min-h-[320px] flex-col overflow-hidden text-left rounded-3xl p-7 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300/50 focus-visible:ring-offset-2 sm:p-8 lg:p-9 cursor-pointer", isDarkTheme ? "border border-white/10 bg-slate-950/75 shadow-black/30 focus-visible:ring-offset-slate-950 hover:border-white/18 hover:shadow-[0_28px_52px_-32px_rgba(0,0,0,0.45)]" : "border border-primary-100 bg-white/90 shadow-[0_20px_44px_-32px_rgba(var(--color-primary-500-rgb),0.45)] hover:border-primary-300/60 hover:shadow-[0_28px_52px_-32px_rgba(var(--color-primary-500-rgb),0.52)] focus-visible:ring-offset-white", isGeneratingCase && "opacity-50 pointer-events-none", badge && (isDarkTheme ? "border-sky-500/40 ring-1 ring-sky-500/20" : "border-sky-300 ring-1 ring-sky-200")),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    "aria-hidden": true,
                    className: "absolute top-0 left-0 z-[1] h-[3px] w-0 bg-primary-700 transition-[width] duration-500 ease-out group-hover:w-full dark:bg-primary-400"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                    lineNumber: 366,
                    columnNumber: 9
                }, this),
                badge ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "mb-2 inline-flex w-fit rounded-full bg-sky-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-sky-800 dark:bg-sky-950/60 dark:text-sky-200",
                    children: badge
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                    lineNumber: 371,
                    columnNumber: 11
                }, this) : null,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start justify-between gap-3 mb-3 lg:mb-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "pr-1 text-[17px] font-bold leading-snug text-slate-900 dark:text-slate-100 sm:text-lg lg:text-xl",
                            children: caseItem.title
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                            lineNumber: 376,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "shrink-0 inline-flex items-center px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold border capitalize tracking-wide ".concat(difficultyBadgeClass(caseItem.difficulty)),
                            children: difficultyLabel
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                            lineNumber: 379,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                    lineNumber: 375,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-[13px] sm:text-sm text-gray-600 dark:text-slate-400 leading-relaxed line-clamp-3 mb-6 lg:mb-7 flex-shrink-0",
                    children: caseItem.description
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                    lineNumber: 387,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-wrap items-end justify-between gap-4 sm:gap-6 mb-6 lg:mb-7",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "min-w-[4.5rem]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[26px] font-bold leading-none tabular-nums tracking-tight text-primary-700 dark:text-primary-300 sm:text-3xl lg:text-[32px]",
                                    children: caseItem.patientProfile.age
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                    lineNumber: 392,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[11px] font-medium uppercase tracking-wider text-gray-400 dark:text-slate-500 sm:text-xs mt-2",
                                    children: "Age"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                    lineNumber: 395,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                            lineNumber: 391,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "min-w-[4.5rem]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[26px] font-bold leading-none tabular-nums tracking-tight text-primary-700 dark:text-primary-300 sm:text-3xl lg:text-[32px]",
                                    children: caseItem.symptoms.length
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                    lineNumber: 400,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[11px] font-medium uppercase tracking-wider text-gray-400 dark:text-slate-500 sm:text-xs mt-2",
                                    children: "Symptoms"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                    lineNumber: 403,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                            lineNumber: 399,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "min-w-[4.5rem]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[26px] font-bold leading-none tabular-nums tracking-tight text-primary-700 dark:text-primary-300 sm:text-3xl lg:text-[32px]",
                                    children: durationLabel
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                    lineNumber: 408,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-[11px] font-medium uppercase tracking-wider text-gray-400 dark:text-slate-500 sm:text-xs mt-2",
                                    children: "Duration"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                    lineNumber: 411,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                            lineNumber: 407,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                    lineNumber: 390,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-6 border-t border-gray-100 dark:border-white/10 lg:mb-7"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                    lineNumber: 416,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-2 gap-x-5 gap-y-1.5 mb-6 text-[13px] sm:text-sm text-gray-600 dark:text-slate-400",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "min-w-0",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "truncate text-[14px] font-semibold text-gray-800 dark:text-slate-200",
                                    children: caseItem.patientProfile.name
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                    lineNumber: 419,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-1 truncate text-[12px] text-gray-500 dark:text-slate-400 sm:text-[13px]",
                                    children: caseItem.patientProfile.gender
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                    lineNumber: 422,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                            lineNumber: 418,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "min-w-0 text-right",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: caseSpecialtyChipClass,
                                children: caseItem.specialty
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                lineNumber: 427,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                            lineNumber: 426,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                    lineNumber: 417,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-auto flex flex-wrap gap-2",
                    children: [
                        visibleSymptoms.map((symptom)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: caseChipClass,
                                children: symptom
                            }, symptom, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                lineNumber: 432,
                                columnNumber: 13
                            }, this)),
                        extraCount > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: caseChipClass,
                            children: [
                                "+",
                                extraCount,
                                " more"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                            lineNumber: 437,
                            columnNumber: 13
                        }, this) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                    lineNumber: 430,
                    columnNumber: 9
                }, this)
            ]
        }, caseItem.id, true, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
            lineNumber: 349,
            columnNumber: 7
        }, this);
    };
    const libraryCases = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sampleCases"].filter((c)=>!institutionCases.some((ic)=>ic.id === c.id));
    const generateFeatures = [
        {
            label: "Specialty selection",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__["Stethoscope"]
        },
        {
            label: "Difficulty levels",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$line$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LineChart$3e$__["LineChart"]
        },
        {
            label: "Rare disease toggle",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$toggle$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ToggleRight$3e$__["ToggleRight"]
        },
        {
            label: "Case types",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$grid$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutGrid$3e$__["LayoutGrid"]
        }
    ];
    const browseFeatures = [
        {
            label: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sampleCases"].length, " pre-built cases"),
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"]
        },
        {
            label: "All difficulty levels",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sliders$2d$horizontal$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__SlidersHorizontal$3e$__["SlidersHorizontal"]
        },
        {
            label: "Multiple specialties",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__["Globe"]
        },
        {
            label: "Rare & common",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"]
        }
    ];
    const renderModePill = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white/85 px-3.5 py-1.5 shadow-[0_8px_20px_-16px_rgba(16,185,129,0.5)] backdrop-blur-sm dark:border-emerald-500/25 dark:bg-white/10",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "w-1.5 h-1.5 rounded-full bg-primary"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                    lineNumber: 463,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "text-[12px] font-medium text-slate-700 tracking-wide dark:text-slate-200",
                    children: config.modeTitle
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                    lineNumber: 464,
                    columnNumber: 7
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
            lineNumber: 462,
            columnNumber: 5
        }, this);
    // Difficulty badge — branch on app theme so pastel light backgrounds never apply in dark mode.
    const difficultyBadgeClass = (difficulty)=>{
        if (isDarkTheme) {
            switch(difficulty){
                case "beginner":
                    return "border border-emerald-500/40 bg-slate-900/90 text-emerald-200";
                case "intermediate":
                    return "border border-amber-500/40 bg-slate-900/90 text-amber-200";
                case "advanced":
                    return "border border-rose-500/40 bg-slate-900/90 text-rose-200";
                default:
                    return "border border-white/15 bg-slate-900/90 text-slate-200";
            }
        }
        switch(difficulty){
            case "beginner":
                return "border-green-200 bg-green-50 text-green-800";
            case "intermediate":
                return "border-amber-200 bg-amber-50 text-amber-800";
            case "advanced":
                return "border-rose-200 bg-rose-50 text-rose-800";
            default:
                return "border-gray-200 bg-gray-100 text-gray-800";
        }
    };
    const caseChipClass = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])("inline-flex items-center rounded-full px-3 py-1.5 text-[11px] font-semibold sm:text-xs", isDarkTheme ? "border border-white/15 bg-slate-900/95 text-slate-100 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]" : "border border-primary-200/70 bg-primary-50 text-primary-900");
    const caseSpecialtyChipClass = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])("inline-flex max-w-[75%] items-center truncate rounded-full px-3.5 py-1.5 text-xs font-bold sm:text-[13px]", isDarkTheme ? "border border-white/18 bg-slate-900/95 text-slate-100 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]" : "border border-primary-200/70 bg-primary-50 text-primary-800");
    // Shared horizontal frame: near full-bleed content so cards use most of the viewport.
    const pageFrameClass = "w-full max-w-none mx-auto px-3 sm:px-4 md:px-5 lg:px-6 xl:px-8 2xl:px-10";
    // Clean inline page header: white bar, title + subtitle left, mode label right (lighter on browse page).
    const renderPageHeader = function(title, subtitle) {
        let modeLabelTone = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "default";
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "sticky top-0 z-20 border-b border-primary-100 bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-white/5",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "".concat(pageFrameClass, " py-5 md:py-6 flex items-start justify-between gap-6"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-[22px] md:text-2xl font-bold text-slate-900 leading-tight tracking-tight dark:text-slate-100",
                                children: title
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                lineNumber: 519,
                                columnNumber: 11
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[13px] text-slate-500 mt-1 dark:text-slate-400",
                                children: subtitle
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                lineNumber: 522,
                                columnNumber: 11
                            }, _this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                        lineNumber: 518,
                        columnNumber: 9
                    }, _this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: modeLabelTone === "muted" ? "text-[13px] font-medium text-gray-400 pt-1 shrink-0 dark:text-slate-500" : "text-[13px] font-medium text-gray-700 dark:text-slate-300 pt-1 shrink-0",
                        children: config.modeTitle
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                        lineNumber: 524,
                        columnNumber: 9
                    }, _this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                lineNumber: 517,
                columnNumber: 7
            }, _this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
            lineNumber: 516,
            columnNumber: 5
        }, _this);
    };
    var _config_casePurposeLabel;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            currentStep === "landing" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["APP_PAGE_SHELL"], "relative min-h-screen overflow-hidden"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": true,
                        className: "pointer-events-none absolute -top-48 -left-48 w-[520px] h-[520px] rounded-full mp-float-slow",
                        style: decorativeCircle
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                        lineNumber: 541,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": true,
                        className: "pointer-events-none absolute -bottom-56 -right-56 w-[620px] h-[620px] rounded-full mp-float-slower",
                        style: decorativeCircle
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                        lineNumber: 546,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": true,
                        className: "pointer-events-none absolute top-1/2 -right-24 w-[260px] h-[260px] rounded-full opacity-50 mp-drift",
                        style: decorativeCircle
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                        lineNumber: 551,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": true,
                        className: "pointer-events-none absolute bottom-12 left-16 w-[120px] h-[120px] rounded-full mp-pulse-glow",
                        style: {
                            background: "radial-gradient(circle, rgba(var(--color-primary-500-rgb, 16, 185, 129), 0.30) 0%, rgba(var(--color-primary-500-rgb, 16, 185, 129), 0) 70%)"
                        }
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                        lineNumber: 556,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative container mx-auto px-6 min-h-screen flex flex-col justify-center py-12",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center mb-10",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex justify-center mb-6",
                                        children: renderModePill()
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                        lineNumber: 567,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "font-serif font-bold tracking-tight text-gray-900 dark:text-slate-100 text-4xl md:text-5xl leading-[1.1] mb-3",
                                        children: config.chooseCaseSubtitle
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                        lineNumber: 568,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-base text-gray-600 dark:text-slate-400",
                                        children: landingIntro
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                        lineNumber: 571,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                lineNumber: 566,
                                columnNumber: 13
                            }, this),
                            resumeSessions.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-8 mx-auto max-w-5xl rounded-2xl border border-primary-100 bg-white/85 p-4 text-left dark:border-primary-500/20 dark:bg-white/5 dark:backdrop-blur-md",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm font-semibold text-primary-900 dark:text-primary-100",
                                        children: "Resume ongoing simulation"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                        lineNumber: 577,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-3 space-y-2",
                                        children: resumeSessions.map((session)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$session$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["medprepSessionService"].getContinueUrl(session),
                                                className: "block rounded-lg border border-primary-200/70 bg-primary-50/50 px-3 py-2 text-sm font-medium text-primary-900 shadow-sm transition-colors hover:border-primary-300/90 hover:bg-primary-100 hover:text-primary-950 dark:border-primary-500/30 dark:bg-primary-900/40 dark:text-primary-100 dark:hover:border-primary-400/35 dark:hover:bg-primary-800/85 dark:hover:text-primary-50",
                                                children: session.title || session.caseId || "Untitled case"
                                            }, session.id, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                lineNumber: 582,
                                                columnNumber: 21
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                        lineNumber: 580,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                lineNumber: 576,
                                columnNumber: 15
                            }, this) : null,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mx-auto grid w-full max-w-5xl grid-cols-1 gap-6 lg:grid-cols-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "group relative overflow-hidden rounded-3xl border border-[#DCEFE5] bg-white/90 shadow-[0_20px_44px_-30px_rgba(16,185,129,0.45)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_56px_-30px_rgba(16,185,129,0.5)] p-8 flex flex-col dark:border-white/10 dark:bg-white/5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "aria-hidden": true,
                                                className: "absolute top-0 left-0 h-[3px] w-0 bg-primary transition-all duration-500 ease-out group-hover:w-full"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                lineNumber: 596,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-12 h-12 rounded-xl flex items-center justify-center mb-6",
                                                style: iconTile,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                                    className: "h-5 w-5 text-white",
                                                    strokeWidth: 2
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                    lineNumber: 604,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                lineNumber: 600,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-[20px] font-bold text-gray-900 dark:text-slate-100 mb-3",
                                                children: generateCardTitle
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                lineNumber: 606,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[14px] text-gray-600 dark:text-slate-400 leading-relaxed mb-6",
                                                children: config.generateDescription
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                lineNumber: 609,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "space-y-3 mb-8 flex-1",
                                                children: generateFeatures.map((param)=>{
                                                    let { label, icon: Icon } = param;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex items-center gap-3 text-[14px] text-gray-700 dark:text-slate-300",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                                className: "h-[18px] w-[18px] text-primary flex-shrink-0",
                                                                strokeWidth: 1.75,
                                                                "aria-hidden": true
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                lineNumber: 618,
                                                                columnNumber: 23
                                                            }, this),
                                                            label
                                                        ]
                                                    }, label, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                        lineNumber: 614,
                                                        columnNumber: 21
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                lineNumber: 612,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                onClick: ()=>setCurrentStep("generate"),
                                                style: themedSolidButton,
                                                className: "w-full text-white rounded-xl py-6 text-[15px] font-semibold hover:opacity-95 hover:brightness-105 transition-all duration-200",
                                                children: generateCtaLabel
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                lineNumber: 627,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                        lineNumber: 595,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "group relative overflow-hidden rounded-3xl border border-[#DCEFE5] bg-white/90 shadow-[0_20px_44px_-30px_rgba(16,185,129,0.45)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_56px_-30px_rgba(16,185,129,0.5)] p-8 flex flex-col dark:border-white/10 dark:bg-white/5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                "aria-hidden": true,
                                                className: "absolute top-0 left-0 h-[3px] w-0 bg-primary transition-all duration-500 ease-out group-hover:w-full"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                lineNumber: 637,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-12 h-12 rounded-xl flex items-center justify-center mb-6",
                                                style: iconTile,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                    className: "h-5 w-5 text-white",
                                                    strokeWidth: 2
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                    lineNumber: 645,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                lineNumber: 641,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-[20px] font-bold text-gray-900 dark:text-slate-100 mb-3",
                                                children: browseCardTitle
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                lineNumber: 647,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[14px] text-gray-600 dark:text-slate-400 leading-relaxed mb-6",
                                                children: config.browseDescription
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                lineNumber: 650,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "space-y-3 mb-8 flex-1",
                                                children: browseFeatures.map((param)=>{
                                                    let { label, icon: Icon } = param;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex items-center gap-3 text-[14px] text-gray-700 dark:text-slate-300",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                                className: "h-[18px] w-[18px] text-primary flex-shrink-0",
                                                                strokeWidth: 1.75,
                                                                "aria-hidden": true
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                lineNumber: 659,
                                                                columnNumber: 23
                                                            }, this),
                                                            label
                                                        ]
                                                    }, label, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                        lineNumber: 655,
                                                        columnNumber: 21
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                lineNumber: 653,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                onClick: ()=>setCurrentStep("select"),
                                                variant: "outline",
                                                className: "w-full rounded-xl border-2 border-primary bg-white py-6 text-[15px] font-semibold text-primary transition-all duration-200 hover:bg-primary/5 dark:border-primary/40 dark:bg-white/10 dark:hover:bg-white/15",
                                                children: browseCtaLabel
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                lineNumber: 668,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                        lineNumber: 636,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                lineNumber: 594,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center mt-10",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: config.backToModeRoute,
                                    className: "text-sm text-gray-500 transition-colors hover:text-gray-800 dark:text-slate-400 dark:hover:text-slate-200",
                                    children: config.backToModeLabel
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                    lineNumber: 679,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                lineNumber: 678,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                        lineNumber: 565,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                lineNumber: 540,
                columnNumber: 9
            }, this),
            currentStep === "generate" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["APP_PAGE_SHELL"], "relative min-h-screen overflow-hidden"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": true,
                        className: "pointer-events-none absolute -top-56 -left-56 w-[560px] h-[560px] rounded-full opacity-70 mp-float-slow",
                        style: decorativeCircle
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                        lineNumber: 693,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": true,
                        className: "pointer-events-none absolute -bottom-64 -right-64 w-[640px] h-[640px] rounded-full opacity-70 mp-float-slower",
                        style: decorativeCircle
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                        lineNumber: 698,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": true,
                        className: "pointer-events-none absolute top-1/3 -right-32 w-[300px] h-[300px] rounded-full opacity-50 mp-drift",
                        style: decorativeCircle
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                        lineNumber: 703,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": true,
                        className: "pointer-events-none absolute bottom-10 left-12 w-[160px] h-[160px] rounded-full opacity-60 mp-pulse-glow",
                        style: decorativeCircle
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                        lineNumber: 708,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        "aria-hidden": true,
                        className: "pointer-events-none absolute top-24 right-24 w-[80px] h-[80px] rounded-full opacity-70 mp-pulse-glow",
                        style: {
                            background: "radial-gradient(circle, rgba(var(--color-primary-500-rgb, 16, 185, 129), 0.35) 0%, rgba(var(--color-primary-500-rgb, 16, 185, 129), 0) 70%)",
                            animationDelay: "1.2s"
                        }
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                        lineNumber: 713,
                        columnNumber: 11
                    }, this),
                    isGeneratingCase && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm dark:bg-black/60",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["APP_GLASS_CARD"], "mx-4 w-full max-w-sm rounded-2xl p-8 shadow-2xl"),
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4",
                                        style: iconTile,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "animate-spin rounded-full h-8 w-8 border-b-2 border-white"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                            lineNumber: 736,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                        lineNumber: 732,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-lg font-bold text-gray-900 dark:text-slate-100 mb-2",
                                        children: "Generating Case"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                        lineNumber: 738,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-gray-600 dark:text-slate-400",
                                        children: "Please wait while we create your custom case..."
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                        lineNumber: 739,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                lineNumber: 731,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                            lineNumber: 725,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                        lineNumber: 724,
                        columnNumber: 13
                    }, this),
                    renderPageHeader("Generate New Case", "Customize your ".concat(config.casePurpose, " case"), "default"),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative py-10 md:py-12 ".concat(pageFrameClass),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mx-auto max-w-2xl mp-fade-up",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative overflow-hidden rounded-3xl border border-[#DCEFE5] bg-white/90 p-8 shadow-[0_24px_60px_-34px_rgba(16,185,129,0.5)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06] md:p-10",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "aria-hidden": true,
                                        className: "pointer-events-none absolute -top-24 -right-16 w-56 h-56 rounded-full opacity-60 mp-pulse-glow",
                                        style: {
                                            background: "radial-gradient(circle, rgba(var(--color-primary-500-rgb, 16, 185, 129), 0.18) 0%, rgba(var(--color-primary-500-rgb, 16, 185, 129), 0) 70%)"
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                        lineNumber: 751,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative text-center mb-8",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4",
                                                style: iconTile,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                                    className: "h-6 w-6 text-white",
                                                    strokeWidth: 2
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                    lineNumber: 766,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                lineNumber: 762,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "text-[22px] font-bold text-gray-900 dark:text-slate-100 mb-1.5 tracking-tight",
                                                children: "Case Configuration"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                lineNumber: 768,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[13px] text-gray-500 dark:text-slate-400",
                                                children: "Configure your case parameters. Leave fields blank for random selection."
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                lineNumber: 771,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                        lineNumber: 761,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative space-y-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Label"], {
                                                        className: "text-[13px] font-semibold text-gray-800 dark:text-slate-200",
                                                        children: "Specialty"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                        lineNumber: 778,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Select"], {
                                                        value: caseFormData.specialty,
                                                        onValueChange: (value)=>setCaseFormData((prev)=>({
                                                                    ...prev,
                                                                    specialty: value
                                                                })),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                                                className: "h-11 rounded-xl border-emerald-200 bg-white text-[14px] transition-colors hover:border-emerald-300 focus:!border-emerald-400 focus:!ring-2 focus:!ring-emerald-300 data-[state=open]:!border-emerald-400 data-[state=open]:!ring-2 data-[state=open]:!ring-emerald-300 dark:border-white/15 dark:bg-white/10 dark:text-slate-100 dark:hover:border-white/25",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectValue"], {
                                                                    placeholder: "Select specialty (or leave blank for random)"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                    lineNumber: 786,
                                                                    columnNumber: 25
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                lineNumber: 785,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectContent"], {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                        value: "random",
                                                                        children: "Random Specialty"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                        lineNumber: 789,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                        value: "Cardiology",
                                                                        children: "Cardiology"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                        lineNumber: 790,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                        value: "Neurology",
                                                                        children: "Neurology"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                        lineNumber: 791,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                        value: "Endocrinology",
                                                                        children: "Endocrinology"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                        lineNumber: 792,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                        value: "Pulmonology",
                                                                        children: "Pulmonology"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                        lineNumber: 793,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                        value: "Gastroenterology",
                                                                        children: "Gastroenterology"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                        lineNumber: 794,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                        value: "Nephrology",
                                                                        children: "Nephrology"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                        lineNumber: 795,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                        value: "Hematology",
                                                                        children: "Hematology"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                        lineNumber: 796,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                        value: "Oncology",
                                                                        children: "Oncology"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                        lineNumber: 797,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                        value: "General Medicine",
                                                                        children: "General Medicine"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                        lineNumber: 798,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                lineNumber: 788,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                        lineNumber: 781,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-[12px] text-gray-400 dark:text-slate-500",
                                                        children: "If left blank → random specialty"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                        lineNumber: 801,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                lineNumber: 777,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Label"], {
                                                        className: "text-[13px] font-semibold text-gray-800 dark:text-slate-200",
                                                        children: "Difficulty Level"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                        lineNumber: 805,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Select"], {
                                                        value: caseFormData.difficultyLevel,
                                                        onValueChange: (value)=>setCaseFormData((prev)=>({
                                                                    ...prev,
                                                                    difficultyLevel: value
                                                                })),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                                                className: "h-11 rounded-xl border-emerald-200 bg-white text-[14px] transition-colors hover:border-emerald-300 focus:!border-emerald-400 focus:!ring-2 focus:!ring-emerald-300 data-[state=open]:!border-emerald-400 data-[state=open]:!ring-2 data-[state=open]:!ring-emerald-300 dark:border-white/15 dark:bg-white/10 dark:text-slate-100 dark:hover:border-white/25",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectValue"], {}, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                    lineNumber: 813,
                                                                    columnNumber: 25
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                lineNumber: 812,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectContent"], {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                        value: "beginner",
                                                                        children: "Beginner — Common diseases, fewer symptoms, more obvious clues"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                        lineNumber: 816,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                        value: "intermediate",
                                                                        children: "Intermediate — Moderate complexity, multiple symptoms"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                        lineNumber: 817,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                        value: "advanced",
                                                                        children: "Advanced — Rare diseases possible, multi-system involvement"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                        lineNumber: 818,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                lineNumber: 815,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                        lineNumber: 808,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                lineNumber: 804,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between gap-6 rounded-2xl border px-4 py-3.5 transition-all duration-300 ".concat(caseFormData.rareCase ? "bg-primary/5 border-primary/30 shadow-[0_8px_24px_-12px_rgba(var(--color-primary-700-rgb,4,120,87),0.35)]" : "border-primary/10 bg-white hover:border-primary/20 dark:border-white/10 dark:bg-white/10 dark:hover:border-white/20"),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Label"], {
                                                                className: "block text-[13px] font-semibold text-gray-800 dark:text-slate-200",
                                                                children: "Rare Disease Case"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                lineNumber: 832,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "mt-0.5 text-[12px] text-gray-500 dark:text-slate-400",
                                                                children: "Include rare diseases like Marfan syndrome, Addison's disease, Wilson's disease"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                lineNumber: 835,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                        lineNumber: 831,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$switch$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Switch"], {
                                                        checked: caseFormData.rareCase,
                                                        onCheckedChange: (checked)=>setCaseFormData((prev)=>({
                                                                    ...prev,
                                                                    rareCase: checked
                                                                })),
                                                        style: caseFormData.rareCase ? {
                                                            backgroundColor: "#16a34a"
                                                        } : undefined,
                                                        className: "data-[state=checked]:!bg-[#16a34a] data-[state=checked]:shadow-[0_0_0_4px_rgba(22,163,74,0.18)] focus-visible:!ring-2 focus-visible:!ring-[#16a34a]/40 transition-shadow"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                        lineNumber: 839,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                lineNumber: 824,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$label$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Label"], {
                                                        className: "text-[13px] font-semibold text-gray-800 dark:text-slate-200",
                                                        children: [
                                                            "Case Type ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-normal text-gray-400 dark:text-slate-500",
                                                                children: "(Optional)"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                lineNumber: 853,
                                                                columnNumber: 33
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                        lineNumber: 852,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Select"], {
                                                        value: caseFormData.caseType,
                                                        onValueChange: (value)=>setCaseFormData((prev)=>({
                                                                    ...prev,
                                                                    caseType: value
                                                                })),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectTrigger"], {
                                                                className: "h-11 rounded-xl border-emerald-200 bg-white text-[14px] transition-colors hover:border-emerald-300 focus:!border-emerald-400 focus:!ring-2 focus:!ring-emerald-300 data-[state=open]:!border-emerald-400 data-[state=open]:!ring-2 data-[state=open]:!ring-emerald-300 dark:border-white/15 dark:bg-white/10 dark:text-slate-100 dark:hover:border-white/25",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectValue"], {
                                                                    placeholder: "Select case type (optional)"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                    lineNumber: 860,
                                                                    columnNumber: 25
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                lineNumber: 859,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectContent"], {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                        value: "any",
                                                                        children: "Any Type"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                        lineNumber: 863,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                        value: "emergency",
                                                                        children: "Emergency — Acute presentation"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                        lineNumber: 864,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                        value: "outpatient",
                                                                        children: "Outpatient — Clinic visit"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                        lineNumber: 865,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$select$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SelectItem"], {
                                                                        value: "chronic",
                                                                        children: "Chronic — Follow-up care"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                        lineNumber: 866,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                lineNumber: 862,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                        lineNumber: 855,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-[12px] text-gray-400 dark:text-slate-500",
                                                        children: "Can be skipped if you want to keep it lean"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                        lineNumber: 869,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                lineNumber: 851,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex gap-3 pt-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                        variant: "outline",
                                                        onClick: ()=>setCurrentStep("landing"),
                                                        className: "flex-1 h-12 rounded-xl border-2 border-primary/20 bg-white text-[14px] font-semibold text-primary transition-all hover:border-primary/40 hover:bg-primary/5 dark:border-white/15 dark:bg-white/10 dark:text-primary dark:hover:bg-white/15",
                                                        children: "Cancel"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                        lineNumber: 873,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                        onClick: handleGenerateCase,
                                                        disabled: isGeneratingCase,
                                                        style: themedSolidButton,
                                                        className: "flex-1 h-12 rounded-xl text-white hover:opacity-95 hover:brightness-110 hover:scale-[1.01] active:scale-[0.99] font-semibold text-[14px] transition-all duration-200",
                                                        children: isGeneratingCase ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                    lineNumber: 888,
                                                                    columnNumber: 27
                                                                }, this),
                                                                "Generating Case..."
                                                            ]
                                                        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                                                    className: "h-4 w-4 mr-2"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                                    lineNumber: 893,
                                                                    columnNumber: 27
                                                                }, this),
                                                                "Generate Case"
                                                            ]
                                                        }, void 0, true)
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                        lineNumber: 880,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                lineNumber: 872,
                                                columnNumber: 19
                                            }, this),
                                            generationError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-red-600 text-center",
                                                children: generationError
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                                lineNumber: 901,
                                                columnNumber: 21
                                            }, this) : null
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                        lineNumber: 776,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                lineNumber: 749,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                            lineNumber: 748,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                        lineNumber: 747,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                lineNumber: 691,
                columnNumber: 9
            }, this),
            currentStep === "select" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["APP_PAGE_SHELL"], "relative min-h-screen"),
                children: [
                    isGeneratingCase && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm dark:bg-black/60",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["APP_GLASS_CARD"], "mx-4 w-full max-w-sm rounded-2xl p-8 shadow-2xl"),
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4",
                                        style: iconTile,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "animate-spin rounded-full h-8 w-8 border-b-2 border-white"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                            lineNumber: 925,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                        lineNumber: 921,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-lg font-bold text-gray-900 dark:text-slate-100 mb-2",
                                        children: "Loading Case"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                        lineNumber: 927,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-gray-600 dark:text-slate-400",
                                        children: "Please wait while we prepare your case..."
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                        lineNumber: 928,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                lineNumber: 920,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                            lineNumber: 914,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                        lineNumber: 913,
                        columnNumber: 13
                    }, this),
                    renderPageHeader("Select Case", "Choose a case for ".concat((_config_casePurposeLabel = config.casePurposeLabel) !== null && _config_casePurposeLabel !== void 0 ? _config_casePurposeLabel : config.casePurpose), "muted"),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative py-8 md:py-10 lg:py-12 ".concat(pageFrameClass),
                        children: [
                            institutionCases.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "mb-4 text-sm font-semibold text-sky-800 dark:text-sky-200",
                                children: [
                                    "Cases from your institution (",
                                    institutionCases.length,
                                    ")"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                lineNumber: 942,
                                columnNumber: 15
                            }, this) : null,
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 lg:gap-8 xl:gap-10 auto-rows-fr",
                                children: [
                                    institutionCases.map((caseItem)=>renderCaseCard(caseItem, "Your institution")),
                                    libraryCases.map((caseItem)=>renderCaseCard(caseItem))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                lineNumber: 946,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center mt-14 pb-10 md:pb-12",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: config.backToModeRoute,
                                    className: "text-[14px] font-semibold text-primary-700 hover:text-primary-800 underline-offset-4 hover:underline transition-colors dark:text-primary-300 dark:hover:text-primary-200",
                                    children: config.backToModeLabel
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                    lineNumber: 954,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                                lineNumber: 953,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                        lineNumber: 940,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeCasesPage.tsx",
                lineNumber: 911,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}
_s(ModeCasesPage, "Tpep+RSb/g0linLW6siq/FZIPeY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$UIConfigContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["useUIConfigContext"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = ModeCasesPage;
var _c;
__turbopack_context__.k.register(_c, "ModeCasesPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ModeNurseReportPage",
    ()=>ModeNurseReportPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/router.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/arrow-left.js [client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/house.js [client] (ecmascript) <export default as Home>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/link.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$MarkdownContent$2f$MarkdownContent$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/MarkdownContent/MarkdownContent.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/cn.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/config/app-shell.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-user.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$persistence$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-persistence-service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$institution$2d$case$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/institution-case.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$faculty$2f$student$2d$institution$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/faculty/student-institution-api.service.ts [client] (ecmascript)");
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
;
;
;
;
;
function ModeNurseReportPage(param) {
    let { config } = param;
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [medicalCase, setMedicalCase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isStartingSession, setIsStartingSession] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const decorativeCircle = {
        background: "radial-gradient(circle at center, rgba(var(--color-primary-500-rgb, 16, 185, 129), 0.18) 0%, rgba(var(--color-primary-500-rgb, 16, 185, 129), 0.08) 45%, rgba(var(--color-primary-500-rgb, 16, 185, 129), 0) 75%)"
    };
    const themedSolidButton = {
        background: "linear-gradient(180deg, var(--color-primary-600) 0%, var(--color-primary-700) 100%)",
        boxShadow: "0 12px 28px -10px rgba(var(--color-primary-700-rgb, 4, 120, 87), 0.55)"
    };
    const queryCaseId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ModeNurseReportPage.useMemo[queryCaseId]": ()=>typeof router.query.caseId === "string" ? router.query.caseId : null
    }["ModeNurseReportPage.useMemo[queryCaseId]"], [
        router.query.caseId
    ]);
    const isGenerated = router.query.generated === "true";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ModeNurseReportPage.useEffect": ()=>{
            if (!router.isReady) return;
            if (!queryCaseId) {
                setError("No case ID provided");
                setIsLoading(false);
                return;
            }
            void loadCase(queryCaseId, isGenerated);
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["ModeNurseReportPage.useEffect"], [
        router.isReady,
        queryCaseId,
        isGenerated
    ]);
    const loadCase = async (caseId, generated)=>{
        setIsLoading(true);
        setError(null);
        try {
            const userId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getClinicalUserId"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getCurrentUser());
            var _config_medprepMode;
            const resolved = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$institution$2d$case$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["resolveMedicalCase"])(caseId, {
                userId: userId !== null && userId !== void 0 ? userId : undefined,
                mode: (_config_medprepMode = config.medprepMode) !== null && _config_medprepMode !== void 0 ? _config_medprepMode : "PRACTICE"
            });
            if (resolved) {
                setMedicalCase(resolved);
                return;
            }
            if (generated && userId) {
                var _config_medprepMode1;
                const dbSession = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$persistence$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["fetchResumeSession"])(userId, (_config_medprepMode1 = config.medprepMode) !== null && _config_medprepMode1 !== void 0 ? _config_medprepMode1 : "PRACTICE", caseId);
                const fromDb = dbSession ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$persistence$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["caseSnapshotFromSession"])(dbSession) : null;
                if (fromDb && (!fromDb.id || fromDb.id === caseId)) {
                    setMedicalCase(fromDb);
                    return;
                }
            }
            const response = await fetch("/api/cases/".concat(caseId));
            if (response.ok) {
                const caseData = await response.json();
                var _caseData_case;
                setMedicalCase((_caseData_case = caseData.case) !== null && _caseData_case !== void 0 ? _caseData_case : caseData);
            } else {
                setError("Case not found");
            }
        } catch (err) {
            console.error("Error loading case:", err);
            setError("Failed to load case");
        } finally{
            setIsLoading(false);
        }
    };
    const handleStartCase = async ()=>{
        if (!medicalCase || isStartingSession) return;
        setIsStartingSession(true);
        try {
            const userId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getClinicalUserId"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getCurrentUser());
            const assignmentId = typeof router.query.assignmentId === "string" ? router.query.assignmentId : undefined;
            var _config_medprepMode;
            const mode = (_config_medprepMode = config.medprepMode) !== null && _config_medprepMode !== void 0 ? _config_medprepMode : "PRACTICE";
            if (userId) {
                const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$persistence$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["startMedprepSession"])({
                    userId,
                    mode,
                    caseId: medicalCase.id,
                    title: medicalCase.title,
                    caseSnapshot: medicalCase,
                    metadata: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$institution$2d$case$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["assignmentStartMetadata"])({
                        assignmentId,
                        institutionCaseId: medicalCase.id
                    })
                });
                if (assignmentId && (session === null || session === void 0 ? void 0 : session.id)) {
                    await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$faculty$2f$student$2d$institution$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["studentInstitutionApiService"].updateAssignmentProgress(assignmentId, {
                        status: "IN_PROGRESS",
                        conversationId: session.id,
                        institutionCaseId: medicalCase.id
                    }).catch(()=>undefined);
                }
            }
            const startUrl = config.startRoute(medicalCase.id, {
                generated: isGenerated
            });
            router.push(assignmentId ? "".concat(startUrl).concat(startUrl.includes("?") ? "&" : "?", "assignmentId=").concat(encodeURIComponent(assignmentId)) : startUrl);
        } finally{
            setIsStartingSession(false);
        }
    };
    const SectionCard = (param)=>{
        let { children, className = "" } = param;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])("relative overflow-hidden rounded-2xl border border-black/5 bg-white shadow-[0_2px_12px_-6px_rgba(0,0,0,0.08)] dark:border-white/10 dark:bg-white/5 dark:backdrop-blur-md", className),
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
            lineNumber: 209,
            columnNumber: 5
        }, this);
    };
    if (isLoading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["APP_PAGE_SHELL"], "min-h-screen flex items-center justify-center"),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                        lineNumber: 223,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-gray-600 dark:text-slate-400",
                        children: "Loading nurse report..."
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                        lineNumber: 224,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                lineNumber: 222,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
            lineNumber: 221,
            columnNumber: 7
        }, this);
    }
    if (error || !medicalCase) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["APP_PAGE_SHELL"], "min-h-screen flex items-center justify-center"),
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4",
                        children: "Case Not Found"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                        lineNumber: 234,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-gray-600 dark:text-slate-400 mb-6",
                        children: error || "The requested case could not be found."
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                        lineNumber: 235,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-x-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                onClick: ()=>router.push(config.backRoute),
                                variant: "outline",
                                className: "rounded-xl",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                        className: "h-4 w-4 mr-2"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                        lineNumber: 238,
                                        columnNumber: 15
                                    }, this),
                                    config.backLabel
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                lineNumber: 237,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    style: themedSolidButton,
                                    className: "rounded-xl text-white",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"], {
                                            className: "h-4 w-4 mr-2"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                            lineNumber: 243,
                                            columnNumber: 17
                                        }, this),
                                        "Dashboard"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                    lineNumber: 242,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                lineNumber: 241,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                        lineNumber: 236,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                lineNumber: 233,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
            lineNumber: 232,
            columnNumber: 7
        }, this);
    }
    const durationLabel = medicalCase.difficulty === "beginner" ? "~20 min" : medicalCase.difficulty === "intermediate" ? "~30 min" : "~45 min";
    const difficultyLabel = medicalCase.difficulty.charAt(0).toUpperCase() + medicalCase.difficulty.slice(1);
    const additionalSymptoms = medicalCase.symptoms.slice(1);
    var _medicalCase_symptoms_;
    const primaryComplaint = (_medicalCase_symptoms_ = medicalCase.symptoms[0]) !== null && _medicalCase_symptoms_ !== void 0 ? _medicalCase_symptoms_ : "";
    const clinicalNotes = [
        "Patient arrived via ".concat(medicalCase.caseType === "emergency" ? "emergency department" : "outpatient clinic"),
        "Initial assessment completed by nursing staff",
        "Vitals taken on admission — stable"
    ];
    var _medicalCase_caseType;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["APP_PAGE_SHELL"], "relative w-full shrink-0 overflow-x-hidden pb-5 sm:pb-6"),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": true,
                className: "pointer-events-none absolute -top-48 -left-48 w-[520px] h-[520px] rounded-full opacity-60",
                style: decorativeCircle
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                lineNumber: 273,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-hidden": true,
                className: "pointer-events-none absolute -bottom-56 -right-56 w-[620px] h-[620px] rounded-full opacity-60",
                style: decorativeCircle
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                lineNumber: 278,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-b border-slate-200/80 bg-white dark:border-white/10 dark:bg-white/5 dark:backdrop-blur-md",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "container mx-auto px-8 py-6 flex items-start justify-between gap-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "text-[22px] md:text-2xl font-bold text-gray-900 dark:text-slate-100 leading-tight",
                                    children: "Nurse Report"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                    lineNumber: 288,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-[13px] text-gray-500 dark:text-slate-400 mt-1",
                                    children: config.cardSubtitle
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                    lineNumber: 291,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                            lineNumber: 287,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-[13px] font-medium text-gray-700 dark:text-slate-300 pt-1",
                            children: config.modeLabel
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                            lineNumber: 295,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                    lineNumber: 286,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                lineNumber: 285,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative container mx-auto max-w-3xl px-6 pt-8 pb-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionCard, {
                        className: "mb-5 group",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": true,
                                className: "absolute top-0 left-0 h-[3px] w-0 bg-primary transition-all duration-500 ease-out group-hover:w-full"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                lineNumber: 304,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-start justify-between gap-4 mb-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                        className: "text-[20px] font-bold text-gray-900 dark:text-slate-100 leading-tight",
                                                        children: medicalCase.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                        lineNumber: 311,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-[13px] text-gray-500 dark:text-slate-400 mt-1 line-clamp-2",
                                                        children: medicalCase.description
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                        lineNumber: 314,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                lineNumber: 310,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "shrink-0 inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-[12px] font-medium",
                                                children: medicalCase.specialty
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                lineNumber: 318,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                        lineNumber: 309,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-gray-100",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-[11px] uppercase tracking-wider text-gray-400 dark:text-slate-500 mb-1",
                                                        children: "Difficulty"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                        lineNumber: 325,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-[14px] font-semibold text-gray-900 dark:text-slate-100",
                                                        children: difficultyLabel
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                        lineNumber: 328,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                lineNumber: 324,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-[11px] uppercase tracking-wider text-gray-400 dark:text-slate-500 mb-1",
                                                        children: "Duration"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                        lineNumber: 333,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-[14px] font-semibold text-gray-900 dark:text-slate-100",
                                                        children: durationLabel
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                        lineNumber: 336,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                lineNumber: 332,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-[11px] uppercase tracking-wider text-gray-400 dark:text-slate-500 mb-1",
                                                        children: "Symptoms"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                        lineNumber: 341,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-[14px] font-semibold text-gray-900 dark:text-slate-100",
                                                        children: medicalCase.symptoms.length
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                        lineNumber: 344,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                lineNumber: 340,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-[11px] uppercase tracking-wider text-gray-400 dark:text-slate-500 mb-1",
                                                        children: "Type"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                        lineNumber: 349,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-[14px] font-semibold text-gray-900 dark:text-slate-100 capitalize",
                                                        children: (_medicalCase_caseType = medicalCase.caseType) !== null && _medicalCase_caseType !== void 0 ? _medicalCase_caseType : "Outpatient"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                        lineNumber: 352,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                lineNumber: 348,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                        lineNumber: 323,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                lineNumber: 308,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                        lineNumber: 303,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionCard, {
                        className: "mb-5 group",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": true,
                                className: "absolute top-0 left-0 h-[3px] w-0 bg-primary transition-all duration-500 ease-out group-hover:w-full"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                lineNumber: 362,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-[15px] font-bold text-gray-900 dark:text-slate-100 mb-4",
                                        children: "Patient Profile"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                        lineNumber: 367,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-[12px] text-gray-400 dark:text-slate-500 mb-1",
                                                        children: "Name"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                        lineNumber: 372,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-[14px] font-semibold text-gray-900 dark:text-slate-100",
                                                        children: medicalCase.patientProfile.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                        lineNumber: 373,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                lineNumber: 371,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-[12px] text-gray-400 dark:text-slate-500 mb-1",
                                                        children: "Age"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                        lineNumber: 378,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-[14px] font-semibold text-gray-900 dark:text-slate-100",
                                                        children: [
                                                            medicalCase.patientProfile.age,
                                                            " years old"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                        lineNumber: 379,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                lineNumber: 377,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-[12px] text-gray-400 dark:text-slate-500 mb-1",
                                                        children: "Gender"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                        lineNumber: 384,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-[14px] font-semibold text-gray-900 dark:text-slate-100",
                                                        children: medicalCase.patientProfile.gender
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                        lineNumber: 385,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                lineNumber: 383,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-[12px] text-gray-400 dark:text-slate-500 mb-1",
                                                        children: "Occupation"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                        lineNumber: 390,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-[14px] font-semibold text-gray-900 dark:text-slate-100",
                                                        children: medicalCase.patientProfile.occupation
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                        lineNumber: 391,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                lineNumber: 389,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                        lineNumber: 370,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                lineNumber: 366,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                        lineNumber: 361,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative overflow-hidden rounded-2xl border border-primary-200/60 bg-primary-50/70 shadow-[0_2px_12px_-6px_rgba(var(--color-primary-500-rgb),0.18)] mb-5 group dark:border-primary-500/25 dark:bg-primary-500/10",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": true,
                                className: "absolute top-0 left-0 h-[3px] w-0 bg-primary transition-all duration-500 ease-out group-hover:w-full"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                lineNumber: 401,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-[15px] font-bold text-primary-800 mb-4 dark:text-primary-100",
                                        children: "Presenting Symptoms"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                        lineNumber: 406,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mb-5",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-[14px] font-semibold text-primary-800 dark:text-primary-200",
                                            children: [
                                                "Primary Complaint:",
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-primary-950 dark:text-primary-50",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$MarkdownContent$2f$MarkdownContent$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["MarkdownContent"], {
                                                        variant: "primary",
                                                        components: {
                                                            p: (param)=>{
                                                                let { children } = param;
                                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: children
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                                    lineNumber: 417,
                                                                    columnNumber: 44
                                                                }, void 0);
                                                            }
                                                        },
                                                        children: primaryComplaint
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                        lineNumber: 414,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                    lineNumber: 413,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                            lineNumber: 411,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                        lineNumber: 410,
                                        columnNumber: 13
                                    }, this),
                                    additionalSymptoms.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-[12px] font-medium text-primary-700/90 dark:text-primary-300/90 mb-2",
                                                children: "Additional Symptoms"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                lineNumber: 428,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-2",
                                                children: additionalSymptoms.map((symptom, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "rounded-xl border border-primary-200/50 bg-primary-100/60 px-4 py-2.5 text-[13px] text-primary-950 dark:border-primary-500/20 dark:bg-primary-500/15 dark:text-primary-50",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$MarkdownContent$2f$MarkdownContent$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["MarkdownContent"], {
                                                            variant: "primary",
                                                            components: {
                                                                p: (param)=>{
                                                                    let { children } = param;
                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: children
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                                        lineNumber: 440,
                                                                        columnNumber: 48
                                                                    }, void 0);
                                                                }
                                                            },
                                                            children: symptom
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                            lineNumber: 437,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, index, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                        lineNumber: 433,
                                                        columnNumber: 21
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                lineNumber: 431,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                        lineNumber: 427,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                lineNumber: 405,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                        lineNumber: 400,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionCard, {
                        className: "mb-7 group",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                "aria-hidden": true,
                                className: "absolute top-0 left-0 h-[3px] w-0 bg-primary transition-all duration-500 ease-out group-hover:w-full"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                lineNumber: 455,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-[15px] font-bold text-gray-900 dark:text-slate-100 mb-4",
                                        children: "Clinical Notes"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                        lineNumber: 460,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                        className: "space-y-2.5",
                                        children: clinicalNotes.map((note, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: "flex items-start gap-2.5 text-[13px] leading-relaxed text-gray-700 dark:text-slate-300",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "mt-[7px] w-1 h-1 rounded-full bg-gray-400 flex-shrink-0"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                        lineNumber: 469,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: note
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                        lineNumber: 470,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, index, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                                lineNumber: 465,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                        lineNumber: 463,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                lineNumber: 459,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                        lineNumber: 454,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                        onClick: handleStartCase,
                        disabled: isStartingSession,
                        style: themedSolidButton,
                        className: "w-full rounded-2xl text-white py-7 text-[15px] font-semibold hover:opacity-95 hover:brightness-105 transition-all duration-200 disabled:opacity-70",
                        children: isStartingSession ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                                    lineNumber: 486,
                                    columnNumber: 15
                                }, this),
                                config.startingButtonLabel
                            ]
                        }, void 0, true) : "Begin Consultation"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                        lineNumber: 478,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-5 text-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                            href: config.backRoute,
                            className: "inline-block text-sm text-gray-500 dark:text-slate-400 transition-colors hover:text-gray-800 dark:hover:text-slate-200",
                            children: config.backLabel
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                            lineNumber: 495,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                        lineNumber: 494,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
                lineNumber: 301,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shared/ModeNurseReportPage.tsx",
        lineNumber: 272,
        columnNumber: 5
    }, this);
}
_s(ModeNurseReportPage, "kf+/06ZzW+2F/0ptBkSKYc2blKg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = ModeNurseReportPage;
var _c;
__turbopack_context__.k.register(_c, "ModeNurseReportPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=frontent-next_src_app_components_medprep-ai_shared_a3a664d7._.js.map