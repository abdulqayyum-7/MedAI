(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CaseChat",
    ()=>CaseChat
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$database$2d$conversation$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/database-conversation-service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$ai$2d$hint$2d$tracking$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/ai-hint-tracking-service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$fyp$2f$practice$2d$grade$2d$modal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/fyp/practice-grade-modal.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$fyp$2f$MedPrepConversationBlockedModal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/fyp/MedPrepConversationBlockedModal.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$conversation$2d$errors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-conversation-errors.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$input$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/input.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/badge.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/tabs.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$progress$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/progress.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/arrow-left.js [client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/send.js [client] (ecmascript) <export default as Send>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [client] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserIcon$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/user.js [client] (ecmascript) <export default as UserIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/stethoscope.js [client] (ecmascript) <export default as Stethoscope>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/graduation-cap.js [client] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/mic.js [client] (ecmascript) <export default as Mic>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2d$off$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MicOff$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/mic-off.js [client] (ecmascript) <export default as MicOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/video.js [client] (ecmascript) <export default as Video>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2d$off$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__VideoOff$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/video-off.js [client] (ecmascript) <export default as VideoOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/brain.js [client] (ecmascript) <export default as Brain>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/book-open.js [client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/target.js [client] (ecmascript) <export default as Target>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/trending-up.js [client] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/zap.js [client] (ecmascript) <export default as Zap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/star.js [client] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lightbulb$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lightbulb$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/lightbulb.js [client] (ecmascript) <export default as Lightbulb>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/chart-column.js [client] (ecmascript) <export default as BarChart3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/activity.js [client] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$timer$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Timer$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/timer.js [client] (ecmascript) <export default as Timer>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/message-circle.js [client] (ecmascript) <export default as MessageCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/settings.js [client] (ecmascript) <export default as Settings>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$fyp$2f$ask$2d$questions$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/fyp/ask-questions.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$fyp$2f$diagnosis$2d$submission$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/fyp/diagnosis-submission.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/link.js [client] (ecmascript)");
// import HeyGenAvatar, { type HeyGenAvatarRef } from "@/components/heygen-avatar"
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$MarkdownContent$2f$MarkdownContent$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/MarkdownContent/MarkdownContent.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/cn.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/config/app-shell.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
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
;
function medCaseDifficultyBadgeClass(difficulty) {
    const d = String(difficulty).toLowerCase();
    switch(d){
        case "beginner":
            return "border-green-200 bg-green-50 text-green-700 dark:border-emerald-500/35 dark:!bg-emerald-950/55 dark:!text-emerald-100";
        case "intermediate":
            return "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/35 dark:!bg-amber-950/55 dark:!text-amber-100";
        case "advanced":
            return "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/35 dark:!bg-rose-950/55 dark:!text-rose-100";
        default:
            return "border-primary-200 bg-primary-50 text-primary-700 dark:border-primary-500/35 dark:!bg-primary-900/55 dark:!text-primary-100";
    }
}
const AnimatedCounter = (param)=>{
    let { value, duration = 1000, suffix = '', prefix = '' } = param;
    _s();
    const [count, setCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnimatedCounter.useEffect": ()=>{
            let startTime;
            let animationFrame;
            const animate = {
                "AnimatedCounter.useEffect.animate": (timestamp)=>{
                    if (!startTime) startTime = timestamp;
                    const progress = Math.min((timestamp - startTime) / duration, 1);
                    setCount(Math.floor(progress * value));
                    if (progress < 1) {
                        animationFrame = requestAnimationFrame(animate);
                    }
                }
            }["AnimatedCounter.useEffect.animate"];
            animationFrame = requestAnimationFrame(animate);
            return ({
                "AnimatedCounter.useEffect": ()=>cancelAnimationFrame(animationFrame)
            })["AnimatedCounter.useEffect"];
        }
    }["AnimatedCounter.useEffect"], [
        value,
        duration
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        children: [
            prefix,
            count,
            suffix
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
        lineNumber: 124,
        columnNumber: 10
    }, ("TURBOPACK compile-time value", void 0));
};
_s(AnimatedCounter, "/xL7qdScToREtqzbt5GZ1kHtYjQ=");
_c = AnimatedCounter;
const MetricCard = (param)=>{
    let { title, value, suffix = '', icon: Icon, color = "blue", description = "" } = param;
    const getColorClasses = ()=>{
        const colors = {
            blue: "border-primary-200/80 bg-primary-50/80 text-primary-800 dark:border-primary-500/25 dark:bg-primary-950/35 dark:text-primary-200",
            green: "border-primary-300/80 bg-primary-50/90 text-primary-800 dark:border-primary-500/25 dark:bg-primary-950/35 dark:text-primary-200",
            yellow: "border-amber-200/80 bg-amber-50/80 text-amber-700 dark:border-amber-500/25 dark:bg-amber-950/30 dark:text-amber-200",
            red: "border-rose-200/80 bg-rose-50/80 text-rose-700 dark:border-rose-500/25 dark:bg-rose-950/30 dark:text-rose-200",
            purple: "border-primary-200/80 bg-primary-50/70 text-primary-800 dark:border-primary-500/25 dark:bg-primary-950/30 dark:text-primary-200"
        };
        return colors[color] || colors.blue;
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
        className: "transform transition-all duration-300 hover:-translate-y-0.5 rounded-2xl border ".concat(getColorClasses(), " shadow-[0_8px_24px_-18px_rgba(var(--color-primary-600-rgb),0.35)]"),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                className: "flex flex-row items-center justify-between space-y-0 pb-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                        className: "text-sm font-medium text-slate-600 dark:text-slate-400",
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                        lineNumber: 152,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                        className: "h-5 w-5 opacity-80"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                        lineNumber: 153,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                lineNumber: 151,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardContent"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-1 text-3xl font-bold tabular-nums text-slate-800 dark:text-slate-100",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AnimatedCounter, {
                            value: value,
                            suffix: suffix,
                            duration: 1000
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                            lineNumber: 157,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                        lineNumber: 156,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-slate-500 dark:text-slate-400",
                        children: description
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                        lineNumber: 160,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                lineNumber: 155,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
        lineNumber: 150,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c1 = MetricCard;
function CaseChat(param) {
    let { medicalCase, student, evaluationMode = false, resumeConversationId } = param;
    _s1();
    // Generate unique session ID for hint tracking (stable across renders)
    const sessionId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])("practice_".concat(medicalCase.id, "_").concat(Date.now())).current;
    const [conversation, setConversation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [caseInstance, setCaseInstance] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [messages, setMessages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [currentMessage, setCurrentMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isBootstrapping, setIsBootstrapping] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [sessionBlockedModal, setSessionBlockedModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showIntervention, setShowIntervention] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [interventionMessage, setInterventionMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [questionRefreshTrigger, setQuestionRefreshTrigger] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [showDiagnosisSubmission, setShowDiagnosisSubmission] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isListening, setIsListening] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Comment out HeyGen avatar states
    // const [showAvatars, setShowAvatars] = useState(false)
    // const [avatarConfig, setAvatarConfig] = useState({
    //   apiKey: "",
    //   patientAvatarId: "",
    //   doctorAvatarId: "",
    // })
    // const [avatarsReady, setAvatarsReady] = useState({
    //   patient: false,
    //   doctor: false,
    // })
    // const [peerConnectionStates, setPeerConnectionStates] = useState({
    //   patient: "new",
    //   doctor: "new",
    // })
    // const [doctorInitializationAllowed, setDoctorInitializationAllowed] = useState(false)
    // const [currentSpeakingText, setCurrentSpeakingText] = useState<{
    //   role: "patient" | "doctor"
    //   text: string
    // } | null>(null)
    // New audio conversation states
    const [audioEnabled, setAudioEnabled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        studentInput: true,
        patientResponse: true,
        doctorResponse: true
    });
    const [isSpeaking, setIsSpeaking] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [currentSpeakingText, setCurrentSpeakingText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [hintSession, setHintSession] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showGradeModal, setShowGradeModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [sessionGrade, setSessionGrade] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isGeneratingGrade, setIsGeneratingGrade] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isCompletingCase, setIsCompletingCase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isTransitioningToSoap, setIsTransitioningToSoap] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // New state for three-panel layout
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("conversation");
    const [conversationStats, setConversationStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        questionsAsked: 0,
        timeSpent: 0,
        interventions: 0,
        efficiency: 0
    });
    const recognitionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const messagesEndRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Comment out HeyGen avatar refs
    // const patientAvatarRef = useRef<HeyGenAvatarRef>(null)
    // const doctorAvatarRef = useRef<HeyGenAvatarRef>(null)
    // Audio conversation refs
    const speechSynthesisRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const parseApiJson = async (response, fallbackError)=>{
        const rawText = await response.text();
        let payload = null;
        try {
            payload = rawText ? JSON.parse(rawText) : null;
        } catch (e) {
            if (!response.ok) {
                throw new Error("".concat(fallbackError, " (").concat(response.status, "): ").concat(rawText.slice(0, 120)));
            }
            throw new Error("".concat(fallbackError, ": invalid JSON response"));
        }
        if (!response.ok) {
            const apiError = (payload === null || payload === void 0 ? void 0 : payload.details) ? "".concat((payload === null || payload === void 0 ? void 0 : payload.error) || (payload === null || payload === void 0 ? void 0 : payload.message) || fallbackError, ": ").concat(payload.details) : (payload === null || payload === void 0 ? void 0 : payload.error) || (payload === null || payload === void 0 ? void 0 : payload.message) || rawText || fallbackError;
            throw new Error("".concat(fallbackError, " (").concat(response.status, "): ").concat(apiError));
        }
        return payload;
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CaseChat.useEffect": ()=>{
            let cancelled = false;
            const initializeConversation = {
                "CaseChat.useEffect.initializeConversation": async ()=>{
                    setSessionBlockedModal(null);
                    console.log("🚀 CaseChat useEffect - Creating case instance and conversation");
                    console.log("👤 Student ID:", student.id);
                    console.log("🏥 Medical Case ID:", medicalCase.id);
                    console.log("🏥 Medical Case Title:", medicalCase.title);
                    console.log("🏥 Medical Case Disease:", medicalCase.disease);
                    console.log("📋 Full Medical Case:", medicalCase);
                    try {
                        let resolvedConversationId;
                        if (resumeConversationId) {
                            const existingConversation = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$database$2d$conversation$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["databaseConversationService"].getConversation(resumeConversationId, student.id);
                            if (existingConversation) {
                                resolvedConversationId = existingConversation.id;
                                setConversation(existingConversation);
                                setMessages(existingConversation.messages);
                            } else {
                                setSessionBlockedModal({
                                    variant: "generic",
                                    title: "Couldn't resume this session",
                                    description: "We couldn't load your saved conversation. Check your connection, or the session may have expired or been removed. Try MedPrep home and open your case again from Resume or Practice."
                                });
                                return;
                            }
                        } else {
                            var _medicalCase_patientProfile, _medicalCase_id_includes, _medicalCase_id;
                            console.log("💬 Creating conversation directly for practice mode");
                            const newConversation = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$database$2d$conversation$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["databaseConversationService"].createConversation(student.id, medicalCase.id, medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile = medicalCase.patientProfile) === null || _medicalCase_patientProfile === void 0 ? void 0 : _medicalCase_patientProfile.name, medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.title, {
                                mode: "PRACTICE",
                                caseSnapshot: medicalCase,
                                isGeneratedCase: Boolean((_medicalCase_id = medicalCase.id) === null || _medicalCase_id === void 0 ? void 0 : (_medicalCase_id_includes = _medicalCase_id.includes) === null || _medicalCase_id_includes === void 0 ? void 0 : _medicalCase_id_includes.call(_medicalCase_id, "generated"))
                            });
                            console.log("✅ Created conversation object:", newConversation);
                            resolvedConversationId = newConversation.id;
                            setConversation(newConversation);
                            setMessages(newConversation.messages);
                        }
                        if (cancelled) return;
                        const session = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$ai$2d$hint$2d$tracking$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["aiHintTrackingService"].startSession(medicalCase.id, sessionId, {
                            conversationId: resolvedConversationId,
                            userId: student.id
                        });
                        if (resolvedConversationId) {
                            __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$ai$2d$hint$2d$tracking$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["aiHintTrackingService"].bindConversation(sessionId, resolvedConversationId, student.id);
                        }
                        setHintSession(session);
                    } catch (error) {
                        if (cancelled) return;
                        if (__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$conversation$2d$errors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MedPrepConversationRequestError"].is(error)) {
                            console.warn("[CaseChat] conversation blocked:", error.status, error.message);
                        } else {
                            console.error("Error initializing conversation:", error);
                        }
                        setSessionBlockedModal((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$conversation$2d$errors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["safeMapConversationFailureToModal"])(error));
                    } finally{
                        if (!cancelled) setIsBootstrapping(false);
                    }
                }
            }["CaseChat.useEffect.initializeConversation"];
            void initializeConversation().catch({
                "CaseChat.useEffect": (error)=>{
                    if (cancelled) return;
                    console.error("[CaseChat] Unhandled conversation init rejection:", error);
                    setSessionBlockedModal((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$conversation$2d$errors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["safeMapConversationFailureToModal"])(error));
                    setIsBootstrapping(false);
                }
            }["CaseChat.useEffect"]);
            return ({
                "CaseChat.useEffect": ()=>{
                    cancelled = true;
                }
            })["CaseChat.useEffect"];
        }
    }["CaseChat.useEffect"], [
        medicalCase,
        resumeConversationId,
        sessionId,
        student.id
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CaseChat.useEffect": ()=>{
            // Keep the latest interaction visible when messages/loading/speaking state changes.
            if (messagesEndRef.current) {
                messagesEndRef.current.scrollIntoView({
                    behavior: "smooth"
                });
            }
        }
    }["CaseChat.useEffect"], [
        messages,
        isLoading,
        currentSpeakingText
    ]);
    // Update conversation stats
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CaseChat.useEffect": ()=>{
            const studentMessages = messages.filter({
                "CaseChat.useEffect.studentMessages": (m)=>m.role === "student"
            }["CaseChat.useEffect.studentMessages"]);
            const doctorMessages = messages.filter({
                "CaseChat.useEffect.doctorMessages": (m)=>m.role === "doctor"
            }["CaseChat.useEffect.doctorMessages"]);
            setConversationStats({
                questionsAsked: studentMessages.length,
                timeSpent: Math.floor(messages.length * 2),
                interventions: doctorMessages.length,
                efficiency: studentMessages.length > 0 ? Math.max(0, 100 - doctorMessages.length / studentMessages.length * 100) : 0
            });
        }
    }["CaseChat.useEffect"], [
        messages
    ]);
    // Comment out HeyGen avatar config loading
    // useEffect(() => {
    //   const savedConfig = localStorage.getItem("heygen-avatar-config")
    //   if (savedConfig) {
    //     try {
    //       const config = JSON.parse(savedConfig)
    //       setAvatarConfig(config)
    //       if (config.apiKey && config.patientAvatarId && config.doctorAvatarId) {
    //         setShowAvatars(true)
    //       }
    //     } catch (error) {
    //       console.error("Error loading avatar config:", error)
    //     }
    //   }
    // }, [])
    // Initialize speech recognition and text-to-speech
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CaseChat.useEffect": ()=>{
            if ("object" !== "undefined" && "webkitSpeechRecognition" in window) {
                const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
                recognitionRef.current = new SpeechRecognition();
                recognitionRef.current.continuous = false;
                recognitionRef.current.interimResults = false;
                recognitionRef.current.lang = "en-US";
                recognitionRef.current.onresult = ({
                    "CaseChat.useEffect": (event)=>{
                        const transcript = event.results[0][0].transcript;
                        setCurrentMessage(transcript);
                        setIsListening(false);
                    }
                })["CaseChat.useEffect"];
                recognitionRef.current.onend = ({
                    "CaseChat.useEffect": ()=>{
                        setIsListening(false);
                    }
                })["CaseChat.useEffect"];
                recognitionRef.current.onerror = ({
                    "CaseChat.useEffect": (event)=>{
                        console.error("Speech recognition error:", event.error);
                        setIsListening(false);
                    }
                })["CaseChat.useEffect"];
            }
            // Initialize text-to-speech
            if ("object" !== "undefined" && "speechSynthesis" in window) {
                // Set up speech synthesis defaults
                const utterance = new SpeechSynthesisUtterance();
                utterance.rate = 0.9;
                utterance.pitch = 1;
                utterance.volume = 0.8;
                speechSynthesisRef.current = utterance;
            }
        }
    }["CaseChat.useEffect"], []);
    const handleSendMessage = async ()=>{
        if (!currentMessage.trim() || isLoading) return;
        console.log("📤 Sending message...");
        console.log("💬 Current conversation:", conversation);
        console.log("📝 Message content:", currentMessage);
        // If no conversation exists, create one
        let currentConversation = conversation;
        if (!currentConversation) {
            console.log("⚠️ No conversation found, creating new one...");
            try {
                var _medicalCase_patientProfile, _medicalCase_id_includes, _medicalCase_id;
                currentConversation = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$database$2d$conversation$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["databaseConversationService"].createConversation(student.id, medicalCase.id, medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile = medicalCase.patientProfile) === null || _medicalCase_patientProfile === void 0 ? void 0 : _medicalCase_patientProfile.name, medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.title, {
                    mode: "PRACTICE",
                    caseSnapshot: medicalCase,
                    isGeneratedCase: Boolean((_medicalCase_id = medicalCase.id) === null || _medicalCase_id === void 0 ? void 0 : (_medicalCase_id_includes = _medicalCase_id.includes) === null || _medicalCase_id_includes === void 0 ? void 0 : _medicalCase_id_includes.call(_medicalCase_id, "generated"))
                });
                setConversation(currentConversation);
                setMessages(currentConversation.messages);
            } catch (error) {
                if (__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$conversation$2d$errors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MedPrepConversationRequestError"].is(error)) {
                    console.warn("[CaseChat] create conversation blocked:", error.status, error.message);
                } else {
                    console.error("Error creating conversation:", error);
                }
                setSessionBlockedModal((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$conversation$2d$errors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["safeMapConversationFailureToModal"])(error));
                return;
            }
        }
        // If we have a local conversation (not in database), create a database one
        if (currentConversation.id.startsWith('local_')) {
            console.log("🔄 Converting local conversation to database conversation...");
            try {
                var _medicalCase_patientProfile1, _medicalCase_id_includes1, _medicalCase_id1;
                const dbConversation = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$database$2d$conversation$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["databaseConversationService"].createConversation(student.id, medicalCase.id, medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile1 = medicalCase.patientProfile) === null || _medicalCase_patientProfile1 === void 0 ? void 0 : _medicalCase_patientProfile1.name, medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.title, {
                    mode: "PRACTICE",
                    caseSnapshot: medicalCase,
                    isGeneratedCase: Boolean((_medicalCase_id1 = medicalCase.id) === null || _medicalCase_id1 === void 0 ? void 0 : (_medicalCase_id_includes1 = _medicalCase_id1.includes) === null || _medicalCase_id_includes1 === void 0 ? void 0 : _medicalCase_id_includes1.call(_medicalCase_id1, "generated"))
                });
                console.log("✅ Created database conversation:", dbConversation.id);
                setConversation(dbConversation);
                currentConversation = dbConversation;
            } catch (error) {
                if (__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$conversation$2d$errors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MedPrepConversationRequestError"].is(error)) {
                    console.warn("[CaseChat] DB conversion blocked:", error.status, error.message);
                } else {
                    console.error("Error converting to database conversation:", error);
                }
                setSessionBlockedModal((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$conversation$2d$errors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["safeMapConversationFailureToModal"])(error));
                return;
            }
        }
        console.log("💬 Using conversation ID:", currentConversation.id);
        // Optimistically show the student's message immediately
        const tempId = "temp_".concat(Date.now());
        const messageToSend = currentMessage;
        const optimisticMessage = {
            id: tempId,
            role: "student",
            content: messageToSend,
            timestamp: new Date().toISOString()
        };
        setMessages((prev)=>[
                ...prev,
                optimisticMessage
            ]);
        setCurrentMessage("");
        setIsLoading(true);
        try {
            // Persist student message, then reconcile the optimistic one
            const studentMessage = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$database$2d$conversation$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["databaseConversationService"].addMessage(currentConversation.id, {
                role: "student",
                content: messageToSend
            }, student.id);
            setMessages((prev)=>prev.map((m)=>m.id === tempId ? studentMessage : m));
            // Create conversation context for AI
            const context = {
                caseId: medicalCase.id,
                disease: evaluationMode ? "Unknown Condition" : medicalCase.disease,
                diseaseName: medicalCase.diseaseName,
                specialty: medicalCase.specialty,
                isRare: medicalCase.isRare,
                symptoms: medicalCase.symptoms,
                history: medicalCase.history,
                labs: medicalCase.labs,
                patientProfile: medicalCase.patientProfile,
                conversationHistory: [
                    ...messages,
                    studentMessage
                ].map((m)=>({
                        role: m.role,
                        content: m.content,
                        timestamp: m.timestamp
                    }))
            };
            // First, check if doctor should intervene
            const evaluationResponse = await fetch("/api/ai/evaluate-question", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    studentQuestion: messageToSend,
                    context
                })
            });
            let doctorEvaluation = {
                shouldIntervene: false
            };
            doctorEvaluation = await parseApiJson(evaluationResponse, "Failed to evaluate question");
            if (doctorEvaluation.shouldIntervene) {
                // Show intervention alert
                setInterventionMessage(doctorEvaluation.content);
                setShowIntervention(true);
                // Add doctor intervention message
                const doctorMessage = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$database$2d$conversation$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["databaseConversationService"].addMessage(currentConversation.id, {
                    role: "doctor",
                    content: doctorEvaluation.content,
                    isIntervention: true
                }, student.id);
                setMessages((prev)=>[
                        ...prev,
                        doctorMessage
                    ]);
                // Comment out HeyGen avatar speaking
                // if (showAvatars && doctorAvatarRef.current) {
                //   doctorAvatarRef.current.speak(doctorEvaluation.content).catch(console.error)
                // }
                // Use text-to-speech for doctor responses
                if (audioEnabled.doctorResponse) {
                    speakText(doctorEvaluation.content, "doctor");
                }
                // Hide intervention after 5 seconds
                setTimeout(()=>{
                    setShowIntervention(false);
                }, 5000);
            } else {
                const patientResponse = await fetch("/api/ai/patient-response", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        studentQuestion: messageToSend,
                        context
                    })
                });
                const patientData = await parseApiJson(patientResponse, "Failed to generate patient response");
                const patientMessage = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$database$2d$conversation$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["databaseConversationService"].addMessage(currentConversation.id, {
                    role: "patient",
                    content: patientData.content
                }, student.id);
                setMessages((prev)=>[
                        ...prev,
                        patientMessage
                    ]);
                // Comment out HeyGen avatar speaking
                // if (showAvatars && patientAvatarRef.current) {
                //   patientAvatarRef.current.speak(patientData.content).catch(console.error)
                // }
                // Use text-to-speech for patient responses
                if (audioEnabled.patientResponse) {
                    speakText(patientData.content, "patient");
                }
            }
            // Always trigger question refresh after any response
            setQuestionRefreshTrigger((prev)=>prev + 1);
        } catch (error) {
            console.error("Error sending message:", error);
            const errorText = error instanceof Error ? error.message : "Unable to connect to AI service.";
            const errorMessage = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$database$2d$conversation$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["databaseConversationService"].addMessage(currentConversation.id, {
                role: "doctor",
                content: "⚠️ ".concat(errorText)
            }, student.id);
            setMessages((prev)=>[
                    ...prev,
                    errorMessage
                ]);
        } finally{
            setIsLoading(false);
        }
    };
    const handleKeyPress = (e)=>{
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };
    const handleCompleteCase = async ()=>{
        if (conversation) {
            // Always capture diagnosis before proceeding to SOAP note
            setShowDiagnosisSubmission(true);
        }
    };
    const startListening = ()=>{
        if (recognitionRef.current && !isListening) {
            setIsListening(true);
            recognitionRef.current.start();
        }
    };
    const stopListening = ()=>{
        if (recognitionRef.current && isListening) {
            recognitionRef.current.stop();
            setIsListening(false);
        }
    };
    const handleQuestionSelect = (question)=>{
        setCurrentMessage(question);
    };
    // Text-to-speech function
    const speakText = (text, role)=>{
        if ("object" !== "undefined" && "speechSynthesis" in window) {
            // Stop any current speech
            speechSynthesis.cancel();
            // Create new utterance
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 0.9;
            utterance.pitch = role === "doctor" ? 1.1 : 1.0;
            utterance.volume = 0.8;
            // Set voice based on role
            const voices = speechSynthesis.getVoices();
            const preferredVoice = voices.find((voice)=>role === "doctor" ? voice.name.includes("Male") : voice.name.includes("Female")) || voices.find((voice)=>voice.default);
            if (preferredVoice) {
                utterance.voice = preferredVoice;
            }
            // Set speaking state
            setIsSpeaking(true);
            setCurrentSpeakingText({
                role,
                text
            });
            utterance.onstart = ()=>{
                console.log("".concat(role, " started speaking"));
            };
            utterance.onend = ()=>{
                setIsSpeaking(false);
                setCurrentSpeakingText(null);
                console.log("".concat(role, " finished speaking"));
            };
            utterance.onerror = (event)=>{
                console.error("Speech synthesis error for ".concat(role, ":"), event.error);
                setIsSpeaking(false);
                setCurrentSpeakingText(null);
            };
            speechSynthesis.speak(utterance);
        }
    };
    const stopSpeaking = ()=>{
        if ("object" !== "undefined" && "speechSynthesis" in window) {
            speechSynthesis.cancel();
            setIsSpeaking(false);
            setCurrentSpeakingText(null);
        }
    };
    // Comment out HeyGen avatar handlers
    // const handleAvatarReady = (role: "patient" | "doctor") => {
    //   console.log(`[v0] ${role} avatar ready - connection state: connected`)
    //   setAvatarsReady((prev) => ({
    //     ...prev,
    //     [role]: true,
    //   }))
    //   setPeerConnectionStates((prev) => ({
    //     ...prev,
    //     [role]: "connected",
    //   }))
    //   if (role === "patient") {
    //     console.log("[v0] Patient connected ✅ - Now allowing doctor initialization")
    //     setDoctorInitializationAllowed(true)
    //   }
    // }
    // const handleAvatarSpeaking = (role: "patient" | "doctor", text: string) => {
    //   setCurrentSpeakingText({ role, text })
    // }
    // const handleAvatarStopSpeaking = () => {
    //   setCurrentSpeakingText(null)
    // }
    // Comment out HeyGen avatar timeout logic
    // useEffect(() => {
    //   if (showAvatars && !doctorInitializationAllowed) {
    //     const timer = setTimeout(() => {
    //       console.log("[v0] Patient avatar timeout - allowing doctor initialization")
    //       setDoctorInitializationAllowed(true)
    //     }, 10000) // 10 second timeout
    //     
    //     return () => clearTimeout(timer)
    //   }
    // }, [showAvatars, doctorInitializationAllowed])
    // Comment out HeyGen avatar error handler
    // const handleAvatarError = (role: "patient" | "doctor", error: string) => {
    //   // Add context for debugging session data issues
    //   if (error.includes("Missing session data")) {
    //     console.error(`${role} avatar error:`, error, {
    //       context: "Likely missing or malformed session data from HeyGen API"
    //     })
    //   } else if (error.includes("WebRTC")) {
    //     console.error(`${role} avatar error:`, error, {
    //       context: "WebRTC connection issue - may be network or browser related"
    //     })
    //   } else {
    //     console.error(`${role} avatar error:`, error)
    //   }
    //   
    //   setAvatarsReady((prev) => ({
    //     ...prev,
    //     [role]: false,
    //   }))
    //   setPeerConnectionStates((prev) => ({
    //     ...prev,
    //     [role]: "failed",
    //   }))
    //   
    //   // Don't prevent doctor avatar from initializing if patient fails
    //   if (role === "patient") {
    //     console.log("[v0] Patient avatar failed, but allowing doctor avatar to proceed")
    //   }
    // }
    // Comment out HeyGen avatar config save
    // const handleAvatarConfigSave = (config: any) => {
    //   setAvatarConfig(config)
    //   localStorage.setItem("heygen-avatar-config", JSON.stringify(config))
    //   // Enable avatars if all config is present
    //   if (config.apiKey && config.patientAvatarId && config.doctorAvatarId) {
    //     setShowAvatars(true)
    //   }
    // }
    // Create context for AskQuestions component
    const askQuestionsContext = conversation ? {
        caseId: medicalCase.id,
        disease: evaluationMode ? "Unknown Condition" : medicalCase.disease,
        diseaseName: medicalCase.diseaseName,
        specialty: medicalCase.specialty,
        isRare: medicalCase.isRare,
        symptoms: medicalCase.symptoms,
        history: medicalCase.history,
        labs: medicalCase.labs,
        patientProfile: medicalCase.patientProfile,
        conversationHistory: messages.map((m)=>({
                role: m.role,
                content: m.content,
                timestamp: m.timestamp
            }))
    } : {
        caseId: medicalCase.id,
        disease: evaluationMode ? "Unknown Condition" : medicalCase.disease,
        diseaseName: medicalCase.diseaseName,
        specialty: medicalCase.specialty,
        isRare: medicalCase.isRare,
        symptoms: medicalCase.symptoms,
        history: medicalCase.history,
        labs: medicalCase.labs,
        patientProfile: medicalCase.patientProfile,
        conversationHistory: []
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["APP_PAGE_SHELL"], "h-full min-h-0 flex flex-col bg-[radial-gradient(circle_at_0%_0%,rgba(var(--color-primary-500-rgb),0.14)_0%,transparent_40%),radial-gradient(circle_at_100%_100%,rgba(var(--color-primary-600-rgb),0.1)_0%,transparent_35%)] bg-primary-50/50 dark:bg-none"),
        children: [
            isBootstrapping && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-[9999] flex items-center justify-center bg-white/70 backdrop-blur-sm dark:bg-black/50",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["APP_GLASS_CARD"], "rounded-xl px-6 py-5 text-center shadow-2xl"),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "animate-spin rounded-full h-10 w-10 border-b-2 border-primary mx-auto mb-3"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                            lineNumber: 824,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-gray-700 font-medium dark:text-slate-200",
                            children: "Preparing practice interface..."
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                            lineNumber: 825,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-1 text-xs text-gray-500 dark:text-slate-400",
                            children: "Loading conversation and tools"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                            lineNumber: 826,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                    lineNumber: 823,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                lineNumber: 822,
                columnNumber: 9
            }, this),
            sessionBlockedModal ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$fyp$2f$MedPrepConversationBlockedModal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["MedPrepConversationBlockedModal"], {
                open: true,
                state: sessionBlockedModal,
                onClose: ()=>setSessionBlockedModal(null)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                lineNumber: 831,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "sticky top-0 z-20 border-b border-primary-100/90 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-white/5",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full px-3 sm:px-4 lg:px-6",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex min-h-[72px] flex-wrap items-center justify-between gap-3 py-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center space-x-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "outline",
                                            size: "sm",
                                            className: "h-9 border-primary-200 bg-white text-sm shadow-sm dark:border-white/15 dark:bg-white/10 sm:h-10 sm:text-base",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                                    className: "h-4 w-4 mr-2"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                    lineNumber: 848,
                                                    columnNumber: 19
                                                }, this),
                                                "Dashboard"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                            lineNumber: 843,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                        lineNumber: 842,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                className: "text-xl font-bold leading-snug bg-gradient-to-r from-primary-700 to-primary-600 bg-clip-text text-transparent sm:text-2xl md:text-[1.65rem]",
                                                children: medicalCase.title
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                lineNumber: 853,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-0.5 text-sm text-slate-600 dark:text-slate-400 md:text-base",
                                                children: [
                                                    "Patient: ",
                                                    medicalCase.patientProfile.name
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                lineNumber: 856,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                        lineNumber: 852,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                lineNumber: 841,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Badge"], {
                                        variant: "outline",
                                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])("hidden text-sm capitalize md:inline-flex", medCaseDifficultyBadgeClass(medicalCase.difficulty)),
                                        children: medicalCase.difficulty
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                        lineNumber: 862,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center space-x-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                onClick: ()=>setAudioEnabled((prev)=>({
                                                            ...prev,
                                                            studentInput: !prev.studentInput
                                                        })),
                                                variant: "outline",
                                                size: "sm",
                                                className: "border-primary-200/80 bg-white/90 text-sm dark:border-white/15 dark:bg-white/10 sm:text-[15px] ".concat(audioEnabled.studentInput ? 'border-primary-400 text-primary-700 dark:text-primary-300' : 'text-slate-500'),
                                                title: "Toggle voice input for student",
                                                children: [
                                                    audioEnabled.studentInput ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__["Mic"], {
                                                        className: "h-4 w-4 mr-1"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                        lineNumber: 881,
                                                        columnNumber: 48
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2d$off$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MicOff$3e$__["MicOff"], {
                                                        className: "h-4 w-4 mr-1"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                        lineNumber: 881,
                                                        columnNumber: 83
                                                    }, this),
                                                    "Voice Input"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                lineNumber: 874,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                onClick: ()=>setAudioEnabled((prev)=>({
                                                            ...prev,
                                                            patientResponse: !prev.patientResponse
                                                        })),
                                                variant: "outline",
                                                size: "sm",
                                                className: "border-primary-200/80 bg-white/90 text-sm dark:border-white/15 dark:bg-white/10 sm:text-[15px] ".concat(audioEnabled.patientResponse ? 'border-primary-400 text-primary-700 dark:text-primary-300' : 'text-slate-500'),
                                                title: "Toggle voice output for patient",
                                                children: [
                                                    audioEnabled.patientResponse ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__["Video"], {
                                                        className: "h-4 w-4 mr-1"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                        lineNumber: 891,
                                                        columnNumber: 51
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2d$off$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__VideoOff$3e$__["VideoOff"], {
                                                        className: "h-4 w-4 mr-1"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                        lineNumber: 891,
                                                        columnNumber: 88
                                                    }, this),
                                                    "Patient Voice"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                lineNumber: 884,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                onClick: ()=>setAudioEnabled((prev)=>({
                                                            ...prev,
                                                            doctorResponse: !prev.doctorResponse
                                                        })),
                                                variant: "outline",
                                                size: "sm",
                                                className: "border-primary-200/80 bg-white/90 text-sm dark:border-white/15 dark:bg-white/10 sm:text-[15px] ".concat(audioEnabled.doctorResponse ? 'border-primary-400 text-primary-700 dark:text-primary-300' : 'text-slate-500'),
                                                title: "Toggle voice output for doctor",
                                                children: [
                                                    audioEnabled.doctorResponse ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Video$3e$__["Video"], {
                                                        className: "h-4 w-4 mr-1"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                        lineNumber: 901,
                                                        columnNumber: 50
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$video$2d$off$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__VideoOff$3e$__["VideoOff"], {
                                                        className: "h-4 w-4 mr-1"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                        lineNumber: 901,
                                                        columnNumber: 87
                                                    }, this),
                                                    "Doctor Voice"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                lineNumber: 894,
                                                columnNumber: 17
                                            }, this),
                                            isSpeaking && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                onClick: stopSpeaking,
                                                variant: "destructive",
                                                size: "sm",
                                                title: "Stop speaking",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2d$off$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MicOff$3e$__["MicOff"], {
                                                        className: "h-4 w-4 mr-1"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                        lineNumber: 911,
                                                        columnNumber: 21
                                                    }, this),
                                                    "Stop"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                lineNumber: 905,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                        lineNumber: 873,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                        onClick: handleCompleteCase,
                                        disabled: isCompletingCase,
                                        className: "h-auto min-h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_28px_-12px_rgba(var(--color-primary-700-rgb),0.45)] transition-all hover:brightness-105 disabled:opacity-70 sm:text-base",
                                        children: isCompletingCase ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                    lineNumber: 924,
                                                    columnNumber: 21
                                                }, this),
                                                "Loading..."
                                            ]
                                        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                    className: "h-4 w-4 mr-2"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                    lineNumber: 929,
                                                    columnNumber: 21
                                                }, this),
                                                "Complete Case & Diagnose Disease"
                                            ]
                                        }, void 0, true)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                        lineNumber: 917,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                lineNumber: 861,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                        lineNumber: 840,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                    lineNumber: 839,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                lineNumber: 838,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 min-h-0 p-3 md:p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "h-full min-h-0",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid h-full min-h-0 grid-cols-1 xl:grid-cols-[1.35fr_1fr_1fr_0.9fr] gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-primary-100 bg-white/90 shadow-[0_16px_40px_-26px_rgba(var(--color-primary-500-rgb),0.45)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex-shrink-0 border-b border-primary-100 bg-white/90 p-4 dark:border-white/10 dark:bg-white/5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "flex items-center gap-2 text-xl font-semibold text-slate-800 dark:text-slate-100 sm:text-[1.35rem]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserIcon$3e$__["UserIcon"], {
                                                        className: "h-5 w-5 text-primary-600 sm:h-6 sm:w-6"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                        lineNumber: 950,
                                                        columnNumber: 17
                                                    }, this),
                                                    "Patient Consultation"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                lineNumber: 949,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-1 text-base text-slate-600 dark:text-slate-400",
                                                children: "Interactive conversation with AI patient"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                lineNumber: 953,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                        lineNumber: 948,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "min-h-0 flex-1 space-y-3 overflow-y-auto bg-gradient-to-b from-white via-primary-50/25 to-white p-4 dark:from-transparent dark:via-primary-950/15 dark:to-transparent",
                                        children: [
                                            messages.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-16 text-center text-base text-gray-500 dark:text-slate-400 sm:mt-20",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserIcon$3e$__["UserIcon"], {
                                                        className: "mx-auto mb-4 h-12 w-12 text-gray-300 dark:text-slate-600"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                        lineNumber: 959,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "max-w-xs mx-auto leading-relaxed",
                                                        children: "Start the consultation by asking the patient a question"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                        lineNumber: 960,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                lineNumber: 958,
                                                columnNumber: 17
                                            }, this),
                                            messages.map((message)=>{
                                                // Don't show the message if it's currently being spoken
                                                const isCurrentlySpeaking = currentSpeakingText && currentSpeakingText.role === message.role && currentSpeakingText.text === message.content;
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex ".concat(message.role === "student" ? "justify-end" : "justify-start"),
                                                    style: {
                                                        display: isCurrentlySpeaking ? "none" : "flex"
                                                    },
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "max-w-[85%] rounded-2xl p-3.5 ".concat(message.role === "student" ? "bg-gradient-to-br from-primary-500 to-primary-700 text-primary-foreground shadow-[0_10px_26px_-14px_rgba(var(--color-primary-700-rgb),0.5)]" : message.role === "patient" ? "border border-primary-100 bg-white text-slate-800 shadow-[0_8px_24px_-18px_rgba(15,23,42,0.45)] dark:border-white/10 dark:bg-white/10 dark:text-slate-100" : "border border-rose-200 bg-rose-50 text-rose-900 shadow-[0_8px_24px_-18px_rgba(244,63,94,0.35)] dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-100"),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "mb-1 flex items-center",
                                                                children: [
                                                                    message.role === "student" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"], {
                                                                        className: "mr-2 h-4 w-4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 986,
                                                                        columnNumber: 56
                                                                    }, this),
                                                                    message.role === "patient" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserIcon$3e$__["UserIcon"], {
                                                                        className: "mr-2 h-4 w-4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 987,
                                                                        columnNumber: 56
                                                                    }, this),
                                                                    message.role === "doctor" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__["Stethoscope"], {
                                                                        className: "mr-2 h-4 w-4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 988,
                                                                        columnNumber: 55
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-sm font-medium capitalize",
                                                                        children: message.role === "student" ? "You" : message.role
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 989,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    message.isIntervention && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                                                        className: "ml-2 h-3 w-3 text-red-600 dark:text-red-300"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 992,
                                                                        columnNumber: 52
                                                                    }, this),
                                                                    message.role !== "student" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                                        variant: "outline",
                                                                        className: "ml-2 text-sm",
                                                                        children: audioEnabled[message.role === "patient" ? "patientResponse" : "doctorResponse"] ? "🔊" : "💬"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 994,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                lineNumber: 985,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "text-base leading-relaxed text-left",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$MarkdownContent$2f$MarkdownContent$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["MarkdownContent"], {
                                                                    variant: message.role === "student" ? "bubbleMine" : message.role === "doctor" ? "bubbleDoctor" : "chatPatient",
                                                                    children: message.content
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                    lineNumber: 1000,
                                                                    columnNumber: 25
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                lineNumber: 999,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "mt-1 text-[13px] opacity-70",
                                                                children: new Date(message.timestamp).toLocaleTimeString()
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                lineNumber: 1012,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                        lineNumber: 976,
                                                        columnNumber: 21
                                                    }, this)
                                                }, message.id, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                    lineNumber: 971,
                                                    columnNumber: 19
                                                }, this);
                                            }),
                                            isLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-start",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "max-w-[90%] rounded-2xl border border-primary-100 bg-primary-50/70 p-3 dark:border-primary-500/25 dark:bg-primary-500/10",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "mr-2 h-4 w-4 animate-spin rounded-full border-b-2 border-primary"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                lineNumber: 1022,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-base text-gray-700 dark:text-slate-200",
                                                                children: "Patient is responding..."
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                lineNumber: 1023,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                        lineNumber: 1021,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                    lineNumber: 1020,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                lineNumber: 1019,
                                                columnNumber: 17
                                            }, this),
                                            currentSpeakingText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-start",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "max-w-[90%] rounded-2xl border border-primary-200 bg-primary-50/80 p-3 dark:border-primary-500/25 dark:bg-primary-500/15",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "mr-2 h-3 w-3 animate-pulse rounded-full bg-primary"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                lineNumber: 1036,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-base font-medium text-primary-800 dark:text-primary-100",
                                                                children: currentSpeakingText.role === "patient" ? "Patient is speaking..." : "Doctor is speaking..."
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                lineNumber: 1037,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                onClick: stopSpeaking,
                                                                variant: "ghost",
                                                                size: "sm",
                                                                className: "ml-2 h-6 w-6 p-0 text-primary-700 hover:text-primary-900 dark:text-primary-200 dark:hover:text-primary-50",
                                                                title: "Stop speaking",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2d$off$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MicOff$3e$__["MicOff"], {
                                                                    className: "h-3 w-3"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                    lineNumber: 1047,
                                                                    columnNumber: 25
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                lineNumber: 1040,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                        lineNumber: 1035,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                    lineNumber: 1034,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                lineNumber: 1033,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                ref: messagesEndRef
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                lineNumber: 1053,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                        lineNumber: 956,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-shrink-0 space-x-3 border-t border-primary-100 bg-white/85 p-3 backdrop-blur-sm dark:border-white/10 dark:bg-white/5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$input$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Input"], {
                                                value: currentMessage,
                                                onChange: (e)=>setCurrentMessage(e.target.value),
                                                onKeyPress: handleKeyPress,
                                                placeholder: "Ask the patient a question...",
                                                disabled: isLoading,
                                                className: "flex-1 rounded-xl border-primary-200 bg-white text-base h-11 min-h-[44px] focus:border-primary focus:ring-primary dark:border-white/15 dark:bg-white/10"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                lineNumber: 1058,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                onClick: isListening ? stopListening : startListening,
                                                disabled: isLoading || !audioEnabled.studentInput,
                                                variant: isListening ? "destructive" : "outline",
                                                size: "default",
                                                title: audioEnabled.studentInput ? isListening ? "Stop listening" : "Start voice input" : "Voice input disabled",
                                                className: "h-11 min-w-11 shrink-0 rounded-xl border-primary-200 px-3 ".concat(audioEnabled.studentInput ? '' : 'opacity-50'),
                                                children: isListening ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2d$off$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MicOff$3e$__["MicOff"], {
                                                    className: "h-4 w-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                    lineNumber: 1074,
                                                    columnNumber: 32
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mic$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mic$3e$__["Mic"], {
                                                    className: "h-4 w-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                    lineNumber: 1074,
                                                    columnNumber: 65
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                lineNumber: 1066,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                onClick: handleSendMessage,
                                                disabled: isLoading || !currentMessage.trim(),
                                                className: "h-11 min-w-11 shrink-0 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 px-4 text-base hover:brightness-105 text-primary-foreground",
                                                size: "default",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"], {
                                                    className: "h-5 w-5"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                    lineNumber: 1082,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                lineNumber: 1076,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                        lineNumber: 1057,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                lineNumber: 947,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-primary-100 bg-white/90 shadow-[0_16px_40px_-26px_rgba(var(--color-primary-500-rgb),0.4)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Tabs"], {
                                    value: activeTab,
                                    onValueChange: setActiveTab,
                                    className: "flex-1 flex flex-col h-full",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["TabsList"], {
                                            className: "m-3 mb-0 grid w-full flex-shrink-0 grid-cols-2 rounded-xl border border-primary-100 bg-primary-50/70 p-1 dark:border-white/10 dark:bg-primary-950/30",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                                                    value: "conversation",
                                                    className: "rounded-md text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm dark:data-[state=active]:bg-primary dark:data-[state=active]:text-primary-foreground",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"], {
                                                            className: "h-5 w-5 mr-2 shrink-0"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                            lineNumber: 1092,
                                                            columnNumber: 19
                                                        }, this),
                                                        "AI Assistant"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                    lineNumber: 1091,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                                                    value: "insights",
                                                    className: "rounded-md text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm dark:data-[state=active]:bg-primary dark:data-[state=active]:text-primary-foreground",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"], {
                                                            className: "h-5 w-5 mr-2 shrink-0"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                            lineNumber: 1096,
                                                            columnNumber: 19
                                                        }, this),
                                                        "Insights"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                    lineNumber: 1095,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                            lineNumber: 1090,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["TabsContent"], {
                                            value: "conversation",
                                            className: "flex-1 flex flex-col m-3 mt-2 h-full",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                                                className: "flex h-full flex-1 flex-col border border-primary-100 bg-white/95 shadow-none dark:border-white/10 dark:bg-white/[0.04]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                                                        className: "flex-shrink-0 border-b border-primary-100 bg-white pb-3 dark:border-white/10 dark:bg-white/5",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                                                                className: "flex items-center text-lg",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"], {
                                                                        className: "h-5 w-5 mr-2 shrink-0 text-primary-600"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1105,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-semibold text-slate-800 dark:text-slate-100",
                                                                        children: "AI Clinical Assistant"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1106,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                lineNumber: 1104,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "mt-1 text-sm text-slate-600 dark:text-slate-400 md:text-base",
                                                                children: "Real-time clinical guidance and suggestions"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                lineNumber: 1110,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                        lineNumber: 1103,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardContent"], {
                                                        className: "flex-1 p-3 overflow-y-auto min-h-0",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "space-y-3",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "rounded-2xl border border-primary-200 bg-primary-50/70 p-3.5 dark:border-primary-500/25 dark:bg-primary-950/25",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                            className: "mb-2 flex items-center text-sm font-semibold text-primary-900 dark:text-primary-100",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lightbulb$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lightbulb$3e$__["Lightbulb"], {
                                                                                    className: "mr-2 h-4 w-4 shrink-0"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                    lineNumber: 1116,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                "Clinical Tips"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                            lineNumber: 1115,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-sm leading-relaxed text-primary-800 dark:text-primary-200 md:text-[15px]",
                                                                            children: "Focus on gathering a comprehensive history. Ask about symptom onset, duration, severity, and any associated symptoms."
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                            lineNumber: 1119,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                    lineNumber: 1114,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "rounded-2xl border border-primary-200 bg-primary-50/70 p-3.5 dark:border-primary-500/25 dark:bg-primary-950/25",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                            className: "mb-2 flex items-center text-sm font-semibold text-primary-900 dark:text-primary-100",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"], {
                                                                                    className: "mr-2 h-4 w-4 shrink-0"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                    lineNumber: 1126,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                "Key Areas to Explore"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                            lineNumber: 1125,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                            className: "space-y-1.5 text-sm leading-relaxed text-primary-800 dark:text-primary-200 md:text-[15px]",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                    children: "• Symptom characteristics and timing"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                    lineNumber: 1130,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                    children: "• Associated symptoms and triggers"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                    lineNumber: 1131,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                    children: "• Medical history and medications"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                    lineNumber: 1132,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                    children: "• Social and family history"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                    lineNumber: 1133,
                                                                                    columnNumber: 27
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                            lineNumber: 1129,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                    lineNumber: 1124,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5 dark:border-amber-500/25 dark:bg-amber-950/25",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                            className: "mb-2 flex items-center text-sm font-semibold text-amber-900 dark:text-amber-200",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                                                                    className: "mr-2 h-4 w-4 shrink-0"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                    lineNumber: 1139,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                "Red Flags to Watch For"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                            lineNumber: 1138,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-sm leading-relaxed text-amber-800 dark:text-amber-200/90 md:text-[15px]",
                                                                            children: "Be alert for symptoms that suggest serious conditions requiring immediate attention."
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                            lineNumber: 1142,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                    lineNumber: 1137,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                            lineNumber: 1113,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                        lineNumber: 1112,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                lineNumber: 1102,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                            lineNumber: 1101,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["TabsContent"], {
                                            value: "insights",
                                            className: "flex-1 flex flex-col m-3 mt-2 h-full",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                                                className: "flex h-full flex-1 flex-col border border-primary-100 bg-white/95 shadow-none dark:border-white/10 dark:bg-white/[0.04]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                                                        className: "flex-shrink-0 border-b border-primary-100 bg-white pb-3 dark:border-white/10 dark:bg-white/5",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                                                                className: "flex items-center text-lg",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chart$2d$column$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BarChart3$3e$__["BarChart3"], {
                                                                        className: "h-5 w-5 mr-2 shrink-0 text-primary-600"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1155,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-semibold text-slate-800 dark:text-slate-100",
                                                                        children: "Conversation Insights"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1156,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                lineNumber: 1154,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "mt-1 text-sm text-slate-600 dark:text-slate-400 md:text-base",
                                                                children: "Real-time performance metrics"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                lineNumber: 1160,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                        lineNumber: 1153,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardContent"], {
                                                        className: "flex-1 p-3 overflow-y-auto min-h-0",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "grid grid-cols-2 gap-2 mb-3",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricCard, {
                                                                        title: "Questions Asked",
                                                                        value: conversationStats.questionsAsked,
                                                                        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"],
                                                                        color: "blue",
                                                                        description: "Total questions"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1164,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricCard, {
                                                                        title: "Time Spent",
                                                                        value: conversationStats.timeSpent,
                                                                        suffix: " min",
                                                                        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$timer$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Timer$3e$__["Timer"],
                                                                        color: "purple",
                                                                        description: "Session duration"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1171,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricCard, {
                                                                        title: "Interventions",
                                                                        value: conversationStats.interventions,
                                                                        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"],
                                                                        color: "yellow",
                                                                        description: "Doctor guidance"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1179,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MetricCard, {
                                                                        title: "Efficiency",
                                                                        value: Math.round(conversationStats.efficiency),
                                                                        suffix: "%",
                                                                        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"],
                                                                        color: "green",
                                                                        description: "Question quality"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1186,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                lineNumber: 1163,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "space-y-2",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "rounded-2xl border border-primary-200 bg-primary-50/70 p-3 dark:border-primary-500/25 dark:bg-primary-950/25",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                            className: "mb-2 flex items-center text-sm font-semibold text-primary-900 dark:text-primary-100",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                                                                    className: "mr-2 h-4 w-4 shrink-0"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                    lineNumber: 1199,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                "Progress Tracking"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                            lineNumber: 1198,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "space-y-2",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                    className: "flex justify-between text-sm",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                            className: "text-primary-700 dark:text-primary-300",
                                                                                            children: "Conversation Progress"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                            lineNumber: 1204,
                                                                                            columnNumber: 29
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                            className: "font-medium text-primary-900 dark:text-primary-100",
                                                                                            children: [
                                                                                                Math.min(100, conversationStats.questionsAsked / 10 * 100),
                                                                                                "%"
                                                                                            ]
                                                                                        }, void 0, true, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                            lineNumber: 1205,
                                                                                            columnNumber: 29
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                    lineNumber: 1203,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$progress$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Progress"], {
                                                                                    value: Math.min(100, conversationStats.questionsAsked / 10 * 100),
                                                                                    className: "h-2.5"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                    lineNumber: 1207,
                                                                                    columnNumber: 27
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                            lineNumber: 1202,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                    lineNumber: 1197,
                                                                    columnNumber: 23
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                lineNumber: 1196,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                        lineNumber: 1162,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                lineNumber: 1152,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                            lineNumber: 1151,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                    lineNumber: 1089,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                lineNumber: 1088,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-primary-100 bg-white/90 shadow-[0_16px_40px_-26px_rgba(var(--color-primary-500-rgb),0.32)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                                    className: "flex h-full flex-1 flex-col border-0 bg-transparent shadow-none",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                                            className: "flex-shrink-0 border-b border-primary-100 bg-white/80 px-4 pb-2 pt-3 dark:border-white/10 dark:bg-white/5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                                                    className: "flex items-center text-lg sm:text-xl",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "relative",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lightbulb$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lightbulb$3e$__["Lightbulb"], {
                                                                    className: "mr-2 h-5 w-5 shrink-0 text-primary-600"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                    lineNumber: 1223,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "absolute -top-1 -right-1",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"], {
                                                                        className: "h-2.5 w-2.5 text-yellow-500 animate-pulse"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1225,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                    lineNumber: 1224,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                            lineNumber: 1222,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-semibold text-slate-800 dark:text-slate-100",
                                                            children: "Smart Suggestions"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                            lineNumber: 1228,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                    lineNumber: 1221,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mt-1 text-sm text-slate-600 dark:text-slate-400 md:text-base",
                                                    children: "AI-powered question recommendations"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                    lineNumber: 1232,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                            lineNumber: 1220,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardContent"], {
                                            className: "flex-1 min-h-0 overflow-y-auto p-3 pt-2",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$fyp$2f$ask$2d$questions$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AskQuestions"], {
                                                context: askQuestionsContext,
                                                onQuestionSelect: handleQuestionSelect,
                                                isLoading: isLoading,
                                                triggerRefresh: questionRefreshTrigger,
                                                sessionId: sessionId,
                                                onHintUsed: (category, importance)=>{
                                                    console.log("Hint used in practice mode: ".concat(category, " (").concat(importance, ")"));
                                                    // Update hint count for display
                                                    if (hintSession) {
                                                        const updatedSession = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$ai$2d$hint$2d$tracking$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["aiHintTrackingService"].getSession(sessionId);
                                                        if (updatedSession) {
                                                            setHintSession(updatedSession);
                                                        }
                                                    }
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                lineNumber: 1235,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                            lineNumber: 1234,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                    lineNumber: 1219,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                lineNumber: 1218,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-primary-100 bg-white/90 shadow-[0_16px_40px_-26px_rgba(var(--color-primary-500-rgb),0.4)] backdrop-blur-md dark:border-white/10 dark:bg-white/[0.06]",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                                    className: "flex h-full flex-1 flex-col border-0 bg-transparent shadow-none",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                                            className: "flex-shrink-0 border-b border-primary-100 bg-white/80 px-4 pb-3 dark:border-white/10 dark:bg-white/5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                                                    className: "flex items-center text-lg sm:text-xl",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "relative",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                                                                    className: "mr-2 h-5 w-5 shrink-0 text-primary-600 sm:h-6 sm:w-6"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                    lineNumber: 1263,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "absolute -top-1 -right-1",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"], {
                                                                        className: "h-3 w-3 text-yellow-500 animate-pulse sm:h-3.5 sm:w-3.5"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1265,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                    lineNumber: 1264,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                            lineNumber: 1262,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-semibold text-slate-800 dark:text-slate-100",
                                                            children: "Case Information"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                            lineNumber: 1268,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                    lineNumber: 1261,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "mt-1 text-sm text-slate-600 dark:text-slate-400 md:text-base",
                                                    children: "Patient details and case progress"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                    lineNumber: 1272,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                            lineNumber: 1260,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardContent"], {
                                            className: "min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden p-4",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "min-w-0 max-w-full space-y-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "rounded-2xl border border-primary-200 bg-primary-50/70 p-3.5 dark:border-primary-500/25 dark:bg-primary-950/25",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                className: "mb-2 flex items-center text-sm font-semibold text-primary-900 dark:text-primary-100",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserIcon$3e$__["UserIcon"], {
                                                                        className: "mr-2 h-4 w-4 shrink-0"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1279,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    "Patient Profile"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                lineNumber: 1278,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "space-y-1.5 text-sm text-primary-800 dark:text-primary-200 md:text-[15px]",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex justify-between gap-3",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "font-medium",
                                                                                children: "Name:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1284,
                                                                                columnNumber: 25
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-right",
                                                                                children: medicalCase.patientProfile.name
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1285,
                                                                                columnNumber: 25
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1283,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex justify-between gap-3",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "font-medium",
                                                                                children: "Age:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1288,
                                                                                columnNumber: 25
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                children: medicalCase.patientProfile.age
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1289,
                                                                                columnNumber: 25
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1287,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex justify-between gap-3",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "font-medium",
                                                                                children: "Gender:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1292,
                                                                                columnNumber: 25
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                children: medicalCase.patientProfile.gender
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1293,
                                                                                columnNumber: 25
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1291,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex justify-between gap-3",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "shrink-0 font-medium",
                                                                                children: "Chief Complaint:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1296,
                                                                                columnNumber: 25
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "max-w-[60%] text-right leading-snug",
                                                                                children: medicalCase.symptoms[0]
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1297,
                                                                                columnNumber: 25
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1295,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                lineNumber: 1282,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                        lineNumber: 1277,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "rounded-2xl border border-primary-200 bg-primary-50/70 p-3.5 dark:border-primary-500/25 dark:bg-primary-950/25",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                className: "mb-2 flex items-center text-sm font-semibold text-primary-900 dark:text-primary-100",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__["Stethoscope"], {
                                                                        className: "mr-2 h-4 w-4 shrink-0"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1305,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    "Case Details"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                lineNumber: 1304,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "space-y-1.5 text-sm text-primary-800 dark:text-primary-200 md:text-[15px]",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex justify-between gap-3",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "font-medium",
                                                                                children: "Condition:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1311,
                                                                                columnNumber: 25
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                children: "Hidden"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1312,
                                                                                columnNumber: 25
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1310,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex justify-between gap-3",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "font-medium",
                                                                                children: "Difficulty:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1315,
                                                                                columnNumber: 25
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                                                variant: "outline",
                                                                                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])("text-sm capitalize", medCaseDifficultyBadgeClass(medicalCase.difficulty)),
                                                                                children: medicalCase.difficulty
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1316,
                                                                                columnNumber: 25
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1314,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex items-start justify-between gap-3",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "shrink-0 font-medium",
                                                                                children: "Symptoms:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1324,
                                                                                columnNumber: 25
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "max-w-[60%] truncate text-right",
                                                                                title: medicalCase.symptoms.join(", "),
                                                                                children: [
                                                                                    medicalCase.symptoms.slice(0, 3).join(", "),
                                                                                    medicalCase.symptoms.length > 3 ? ", …" : ""
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1325,
                                                                                columnNumber: 25
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1323,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                lineNumber: 1308,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                        lineNumber: 1303,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "rounded-2xl border border-primary-200 bg-white p-3.5 dark:border-white/15 dark:bg-white/[0.06]",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                className: "mb-2 flex items-center text-sm font-semibold text-primary-900 dark:text-primary-100",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                                                        className: "mr-2 h-4 w-4 shrink-0"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1333,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    "Session Progress"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                lineNumber: 1332,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "space-y-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex justify-between text-sm md:text-[15px]",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-primary-700 dark:text-primary-300",
                                                                                children: "Conversation Quality"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1338,
                                                                                columnNumber: 25
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "font-medium text-primary-900 dark:text-primary-100",
                                                                                children: [
                                                                                    Math.round(conversationStats.efficiency),
                                                                                    "%"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1339,
                                                                                columnNumber: 25
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1337,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$progress$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Progress"], {
                                                                        value: conversationStats.efficiency,
                                                                        className: "h-2.5"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1341,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex justify-between text-sm md:text-[15px]",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-primary-700 dark:text-primary-300",
                                                                                children: "Questions Asked"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1344,
                                                                                columnNumber: 25
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "font-medium text-primary-900 dark:text-primary-100",
                                                                                children: conversationStats.questionsAsked
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1345,
                                                                                columnNumber: 25
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1343,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex justify-between text-sm md:text-[15px]",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-primary-700 dark:text-primary-300",
                                                                                children: "Time Spent"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1349,
                                                                                columnNumber: 25
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "font-medium text-primary-900 dark:text-primary-100",
                                                                                children: [
                                                                                    conversationStats.timeSpent,
                                                                                    " min"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1350,
                                                                                columnNumber: 25
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1348,
                                                                        columnNumber: 23
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                lineNumber: 1336,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                        lineNumber: 1331,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "min-w-0 max-w-full rounded-2xl border border-primary-200 bg-primary-50/70 p-3 dark:border-primary-500/25 dark:bg-primary-950/25 sm:p-3.5",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                className: "mb-2 flex items-center text-sm font-semibold text-primary-900 dark:text-primary-100",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"], {
                                                                        className: "mr-2 h-4 w-4 shrink-0"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                        lineNumber: 1358,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    "Quick Actions"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                lineNumber: 1357,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "min-w-0 max-w-full",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                    onClick: handleCompleteCase,
                                                                    disabled: isCompletingCase,
                                                                    className: "h-auto min-h-11 w-full min-w-0 max-w-full whitespace-normal rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 px-3 py-2.5 text-center text-sm font-semibold leading-snug text-primary-foreground shadow-[0_10px_28px_-12px_rgba(var(--color-primary-700-rgb),0.45)] hover:brightness-105 disabled:opacity-70 sm:px-4 sm:text-base [&_svg]:shrink-0 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-2",
                                                                    size: "default",
                                                                    children: isCompletingCase ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "h-4 w-4 shrink-0 animate-spin rounded-full border-b-2 border-white"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1370,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "min-w-0",
                                                                                children: "Loading..."
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1371,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                                                className: "h-5 w-5 shrink-0"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1375,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "min-w-0 max-w-full text-balance break-words",
                                                                                children: "Complete Case & Diagnose Disease"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                                lineNumber: 1376,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                    lineNumber: 1362,
                                                                    columnNumber: 23
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                                lineNumber: 1361,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                        lineNumber: 1356,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                                lineNumber: 1275,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                            lineNumber: 1274,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                    lineNumber: 1259,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                lineNumber: 1258,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                        lineNumber: 945,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                    lineNumber: 942,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                lineNumber: 940,
                columnNumber: 7
            }, this),
            showIntervention && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-red-500/20 backdrop-blur-sm z-50 flex items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["APP_GLASS_CARD"], "animate-pulse mx-4 max-w-md rounded-xl border border-red-200/80 p-6 shadow-2xl dark:border-red-500/30"),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-4 flex items-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mr-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-950/50",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                        className: "h-6 w-6 text-red-600 dark:text-red-300"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                        lineNumber: 1398,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                    lineNumber: 1397,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-lg font-bold text-red-900 dark:text-red-200",
                                            children: "Doctor Intervention"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                            lineNumber: 1401,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-red-700 dark:text-red-300",
                                            children: "Clinical guidance provided"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                            lineNumber: 1402,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                                    lineNumber: 1400,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                            lineNumber: 1396,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-gray-800 dark:text-slate-200",
                            children: interventionMessage
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                            lineNumber: 1405,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                    lineNumber: 1395,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                lineNumber: 1394,
                columnNumber: 9
            }, this),
            showDiagnosisSubmission && conversation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full max-w-2xl",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$fyp$2f$diagnosis$2d$submission$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DiagnosisSubmission"], {
                        conversationId: conversation.id,
                        studentId: student.id,
                        caseId: medicalCase.id,
                        medicalCase: medicalCase,
                        caseMetadata: {
                            isRare: medicalCase.isRare,
                            specialty: medicalCase.specialty,
                            difficulty: medicalCase.difficulty
                        },
                        onClose: ()=>setShowDiagnosisSubmission(false),
                        onContinueToSOAP: async ()=>{
                            try {
                                setIsCompletingCase(true);
                                setIsTransitioningToSoap(true);
                                await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$database$2d$conversation$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["databaseConversationService"].completeConversation(conversation.id, student.id);
                                const { ensureCaseSnapshotOnSession } = await __turbopack_context__.A("[project]/frontent-next/src/lib/fyp/medprep-persistence-service.ts [client] (ecmascript, async loader)");
                                await ensureCaseSnapshotOnSession(conversation.id, student.id, medicalCase);
                            } catch (e) {
                                console.error(e);
                            } finally{
                                // Navigate to SOAP note page
                                window.location.href = "/soap/".concat(conversation.id);
                            }
                        }
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                        lineNumber: 1414,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                    lineNumber: 1413,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                lineNumber: 1412,
                columnNumber: 9
            }, this),
            isTransitioningToSoap && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-[10000] flex items-center justify-center bg-black/50 backdrop-blur-sm dark:bg-black/60",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["APP_GLASS_CARD"], "rounded-2xl border border-primary-200/80 px-6 py-5 text-center shadow-xl dark:border-primary-500/25"),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-b-2 border-primary"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                            lineNumber: 1453,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "font-medium text-slate-800 dark:text-slate-100",
                            children: "Preparing SOAP note..."
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                            lineNumber: 1454,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-1 text-xs text-slate-500 dark:text-slate-400",
                            children: "Loading case context and your conversation"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                            lineNumber: 1455,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                    lineNumber: 1452,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                lineNumber: 1451,
                columnNumber: 9
            }, this),
            sessionGrade && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$fyp$2f$practice$2d$grade$2d$modal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["PracticeGradeModal"], {
                grade: sessionGrade,
                isOpen: showGradeModal,
                onClose: ()=>setShowGradeModal(false),
                onRetry: ()=>{
                    setShowGradeModal(false);
                    setSessionGrade(null);
                    // Reset session for retry
                    const newSession = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$ai$2d$hint$2d$tracking$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["aiHintTrackingService"].startSession(medicalCase.id, sessionId);
                    setHintSession(newSession);
                }
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
                lineNumber: 1462,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/case-chat.tsx",
        lineNumber: 819,
        columnNumber: 5
    }, this);
}
_s1(CaseChat, "NXdnLHA7ML10rW5AqehNSePGhHg=");
_c2 = CaseChat;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "AnimatedCounter");
__turbopack_context__.k.register(_c1, "MetricCard");
__turbopack_context__.k.register(_c2, "CaseChat");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=frontent-next_src_app_components_medprep-ai_fyp_case-chat_tsx_a25041e9._.js.map