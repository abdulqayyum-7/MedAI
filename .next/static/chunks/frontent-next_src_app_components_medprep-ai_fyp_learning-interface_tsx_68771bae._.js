(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LearningInterface",
    ()=>LearningInterface
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$input$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/input.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/badge.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/tabs.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/scroll-area.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/data-models.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$learning$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/learning-service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-user.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/arrow-left.js [client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/play.js [client] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/pause.js [client] (ecmascript) <export default as Pause>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/message-circle.js [client] (ecmascript) <export default as MessageCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/file-text.js [client] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/user.js [client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/users.js [client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/stethoscope.js [client] (ecmascript) <export default as Stethoscope>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/clock.js [client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-alert.js [client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [client] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/sparkles.js [client] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/book-open.js [client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/brain.js [client] (ecmascript) <export default as Brain>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/graduation-cap.js [client] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/activity.js [client] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/target.js [client] (ecmascript) <export default as Target>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lightbulb$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lightbulb$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/lightbulb.js [client] (ecmascript) <export default as Lightbulb>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/trending-up.js [client] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/eye.js [client] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__EyeOff$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/eye-off.js [client] (ecmascript) <export default as EyeOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/send.js [client] (ecmascript) <export default as Send>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/x.js [client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minimize$2d$2$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minimize2$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/minimize-2.js [client] (ecmascript) <export default as Minimize2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/chevron-down.js [client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/chevron-up.js [client] (ecmascript) <export default as ChevronUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react-markdown/lib/index.js [client] (ecmascript) <export Markdown as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/cn.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/config/app-shell.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$remark$2d$gfm$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/remark-gfm/lib/index.js [client] (ecmascript)");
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
function learningConversationSoapFingerprint(messages) {
    try {
        return JSON.stringify(messages.map((m)=>({
                role: m.role,
                content: m.content,
                ts: m.timestamp
            })));
    } catch (e) {
        return String(messages.length);
    }
}
function formatSessionDuration(ms) {
    if (!Number.isFinite(ms) || ms < 0) ms = 0;
    const totalMin = Math.floor(ms / 60000);
    if (totalMin < 1) return "< 1 min";
    if (totalMin < 60) return "".concat(totalMin, " min");
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    return m === 0 ? "".concat(h, "h") : "".concat(h, "h ").concat(m, "m");
}
;
function LearningInterface(param) {
    let { session, onSessionUpdate, medicalCase: propMedicalCase, hydratedFromDatabase = false } = param;
    var _medicalCase_symptoms, _medicalCase_symptoms1, _medicalCase_symptoms2, _medicalCase_symptoms3, _medicalCase_symptoms_, _medicalCase_symptoms4, _session_disease, _medicalCase_symptoms5;
    _s();
    const [isPlaying, setIsPlaying] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [studentQuestion, setStudentQuestion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [isProcessing, setIsProcessing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showSOAPNote, setShowSOAPNote] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [studentQuestionResponse, setStudentQuestionResponse] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [showResumePrompt, setShowResumePrompt] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [hasLoadedSession, setHasLoadedSession] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [justResumed, setJustResumed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("conversation");
    /** Eye toggle in header: Learning Insight panels under doctor messages in the conversation. */ const [showConversationInsights, setShowConversationInsights] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [conversationSpeed, setConversationSpeed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const lastResumedSessionId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const simulationFlowLock = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const scrollAreaRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [simulationError, setSimulationError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    /** Fingerprint of the conversation the current SOAP note was generated for (learning tab). */ const soapSyncedConversationFingerprintRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const soapFetchAbortRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const sessionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(session);
    sessionRef.current = session;
    const onSessionUpdateRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(onSessionUpdate);
    onSessionUpdateRef.current = onSessionUpdate;
    const [isSoapRefreshing, setIsSoapRefreshing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    /** Content-addressed primitive — effect deps stable across conversation array identity churn. */ const conversationContentKey = learningConversationSoapFingerprint(session.conversation);
    /** Nurse Report → Session Progress: derive from simulated interview (doctor ↔ patient). */ const sessionProgressMetrics = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "LearningInterface.useMemo[sessionProgressMetrics]": ()=>{
            var _session_conversation;
            const msgs = (_session_conversation = session.conversation) !== null && _session_conversation !== void 0 ? _session_conversation : [];
            const doctorTurns = msgs.filter({
                "LearningInterface.useMemo[sessionProgressMetrics]": (m)=>m.role === "doctor"
            }["LearningInterface.useMemo[sessionProgressMetrics]"]).length;
            const patientTurns = msgs.filter({
                "LearningInterface.useMemo[sessionProgressMetrics]": (m)=>m.role === "patient"
            }["LearningInterface.useMemo[sessionProgressMetrics]"]).length;
            const exchangePairs = Math.min(doctorTurns, patientTurns);
            const conversationQuality = Math.min(100, Math.round(exchangePairs / 10 * 100));
            return {
                questionsAsked: doctorTurns,
                conversationQuality
            };
        }
    }["LearningInterface.useMemo[sessionProgressMetrics]"], [
        session.conversation
    ]);
    const [sessionProgressClock, setSessionProgressClock] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        "LearningInterface.useState": ()=>Date.now()
    }["LearningInterface.useState"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LearningInterface.useEffect": ()=>{
            if (session.isComplete) return;
            setSessionProgressClock(Date.now());
        }
    }["LearningInterface.useEffect"], [
        session.isComplete,
        conversationContentKey
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LearningInterface.useEffect": ()=>{
            if (session.isComplete) return;
            const id = window.setInterval({
                "LearningInterface.useEffect.id": ()=>setSessionProgressClock(Date.now())
            }["LearningInterface.useEffect.id"], 15000);
            return ({
                "LearningInterface.useEffect": ()=>window.clearInterval(id)
            })["LearningInterface.useEffect"];
        }
    }["LearningInterface.useEffect"], [
        session.isComplete
    ]);
    const sessionProgressDurationMs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "LearningInterface.useMemo[sessionProgressDurationMs]": ()=>{
            const start = Date.parse(session.createdAt);
            if (!Number.isFinite(start)) return 0;
            if (session.isComplete) {
                let end = start;
                var _session_conversation;
                for (const m of (_session_conversation = session.conversation) !== null && _session_conversation !== void 0 ? _session_conversation : []){
                    const t = Date.parse(m.timestamp);
                    if (Number.isFinite(t) && t >= end) end = t;
                }
                return Math.max(0, end - start);
            }
            return Math.max(0, sessionProgressClock - start);
        }
    }["LearningInterface.useMemo[sessionProgressDurationMs]"], [
        session.createdAt,
        session.isComplete,
        session.conversation,
        sessionProgressClock
    ]);
    const sessionProgressDurationLabel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "LearningInterface.useMemo[sessionProgressDurationLabel]": ()=>formatSessionDuration(sessionProgressDurationMs)
    }["LearningInterface.useMemo[sessionProgressDurationLabel]"], [
        sessionProgressDurationMs
    ]);
    // Persist learning sessions under the real user id (matches dashboard "ongoing cases").
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LearningInterface.useEffect": ()=>{
            const uid = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getClinicalUserId"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getCurrentUser());
            if (!uid || session.studentId === uid) return;
            onSessionUpdateRef.current({
                ...sessionRef.current,
                studentId: uid
            });
        }
    }["LearningInterface.useEffect"], [
        session.studentId
    ]);
    // Ask Doctor popup state
    const [isDoctorChatOpen, setIsDoctorChatOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isDoctorChatMinimized, setIsDoctorChatMinimized] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [studentDoctorChat, setStudentDoctorChat] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isDoctorResponding, setIsDoctorResponding] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [chatPosition, setChatPosition] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        x: 0,
        y: 0
    });
    const [isDragging, setIsDragging] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [dragOffset, setDragOffset] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        x: 0,
        y: 0
    });
    // Collapsible sections state
    const [collapsedSections, setCollapsedSections] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        demographics: false,
        medicalHistory: false,
        socialHistory: false,
        familyHistory: false,
        chiefComplaint: false,
        presentingSymptoms: false,
        vitalSigns: false,
        clinicalNotes: false,
        initialAssessment: false,
        learningGuidelines: false,
        clinicalTips: false,
        keyAreas: false,
        redFlags: false,
        sessionProgress: false
    });
    // Tab states for each section
    const [activeTabs, setActiveTabs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        demographics: 'overview',
        medicalHistory: 'overview',
        socialHistory: 'overview',
        familyHistory: 'overview',
        chiefComplaint: 'overview',
        presentingSymptoms: 'overview',
        vitalSigns: 'overview',
        clinicalNotes: 'overview',
        initialAssessment: 'overview',
        learningGuidelines: 'overview',
        clinicalTips: 'overview',
        keyAreas: 'overview',
        redFlags: 'overview',
        sessionProgress: 'overview'
    });
    // Nurse report section navigation state
    const [activeNurseReportSection, setActiveNurseReportSection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('chiefComplaint');
    const [showAllNurseReport, setShowAllNurseReport] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Patient information section navigation state
    const [activePatientInfoSection, setActivePatientInfoSection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('demographics');
    const [showAllPatientInfo, setShowAllPatientInfo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Load medical case data - check both sample cases and localStorage for generated cases
    const [medicalCase, setMedicalCase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const medicalCaseRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    medicalCaseRef.current = medicalCase;
    // Patient information state
    const [patientInfo, setPatientInfo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isLoadingPatientInfo, setIsLoadingPatientInfo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Vital signs state
    const [vitalSigns, setVitalSigns] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isLoadingVitalSigns, setIsLoadingVitalSigns] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const parseApiJson = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LearningInterface.useCallback[parseApiJson]": async (response, fallbackError)=>{
            const rawText = await response.text();
            let payload = null;
            try {
                payload = rawText ? JSON.parse(rawText) : null;
            } catch (e) {
                if (!response.ok) {
                    throw new Error("".concat(fallbackError, " (").concat(response.status, "): ").concat(rawText.slice(0, 140)));
                }
                throw new Error("".concat(fallbackError, ": invalid JSON response"));
            }
            if (!response.ok) {
                const apiError = (payload === null || payload === void 0 ? void 0 : payload.error) || (payload === null || payload === void 0 ? void 0 : payload.message) || rawText || fallbackError;
                throw new Error("".concat(fallbackError, " (").concat(response.status, "): ").concat(apiError));
            }
            return payload;
        }
    }["LearningInterface.useCallback[parseApiJson]"], []);
    // Generate patient information using LLM
    const generatePatientInformation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LearningInterface.useCallback[generatePatientInformation]": async ()=>{
            if (!medicalCase || patientInfo || isLoadingPatientInfo) {
                console.log("Skipping patient info generation:", {
                    medicalCase: !!medicalCase,
                    patientInfo: !!patientInfo,
                    isLoadingPatientInfo
                });
                return;
            }
            console.log("Starting patient info generation for case:", medicalCase);
            setIsLoadingPatientInfo(true);
            try {
                const response = await fetch("/api/learning/patient-information", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        disease: medicalCase.disease,
                        specialty: medicalCase.specialty,
                        patientProfile: sessionRef.current.patientProfile,
                        symptoms: medicalCase.symptoms
                    })
                });
                const generatedInfo = await parseApiJson(response, "Failed to generate patient information");
                setPatientInfo(generatedInfo);
                onSessionUpdateRef.current({
                    ...sessionRef.current,
                    patientInfo: generatedInfo
                });
            } catch (error) {
                console.error("Error generating patient information:", error);
            } finally{
                setIsLoadingPatientInfo(false);
            }
        }
    }["LearningInterface.useCallback[generatePatientInformation]"], [
        medicalCase,
        patientInfo,
        isLoadingPatientInfo,
        parseApiJson
    ]);
    const generateVitalSigns = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LearningInterface.useCallback[generateVitalSigns]": async ()=>{
            if (!medicalCase || vitalSigns || isLoadingVitalSigns) {
                return;
            }
            setIsLoadingVitalSigns(true);
            try {
                const response = await fetch("/api/learning/vital-signs", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        disease: medicalCase.disease,
                        specialty: medicalCase.specialty,
                        patientProfile: sessionRef.current.patientProfile,
                        symptoms: medicalCase.symptoms
                    })
                });
                const generatedVitalSigns = await parseApiJson(response, "Failed to generate vital signs");
                setVitalSigns(generatedVitalSigns);
                onSessionUpdateRef.current({
                    ...sessionRef.current,
                    vitalSigns: generatedVitalSigns
                });
            } catch (error) {
                console.error("Error generating vital signs:", error);
                const defaultVitalSigns = {
                    bloodPressure: "120/80",
                    heartRate: 72,
                    temperature: "98.6°F",
                    respiratoryRate: 16
                };
                setVitalSigns(defaultVitalSigns);
                onSessionUpdateRef.current({
                    ...sessionRef.current,
                    vitalSigns: defaultVitalSigns
                });
            } finally{
                setIsLoadingVitalSigns(false);
            }
        }
    }["LearningInterface.useCallback[generateVitalSigns]"], [
        medicalCase,
        vitalSigns,
        isLoadingVitalSigns,
        parseApiJson
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LearningInterface.useEffect": ()=>{
            // Use prop medical case if available, otherwise load from sample cases or localStorage
            if (propMedicalCase) {
                setMedicalCase(propMedicalCase);
                console.log("LearningInterface - Using prop medical case:", propMedicalCase);
                return;
            }
            // First check if it's an existing case
            let caseData = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sampleCases"].find({
                "LearningInterface.useEffect.caseData": (c)=>c.id === session.caseId
            }["LearningInterface.useEffect.caseData"]);
            // If not found in sample cases, check localStorage for generated cases
            if (!caseData) {
                const generatedCaseData = localStorage.getItem('generatedCase');
                if (generatedCaseData) {
                    try {
                        const generatedCase = JSON.parse(generatedCaseData);
                        if (generatedCase.id === session.caseId) {
                            caseData = generatedCase;
                        }
                    } catch (parseError) {
                        console.error("Error parsing generated case:", parseError);
                    }
                }
            }
            setMedicalCase(caseData);
            console.log("LearningInterface - Loaded medical case:", caseData);
        }
    }["LearningInterface.useEffect"], [
        session.caseId,
        propMedicalCase
    ]);
    // Generate patient information when medical case is loaded
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LearningInterface.useEffect": ()=>{
            console.log("Patient info useEffect triggered:", {
                medicalCase: !!medicalCase,
                patientInfo: !!patientInfo,
                isLoadingPatientInfo,
                sessionPatientInfo: !!session.patientInfo
            });
            // If session already has patient info, use it
            if (session.patientInfo && !patientInfo) {
                console.log("Restoring patient info from session");
                setPatientInfo(session.patientInfo);
                return;
            }
            if (medicalCase && !patientInfo && !isLoadingPatientInfo) {
                console.log("Calling generatePatientInformation");
                generatePatientInformation();
            }
        }
    }["LearningInterface.useEffect"], [
        generatePatientInformation,
        isLoadingPatientInfo,
        medicalCase,
        patientInfo,
        session.patientInfo,
        generatePatientInformation
    ]);
    // Generate vital signs when medical case is loaded
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LearningInterface.useEffect": ()=>{
            console.log("Vital signs useEffect triggered:", {
                medicalCase: !!medicalCase,
                vitalSigns: !!vitalSigns,
                isLoadingVitalSigns,
                sessionVitalSigns: !!session.vitalSigns
            });
            // If session already has vital signs, use them
            if (session.vitalSigns && !vitalSigns) {
                console.log("Restoring vital signs from session");
                setVitalSigns(session.vitalSigns);
                return;
            }
            if (medicalCase && !vitalSigns && !isLoadingVitalSigns) {
                console.log("Calling generateVitalSigns");
                generateVitalSigns();
            }
        }
    }["LearningInterface.useEffect"], [
        medicalCase,
        vitalSigns,
        isLoadingVitalSigns,
        session.vitalSigns,
        generateVitalSigns
    ]);
    const didApplyDbUiRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    // Restore UI layout once when session was hydrated from the database
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LearningInterface.useEffect": ()=>{
            if (!hydratedFromDatabase || !session.uiState || didApplyDbUiRef.current) return;
            didApplyDbUiRef.current = true;
            setActivePatientInfoSection(session.uiState.activePatientInfoSection || "demographics");
            setActiveNurseReportSection(session.uiState.activeNurseReportSection || "chiefComplaint");
            setActiveTab(session.uiState.activeTab || "conversation");
            if (session.uiState.collapsedSections) {
                setCollapsedSections({
                    "LearningInterface.useEffect": (prev)=>({
                            ...prev,
                            ...session.uiState.collapsedSections
                        })
                }["LearningInterface.useEffect"]);
            }
        }
    }["LearningInterface.useEffect"], [
        hydratedFromDatabase,
        session.uiState
    ]);
    // Save UI state when it changes — merge onto latest session via ref so this callback does not
    // thrash whenever the parent swaps the session object (avoids persistent save→re-render loops).
    const saveUIState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LearningInterface.useCallback[saveUIState]": ()=>{
            const s = sessionRef.current;
            const nextUi = {
                activePatientInfoSection,
                activeNurseReportSection,
                activeTab,
                collapsedSections
            };
            const prevUi = s.uiState;
            if (prevUi && prevUi.activePatientInfoSection === nextUi.activePatientInfoSection && prevUi.activeNurseReportSection === nextUi.activeNurseReportSection && prevUi.activeTab === nextUi.activeTab && JSON.stringify(prevUi.collapsedSections) === JSON.stringify(nextUi.collapsedSections)) {
                return;
            }
            onSessionUpdateRef.current({
                ...s,
                uiState: nextUi
            });
        }
    }["LearningInterface.useCallback[saveUIState]"], [
        activePatientInfoSection,
        activeNurseReportSection,
        activeTab,
        collapsedSections
    ]);
    // Save UI state when it changes (debounced)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LearningInterface.useEffect": ()=>{
            const timeoutId = setTimeout({
                "LearningInterface.useEffect.timeoutId": ()=>{
                    saveUIState();
                }
            }["LearningInterface.useEffect.timeoutId"], 500) // Debounce UI state saves
            ;
            return ({
                "LearningInterface.useEffect": ()=>clearTimeout(timeoutId)
            })["LearningInterface.useEffect"];
        }
    }["LearningInterface.useEffect"], [
        activePatientInfoSection,
        activeNurseReportSection,
        activeTab,
        collapsedSections,
        saveUIState
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LearningInterface.useEffect": ()=>{
            if (scrollAreaRef.current) {
                scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
            }
        }
    }["LearningInterface.useEffect"], [
        session.conversation
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LearningInterface.useEffect": ()=>{
            if (!hasLoadedSession) {
                setHasLoadedSession(true);
            }
        }
    }["LearningInterface.useEffect"], [
        session.id,
        hasLoadedSession
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LearningInterface.useEffect": ()=>{
            soapSyncedConversationFingerprintRef.current = null;
        }
    }["LearningInterface.useEffect"], [
        session.id
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LearningInterface.useEffect": ()=>{
            // Resume guard: clear one-time marker after resume flow.
            if (lastResumedSessionId.current === session.id) {
                lastResumedSessionId.current = null;
            }
        }
    }["LearningInterface.useEffect"], [
        hasLoadedSession,
        session.id
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LearningInterface.useEffect": ()=>{
            var _soapFetchAbortRef_current;
            const fp = conversationContentKey;
            const conversationChangedVersusSoap = soapSyncedConversationFingerprintRef.current !== null && soapSyncedConversationFingerprintRef.current !== fp;
            const shouldFetchSoap = activeTab === "soap" && !session.isComplete && (conversationChangedVersusSoap || soapSyncedConversationFingerprintRef.current === null);
            if (!shouldFetchSoap) {
                return;
            }
            (_soapFetchAbortRef_current = soapFetchAbortRef.current) === null || _soapFetchAbortRef_current === void 0 ? void 0 : _soapFetchAbortRef_current.abort();
            const ac = new AbortController();
            soapFetchAbortRef.current = ac;
            const run = {
                "LearningInterface.useEffect.run": async ()=>{
                    setIsSoapRefreshing(true);
                    const fpAtRequest = fp;
                    try {
                        var _soapNote_subjective, _soapNote_objective, _soapNote_assessment, _soapNote_plan;
                        const ctxSession = sessionRef.current;
                        const caseData = medicalCaseRef.current;
                        var _caseData_diseaseName, _ref, _caseData_specialty, _caseData_symptoms, _caseData_history, _caseData_labs;
                        const context = {
                            caseId: ctxSession.caseId,
                            disease: ctxSession.disease,
                            diseaseName: (_ref = (_caseData_diseaseName = caseData === null || caseData === void 0 ? void 0 : caseData.diseaseName) !== null && _caseData_diseaseName !== void 0 ? _caseData_diseaseName : caseData === null || caseData === void 0 ? void 0 : caseData.disease) !== null && _ref !== void 0 ? _ref : ctxSession.disease,
                            specialty: (_caseData_specialty = caseData === null || caseData === void 0 ? void 0 : caseData.specialty) !== null && _caseData_specialty !== void 0 ? _caseData_specialty : "",
                            isRare: Boolean(caseData === null || caseData === void 0 ? void 0 : caseData.isRare),
                            symptoms: (_caseData_symptoms = caseData === null || caseData === void 0 ? void 0 : caseData.symptoms) !== null && _caseData_symptoms !== void 0 ? _caseData_symptoms : [],
                            history: (_caseData_history = caseData === null || caseData === void 0 ? void 0 : caseData.history) !== null && _caseData_history !== void 0 ? _caseData_history : [],
                            labs: (_caseData_labs = caseData === null || caseData === void 0 ? void 0 : caseData.labs) !== null && _caseData_labs !== void 0 ? _caseData_labs : {},
                            patientProfile: ctxSession.patientProfile,
                            conversationHistory: ctxSession.conversation.map({
                                "LearningInterface.useEffect.run": (msg)=>({
                                        role: msg.role,
                                        content: msg.content,
                                        timestamp: msg.timestamp
                                    })
                            }["LearningInterface.useEffect.run"])
                        };
                        const response = await fetch("/api/learning/soap-note", {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify({
                                conversation: ctxSession.conversation,
                                context
                            }),
                            signal: ac.signal
                        });
                        const soapNote = await parseApiJson(response, "Failed to generate SOAP note");
                        if (ac.signal.aborted) return;
                        const hasBody = Boolean((_soapNote_subjective = soapNote.subjective) === null || _soapNote_subjective === void 0 ? void 0 : _soapNote_subjective.trim()) || Boolean((_soapNote_objective = soapNote.objective) === null || _soapNote_objective === void 0 ? void 0 : _soapNote_objective.trim()) || Boolean((_soapNote_assessment = soapNote.assessment) === null || _soapNote_assessment === void 0 ? void 0 : _soapNote_assessment.trim()) || Boolean((_soapNote_plan = soapNote.plan) === null || _soapNote_plan === void 0 ? void 0 : _soapNote_plan.trim());
                        if (hasBody) {
                            soapSyncedConversationFingerprintRef.current = fpAtRequest;
                            onSessionUpdateRef.current({
                                ...sessionRef.current,
                                soapNote
                            });
                        }
                    } catch (error) {
                        if (error instanceof Error && error.name === "AbortError") return;
                        console.error("Error generating SOAP note:", error);
                    } finally{
                        setIsSoapRefreshing(false);
                    }
                }
            }["LearningInterface.useEffect.run"];
            void run();
            return ({
                "LearningInterface.useEffect": ()=>{
                    ac.abort();
                    setIsSoapRefreshing(false);
                }
            })["LearningInterface.useEffect"];
        }
    }["LearningInterface.useEffect"], [
        activeTab,
        session.isComplete,
        conversationContentKey,
        parseApiJson
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LearningInterface.useEffect": ()=>{
            if (hasLoadedSession) {
                __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$learning$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["learningService"].saveLearningSession(session).catch(console.error);
            }
        }
    }["LearningInterface.useEffect"], [
        session,
        hasLoadedSession
    ]);
    const activeCaseIdRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Clear conversation only when navigating to a different case (not on every message).
    // getLearningSession() no longer reads localStorage, so we must not treat "no cache" as stale.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LearningInterface.useEffect": ()=>{
            if (lastResumedSessionId.current === session.id) {
                lastResumedSessionId.current = null;
                return;
            }
            const previousCaseId = activeCaseIdRef.current;
            activeCaseIdRef.current = session.caseId;
            if (previousCaseId !== null && previousCaseId !== session.caseId && session.conversation.length > 0) {
                onSessionUpdate({
                    ...session,
                    conversation: [],
                    isComplete: false,
                    soapNote: undefined
                });
            }
        }
    }["LearningInterface.useEffect"], [
        onSessionUpdate,
        session,
        session.caseId,
        session.id
    ]);
    const generateSoapForCase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LearningInterface.useCallback[generateSoapForCase]": async ()=>{
            if (activeTab === "soap" && (!session.soapNote || !session.soapNote.subjective) && !isProcessing) {
                setIsProcessing(true);
                try {
                    var _soapNote_subjective, _soapNote_objective, _soapNote_assessment, _soapNote_plan;
                    const context = {
                        caseId: session.caseId,
                        disease: session.disease,
                        symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
                        patientProfile: session.patientProfile,
                        conversationHistory: []
                    };
                    const response = await fetch("/api/learning/soap-note", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            conversation: [],
                            context
                        })
                    });
                    const soapNote = await parseApiJson(response, "Failed to generate SOAP note");
                    if (((_soapNote_subjective = soapNote.subjective) === null || _soapNote_subjective === void 0 ? void 0 : _soapNote_subjective.trim()) || ((_soapNote_objective = soapNote.objective) === null || _soapNote_objective === void 0 ? void 0 : _soapNote_objective.trim()) || ((_soapNote_assessment = soapNote.assessment) === null || _soapNote_assessment === void 0 ? void 0 : _soapNote_assessment.trim()) || ((_soapNote_plan = soapNote.plan) === null || _soapNote_plan === void 0 ? void 0 : _soapNote_plan.trim())) {
                        const updatedSession = {
                            ...session,
                            soapNote
                        };
                        onSessionUpdate(updatedSession);
                    }
                } catch (error) {
                    console.error("Error generating SOAP note:", error);
                } finally{
                    setIsProcessing(false);
                }
            }
        }
    }["LearningInterface.useCallback[generateSoapForCase]"], [
        activeTab,
        isProcessing,
        medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms,
        onSessionUpdate,
        parseApiJson,
        session
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LearningInterface.useEffect": ()=>{
            generateSoapForCase();
        }
    }["LearningInterface.useEffect"], [
        generateSoapForCase
    ]);
    const startConversation = async ()=>{
        if (session.conversation.length > 0 || simulationFlowLock.current || session.isComplete) return;
        simulationFlowLock.current = true;
        setIsPlaying(true);
        setIsProcessing(true);
        setSimulationError(null);
        try {
            const context = {
                caseId: session.caseId,
                disease: session.disease,
                symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
                patientProfile: session.patientProfile,
                conversationHistory: []
            };
            const response = await fetch("/api/learning/doctor-question", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    context,
                    conversation: []
                })
            });
            if (!response.ok) {
                throw new Error("Failed to generate doctor question");
            }
            const { question, explanation } = await parseApiJson(response, "Failed to generate doctor question");
            const doctorMessage = {
                role: "doctor",
                content: question,
                explanation,
                timestamp: new Date().toISOString()
            };
            const updatedSession = {
                ...session,
                conversation: [
                    doctorMessage
                ]
            };
            onSessionUpdate(updatedSession);
        } catch (error) {
            console.error("Error starting conversation:", error);
            setSimulationError(error instanceof Error ? error.message : "Could not start the simulation. A default opening question was loaded.");
            // Ensure simulation can still begin even if AI endpoint fails.
            const fallbackDoctorMessage = {
                role: "doctor",
                content: "Hello, I am your attending doctor today. Can you tell me what brings you in and when your symptoms began?",
                explanation: "We begin with an open-ended question to establish the chief complaint and symptom timeline.",
                timestamp: new Date().toISOString()
            };
            onSessionUpdate({
                ...session,
                conversation: [
                    fallbackDoctorMessage
                ]
            });
        } finally{
            setIsProcessing(false);
            simulationFlowLock.current = false;
        }
    };
    const continueConversation = async ()=>{
        if (session.conversation.length === 0 || session.isComplete || simulationFlowLock.current) return;
        simulationFlowLock.current = true;
        setIsProcessing(true);
        setSimulationError(null);
        try {
            const lastMessage = session.conversation[session.conversation.length - 1];
            if (lastMessage.role === "doctor") {
                const context = {
                    caseId: session.caseId,
                    disease: session.disease,
                    symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
                    patientProfile: session.patientProfile,
                    conversationHistory: session.conversation.map((msg)=>({
                            role: msg.role,
                            content: msg.content,
                            timestamp: msg.timestamp
                        }))
                };
                const patientResponse = await fetch("/api/learning/patient-response", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        question: lastMessage.content,
                        context
                    })
                });
                if (!patientResponse.ok) {
                    throw new Error("Failed to generate patient response");
                }
                const { response: patientResponseText } = await parseApiJson(patientResponse, "Failed to generate patient response");
                const patientMessage = {
                    role: "patient",
                    content: patientResponseText,
                    timestamp: new Date().toISOString()
                };
                const updatedConversation = [
                    ...session.conversation,
                    patientMessage
                ];
                const shouldEndResponse = await fetch("/api/learning/should-end", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        conversation: updatedConversation,
                        disease: session.disease
                    })
                });
                if (!shouldEndResponse.ok) {
                    throw new Error("Failed to check conversation status");
                }
                const { shouldEnd, reason } = await parseApiJson(shouldEndResponse, "Failed to check conversation status");
                if (shouldEnd) {
                    const soapResponse = await fetch("/api/learning/soap-note", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            conversation: updatedConversation,
                            context
                        })
                    });
                    if (!soapResponse.ok) {
                        throw new Error("Failed to generate SOAP note");
                    }
                    const soapNote = await parseApiJson(soapResponse, "Failed to generate SOAP note");
                    const finalSession = {
                        ...session,
                        conversation: updatedConversation,
                        soapNote,
                        isComplete: true
                    };
                    onSessionUpdate(finalSession);
                    setIsPlaying(false);
                    setShowSOAPNote(true);
                // Track case completion
                // Note: studentId tracking would need to be implemented in the session
                } else {
                    const doctorResponse = await fetch("/api/learning/doctor-question", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            context,
                            conversation: updatedConversation
                        })
                    });
                    if (!doctorResponse.ok) {
                        throw new Error("Failed to generate doctor question");
                    }
                    const { question, explanation } = await parseApiJson(doctorResponse, "Failed to generate doctor question");
                    const nextDoctorMessage = {
                        role: "doctor",
                        content: question,
                        explanation,
                        timestamp: new Date().toISOString()
                    };
                    const updatedSession = {
                        ...session,
                        conversation: [
                            ...updatedConversation,
                            nextDoctorMessage
                        ]
                    };
                    onSessionUpdate(updatedSession);
                }
            } else if (lastMessage.role === "patient") {
                const context = {
                    caseId: session.caseId,
                    disease: session.disease,
                    symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
                    patientProfile: session.patientProfile,
                    conversationHistory: session.conversation.map((msg)=>({
                            role: msg.role,
                            content: msg.content,
                            timestamp: msg.timestamp
                        }))
                };
                const doctorResponse = await fetch("/api/learning/doctor-question", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        context,
                        conversation: session.conversation
                    })
                });
                if (!doctorResponse.ok) {
                    throw new Error("Failed to generate doctor question");
                }
                const { question, explanation } = await parseApiJson(doctorResponse, "Failed to generate doctor question");
                const nextDoctorMessage = {
                    role: "doctor",
                    content: question,
                    explanation,
                    timestamp: new Date().toISOString()
                };
                onSessionUpdate({
                    ...session,
                    conversation: [
                        ...session.conversation,
                        nextDoctorMessage
                    ]
                });
            }
        } catch (error) {
            console.error("Error continuing conversation:", error);
            setSimulationError(error instanceof Error ? error.message : "The simulation hit a network or server error. Check your connection and try Continue again.");
        } finally{
            setIsProcessing(false);
            simulationFlowLock.current = false;
        }
    };
    const handleStudentQuestion = async ()=>{
        if (!studentQuestion.trim() || isProcessing) return;
        setIsProcessing(true);
        try {
            const context = {
                caseId: session.caseId,
                disease: session.disease,
                symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
                patientProfile: session.patientProfile,
                conversationHistory: session.conversation.map((msg)=>({
                        role: msg.role,
                        content: msg.content,
                        timestamp: msg.timestamp
                    }))
            };
            const response = await fetch("/api/learning/answer-question", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    question: studentQuestion,
                    context,
                    conversation: session.conversation
                })
            });
            if (!response.ok) {
                throw new Error("Failed to answer question");
            }
            const { answer } = await parseApiJson(response, "Failed to answer question");
            setStudentQuestionResponse(answer);
            setStudentQuestion("");
        } catch (error) {
            console.error("Error answering student question:", error);
            setStudentQuestionResponse("I apologize, but I'm having trouble processing your question right now. Please try again.");
        } finally{
            setIsProcessing(false);
        }
    };
    const handleResume = async ()=>{
        var _session_studentId, _session_conversationId;
        const userId = (_session_studentId = session.studentId) === null || _session_studentId === void 0 ? void 0 : _session_studentId.trim();
        const conversationId = (_session_conversationId = session.conversationId) === null || _session_conversationId === void 0 ? void 0 : _session_conversationId.trim();
        if (userId && conversationId) {
            try {
                const fromDb = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$learning$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["learningService"].getLearningSessionFromDatabase(conversationId, userId, medicalCase);
                if (fromDb) {
                    lastResumedSessionId.current = fromDb.id;
                    if (fromDb.patientInfo) setPatientInfo(fromDb.patientInfo);
                    if (fromDb.vitalSigns) setVitalSigns(fromDb.vitalSigns);
                    if (fromDb.uiState) {
                        setActivePatientInfoSection(fromDb.uiState.activePatientInfoSection || "demographics");
                        setActiveNurseReportSection(fromDb.uiState.activeNurseReportSection || "chiefComplaint");
                        setActiveTab(fromDb.uiState.activeTab || "conversation");
                        if (fromDb.uiState.collapsedSections) {
                            setCollapsedSections((prev)=>({
                                    ...prev,
                                    ...fromDb.uiState.collapsedSections
                                }));
                        }
                    }
                    onSessionUpdate(fromDb);
                }
            } catch (error) {
                console.error("Error resuming learning session:", error);
            }
        }
        setShowResumePrompt(false);
    };
    const handleStartOver = async ()=>{
        await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$learning$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["learningService"].abandonBackendSession(session.studentId || "", session.conversationId || "");
        const resetSession = {
            ...session,
            conversation: [],
            isComplete: false,
            soapNote: undefined,
            conversationId: undefined,
            lastSyncedMessageCount: 0
        };
        onSessionUpdate(resetSession);
        setShowResumePrompt(false);
        setSimulationError(null);
    };
    // Function to handle student questions to the doctor
    const handleStudentToDoctorQuestion = async ()=>{
        if (!studentQuestion.trim() || isDoctorResponding) return;
        setStudentDoctorChat((prev)=>[
                ...prev,
                {
                    role: "student",
                    content: studentQuestion,
                    timestamp: new Date().toISOString()
                }
            ]);
        setIsDoctorResponding(true);
        try {
            const context = {
                caseId: session.caseId,
                disease: session.disease,
                symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
                patientProfile: session.patientProfile,
                conversationHistory: session.conversation.map((msg)=>({
                        role: msg.role,
                        content: msg.content,
                        timestamp: msg.timestamp
                    }))
            };
            const response = await fetch("/api/learning/answer-question", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    question: studentQuestion,
                    context,
                    conversation: session.conversation
                })
            });
            if (!response.ok) {
                throw new Error("Failed to answer question");
            }
            const { answer } = await parseApiJson(response, "Failed to answer question");
            setStudentDoctorChat((prev)=>[
                    ...prev,
                    {
                        role: "doctor",
                        content: answer,
                        timestamp: new Date().toISOString()
                    }
                ]);
        } catch (error) {
            console.error("Error answering student question:", error);
            setStudentDoctorChat((prev)=>[
                    ...prev,
                    {
                        role: "doctor",
                        content: "I apologize, but I'm having trouble processing your question right now. Please try again.",
                        timestamp: new Date().toISOString()
                    }
                ]);
        } finally{
            setIsDoctorResponding(false);
            setStudentQuestion("");
        }
    };
    // Functions for doctor chat dragging
    const handleChatMouseDown = (e)=>{
        if (e.target === e.currentTarget || e.target.closest('.chat-header')) {
            setIsDragging(true);
            const rect = e.currentTarget.getBoundingClientRect();
            setDragOffset({
                x: e.clientX - rect.left,
                y: e.clientY - rect.top
            });
        }
    };
    const handleChatMouseMove = (e)=>{
        if (isDragging) {
            setChatPosition({
                x: e.clientX - dragOffset.x,
                y: e.clientY - dragOffset.y
            });
        }
    };
    const handleChatMouseUp = ()=>{
        setIsDragging(false);
    };
    // Toggle collapsible sections
    const toggleSection = (section)=>{
        setCollapsedSections((prev)=>({
                ...prev,
                [section]: !prev[section]
            }));
    };
    // Handle tab changes
    const handleTabChange = (section, tab)=>{
        setActiveTabs((prev)=>({
                ...prev,
                [section]: tab
            }));
    };
    // Handle nurse report section navigation
    const handleNurseReportSectionChange = (section)=>{
        setActiveNurseReportSection(section);
    };
    // Handle patient information section navigation
    const handlePatientInfoSectionChange = (section)=>{
        setActivePatientInfoSection(section);
        setShowAllPatientInfo(false); // Reset show all when selecting specific section
    };
    // Handle show all patient information
    const handleShowAllPatientInfo = ()=>{
        setShowAllPatientInfo(!showAllPatientInfo);
        if (!showAllPatientInfo) {
            setActivePatientInfoSection(''); // Clear active section when showing all
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$app$2d$shell$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["APP_PAGE_SHELL"], "flex h-[100dvh] max-h-[100dvh] min-h-0 flex-col overflow-hidden bg-background text-foreground"),
        children: [
            showResumePrompt && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-50 flex items-center justify-center bg-black/60 dark:bg-black/70 backdrop-blur-sm",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-card rounded-2xl shadow-2xl p-8 max-w-lg w-full mx-4 border border-border",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-center mb-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-20 h-20 bg-gradient-to-r from-primary-500 to-primary-700 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                                        className: "h-10 w-10 text-white"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                        lineNumber: 1085,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                    lineNumber: 1084,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-xl font-bold text-foreground mb-4",
                                    children: "Continue Learning?"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                    lineNumber: 1087,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-muted-foreground leading-relaxed",
                                    children: "You have an unfinished learning session. Would you like to continue where you left off or start fresh?"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                    lineNumber: 1088,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                            lineNumber: 1083,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "outline",
                                    onClick: handleStartOver,
                                    className: "flex-1 h-12 text-sm border-2 transition-all duration-300 rounded-xl",
                                    children: "Start Fresh"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                    lineNumber: 1093,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: handleResume,
                                    className: "flex-1 h-12 text-sm bg-gradient-to-r from-primary-500 to-primary-700 text-white shadow-xl hover:shadow-2xl transition-all duration-300 rounded-xl",
                                    children: "Continue Learning"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                    lineNumber: 1100,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                            lineNumber: 1092,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                    lineNumber: 1082,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                lineNumber: 1081,
                columnNumber: 9
            }, this),
            simulationError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                role: "alert",
                className: "mx-4 mt-2 flex shrink-0 items-center justify-between gap-3 rounded-xl border border-red-200 dark:border-red-500/25 bg-red-50 dark:bg-red-500/10 px-4 py-2 text-sm text-red-900 dark:text-red-200 sm:mx-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "min-w-0 flex-1",
                        children: simulationError
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                        lineNumber: 1116,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "ghost",
                        size: "sm",
                        className: "shrink-0 text-red-800 dark:text-red-200 hover:text-red-950",
                        onClick: ()=>setSimulationError(null),
                        children: "Dismiss"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                        lineNumber: 1117,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                lineNumber: 1112,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "shrink-0 bg-card border-b border-border px-6 py-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center space-x-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "ghost",
                                    onClick: ()=>window.location.href = "/",
                                    className: "flex items-center space-x-2 text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-200 rounded-lg px-4 py-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                            className: "h-5 w-5"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                            lineNumber: 1138,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "font-medium",
                                            children: "Dashboard"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                            lineNumber: 1139,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                    lineNumber: 1133,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center space-x-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-700 rounded-lg flex items-center justify-center shadow-lg",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"], {
                                                className: "h-5 w-5 text-white"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 1144,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                            lineNumber: 1143,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                    className: "text-lg font-bold text-foreground",
                                                    children: "Learning Simulator"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 1147,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs text-muted-foreground",
                                                    children: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.title) && (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.specialty) && (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_symptoms = medicalCase.symptoms) === null || _medicalCase_symptoms === void 0 ? void 0 : _medicalCase_symptoms.length) > 0 ? "".concat(medicalCase.title, " (").concat(medicalCase.specialty, ")") : (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.title) || "Medical Case"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 1148,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                            lineNumber: 1146,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                    lineNumber: 1142,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                            lineNumber: 1132,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center space-x-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center space-x-2 bg-secondary rounded-full px-4 py-2",
                                    children: session.isComplete ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                className: "h-4 w-4 text-green-400"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 1161,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs font-semibold text-green-600 dark:text-emerald-300",
                                                children: "Complete"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 1162,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true) : session.conversation.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                className: "h-4 w-4 text-blue-400"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 1166,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs font-semibold text-blue-600 dark:text-blue-300",
                                                children: "In Progress"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 1167,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                                className: "h-4 w-4 text-slate-400"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 1171,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs font-semibold text-muted-foreground",
                                                children: "Ready"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 1172,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                    lineNumber: 1158,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "ghost",
                                    size: "sm",
                                    type: "button",
                                    title: showConversationInsights ? "Hide Learning Insights in conversation" : "Show Learning Insights in conversation",
                                    "aria-pressed": showConversationInsights,
                                    "aria-label": showConversationInsights ? "Hide Learning Insights under doctor messages" : "Show Learning Insights under doctor messages",
                                    onClick: ()=>setShowConversationInsights((v)=>!v),
                                    className: "text-muted-foreground hover:text-foreground hover:bg-accent",
                                    children: showConversationInsights ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__EyeOff$3e$__["EyeOff"], {
                                        className: "h-4 w-4"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                        lineNumber: 1195,
                                        columnNumber: 43
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                                        className: "h-4 w-4"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                        lineNumber: 1195,
                                        columnNumber: 76
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                    lineNumber: 1177,
                                    columnNumber: 13
                                }, this),
                                !session.isComplete && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: session.conversation.length === 0 ? startConversation : continueConversation,
                                    disabled: isProcessing,
                                    className: "bg-gradient-to-r from-primary-500 to-primary-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 px-6 py-2 rounded-lg font-semibold",
                                    children: [
                                        isProcessing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                            lineNumber: 1205,
                                            columnNumber: 19
                                        }, this) : isPlaying ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__["Pause"], {
                                            className: "h-4 w-4 mr-2"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                            lineNumber: 1207,
                                            columnNumber: 19
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                            className: "h-4 w-4 mr-2"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                            lineNumber: 1209,
                                            columnNumber: 19
                                        }, this),
                                        session.conversation.length === 0 ? "Start Simulation" : "Continue"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                    lineNumber: 1199,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                            lineNumber: 1157,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                    lineNumber: 1131,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                lineNumber: 1130,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex min-h-0 flex-1 bg-gray-50 dark:bg-transparent",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex h-full min-h-0 w-80 shrink-0 flex-col border-r border-gray-200 bg-white dark:border-white/10 dark:bg-slate-950/50",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                            className: "flex h-full min-h-0 flex-1 flex-col gap-0 rounded-none border-0 py-0 shadow-none",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                                    className: "shrink-0 border-b border-primary-100/80 bg-gradient-to-r from-primary-50 to-primary-100/60 pt-4 dark:border-white/10 dark:!bg-gradient-to-r dark:!from-slate-950 dark:!via-primary-900/22 dark:!to-slate-900",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                                        className: "flex items-center justify-between gap-2 text-sm text-foreground",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex min-w-0 items-center",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                        className: "mr-2 h-5 w-5 shrink-0 text-primary-600 dark:text-primary-300"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                        lineNumber: 1226,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "truncate font-semibold",
                                                        children: "Patient Information"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                        lineNumber: 1227,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 1225,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                variant: "outline",
                                                size: "sm",
                                                onClick: handleShowAllPatientInfo,
                                                className: "h-7 shrink-0 border-border/90 bg-background/90 px-2.5 text-xs font-medium text-foreground shadow-none hover:bg-muted/80 dark:border-white/15 dark:bg-slate-900/55 dark:text-slate-100 dark:hover:bg-slate-800/90 dark:hover:text-white",
                                                children: showAllPatientInfo ? "Hide All" : "Show All"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 1229,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                        lineNumber: 1224,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                    lineNumber: 1223,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardContent"], {
                                    className: "flex min-h-0 flex-1 flex-col overflow-hidden p-0",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ScrollArea"], {
                                        className: "h-full min-h-0 flex-1 overflow-hidden",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "min-w-0 space-y-2 p-3 pb-6",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mb-2 rounded-lg bg-gradient-to-br from-primary-50 to-primary-100/60 p-3 text-center dark:!bg-gradient-to-br dark:!from-slate-950 dark:!via-primary-900/22 dark:!to-slate-900",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-700 rounded-full flex items-center justify-center mx-auto mb-2 shadow-lg",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-xl font-bold text-white",
                                                                children: session.patientProfile.name.charAt(0)
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                lineNumber: 1245,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1244,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                            className: "text-lg font-bold text-foreground mb-2",
                                                            children: session.patientProfile.name
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1249,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center justify-center space-x-2 text-xs mb-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "flex items-center bg-blue-100 dark:bg-blue-500/15 text-blue-800 dark:text-blue-200 px-2 py-1 rounded-full",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                                            className: "h-3 w-3 mr-1"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1252,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        session.patientProfile.age,
                                                                        " years"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1251,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "flex items-center bg-green-100 dark:bg-emerald-500/15 text-green-800 dark:text-emerald-200 px-2 py-1 rounded-full",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                                            className: "h-3 w-3 mr-1"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1256,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        session.patientProfile.gender
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1255,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1250,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs text-muted-foreground",
                                                            children: session.patientProfile.occupation
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1260,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 1243,
                                                    columnNumber: 19
                                                }, this),
                                                !showAllPatientInfo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "grid grid-cols-2 gap-2 mb-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handlePatientInfoSectionChange('demographics'),
                                                            className: "px-3 py-2 text-xs font-medium rounded-lg transition-colors ".concat(activePatientInfoSection === 'demographics' ? 'bg-blue-100 dark:bg-blue-500/15 text-blue-800 dark:text-blue-200 border border-blue-200 dark:border-blue-500/25' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:!bg-slate-800/50 dark:text-slate-300 dark:hover:!bg-slate-800/75'),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                                    className: "h-3 w-3 inline mr-1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1274,
                                                                    columnNumber: 21
                                                                }, this),
                                                                "Demographics"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1266,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handlePatientInfoSectionChange('medicalHistory'),
                                                            className: "px-3 py-2 text-xs font-medium rounded-lg transition-colors ".concat(activePatientInfoSection === 'medicalHistory' ? 'bg-red-100 dark:bg-red-500/15 text-red-800 dark:text-red-200 border border-red-200 dark:border-red-500/25' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:!bg-slate-800/50 dark:text-slate-300 dark:hover:!bg-slate-800/75'),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                                                    className: "h-3 w-3 inline mr-1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1285,
                                                                    columnNumber: 21
                                                                }, this),
                                                                "Medical History"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1277,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handlePatientInfoSectionChange('socialHistory'),
                                                            className: "px-3 py-2 text-xs font-medium rounded-lg transition-colors ".concat(activePatientInfoSection === 'socialHistory' ? 'bg-green-100 dark:bg-emerald-500/15 text-green-800 dark:text-emerald-200 border border-green-200 dark:border-emerald-500/25' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:!bg-slate-800/50 dark:text-slate-300 dark:hover:!bg-slate-800/75'),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                                                    className: "h-3 w-3 inline mr-1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1296,
                                                                    columnNumber: 21
                                                                }, this),
                                                                "Social History"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1288,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handlePatientInfoSectionChange('familyHistory'),
                                                            className: "px-3 py-2 text-xs font-medium rounded-lg transition-colors ".concat(activePatientInfoSection === 'familyHistory' ? 'bg-purple-100 dark:bg-purple-500/15 text-purple-800 dark:text-purple-200 border border-purple-200 dark:border-purple-500/25' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:!bg-slate-800/50 dark:text-slate-300 dark:hover:!bg-slate-800/75'),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                                                    className: "h-3 w-3 inline mr-1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1307,
                                                                    columnNumber: 21
                                                                }, this),
                                                                "Family History"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1299,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 1265,
                                                    columnNumber: 17
                                                }, this),
                                                (showAllPatientInfo || activePatientInfoSection === 'demographics') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "rounded-lg bg-gray-50 p-2 dark:!bg-slate-900/60",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>toggleSection('demographics'),
                                                            className: "-m-2 mb-2 flex w-full items-center justify-between rounded-lg p-2 transition-colors hover:bg-gray-100 dark:hover:!bg-slate-800/70",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "font-semibold text-gray-900 dark:text-slate-100 flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                                            className: "h-4 w-4"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1321,
                                                                            columnNumber: 19
                                                                        }, this),
                                                                        "Demographics"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1320,
                                                                    columnNumber: 19
                                                                }, this),
                                                                collapsedSections.demographics ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                                    className: "h-4 w-4 text-gray-600 dark:text-slate-300"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1325,
                                                                    columnNumber: 21
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                                                    className: "h-4 w-4 text-gray-600 dark:text-slate-300"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1327,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1316,
                                                            columnNumber: 17
                                                        }, this),
                                                        !collapsedSections.demographics && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "mb-2 flex space-x-1 rounded-lg bg-gray-100 p-1 dark:!bg-slate-950/85",
                                                                    children: [
                                                                        'overview',
                                                                        'details',
                                                                        'guidelines'
                                                                    ].map((tab)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            onClick: ()=>handleTabChange('demographics', tab),
                                                                            className: "px-3 py-1 text-xs font-medium rounded-md transition-colors ".concat(activeTabs.demographics === tab ? 'bg-white text-gray-900 shadow-sm dark:!bg-slate-800 dark:!text-slate-50 dark:shadow-md dark:ring-1 dark:ring-white/10' : 'text-gray-600 hover:text-gray-900 dark:text-slate-300 dark:hover:text-slate-100'),
                                                                            children: tab === 'overview' ? 'Overview' : tab === 'details' ? 'Details' : 'Guidelines'
                                                                        }, tab, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1335,
                                                                            columnNumber: 25
                                                                        }, this))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1333,
                                                                    columnNumber: 21
                                                                }, this),
                                                                activeTabs.demographics === 'overview' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                    children: isLoadingPatientInfo ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex items-center justify-center py-4",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "animate-spin rounded-full h-6 w-6 border-b-2 border-primary"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1354,
                                                                                columnNumber: 21
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "ml-2 text-sm text-gray-600 dark:text-slate-300",
                                                                                children: "Generating patient info..."
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1355,
                                                                                columnNumber: 21
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1353,
                                                                        columnNumber: 19
                                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "space-y-2 text-sm",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "flex justify-between",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "text-gray-600 dark:text-slate-300",
                                                                                        children: "Date of Birth:"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1360,
                                                                                        columnNumber: 23
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "text-gray-900 dark:text-slate-100 font-medium",
                                                                                        children: new Date(Date.now() - session.patientProfile.age * 365 * 24 * 60 * 60 * 1000).toLocaleDateString()
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1361,
                                                                                        columnNumber: 23
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1359,
                                                                                columnNumber: 21
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "flex justify-between",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "text-gray-600 dark:text-slate-300",
                                                                                        children: "Marital Status:"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1364,
                                                                                        columnNumber: 23
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "text-gray-900 dark:text-slate-100 font-medium",
                                                                                        children: (patientInfo === null || patientInfo === void 0 ? void 0 : patientInfo.demographics.maritalStatus) || "Single"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1365,
                                                                                        columnNumber: 23
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1363,
                                                                                columnNumber: 21
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "flex justify-between",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "text-gray-600 dark:text-slate-300",
                                                                                        children: "Insurance:"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1368,
                                                                                        columnNumber: 23
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "text-gray-900 dark:text-slate-100 font-medium",
                                                                                        children: (patientInfo === null || patientInfo === void 0 ? void 0 : patientInfo.demographics.insurance) || "Private Insurance"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1369,
                                                                                        columnNumber: 23
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1367,
                                                                                columnNumber: 21
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1358,
                                                                        columnNumber: 19
                                                                    }, this)
                                                                }, void 0, false),
                                                                activeTabs.demographics === 'details' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "space-y-2 text-sm",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "bg-white rounded-lg dark:!bg-slate-900/75 p-2 border border-gray-200 dark:border-white/10",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                                    className: "font-semibold text-gray-800 dark:text-slate-100 mb-1",
                                                                                    children: "Demographic Analysis"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                    lineNumber: 1379,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                    className: "text-gray-700 dark:text-slate-200 text-xs leading-relaxed",
                                                                                    children: "Patient demographics provide important context for clinical decision-making. Age, marital status, and insurance coverage can influence treatment options and social support systems."
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                    lineNumber: 1380,
                                                                                    columnNumber: 27
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1378,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "rounded-lg border border-blue-200 bg-blue-50 p-2 dark:border-blue-500/30 dark:!bg-blue-950/45",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                                    className: "font-semibold text-blue-800 dark:text-blue-200 mb-1",
                                                                                    children: "Clinical Relevance"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                    lineNumber: 1387,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                                    className: "text-blue-700 dark:text-blue-300 text-xs space-y-1",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                            children: "• Age affects medication dosing and disease risk"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1389,
                                                                                            columnNumber: 29
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                            children: "• Marital status indicates social support"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1390,
                                                                                            columnNumber: 29
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                            children: "• Insurance impacts treatment accessibility"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1391,
                                                                                            columnNumber: 29
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                    lineNumber: 1388,
                                                                                    columnNumber: 27
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1386,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1377,
                                                                    columnNumber: 23
                                                                }, this),
                                                                activeTabs.demographics === 'guidelines' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "space-y-2 text-sm",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "bg-green-50 dark:!bg-emerald-950/40 rounded-lg p-3 border border-green-200 dark:border-emerald-500/30",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                                className: "font-semibold text-green-800 dark:text-emerald-200 mb-2",
                                                                                children: "Learning Guidelines"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1400,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                                className: "text-green-700 dark:text-emerald-300 text-xs space-y-1",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                        children: "• Always consider patient demographics in clinical reasoning"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1402,
                                                                                        columnNumber: 29
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                        children: "• Understand how age affects disease presentation"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1403,
                                                                                        columnNumber: 29
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                        children: "• Recognize social factors that impact health outcomes"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1404,
                                                                                        columnNumber: 29
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                        children: "• Consider insurance limitations in treatment planning"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1405,
                                                                                        columnNumber: 29
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1401,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1399,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1398,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 1315,
                                                    columnNumber: 15
                                                }, this),
                                                (showAllPatientInfo || activePatientInfoSection === 'medicalHistory') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "bg-red-50 dark:bg-red-500/10 rounded-lg p-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>toggleSection('medicalHistory'),
                                                            className: "w-full flex items-center justify-between mb-2 hover:bg-red-100 dark:hover:bg-red-500/20 rounded-lg p-2 -m-2 transition-colors",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "font-semibold text-red-900 dark:text-red-200 flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                                                            className: "h-4 w-4"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1423,
                                                                            columnNumber: 19
                                                                        }, this),
                                                                        "Medical History"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1422,
                                                                    columnNumber: 19
                                                                }, this),
                                                                collapsedSections.medicalHistory ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                                    className: "h-4 w-4 text-red-600 dark:text-red-300"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1427,
                                                                    columnNumber: 21
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                                                    className: "h-4 w-4 text-red-600 dark:text-red-300"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1429,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1418,
                                                            columnNumber: 17
                                                        }, this),
                                                        !collapsedSections.medicalHistory && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex space-x-1 mb-2 bg-red-100 dark:bg-red-500/15 rounded-lg p-1",
                                                                    children: [
                                                                        'overview',
                                                                        'details',
                                                                        'guidelines'
                                                                    ].map((tab)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            onClick: ()=>handleTabChange('medicalHistory', tab),
                                                                            className: "px-3 py-1 text-xs font-medium rounded-md transition-colors ".concat(activeTabs.medicalHistory === tab ? 'bg-white text-red-900 shadow-sm dark:!bg-red-950/50 dark:!text-red-50' : 'text-red-600 dark:text-red-300 hover:text-red-900'),
                                                                            children: tab === 'overview' ? 'Overview' : tab === 'details' ? 'Details' : 'Guidelines'
                                                                        }, tab, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1437,
                                                                            columnNumber: 25
                                                                        }, this))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1435,
                                                                    columnNumber: 21
                                                                }, this),
                                                                activeTabs.medicalHistory === 'overview' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                    children: isLoadingPatientInfo ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex items-center justify-center py-4",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "animate-spin rounded-full h-6 w-6 border-b-2 border-red-500"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1456,
                                                                                columnNumber: 21
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "ml-2 text-sm text-gray-600 dark:text-slate-300",
                                                                                children: "Generating medical history..."
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1457,
                                                                                columnNumber: 21
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1455,
                                                                        columnNumber: 19
                                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "space-y-2 text-sm",
                                                                        children: (patientInfo === null || patientInfo === void 0 ? void 0 : patientInfo.medicalHistory) && patientInfo.medicalHistory.length > 0 ? patientInfo.medicalHistory.map((historyItem, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "text-red-700 dark:text-red-300 font-medium",
                                                                                        children: "History:"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1464,
                                                                                        columnNumber: 27
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                        className: "text-red-900 dark:text-red-200 mt-1",
                                                                                        children: historyItem
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1465,
                                                                                        columnNumber: 27
                                                                                    }, this)
                                                                                ]
                                                                            }, index, true, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1463,
                                                                                columnNumber: 25
                                                                            }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                            className: "text-red-700 dark:text-red-300 font-medium",
                                                                                            children: "Allergies:"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1471,
                                                                                            columnNumber: 27
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                            className: "text-red-900 dark:text-red-200 mt-1",
                                                                                            children: "No known allergies"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1472,
                                                                                            columnNumber: 27
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                    lineNumber: 1470,
                                                                                    columnNumber: 25
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                            className: "text-red-700 dark:text-red-300 font-medium",
                                                                                            children: "Current Medications:"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1475,
                                                                                            columnNumber: 27
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                            className: "text-red-900 dark:text-red-200 mt-1",
                                                                                            children: "None"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1476,
                                                                                            columnNumber: 27
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                    lineNumber: 1474,
                                                                                    columnNumber: 25
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1460,
                                                                        columnNumber: 19
                                                                    }, this)
                                                                }, void 0, false),
                                                                activeTabs.medicalHistory === 'details' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "space-y-2 text-sm",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "bg-white rounded-lg dark:!bg-slate-900/75 p-3 border border-red-200 dark:border-red-500/25",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                                    className: "font-semibold text-red-800 dark:text-red-200 mb-2",
                                                                                    children: "Medical History Analysis"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                    lineNumber: 1488,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                    className: "text-red-700 dark:text-red-300 text-xs leading-relaxed",
                                                                                    children: "Understanding a patient's medical history is crucial for identifying risk factors, drug interactions, and potential complications. This information guides clinical decision-making and treatment planning."
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                    lineNumber: 1489,
                                                                                    columnNumber: 27
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1487,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "bg-orange-50 dark:bg-orange-500/10 rounded-lg p-3 border border-orange-200 dark:border-orange-500/25",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                                    className: "font-semibold text-orange-800 dark:text-orange-200 mb-2",
                                                                                    children: "Key Considerations"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                    lineNumber: 1496,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                                    className: "text-orange-700 dark:text-orange-300 text-xs space-y-1",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                            children: "• Previous diagnoses and their management"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1498,
                                                                                            columnNumber: 29
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                            children: "• Medication allergies and adverse reactions"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1499,
                                                                                            columnNumber: 29
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                            children: "• Surgical history and complications"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1500,
                                                                                            columnNumber: 29
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                            children: "• Chronic conditions requiring ongoing care"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1501,
                                                                                            columnNumber: 29
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                    lineNumber: 1497,
                                                                                    columnNumber: 27
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1495,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1486,
                                                                    columnNumber: 23
                                                                }, this),
                                                                activeTabs.medicalHistory === 'guidelines' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "space-y-2 text-sm",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "bg-green-50 dark:!bg-emerald-950/40 rounded-lg p-3 border border-green-200 dark:border-emerald-500/30",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                                className: "font-semibold text-green-800 dark:text-emerald-200 mb-2",
                                                                                children: "Learning Guidelines"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1510,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                                className: "text-green-700 dark:text-emerald-300 text-xs space-y-1",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                        children: "• Always ask about medication allergies first"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1512,
                                                                                        columnNumber: 29
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                        children: "• Document previous diagnoses chronologically"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1513,
                                                                                        columnNumber: 29
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                        children: "• Consider drug interactions with current medications"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1514,
                                                                                        columnNumber: 29
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                        children: "• Assess impact of chronic conditions on current presentation"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1515,
                                                                                        columnNumber: 29
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1511,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1509,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1508,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 1417,
                                                    columnNumber: 15
                                                }, this),
                                                (showAllPatientInfo || activePatientInfoSection === 'socialHistory') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "bg-green-50 dark:!bg-emerald-950/35 rounded-lg p-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>toggleSection('socialHistory'),
                                                            className: "w-full flex items-center justify-between mb-2 hover:bg-green-100 dark:hover:bg-emerald-500/20 rounded-lg p-2 -m-2 transition-colors",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "font-semibold text-green-900 dark:text-emerald-200 flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                                                            className: "h-4 w-4"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1533,
                                                                            columnNumber: 19
                                                                        }, this),
                                                                        "Social History"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1532,
                                                                    columnNumber: 19
                                                                }, this),
                                                                collapsedSections.socialHistory ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                                    className: "h-4 w-4 text-green-600 dark:text-emerald-300"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1537,
                                                                    columnNumber: 21
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                                                    className: "h-4 w-4 text-green-600 dark:text-emerald-300"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1539,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1528,
                                                            columnNumber: 17
                                                        }, this),
                                                        !collapsedSections.socialHistory && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                            children: isLoadingPatientInfo ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center justify-center py-4",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "animate-spin rounded-full h-6 w-6 border-b-2 border-green-500"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1546,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "ml-2 text-sm text-gray-600 dark:text-slate-300",
                                                                        children: "Generating social history..."
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1547,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                lineNumber: 1545,
                                                                columnNumber: 19
                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "space-y-2 text-sm",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex justify-between",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-green-700 dark:text-emerald-300",
                                                                                children: "Smoking:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1552,
                                                                                columnNumber: 23
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-green-900 dark:text-emerald-200 font-medium",
                                                                                children: (patientInfo === null || patientInfo === void 0 ? void 0 : patientInfo.socialHistory.smoking) || "Never"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1553,
                                                                                columnNumber: 23
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1551,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex justify-between",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-green-700 dark:text-emerald-300",
                                                                                children: "Alcohol:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1556,
                                                                                columnNumber: 23
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-green-900 dark:text-emerald-200 font-medium",
                                                                                children: (patientInfo === null || patientInfo === void 0 ? void 0 : patientInfo.socialHistory.alcohol) || "Social drinking"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1557,
                                                                                columnNumber: 23
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1555,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "flex justify-between",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-green-700 dark:text-emerald-300",
                                                                                children: "Exercise:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1560,
                                                                                columnNumber: 23
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-green-900 dark:text-emerald-200 font-medium",
                                                                                children: (patientInfo === null || patientInfo === void 0 ? void 0 : patientInfo.socialHistory.exercise) || "Regular"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1561,
                                                                                columnNumber: 23
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1559,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                lineNumber: 1550,
                                                                columnNumber: 19
                                                            }, this)
                                                        }, void 0, false)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 1527,
                                                    columnNumber: 15
                                                }, this),
                                                (showAllPatientInfo || activePatientInfoSection === 'familyHistory') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "bg-purple-50 dark:bg-purple-500/10 rounded-lg p-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>toggleSection('familyHistory'),
                                                            className: "w-full flex items-center justify-between mb-2 hover:bg-purple-100 dark:hover:bg-purple-500/20 rounded-lg p-2 -m-2 transition-colors",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "font-semibold text-purple-900 dark:text-purple-200 flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                                                            className: "h-4 w-4"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1578,
                                                                            columnNumber: 19
                                                                        }, this),
                                                                        "Family History"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1577,
                                                                    columnNumber: 19
                                                                }, this),
                                                                collapsedSections.familyHistory ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                                    className: "h-4 w-4 text-purple-600 dark:text-purple-300"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1582,
                                                                    columnNumber: 21
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                                                    className: "h-4 w-4 text-purple-600 dark:text-purple-300"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1584,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1573,
                                                            columnNumber: 17
                                                        }, this),
                                                        !collapsedSections.familyHistory && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                            children: isLoadingPatientInfo ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center justify-center py-4",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "animate-spin rounded-full h-6 w-6 border-b-2 border-purple-500"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1591,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "ml-2 text-sm text-gray-600 dark:text-slate-300",
                                                                        children: "Generating family history..."
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1592,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                lineNumber: 1590,
                                                                columnNumber: 19
                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "space-y-2 text-sm",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-purple-700 dark:text-purple-300 font-medium",
                                                                                children: "Mother:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1597,
                                                                                columnNumber: 23
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "text-purple-900 dark:text-purple-200 mt-1",
                                                                                children: (patientInfo === null || patientInfo === void 0 ? void 0 : patientInfo.familyHistory.mother) || "No significant family history"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1598,
                                                                                columnNumber: 23
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1596,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-purple-700 dark:text-purple-300 font-medium",
                                                                                children: "Father:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1601,
                                                                                columnNumber: 23
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                className: "text-purple-900 dark:text-purple-200 mt-1",
                                                                                children: (patientInfo === null || patientInfo === void 0 ? void 0 : patientInfo.familyHistory.father) || "No significant family history"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1602,
                                                                                columnNumber: 23
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1600,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                lineNumber: 1595,
                                                                columnNumber: 19
                                                            }, this)
                                                        }, void 0, false)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 1572,
                                                    columnNumber: 15
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                            lineNumber: 1241,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                        lineNumber: 1240,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                    lineNumber: 1239,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                            lineNumber: 1222,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                        lineNumber: 1221,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex h-full min-h-0 w-96 shrink-0 flex-col border-l border-gray-200 bg-white dark:border-white/10 dark:bg-slate-950/50",
                        style: {
                            wordWrap: "break-word",
                            overflowWrap: "break-word"
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                            className: "flex h-full min-h-0 flex-1 flex-col gap-0 rounded-none border-0 py-0 shadow-none",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardHeader"], {
                                    className: "shrink-0 border-b border-primary-100/80 bg-gradient-to-r from-primary-50 to-primary-100/60 pt-4 dark:border-white/10 dark:!bg-gradient-to-r dark:!from-slate-950 dark:!via-primary-900/22 dark:!to-slate-900",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardTitle"], {
                                        className: "flex items-center justify-between gap-2 text-sm text-foreground",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex min-w-0 items-center",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__["Stethoscope"], {
                                                        className: "mr-2 h-5 w-5 shrink-0 text-primary-600 dark:text-primary-300"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                        lineNumber: 1625,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "truncate font-semibold",
                                                        children: "Nurse Report"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                        lineNumber: 1626,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 1624,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                variant: "outline",
                                                size: "sm",
                                                onClick: ()=>setShowAllNurseReport(!showAllNurseReport),
                                                className: "h-7 shrink-0 border-border/90 bg-background/90 px-2.5 text-xs font-medium text-foreground shadow-none hover:bg-muted/80 dark:border-white/15 dark:bg-slate-900/55 dark:text-slate-100 dark:hover:bg-slate-800/90 dark:hover:text-white",
                                                children: showAllNurseReport ? "Hide All" : "Show All"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 1628,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                        lineNumber: 1623,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                    lineNumber: 1622,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["CardContent"], {
                                    className: "flex min-h-0 flex-1 flex-col overflow-hidden p-0",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ScrollArea"], {
                                        className: "h-full min-h-0 flex-1 overflow-hidden",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "min-w-0 space-y-2 break-words p-3 pb-6",
                                            style: {
                                                wordWrap: "break-word",
                                                overflowWrap: "break-word",
                                                hyphens: "auto"
                                            },
                                            children: [
                                                !showAllNurseReport && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "grid grid-cols-2 gap-2 mb-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handleNurseReportSectionChange('chiefComplaint'),
                                                            className: "px-3 py-2 text-xs font-medium rounded-lg transition-colors ".concat(activeNurseReportSection === 'chiefComplaint' ? 'bg-primary/15 text-primary border border-primary/25' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:!bg-slate-800/50 dark:text-slate-300 dark:hover:!bg-slate-800/75'),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"], {
                                                                    className: "h-3 w-3 inline mr-1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1655,
                                                                    columnNumber: 19
                                                                }, this),
                                                                "Chief Complaint"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1647,
                                                            columnNumber: 17
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handleNurseReportSectionChange('presentingSymptoms'),
                                                            className: "px-3 py-2 text-xs font-medium rounded-lg transition-colors ".concat(activeNurseReportSection === 'presentingSymptoms' ? 'bg-primary/15 text-primary border border-primary/25' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:!bg-slate-800/50 dark:text-slate-300 dark:hover:!bg-slate-800/75'),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                                                    className: "h-3 w-3 inline mr-1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1666,
                                                                    columnNumber: 19
                                                                }, this),
                                                                "Presenting Symptoms"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1658,
                                                            columnNumber: 17
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handleNurseReportSectionChange('vitalSigns'),
                                                            className: "px-3 py-2 text-xs font-medium rounded-lg transition-colors ".concat(activeNurseReportSection === 'vitalSigns' ? 'bg-primary/15 text-primary border border-primary/25' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:!bg-slate-800/50 dark:text-slate-300 dark:hover:!bg-slate-800/75'),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                                                    className: "h-3 w-3 inline mr-1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1677,
                                                                    columnNumber: 19
                                                                }, this),
                                                                "Vital Signs"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1669,
                                                            columnNumber: 17
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handleNurseReportSectionChange('clinicalNotes'),
                                                            className: "px-3 py-2 text-xs font-medium rounded-lg transition-colors ".concat(activeNurseReportSection === 'clinicalNotes' ? 'bg-primary/15 text-primary border border-primary/25' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:!bg-slate-800/50 dark:text-slate-300 dark:hover:!bg-slate-800/75'),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                                                    className: "h-3 w-3 inline mr-1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1688,
                                                                    columnNumber: 19
                                                                }, this),
                                                                "Clinical Notes"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1680,
                                                            columnNumber: 17
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handleNurseReportSectionChange('initialAssessment'),
                                                            className: "px-3 py-2 text-xs font-medium rounded-lg transition-colors ".concat(activeNurseReportSection === 'initialAssessment' ? 'bg-primary/15 text-primary border border-primary/25' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:!bg-slate-800/50 dark:text-slate-300 dark:hover:!bg-slate-800/75'),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                                                    className: "h-3 w-3 inline mr-1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1699,
                                                                    columnNumber: 19
                                                                }, this),
                                                                "Initial Assessment"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1691,
                                                            columnNumber: 17
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handleNurseReportSectionChange('learningGuidelines'),
                                                            className: "px-3 py-2 text-xs font-medium rounded-lg transition-colors ".concat(activeNurseReportSection === 'learningGuidelines' ? 'bg-primary/15 text-primary border border-primary/25' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:!bg-slate-800/50 dark:text-slate-300 dark:hover:!bg-slate-800/75'),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                                                                    className: "h-3 w-3 inline mr-1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1710,
                                                                    columnNumber: 19
                                                                }, this),
                                                                "Learning Guidelines"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1702,
                                                            columnNumber: 17
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handleNurseReportSectionChange('clinicalTips'),
                                                            className: "px-3 py-2 text-xs font-medium rounded-lg transition-colors ".concat(activeNurseReportSection === 'clinicalTips' ? 'bg-primary/15 text-primary border border-primary/25' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:!bg-slate-800/50 dark:text-slate-300 dark:hover:!bg-slate-800/75'),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"], {
                                                                    className: "h-3 w-3 inline mr-1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1721,
                                                                    columnNumber: 19
                                                                }, this),
                                                                "Clinical Tips"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1713,
                                                            columnNumber: 17
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handleNurseReportSectionChange('keyAreas'),
                                                            className: "px-3 py-2 text-xs font-medium rounded-lg transition-colors ".concat(activeNurseReportSection === 'keyAreas' ? 'bg-primary/15 text-primary border border-primary/25' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:!bg-slate-800/50 dark:text-slate-300 dark:hover:!bg-slate-800/75'),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                                                    className: "h-3 w-3 inline mr-1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1732,
                                                                    columnNumber: 19
                                                                }, this),
                                                                "Key Areas"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1724,
                                                            columnNumber: 17
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handleNurseReportSectionChange('redFlags'),
                                                            className: "px-3 py-2 text-xs font-medium rounded-lg transition-colors ".concat(activeNurseReportSection === 'redFlags' ? 'bg-primary/15 text-primary border border-primary/25' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:!bg-slate-800/50 dark:text-slate-300 dark:hover:!bg-slate-800/75'),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                                                    className: "h-3 w-3 inline mr-1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1743,
                                                                    columnNumber: 19
                                                                }, this),
                                                                "Red Flags"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1735,
                                                            columnNumber: 17
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handleNurseReportSectionChange('sessionProgress'),
                                                            className: "px-3 py-2 text-xs font-medium rounded-lg transition-colors ".concat(activeNurseReportSection === 'sessionProgress' ? 'bg-primary/15 text-primary border border-primary/25' : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:!bg-slate-800/50 dark:text-slate-300 dark:hover:!bg-slate-800/75'),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                                                    className: "h-3 w-3 inline mr-1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1754,
                                                                    columnNumber: 19
                                                                }, this),
                                                                "Session Progress"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1746,
                                                            columnNumber: 17
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 1646,
                                                    columnNumber: 21
                                                }, this),
                                                (showAllNurseReport || activeNurseReportSection === 'chiefComplaint') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "bg-primary/5 rounded-lg p-2 mb-2 border border-primary/10",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>toggleSection('chiefComplaint'),
                                                            className: "w-full flex items-center justify-between mb-2 hover:bg-primary/10 rounded-lg p-2 -m-2 transition-colors",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "font-bold text-primary flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"], {
                                                                            className: "h-5 w-5"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1767,
                                                                            columnNumber: 19
                                                                        }, this),
                                                                        "Chief Complaint"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1766,
                                                                    columnNumber: 19
                                                                }, this),
                                                                collapsedSections.chiefComplaint ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                                    className: "h-4 w-4 text-primary"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1771,
                                                                    columnNumber: 21
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                                                    className: "h-4 w-4 text-primary"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1773,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1762,
                                                            columnNumber: 17
                                                        }, this),
                                                        !collapsedSections.chiefComplaint && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex space-x-1 mb-2 bg-primary/10 rounded-lg p-1",
                                                                    children: [
                                                                        'overview',
                                                                        'analysis',
                                                                        'guidelines'
                                                                    ].map((tab)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            onClick: ()=>handleTabChange('chiefComplaint', tab),
                                                                            className: "px-3 py-1 text-xs font-medium rounded-md transition-colors ".concat(activeTabs.chiefComplaint === tab ? 'bg-white text-primary shadow-sm dark:!bg-slate-800 dark:!text-primary-200 dark:shadow-md dark:ring-1 dark:ring-primary-500/25' : 'text-primary/80 hover:text-primary'),
                                                                            children: tab === 'overview' ? 'Overview' : tab === 'analysis' ? 'Analysis' : 'Guidelines'
                                                                        }, tab, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1781,
                                                                            columnNumber: 25
                                                                        }, this))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1779,
                                                                    columnNumber: 21
                                                                }, this),
                                                                activeTabs.chiefComplaint === 'overview' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "bg-white rounded-lg dark:!bg-slate-900/75 p-2 border border-primary/20 max-w-full overflow-hidden",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "text-primary font-medium text-sm prose prose-sm max-w-full break-words overflow-hidden",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__["default"], {
                                                                            remarkPlugins: [
                                                                                __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$remark$2d$gfm$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"]
                                                                            ],
                                                                            components: {
                                                                                p: (param)=>{
                                                                                    let { children } = param;
                                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                        className: "mb-0 break-words text-sm",
                                                                                        children: children
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1802,
                                                                                        columnNumber: 52
                                                                                    }, void 0);
                                                                                },
                                                                                strong: (param)=>{
                                                                                    let { children } = param;
                                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                        className: "font-medium break-words text-sm",
                                                                                        children: children
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1803,
                                                                                        columnNumber: 57
                                                                                    }, void 0);
                                                                                },
                                                                                em: (param)=>{
                                                                                    let { children } = param;
                                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                                                        className: "italic break-words text-sm",
                                                                                        children: children
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1804,
                                                                                        columnNumber: 53
                                                                                    }, void 0);
                                                                                },
                                                                                code: (param)=>{
                                                                                    let { children } = param;
                                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                                                        className: "bg-primary/10 px-1 py-0.5 rounded text-xs font-mono break-words",
                                                                                        children: children
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1805,
                                                                                        columnNumber: 55
                                                                                    }, void 0);
                                                                                }
                                                                            },
                                                                            children: (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_symptoms1 = medicalCase.symptoms) === null || _medicalCase_symptoms1 === void 0 ? void 0 : _medicalCase_symptoms1[0]) || session.disease || "Abdominal pain"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1799,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1798,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1797,
                                                                    columnNumber: 23
                                                                }, this),
                                                                activeTabs.chiefComplaint === 'analysis' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "space-y-2 text-sm",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "bg-white rounded-lg dark:!bg-slate-900/75 p-2 border border-primary/20",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                                    className: "font-semibold text-primary mb-1",
                                                                                    children: "Chief Complaint Analysis"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                    lineNumber: 1817,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                    className: "text-primary/90 text-xs leading-relaxed",
                                                                                    children: "The chief complaint is the primary reason for the patient's visit. It should be documented in the patient's own words and provides the foundation for the clinical assessment and differential diagnosis."
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                    lineNumber: 1818,
                                                                                    columnNumber: 27
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1816,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "bg-primary/5 rounded-lg p-3 border border-primary/20",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                                    className: "font-semibold text-primary mb-2",
                                                                                    children: "Clinical Significance"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                    lineNumber: 1825,
                                                                                    columnNumber: 27
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                                    className: "text-primary/90 text-xs space-y-1",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                            children: "• Guides the history-taking process"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1827,
                                                                                            columnNumber: 29
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                            children: "• Helps prioritize differential diagnoses"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1828,
                                                                                            columnNumber: 29
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                            children: "• Determines urgency of care needed"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1829,
                                                                                            columnNumber: 29
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                            children: "• Sets the framework for clinical reasoning"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1830,
                                                                                            columnNumber: 29
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                    lineNumber: 1826,
                                                                                    columnNumber: 27
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1824,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1815,
                                                                    columnNumber: 23
                                                                }, this),
                                                                activeTabs.chiefComplaint === 'guidelines' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "space-y-2 text-sm",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "bg-primary/5 rounded-lg p-3 border border-primary/20",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h5", {
                                                                                className: "font-semibold text-primary mb-2",
                                                                                children: "Learning Guidelines"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1839,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                                className: "text-primary/90 text-xs space-y-1",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                        children: "• Always document the chief complaint in patient's own words"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1841,
                                                                                        columnNumber: 29
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                        children: "• Use open-ended questions to explore the complaint"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1842,
                                                                                        columnNumber: 29
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                        children: "• Consider the duration and severity of symptoms"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1843,
                                                                                        columnNumber: 29
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                        children: "• Think about red flags that require immediate attention"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1844,
                                                                                        columnNumber: 29
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1840,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1838,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1837,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 1761,
                                                    columnNumber: 15
                                                }, this),
                                                (showAllNurseReport || activeNurseReportSection === 'presentingSymptoms') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "bg-primary/5 rounded-lg p-3 border border-primary/10",
                                                    style: {
                                                        wordWrap: 'break-word',
                                                        overflowWrap: 'break-word',
                                                        hyphens: 'auto',
                                                        maxWidth: '100%',
                                                        overflow: 'hidden'
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>toggleSection('presentingSymptoms'),
                                                            className: "w-full flex items-center justify-between mb-2 hover:bg-primary/10 rounded-lg p-2 -m-2 transition-colors",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "font-semibold text-primary flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                                                            className: "h-4 w-4"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1862,
                                                                            columnNumber: 19
                                                                        }, this),
                                                                        "Presenting Symptoms"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1861,
                                                                    columnNumber: 19
                                                                }, this),
                                                                collapsedSections.presentingSymptoms ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                                    className: "h-4 w-4 text-primary"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1866,
                                                                    columnNumber: 21
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                                                    className: "h-4 w-4 text-primary"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1868,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1857,
                                                            columnNumber: 17
                                                        }, this),
                                                        !collapsedSections.presentingSymptoms && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "space-y-2",
                                                            style: {
                                                                wordWrap: 'break-word',
                                                                overflowWrap: 'break-word',
                                                                hyphens: 'auto',
                                                                maxWidth: '100%',
                                                                overflow: 'hidden'
                                                            },
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-sm",
                                                                    style: {
                                                                        wordWrap: 'break-word',
                                                                        overflowWrap: 'break-word',
                                                                        hyphens: 'auto',
                                                                        maxWidth: '100%',
                                                                        overflow: 'hidden'
                                                                    },
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-primary/85 font-medium",
                                                                            children: "Primary Complaint:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1874,
                                                                            columnNumber: 23
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "text-primary font-medium prose prose-sm",
                                                                            style: {
                                                                                wordWrap: 'break-word',
                                                                                overflowWrap: 'break-word',
                                                                                hyphens: 'auto',
                                                                                maxWidth: '100%',
                                                                                overflow: 'hidden',
                                                                                whiteSpace: 'normal'
                                                                            },
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__["default"], {
                                                                                remarkPlugins: [
                                                                                    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$remark$2d$gfm$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"]
                                                                                ],
                                                                                components: {
                                                                                    p: (param)=>{
                                                                                        let { children } = param;
                                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                            className: "mb-0 text-sm",
                                                                                            style: {
                                                                                                wordWrap: 'break-word',
                                                                                                overflowWrap: 'break-word',
                                                                                                hyphens: 'auto',
                                                                                                whiteSpace: 'normal'
                                                                                            },
                                                                                            children: children
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1879,
                                                                                            columnNumber: 50
                                                                                        }, void 0);
                                                                                    },
                                                                                    strong: (param)=>{
                                                                                        let { children } = param;
                                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                            className: "font-medium text-sm",
                                                                                            style: {
                                                                                                wordWrap: 'break-word',
                                                                                                overflowWrap: 'break-word',
                                                                                                hyphens: 'auto',
                                                                                                whiteSpace: 'normal'
                                                                                            },
                                                                                            children: children
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1880,
                                                                                            columnNumber: 55
                                                                                        }, void 0);
                                                                                    },
                                                                                    em: (param)=>{
                                                                                        let { children } = param;
                                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                                                            className: "italic text-sm",
                                                                                            style: {
                                                                                                wordWrap: 'break-word',
                                                                                                overflowWrap: 'break-word',
                                                                                                hyphens: 'auto',
                                                                                                whiteSpace: 'normal'
                                                                                            },
                                                                                            children: children
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1881,
                                                                                            columnNumber: 51
                                                                                        }, void 0);
                                                                                    },
                                                                                    code: (param)=>{
                                                                                        let { children } = param;
                                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                                                            className: "bg-primary/10 px-1 py-0.5 rounded text-xs font-mono",
                                                                                            style: {
                                                                                                wordWrap: 'break-word',
                                                                                                overflowWrap: 'break-word',
                                                                                                hyphens: 'auto',
                                                                                                whiteSpace: 'normal'
                                                                                            },
                                                                                            children: children
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1882,
                                                                                            columnNumber: 53
                                                                                        }, void 0);
                                                                                    }
                                                                                },
                                                                                children: (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_symptoms2 = medicalCase.symptoms) === null || _medicalCase_symptoms2 === void 0 ? void 0 : _medicalCase_symptoms2[0]) || session.disease || "Abdominal pain"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1876,
                                                                                columnNumber: 25
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1875,
                                                                            columnNumber: 23
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1873,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-sm",
                                                                    style: {
                                                                        wordWrap: 'break-word',
                                                                        overflowWrap: 'break-word',
                                                                        hyphens: 'auto',
                                                                        maxWidth: '100%',
                                                                        overflow: 'hidden'
                                                                    },
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-primary/85 font-medium",
                                                                            children: "Additional Symptoms:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1890,
                                                                            columnNumber: 23
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex flex-col gap-1 mt-1",
                                                                            style: {
                                                                                wordWrap: 'break-word',
                                                                                overflowWrap: 'break-word',
                                                                                hyphens: 'auto',
                                                                                maxWidth: '100%',
                                                                                overflow: 'hidden'
                                                                            },
                                                                            children: (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_symptoms3 = medicalCase.symptoms) === null || _medicalCase_symptoms3 === void 0 ? void 0 : _medicalCase_symptoms3.slice(1).map((symptom, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                                                    variant: "outline",
                                                                                    className: "text-sm bg-primary/10 text-primary border-primary/20",
                                                                                    style: {
                                                                                        wordWrap: 'break-word',
                                                                                        overflowWrap: 'break-word',
                                                                                        hyphens: 'auto',
                                                                                        maxWidth: '100%',
                                                                                        overflow: 'hidden',
                                                                                        whiteSpace: 'normal'
                                                                                    },
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                        className: "prose prose-sm",
                                                                                        style: {
                                                                                            wordWrap: 'break-word',
                                                                                            overflowWrap: 'break-word',
                                                                                            hyphens: 'auto',
                                                                                            maxWidth: '100%',
                                                                                            overflow: 'hidden',
                                                                                            whiteSpace: 'normal'
                                                                                        },
                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__["default"], {
                                                                                            remarkPlugins: [
                                                                                                __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$remark$2d$gfm$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"]
                                                                                            ],
                                                                                            components: {
                                                                                                p: (param)=>{
                                                                                                    let { children } = param;
                                                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                                        className: "mb-0 text-sm",
                                                                                                        style: {
                                                                                                            wordWrap: 'break-word',
                                                                                                            overflowWrap: 'break-word',
                                                                                                            hyphens: 'auto',
                                                                                                            whiteSpace: 'normal'
                                                                                                        },
                                                                                                        children: children
                                                                                                    }, void 0, false, {
                                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                        lineNumber: 1898,
                                                                                                        columnNumber: 56
                                                                                                    }, void 0);
                                                                                                },
                                                                                                strong: (param)=>{
                                                                                                    let { children } = param;
                                                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                                        className: "font-medium text-sm",
                                                                                                        style: {
                                                                                                            wordWrap: 'break-word',
                                                                                                            overflowWrap: 'break-word',
                                                                                                            hyphens: 'auto',
                                                                                                            whiteSpace: 'normal'
                                                                                                        },
                                                                                                        children: children
                                                                                                    }, void 0, false, {
                                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                        lineNumber: 1899,
                                                                                                        columnNumber: 61
                                                                                                    }, void 0);
                                                                                                },
                                                                                                em: (param)=>{
                                                                                                    let { children } = param;
                                                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                                                                        className: "italic text-sm",
                                                                                                        style: {
                                                                                                            wordWrap: 'break-word',
                                                                                                            overflowWrap: 'break-word',
                                                                                                            hyphens: 'auto',
                                                                                                            whiteSpace: 'normal'
                                                                                                        },
                                                                                                        children: children
                                                                                                    }, void 0, false, {
                                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                        lineNumber: 1900,
                                                                                                        columnNumber: 57
                                                                                                    }, void 0);
                                                                                                }
                                                                                            },
                                                                                            children: symptom
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1895,
                                                                                            columnNumber: 31
                                                                                        }, this)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1894,
                                                                                        columnNumber: 29
                                                                                    }, this)
                                                                                }, index, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                    lineNumber: 1893,
                                                                                    columnNumber: 27
                                                                                }, this))) || /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                                                        variant: "outline",
                                                                                        className: "text-sm bg-primary/10 text-primary border-primary/20",
                                                                                        style: {
                                                                                            wordWrap: 'break-word',
                                                                                            overflowWrap: 'break-word',
                                                                                            hyphens: 'auto',
                                                                                            maxWidth: '100%',
                                                                                            overflow: 'hidden',
                                                                                            whiteSpace: 'normal'
                                                                                        },
                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                            className: "prose prose-sm",
                                                                                            style: {
                                                                                                wordWrap: 'break-word',
                                                                                                overflowWrap: 'break-word',
                                                                                                hyphens: 'auto',
                                                                                                maxWidth: '100%',
                                                                                                overflow: 'hidden',
                                                                                                whiteSpace: 'normal'
                                                                                            },
                                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__["default"], {
                                                                                                remarkPlugins: [
                                                                                                    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$remark$2d$gfm$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"]
                                                                                                ],
                                                                                                components: {
                                                                                                    p: (param)=>{
                                                                                                        let { children } = param;
                                                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                                            className: "mb-0 text-sm",
                                                                                                            style: {
                                                                                                                wordWrap: 'break-word',
                                                                                                                overflowWrap: 'break-word',
                                                                                                                hyphens: 'auto',
                                                                                                                whiteSpace: 'normal'
                                                                                                            },
                                                                                                            children: children
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                            lineNumber: 1914,
                                                                                                            columnNumber: 58
                                                                                                        }, void 0);
                                                                                                    },
                                                                                                    strong: (param)=>{
                                                                                                        let { children } = param;
                                                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                                            className: "font-medium text-sm",
                                                                                                            style: {
                                                                                                                wordWrap: 'break-word',
                                                                                                                overflowWrap: 'break-word',
                                                                                                                hyphens: 'auto',
                                                                                                                whiteSpace: 'normal'
                                                                                                            },
                                                                                                            children: children
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                            lineNumber: 1915,
                                                                                                            columnNumber: 63
                                                                                                        }, void 0);
                                                                                                    },
                                                                                                    em: (param)=>{
                                                                                                        let { children } = param;
                                                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                                                                            className: "italic text-sm",
                                                                                                            style: {
                                                                                                                wordWrap: 'break-word',
                                                                                                                overflowWrap: 'break-word',
                                                                                                                hyphens: 'auto',
                                                                                                                whiteSpace: 'normal'
                                                                                                            },
                                                                                                            children: children
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                            lineNumber: 1916,
                                                                                                            columnNumber: 59
                                                                                                        }, void 0);
                                                                                                    }
                                                                                                },
                                                                                                children: "Nausea"
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                lineNumber: 1911,
                                                                                                columnNumber: 33
                                                                                            }, this)
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1910,
                                                                                            columnNumber: 31
                                                                                        }, this)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1909,
                                                                                        columnNumber: 29
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                                                        variant: "outline",
                                                                                        className: "text-sm bg-primary/10 text-primary border-primary/20",
                                                                                        style: {
                                                                                            wordWrap: 'break-word',
                                                                                            overflowWrap: 'break-word',
                                                                                            hyphens: 'auto',
                                                                                            maxWidth: '100%',
                                                                                            overflow: 'hidden',
                                                                                            whiteSpace: 'normal'
                                                                                        },
                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                            className: "prose prose-sm",
                                                                                            style: {
                                                                                                wordWrap: 'break-word',
                                                                                                overflowWrap: 'break-word',
                                                                                                hyphens: 'auto',
                                                                                                maxWidth: '100%',
                                                                                                overflow: 'hidden',
                                                                                                whiteSpace: 'normal'
                                                                                            },
                                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__["default"], {
                                                                                                remarkPlugins: [
                                                                                                    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$remark$2d$gfm$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"]
                                                                                                ],
                                                                                                components: {
                                                                                                    p: (param)=>{
                                                                                                        let { children } = param;
                                                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                                            className: "mb-0 text-sm",
                                                                                                            style: {
                                                                                                                wordWrap: 'break-word',
                                                                                                                overflowWrap: 'break-word',
                                                                                                                hyphens: 'auto',
                                                                                                                whiteSpace: 'normal'
                                                                                                            },
                                                                                                            children: children
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                            lineNumber: 1928,
                                                                                                            columnNumber: 58
                                                                                                        }, void 0);
                                                                                                    },
                                                                                                    strong: (param)=>{
                                                                                                        let { children } = param;
                                                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                                            className: "font-medium text-sm",
                                                                                                            style: {
                                                                                                                wordWrap: 'break-word',
                                                                                                                overflowWrap: 'break-word',
                                                                                                                hyphens: 'auto',
                                                                                                                whiteSpace: 'normal'
                                                                                                            },
                                                                                                            children: children
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                            lineNumber: 1929,
                                                                                                            columnNumber: 63
                                                                                                        }, void 0);
                                                                                                    },
                                                                                                    em: (param)=>{
                                                                                                        let { children } = param;
                                                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                                                                            className: "italic text-sm",
                                                                                                            style: {
                                                                                                                wordWrap: 'break-word',
                                                                                                                overflowWrap: 'break-word',
                                                                                                                hyphens: 'auto',
                                                                                                                whiteSpace: 'normal'
                                                                                                            },
                                                                                                            children: children
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                            lineNumber: 1930,
                                                                                                            columnNumber: 59
                                                                                                        }, void 0);
                                                                                                    }
                                                                                                },
                                                                                                children: "Fever"
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                lineNumber: 1925,
                                                                                                columnNumber: 33
                                                                                            }, this)
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1924,
                                                                                            columnNumber: 31
                                                                                        }, this)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1923,
                                                                                        columnNumber: 29
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                                                        variant: "outline",
                                                                                        className: "text-sm bg-primary/10 text-primary border-primary/20",
                                                                                        style: {
                                                                                            wordWrap: 'break-word',
                                                                                            overflowWrap: 'break-word',
                                                                                            hyphens: 'auto',
                                                                                            maxWidth: '100%',
                                                                                            overflow: 'hidden',
                                                                                            whiteSpace: 'normal'
                                                                                        },
                                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                            className: "prose prose-sm",
                                                                                            style: {
                                                                                                wordWrap: 'break-word',
                                                                                                overflowWrap: 'break-word',
                                                                                                hyphens: 'auto',
                                                                                                maxWidth: '100%',
                                                                                                overflow: 'hidden',
                                                                                                whiteSpace: 'normal'
                                                                                            },
                                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__["default"], {
                                                                                                remarkPlugins: [
                                                                                                    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$remark$2d$gfm$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"]
                                                                                                ],
                                                                                                components: {
                                                                                                    p: (param)=>{
                                                                                                        let { children } = param;
                                                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                                            className: "mb-0 text-sm",
                                                                                                            style: {
                                                                                                                wordWrap: 'break-word',
                                                                                                                overflowWrap: 'break-word',
                                                                                                                hyphens: 'auto',
                                                                                                                whiteSpace: 'normal'
                                                                                                            },
                                                                                                            children: children
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                            lineNumber: 1942,
                                                                                                            columnNumber: 58
                                                                                                        }, void 0);
                                                                                                    },
                                                                                                    strong: (param)=>{
                                                                                                        let { children } = param;
                                                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                                            className: "font-medium text-sm",
                                                                                                            style: {
                                                                                                                wordWrap: 'break-word',
                                                                                                                overflowWrap: 'break-word',
                                                                                                                hyphens: 'auto',
                                                                                                                whiteSpace: 'normal'
                                                                                                            },
                                                                                                            children: children
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                            lineNumber: 1943,
                                                                                                            columnNumber: 63
                                                                                                        }, void 0);
                                                                                                    },
                                                                                                    em: (param)=>{
                                                                                                        let { children } = param;
                                                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                                                                            className: "italic text-sm",
                                                                                                            style: {
                                                                                                                wordWrap: 'break-word',
                                                                                                                overflowWrap: 'break-word',
                                                                                                                hyphens: 'auto',
                                                                                                                whiteSpace: 'normal'
                                                                                                            },
                                                                                                            children: children
                                                                                                        }, void 0, false, {
                                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                            lineNumber: 1944,
                                                                                                            columnNumber: 59
                                                                                                        }, void 0);
                                                                                                    }
                                                                                                },
                                                                                                children: "Vomiting"
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                lineNumber: 1939,
                                                                                                columnNumber: 33
                                                                                            }, this)
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 1938,
                                                                                            columnNumber: 31
                                                                                        }, this)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 1937,
                                                                                        columnNumber: 29
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1891,
                                                                            columnNumber: 21
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1889,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1872,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 1856,
                                                    columnNumber: 15
                                                }, this),
                                                (showAllNurseReport || activeNurseReportSection === 'vitalSigns') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "bg-primary/5 rounded-lg p-3 border border-primary/10",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>toggleSection('vitalSigns'),
                                                            className: "w-full flex items-center justify-between mb-3 hover:bg-primary/10 rounded-lg p-2 -m-2 transition-colors",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "font-semibold text-primary flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                                                            className: "h-4 w-4"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 1968,
                                                                            columnNumber: 19
                                                                        }, this),
                                                                        "Vital Signs"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1967,
                                                                    columnNumber: 19
                                                                }, this),
                                                                collapsedSections.vitalSigns ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                                    className: "h-4 w-4 text-primary"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1972,
                                                                    columnNumber: 21
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                                                    className: "h-4 w-4 text-primary"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 1974,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 1963,
                                                            columnNumber: 17
                                                        }, this),
                                                        !collapsedSections.vitalSigns && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                            children: isLoadingVitalSigns ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center justify-center py-4",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "animate-spin rounded-full h-6 w-6 border-b-2 border-primary"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1981,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "ml-2 text-sm text-gray-600 dark:text-slate-300",
                                                                        children: "Generating vital signs..."
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1982,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                lineNumber: 1980,
                                                                columnNumber: 23
                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "grid grid-cols-2 gap-3 text-sm",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "bg-white rounded-lg dark:!bg-slate-900/75 px-3 py-2 shadow-sm border border-primary/20",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-primary/85 font-medium",
                                                                                children: "BP:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1987,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-primary font-bold ml-1",
                                                                                children: (vitalSigns === null || vitalSigns === void 0 ? void 0 : vitalSigns.bloodPressure) || "120/80"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1988,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1986,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "bg-white rounded-lg dark:!bg-slate-900/75 px-3 py-2 shadow-sm border border-primary/20",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-primary/85 font-medium",
                                                                                children: "HR:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1991,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-primary font-bold ml-1",
                                                                                children: (vitalSigns === null || vitalSigns === void 0 ? void 0 : vitalSigns.heartRate) || 72
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1992,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1990,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "bg-white rounded-lg dark:!bg-slate-900/75 px-3 py-2 shadow-sm border border-primary/20",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-primary/85 font-medium",
                                                                                children: "Temp:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1995,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-primary font-bold ml-1",
                                                                                children: (vitalSigns === null || vitalSigns === void 0 ? void 0 : vitalSigns.temperature) || "98.6°F"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1996,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1994,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "bg-white rounded-lg dark:!bg-slate-900/75 px-3 py-2 shadow-sm border border-primary/20",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-primary/85 font-medium",
                                                                                children: "RR:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 1999,
                                                                                columnNumber: 27
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-primary font-bold ml-1",
                                                                                children: (vitalSigns === null || vitalSigns === void 0 ? void 0 : vitalSigns.respiratoryRate) || 16
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 2000,
                                                                                columnNumber: 27
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 1998,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                lineNumber: 1985,
                                                                columnNumber: 23
                                                            }, this)
                                                        }, void 0, false)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 1962,
                                                    columnNumber: 15
                                                }, this),
                                                (showAllNurseReport || activeNurseReportSection === 'clinicalNotes') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "bg-primary/5 rounded-lg p-3 border border-primary/10",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>toggleSection('clinicalNotes'),
                                                            className: "w-full flex items-center justify-between mb-2 hover:bg-primary/10 rounded-lg p-2 -m-2 transition-colors",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "font-semibold text-primary flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                                                            className: "h-4 w-4"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2017,
                                                                            columnNumber: 19
                                                                        }, this),
                                                                        "Clinical Notes"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2016,
                                                                    columnNumber: 19
                                                                }, this),
                                                                collapsedSections.clinicalNotes ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                                    className: "h-4 w-4 text-primary"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2021,
                                                                    columnNumber: 21
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                                                    className: "h-4 w-4 text-primary"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2023,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2012,
                                                            columnNumber: 17
                                                        }, this),
                                                        !collapsedSections.clinicalNotes && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-sm text-primary/90 space-y-1 prose prose-sm max-w-none",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__["default"], {
                                                                remarkPlugins: [
                                                                    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$remark$2d$gfm$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"]
                                                                ],
                                                                components: {
                                                                    p: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "mb-1",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2031,
                                                                            columnNumber: 44
                                                                        }, void 0);
                                                                    },
                                                                    strong: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                            className: "font-semibold",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2032,
                                                                            columnNumber: 49
                                                                        }, void 0);
                                                                    },
                                                                    em: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                                            className: "italic",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2033,
                                                                            columnNumber: 45
                                                                        }, void 0);
                                                                    },
                                                                    code: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                                            className: "bg-primary/10 px-1 py-0.5 rounded text-xs font-mono",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2034,
                                                                            columnNumber: 47
                                                                        }, void 0);
                                                                    },
                                                                    ul: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                            className: "list-disc list-inside ml-2",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2035,
                                                                            columnNumber: 45
                                                                        }, void 0);
                                                                    },
                                                                    ol: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                                                            className: "list-decimal list-inside ml-2",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2036,
                                                                            columnNumber: 45
                                                                        }, void 0);
                                                                    },
                                                                    li: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                            className: "mb-1",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2037,
                                                                            columnNumber: 45
                                                                        }, void 0);
                                                                    }
                                                                },
                                                                children: "• Patient arrived via outpatient clinic\n• Initial assessment completed by nursing staff\n• Patient is alert and oriented x3 (person, place, time)\n• No immediate life-threatening conditions observed\n• Patient appears comfortable at rest\n• Ready for physician evaluation"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                lineNumber: 2028,
                                                                columnNumber: 19
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2027,
                                                            columnNumber: 17
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 2011,
                                                    columnNumber: 15
                                                }, this),
                                                (showAllNurseReport || activeNurseReportSection === 'initialAssessment') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "bg-primary/5 rounded-lg p-3 border border-primary/10",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>toggleSection('initialAssessment'),
                                                            className: "w-full flex items-center justify-between mb-2 hover:bg-primary/10 rounded-lg p-2 -m-2 transition-colors",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "font-semibold text-primary flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                                                            className: "h-4 w-4"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2060,
                                                                            columnNumber: 19
                                                                        }, this),
                                                                        "Initial Assessment"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2059,
                                                                    columnNumber: 19
                                                                }, this),
                                                                collapsedSections.initialAssessment ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                                    className: "h-4 w-4 text-primary"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2064,
                                                                    columnNumber: 21
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                                                    className: "h-4 w-4 text-primary"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2066,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2055,
                                                            columnNumber: 17
                                                        }, this),
                                                        !collapsedSections.initialAssessment && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-sm text-primary/90 space-y-1 prose prose-sm max-w-none",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__["default"], {
                                                                remarkPlugins: [
                                                                    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$remark$2d$gfm$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"]
                                                                ],
                                                                components: {
                                                                    p: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "mb-1",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2074,
                                                                            columnNumber: 46
                                                                        }, void 0);
                                                                    },
                                                                    strong: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                            className: "font-semibold",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2075,
                                                                            columnNumber: 51
                                                                        }, void 0);
                                                                    },
                                                                    em: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                                            className: "italic",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2076,
                                                                            columnNumber: 47
                                                                        }, void 0);
                                                                    },
                                                                    code: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                                            className: "bg-primary/10 px-1 py-0.5 rounded text-xs font-mono",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2077,
                                                                            columnNumber: 49
                                                                        }, void 0);
                                                                    },
                                                                    ul: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                            className: "list-disc list-inside ml-2",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2078,
                                                                            columnNumber: 47
                                                                        }, void 0);
                                                                    },
                                                                    ol: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                                                            className: "list-decimal list-inside ml-2",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2079,
                                                                            columnNumber: 47
                                                                        }, void 0);
                                                                    },
                                                                    li: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                            className: "mb-1",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2080,
                                                                            columnNumber: 47
                                                                        }, void 0);
                                                                    }
                                                                },
                                                                children: "• Patient reports ".concat((medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_symptoms4 = medicalCase.symptoms) === null || _medicalCase_symptoms4 === void 0 ? void 0 : (_medicalCase_symptoms_ = _medicalCase_symptoms4[0]) === null || _medicalCase_symptoms_ === void 0 ? void 0 : _medicalCase_symptoms_.toLowerCase()) || ((_session_disease = session.disease) === null || _session_disease === void 0 ? void 0 : _session_disease.toLowerCase()) || "abdominal pain", "\n• Onset: ").concat((medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.difficulty) === 'beginner' ? 'Gradual' : (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.difficulty) === 'intermediate' ? 'Subacute' : 'Variable', " presentation\n• Severity: ").concat((medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.difficulty) === 'beginner' ? 'Mild to moderate' : (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.difficulty) === 'intermediate' ? 'Moderate' : 'Moderate to severe', "\n• Associated symptoms: ").concat((medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_symptoms5 = medicalCase.symptoms) === null || _medicalCase_symptoms5 === void 0 ? void 0 : _medicalCase_symptoms5.slice(1).join(", ")) || "nausea, fever, vomiting", "\n• No known drug allergies\n• Previous medical history: ").concat((medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.difficulty) === 'beginner' ? 'Unremarkable' : 'Requires further evaluation')
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                lineNumber: 2071,
                                                                columnNumber: 21
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2070,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 2054,
                                                    columnNumber: 15
                                                }, this),
                                                (showAllNurseReport || activeNurseReportSection === 'learningGuidelines') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "bg-primary/5 rounded-lg p-3 border border-primary/10",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>toggleSection('learningGuidelines'),
                                                            className: "w-full flex items-center justify-between mb-2 hover:bg-primary/10 rounded-lg p-2 -m-2 transition-colors",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "font-semibold text-primary flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                                                                            className: "h-4 w-4"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2103,
                                                                            columnNumber: 19
                                                                        }, this),
                                                                        "Learning Guidelines"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2102,
                                                                    columnNumber: 19
                                                                }, this),
                                                                collapsedSections.learningGuidelines ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                                    className: "h-4 w-4 text-primary"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2107,
                                                                    columnNumber: 21
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                                                    className: "h-4 w-4 text-primary"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2109,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2098,
                                                            columnNumber: 17
                                                        }, this),
                                                        !collapsedSections.learningGuidelines && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-sm text-primary/90 space-y-1 prose prose-sm max-w-none",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__["default"], {
                                                                remarkPlugins: [
                                                                    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$remark$2d$gfm$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"]
                                                                ],
                                                                components: {
                                                                    p: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "mb-1",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2117,
                                                                            columnNumber: 44
                                                                        }, void 0);
                                                                    },
                                                                    strong: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                            className: "font-semibold",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2118,
                                                                            columnNumber: 49
                                                                        }, void 0);
                                                                    },
                                                                    em: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                                            className: "italic",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2119,
                                                                            columnNumber: 45
                                                                        }, void 0);
                                                                    },
                                                                    code: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                                            className: "bg-primary/10 px-1 py-0.5 rounded text-xs font-mono",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2120,
                                                                            columnNumber: 47
                                                                        }, void 0);
                                                                    },
                                                                    ul: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                            className: "list-disc list-inside ml-2",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2121,
                                                                            columnNumber: 45
                                                                        }, void 0);
                                                                    },
                                                                    ol: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                                                            className: "list-decimal list-inside ml-2",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2122,
                                                                            columnNumber: 45
                                                                        }, void 0);
                                                                    },
                                                                    li: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                            className: "mb-1",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2123,
                                                                            columnNumber: 45
                                                                        }, void 0);
                                                                    }
                                                                },
                                                                children: "• This is a guided learning session with educational support\n• Take time to think through your clinical reasoning process\n• Ask questions systematically and build your knowledge\n• Receive real-time feedback and educational insights\n• Focus on understanding the underlying medical concepts"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                lineNumber: 2114,
                                                                columnNumber: 19
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2113,
                                                            columnNumber: 17
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 2097,
                                                    columnNumber: 15
                                                }, this),
                                                (showAllNurseReport || activeNurseReportSection === 'clinicalTips') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "bg-blue-50 dark:bg-blue-500/10 rounded-lg p-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>toggleSection('clinicalTips'),
                                                            className: "w-full flex items-center justify-between mb-2 hover:bg-blue-100 dark:hover:bg-blue-500/20 rounded-lg p-2 -m-2 transition-colors",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "font-semibold text-blue-900 dark:text-blue-200 flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"], {
                                                                            className: "h-4 w-4"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2145,
                                                                            columnNumber: 19
                                                                        }, this),
                                                                        "Clinical Tips"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2144,
                                                                    columnNumber: 19
                                                                }, this),
                                                                collapsedSections.clinicalTips ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                                    className: "h-4 w-4 text-blue-600 dark:text-blue-300"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2149,
                                                                    columnNumber: 21
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                                                    className: "h-4 w-4 text-blue-600 dark:text-blue-300"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2151,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2140,
                                                            columnNumber: 17
                                                        }, this),
                                                        !collapsedSections.clinicalTips && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm text-blue-700 dark:text-blue-300 leading-relaxed",
                                                            children: "Focus on gathering a comprehensive history. Ask about symptom onset, duration, severity, and any associated symptoms."
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2155,
                                                            columnNumber: 17
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 2139,
                                                    columnNumber: 15
                                                }, this),
                                                (showAllNurseReport || activeNurseReportSection === 'keyAreas') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "bg-green-50 dark:!bg-emerald-950/35 rounded-lg p-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>toggleSection('keyAreas'),
                                                            className: "w-full flex items-center justify-between mb-2 hover:bg-green-100 dark:hover:bg-emerald-500/20 rounded-lg p-2 -m-2 transition-colors",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "font-semibold text-green-900 dark:text-emerald-200 flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                                                            className: "h-4 w-4"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2170,
                                                                            columnNumber: 19
                                                                        }, this),
                                                                        "Key Areas to Explore"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2169,
                                                                    columnNumber: 19
                                                                }, this),
                                                                collapsedSections.keyAreas ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                                    className: "h-4 w-4 text-green-600 dark:text-emerald-300"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2174,
                                                                    columnNumber: 21
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                                                    className: "h-4 w-4 text-green-600 dark:text-emerald-300"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2176,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2165,
                                                            columnNumber: 17
                                                        }, this),
                                                        !collapsedSections.keyAreas && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                            className: "text-sm text-green-700 dark:text-emerald-300 space-y-1",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                    children: "• Symptom characteristics and timing"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2181,
                                                                    columnNumber: 19
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                    children: "• Associated symptoms and triggers"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2182,
                                                                    columnNumber: 19
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                    children: "• Medical history and medications"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2183,
                                                                    columnNumber: 19
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                    children: "• Social and family history"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2184,
                                                                    columnNumber: 19
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2180,
                                                            columnNumber: 17
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 2164,
                                                    columnNumber: 15
                                                }, this),
                                                (showAllNurseReport || activeNurseReportSection === 'redFlags') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "bg-red-50 dark:bg-red-500/10 rounded-lg p-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>toggleSection('redFlags'),
                                                            className: "w-full flex items-center justify-between mb-2 hover:bg-red-100 dark:hover:bg-red-500/20 rounded-lg p-2 -m-2 transition-colors",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "font-semibold text-red-900 dark:text-red-200 flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                                                            className: "h-4 w-4"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2198,
                                                                            columnNumber: 19
                                                                        }, this),
                                                                        "Red Flags to Watch For"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2197,
                                                                    columnNumber: 19
                                                                }, this),
                                                                collapsedSections.redFlags ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                                    className: "h-4 w-4 text-red-600 dark:text-red-300"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2202,
                                                                    columnNumber: 21
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                                                    className: "h-4 w-4 text-red-600 dark:text-red-300"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2204,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2193,
                                                            columnNumber: 17
                                                        }, this),
                                                        !collapsedSections.redFlags && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm text-red-700 dark:text-red-300 leading-relaxed",
                                                            children: "Be alert for symptoms that suggest serious conditions requiring immediate attention."
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2208,
                                                            columnNumber: 17
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 2192,
                                                    columnNumber: 15
                                                }, this),
                                                (showAllNurseReport || activeNurseReportSection === 'sessionProgress') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "bg-purple-50 dark:bg-purple-500/10 rounded-lg p-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>toggleSection('sessionProgress'),
                                                            className: "w-full flex items-center justify-between mb-2 hover:bg-purple-100 dark:hover:bg-purple-500/20 rounded-lg p-2 -m-2 transition-colors",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "font-semibold text-purple-900 dark:text-purple-200 flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                                                                            className: "h-4 w-4"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2223,
                                                                            columnNumber: 19
                                                                        }, this),
                                                                        "Session Progress"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2222,
                                                                    columnNumber: 19
                                                                }, this),
                                                                collapsedSections.sessionProgress ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                                    className: "h-4 w-4 text-purple-600 dark:text-purple-300"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2227,
                                                                    columnNumber: 21
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                                                    className: "h-4 w-4 text-purple-600 dark:text-purple-300"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2229,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2218,
                                                            columnNumber: 17
                                                        }, this),
                                                        !collapsedSections.sessionProgress && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "space-y-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex justify-between text-sm mb-1",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "text-purple-700 dark:text-purple-300",
                                                                                    children: "Conversation Quality"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                    lineNumber: 2236,
                                                                                    columnNumber: 23
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "text-purple-800 dark:text-purple-200 font-medium",
                                                                                    children: [
                                                                                        sessionProgressMetrics.conversationQuality,
                                                                                        "%"
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                    lineNumber: 2237,
                                                                                    columnNumber: 23
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2235,
                                                                            columnNumber: 21
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "w-full bg-purple-100 dark:bg-purple-500/15 rounded-full h-2",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "bg-purple-500 h-2 rounded-full transition-[width] duration-300 ease-out",
                                                                                style: {
                                                                                    width: "".concat(sessionProgressMetrics.conversationQuality, "%")
                                                                                }
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 2240,
                                                                                columnNumber: 23
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2239,
                                                                            columnNumber: 21
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2234,
                                                                    columnNumber: 19
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex justify-between text-sm",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-purple-700 dark:text-purple-300",
                                                                            children: "Questions Asked"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2247,
                                                                            columnNumber: 21
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-purple-800 dark:text-purple-200 font-medium",
                                                                            children: sessionProgressMetrics.questionsAsked
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2248,
                                                                            columnNumber: 21
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2246,
                                                                    columnNumber: 19
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex justify-between text-sm",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-purple-700 dark:text-purple-300",
                                                                            children: "Time Spent"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2251,
                                                                            columnNumber: 21
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-purple-800 dark:text-purple-200 font-medium",
                                                                            children: sessionProgressDurationLabel
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2252,
                                                                            columnNumber: 21
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2250,
                                                                    columnNumber: 19
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2233,
                                                            columnNumber: 17
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 2217,
                                                    columnNumber: 15
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                            lineNumber: 1640,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                        lineNumber: 1639,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                    lineNumber: 1638,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                            lineNumber: 1621,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                        lineNumber: 1617,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex h-full min-h-0 flex-1 flex-col bg-white dark:bg-slate-950/35",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border-b border-gray-200 bg-white px-6 py-4 dark:border-white/10 dark:!bg-slate-950/55",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center space-x-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-10 h-10 bg-primary rounded-lg flex items-center justify-center",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {
                                                        className: "h-5 w-5 text-white"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                        lineNumber: 2271,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 2270,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                            className: "text-lg font-semibold text-gray-900 dark:text-slate-100",
                                                            children: "AI Consultation"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2274,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm text-gray-600 dark:text-slate-400",
                                                            children: "Interactive doctor-patient simulation"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2275,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 2273,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                            lineNumber: 2269,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center space-x-3",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Tabs"], {
                                                value: activeTab,
                                                onValueChange: (val)=>setActiveTab(val),
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["TabsList"], {
                                                    className: "border border-gray-300 bg-gray-100 dark:border-white/10 dark:!bg-slate-950/90",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                                                            value: "conversation",
                                                            className: "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {
                                                                    className: "h-4 w-4 mr-2"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2283,
                                                                    columnNumber: 23
                                                                }, this),
                                                                "Conversation"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2282,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                                                            value: "soap",
                                                            className: "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                                    className: "h-4 w-4 mr-2"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2287,
                                                                    columnNumber: 23
                                                                }, this),
                                                                "SOAP Note"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2286,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 2281,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 2280,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                            lineNumber: 2279,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                    lineNumber: 2268,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                lineNumber: 2267,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1 flex flex-col overflow-hidden",
                                children: activeTab === "conversation" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$scroll$2d$area$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ScrollArea"], {
                                    className: "h-full",
                                    ref: scrollAreaRef,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "p-6 space-y-6",
                                        children: [
                                            session.conversation.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "py-32 text-center",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "mx-auto mb-8 flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-r from-primary-500 to-primary-700 shadow-2xl",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {
                                                            className: "h-16 w-16 text-white"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2304,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                        lineNumber: 2303,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "mb-4 text-2xl font-bold text-gray-800 dark:text-slate-100",
                                                        children: "Ready to Start Simulation"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                        lineNumber: 2306,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "mx-auto mb-8 max-w-md text-lg text-gray-600 dark:text-slate-300",
                                                        children: 'Click "Start Simulation" to begin the AI consultation and start your learning journey'
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                        lineNumber: 2307,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "mx-auto flex max-w-md items-center justify-center space-x-3 rounded-xl border border-primary-200 bg-gradient-to-r from-primary-50 to-primary-100/60 px-8 py-4 text-sm text-gray-700 dark:border-primary-500/35 dark:!bg-gradient-to-r dark:!from-slate-950 dark:!via-primary-900/38 dark:!to-slate-900 dark:text-slate-100",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                                                className: "h-6 w-6 text-primary-600 dark:text-primary-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                lineNumber: 2309,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "Learn from expert clinical interactions"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                lineNumber: 2310,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                        lineNumber: 2308,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 2302,
                                                columnNumber: 21
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-4 p-6",
                                                children: session.conversation.map((message, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex ".concat(message.role === "doctor" ? "justify-start" : "justify-end"),
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-start space-x-3 max-w-2xl ".concat(message.role === "doctor" ? "flex-row" : "flex-row-reverse"),
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ".concat(message.role === "doctor" ? "bg-primary" : "bg-primary/70 dark:bg-primary/60"),
                                                                            children: message.role === "doctor" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__["Stethoscope"], {
                                                                                className: "h-5 w-5 text-white"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 2325,
                                                                                columnNumber: 35
                                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                                                className: "h-5 w-5 text-white"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 2327,
                                                                                columnNumber: 35
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2319,
                                                                            columnNumber: 31
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "rounded-lg px-4 py-3 ".concat(message.role === "doctor" ? "bg-gray-100 text-gray-800 dark:!bg-slate-800/85 dark:text-slate-100" : "bg-primary text-primary-foreground"),
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                    className: "flex items-center mb-1",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                            className: "font-semibold text-sm capitalize",
                                                                                            children: message.role
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 2336,
                                                                                            columnNumber: 35
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                            className: "text-xs opacity-70 ml-2",
                                                                                            children: new Date(message.timestamp).toLocaleTimeString()
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                            lineNumber: 2337,
                                                                                            columnNumber: 35
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                    lineNumber: 2335,
                                                                                    columnNumber: 33
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                    className: "text-sm leading-relaxed prose prose-sm max-w-none",
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__["default"], {
                                                                                        remarkPlugins: [
                                                                                            __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$remark$2d$gfm$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"]
                                                                                        ],
                                                                                        components: {
                                                                                            p: (param)=>{
                                                                                                let { children } = param;
                                                                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                                    className: "mb-2 text-left last:mb-0",
                                                                                                    children: children
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                    lineNumber: 2345,
                                                                                                    columnNumber: 58
                                                                                                }, void 0);
                                                                                            },
                                                                                            h1: (param)=>{
                                                                                                let { children } = param;
                                                                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                                                                    className: "mb-2 text-left text-lg font-bold",
                                                                                                    children: children
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                    lineNumber: 2346,
                                                                                                    columnNumber: 59
                                                                                                }, void 0);
                                                                                            },
                                                                                            h2: (param)=>{
                                                                                                let { children } = param;
                                                                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                                                                    className: "mb-2 text-left text-base font-semibold",
                                                                                                    children: children
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                    lineNumber: 2347,
                                                                                                    columnNumber: 59
                                                                                                }, void 0);
                                                                                            },
                                                                                            h3: (param)=>{
                                                                                                let { children } = param;
                                                                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                                                    className: "mb-1 text-left text-sm font-semibold",
                                                                                                    children: children
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                    lineNumber: 2348,
                                                                                                    columnNumber: 59
                                                                                                }, void 0);
                                                                                            },
                                                                                            ul: (param)=>{
                                                                                                let { children } = param;
                                                                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                                                    className: "mb-2 list-inside list-disc space-y-1 text-left",
                                                                                                    children: children
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                    lineNumber: 2349,
                                                                                                    columnNumber: 59
                                                                                                }, void 0);
                                                                                            },
                                                                                            ol: (param)=>{
                                                                                                let { children } = param;
                                                                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                                                                                    className: "mb-2 list-inside list-decimal space-y-1 text-left",
                                                                                                    children: children
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                    lineNumber: 2350,
                                                                                                    columnNumber: 59
                                                                                                }, void 0);
                                                                                            },
                                                                                            li: (param)=>{
                                                                                                let { children } = param;
                                                                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                                    className: "text-left text-sm",
                                                                                                    children: children
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                    lineNumber: 2351,
                                                                                                    columnNumber: 59
                                                                                                }, void 0);
                                                                                            },
                                                                                            strong: (param)=>{
                                                                                                let { children } = param;
                                                                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                                    className: "font-semibold",
                                                                                                    children: children
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                    lineNumber: 2352,
                                                                                                    columnNumber: 63
                                                                                                }, void 0);
                                                                                            },
                                                                                            em: (param)=>{
                                                                                                let { children } = param;
                                                                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                                                                    className: "italic",
                                                                                                    children: children
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                    lineNumber: 2353,
                                                                                                    columnNumber: 59
                                                                                                }, void 0);
                                                                                            },
                                                                                            code: (param)=>{
                                                                                                let { children } = param;
                                                                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                                                                    className: "rounded bg-black/10 px-1 py-0.5 font-mono text-xs dark:bg-white/10",
                                                                                                    children: children
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                    lineNumber: 2354,
                                                                                                    columnNumber: 61
                                                                                                }, void 0);
                                                                                            },
                                                                                            blockquote: (param)=>{
                                                                                                let { children } = param;
                                                                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
                                                                                                    className: "border-l-2 border-current/30 pl-2 italic opacity-90",
                                                                                                    children: children
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                                    lineNumber: 2355,
                                                                                                    columnNumber: 67
                                                                                                }, void 0);
                                                                                            }
                                                                                        },
                                                                                        children: message.content
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 2342,
                                                                                        columnNumber: 33
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                    lineNumber: 2341,
                                                                                    columnNumber: 31
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2330,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2318,
                                                                    columnNumber: 29
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                lineNumber: 2317,
                                                                columnNumber: 25
                                                            }, this),
                                                            showConversationInsights && message.explanation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "ml-13 rounded-r-lg border-l-4 border-amber-500 bg-amber-50 p-4 dark:border-amber-400/70 dark:bg-slate-800/95 dark:shadow-inner dark:shadow-black/20",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "mb-2 flex items-center",
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lightbulb$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lightbulb$3e$__["Lightbulb"], {
                                                                                className: "mr-2 h-4 w-4 text-amber-600 dark:text-amber-300"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 2367,
                                                                                columnNumber: 33
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-sm font-semibold text-amber-900 dark:text-amber-200",
                                                                                children: "Learning Insight"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                lineNumber: 2368,
                                                                                columnNumber: 33
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 2366,
                                                                        columnNumber: 31
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "prose prose-sm max-w-none text-sm leading-relaxed text-amber-950 dark:prose-invert dark:text-slate-200",
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__["default"], {
                                                                            remarkPlugins: [
                                                                                __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$remark$2d$gfm$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"]
                                                                            ],
                                                                            components: {
                                                                                p: (param)=>{
                                                                                    let { children } = param;
                                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                        className: "mb-2 text-left last:mb-0 text-amber-950 dark:text-slate-200",
                                                                                        children: children
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 2374,
                                                                                        columnNumber: 58
                                                                                    }, void 0);
                                                                                },
                                                                                h1: (param)=>{
                                                                                    let { children } = param;
                                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                                                        className: "mb-2 text-left text-lg font-bold text-amber-950 dark:text-slate-100",
                                                                                        children: children
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 2375,
                                                                                        columnNumber: 59
                                                                                    }, void 0);
                                                                                },
                                                                                h2: (param)=>{
                                                                                    let { children } = param;
                                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                                                        className: "mb-2 text-left text-base font-semibold text-amber-950 dark:text-slate-100",
                                                                                        children: children
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 2376,
                                                                                        columnNumber: 59
                                                                                    }, void 0);
                                                                                },
                                                                                h3: (param)=>{
                                                                                    let { children } = param;
                                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                                        className: "mb-1 text-left text-sm font-semibold text-amber-950 dark:text-slate-100",
                                                                                        children: children
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 2377,
                                                                                        columnNumber: 59
                                                                                    }, void 0);
                                                                                },
                                                                                ul: (param)=>{
                                                                                    let { children } = param;
                                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                                        className: "mb-2 list-inside list-disc space-y-1 text-left text-amber-950 dark:text-slate-200",
                                                                                        children: children
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 2378,
                                                                                        columnNumber: 59
                                                                                    }, void 0);
                                                                                },
                                                                                ol: (param)=>{
                                                                                    let { children } = param;
                                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                                                                        className: "mb-2 list-inside list-decimal space-y-1 text-left text-amber-950 dark:text-slate-200",
                                                                                        children: children
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 2379,
                                                                                        columnNumber: 59
                                                                                    }, void 0);
                                                                                },
                                                                                li: (param)=>{
                                                                                    let { children } = param;
                                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                                        className: "text-left text-sm text-amber-950 dark:text-slate-200",
                                                                                        children: children
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 2380,
                                                                                        columnNumber: 59
                                                                                    }, void 0);
                                                                                },
                                                                                strong: (param)=>{
                                                                                    let { children } = param;
                                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                        className: "font-semibold text-amber-950 dark:text-white",
                                                                                        children: children
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 2381,
                                                                                        columnNumber: 63
                                                                                    }, void 0);
                                                                                },
                                                                                em: (param)=>{
                                                                                    let { children } = param;
                                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                                                        className: "italic text-amber-900 dark:text-slate-300",
                                                                                        children: children
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 2382,
                                                                                        columnNumber: 59
                                                                                    }, void 0);
                                                                                },
                                                                                code: (param)=>{
                                                                                    let { children } = param;
                                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                                                        className: "rounded bg-amber-200/60 px-1 py-0.5 font-mono text-xs text-amber-950 dark:bg-slate-700 dark:text-amber-100",
                                                                                        children: children
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 2383,
                                                                                        columnNumber: 61
                                                                                    }, void 0);
                                                                                },
                                                                                blockquote: (param)=>{
                                                                                    let { children } = param;
                                                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
                                                                                        className: "border-l-2 border-amber-400 pl-2 italic text-amber-900 dark:border-amber-500/50 dark:text-slate-300",
                                                                                        children: children
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                                        lineNumber: 2384,
                                                                                        columnNumber: 67
                                                                                    }, void 0);
                                                                                }
                                                                            },
                                                                            children: message.explanation
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2371,
                                                                            columnNumber: 33
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 2370,
                                                                        columnNumber: 31
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                lineNumber: 2365,
                                                                columnNumber: 29
                                                            }, this)
                                                        ]
                                                    }, index, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                        lineNumber: 2316,
                                                        columnNumber: 25
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 2314,
                                                columnNumber: 21
                                            }, this),
                                            isProcessing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-center py-12",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center space-x-4 rounded-full border border-primary-200 bg-gradient-to-r from-primary-50 to-primary-100/70 px-8 py-4 shadow-xl dark:border-primary-500/35 dark:!bg-gradient-to-r dark:!from-slate-950 dark:!via-primary-900/38 dark:!to-slate-900 dark:shadow-black/40",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "h-6 w-6 animate-spin rounded-full border-b-2 border-primary-500"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2399,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-sm font-semibold text-primary-700 dark:text-primary-200",
                                                            children: "Generating response..."
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2400,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 2398,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 2397,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                        lineNumber: 2300,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                    lineNumber: 2299,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-full overflow-y-auto p-6",
                                    children: [
                                        isSoapRefreshing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mb-6 flex justify-center",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center space-x-4 rounded-full border border-primary-200 bg-gradient-to-r from-primary-50 to-primary-100/70 px-8 py-4 shadow-xl dark:border-primary-500/35 dark:!bg-gradient-to-r dark:!from-slate-950 dark:!via-primary-900/38 dark:!to-slate-900 dark:shadow-black/40",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "h-6 w-6 animate-spin rounded-full border-b-2 border-primary-500"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                        lineNumber: 2411,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-sm font-semibold text-primary-700 dark:text-primary-200",
                                                        children: "Updating SOAP note to match your conversation…"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                        lineNumber: 2412,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 2410,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                            lineNumber: 2409,
                                            columnNumber: 19
                                        }, this),
                                        session.soapNote && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-6",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "rounded-2xl border border-green-200 bg-gradient-to-r from-green-50 to-emerald-50 p-6 shadow-lg dark:border-emerald-500/30 dark:!bg-gradient-to-r dark:!from-slate-950 dark:!via-emerald-950/45 dark:!to-slate-900",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center mb-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-700 rounded-xl flex items-center justify-center mr-4",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-white font-bold text-xl",
                                                                        children: "S"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 2423,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2422,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                    className: "text-lg font-bold text-green-800 dark:text-emerald-200",
                                                                    children: "Subjective"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2425,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2421,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "bg-white rounded-xl dark:!bg-slate-900/75 p-4 border border-green-100 mb-4 dark:border-emerald-500/20",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-gray-700 leading-relaxed text-sm dark:text-slate-200",
                                                                children: session.soapNote.subjective
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                lineNumber: 2428,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2427,
                                                            columnNumber: 23
                                                        }, this),
                                                        session.soapNote.subjectiveExplanation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "bg-gradient-to-r from-primary-50 to-primary-100/60 dark:!bg-gradient-to-r dark:!from-slate-950 dark:!via-primary-900/32 dark:!to-slate-900 rounded-xl p-4 border border-primary-200 dark:border-primary-500/30",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center mb-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                                                                            className: "h-4 w-4 text-primary-600 dark:text-primary-300 mr-2"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2433,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "font-semibold text-primary-700 dark:text-primary-100 text-sm",
                                                                            children: "Educational Note"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2434,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2432,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-primary-800 dark:text-primary-200 leading-relaxed text-sm",
                                                                    children: session.soapNote.subjectiveExplanation
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2436,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2431,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 2420,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "rounded-2xl border border-teal-200 bg-gradient-to-r from-teal-50 to-cyan-50 p-6 shadow-lg dark:border-teal-500/30 dark:!bg-gradient-to-r dark:!from-slate-950 dark:!via-teal-950/42 dark:!to-slate-900",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center mb-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "w-12 h-12 bg-gradient-to-r from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center mr-4",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-white font-bold text-xl",
                                                                        children: "O"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 2444,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2443,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                    className: "text-lg font-bold text-teal-800 dark:text-teal-200",
                                                                    children: "Objective"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2446,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2442,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "bg-white rounded-xl dark:!bg-slate-900/75 p-4 border border-teal-100 mb-4 dark:border-teal-500/20",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-gray-700 leading-relaxed text-sm dark:text-slate-200",
                                                                children: session.soapNote.objective
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                lineNumber: 2449,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2448,
                                                            columnNumber: 23
                                                        }, this),
                                                        session.soapNote.objectiveExplanation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "bg-gradient-to-r from-primary-50 to-primary-100/60 dark:!bg-gradient-to-r dark:!from-slate-950 dark:!via-primary-900/32 dark:!to-slate-900 rounded-xl p-4 border border-primary-200 dark:border-primary-500/30",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center mb-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                                                                            className: "h-4 w-4 text-primary-600 dark:text-primary-300 mr-2"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2454,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "font-semibold text-primary-700 dark:text-primary-100 text-sm",
                                                                            children: "Educational Note"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2455,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2453,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-primary-800 dark:text-primary-200 leading-relaxed text-sm",
                                                                    children: session.soapNote.objectiveExplanation
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2457,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2452,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 2441,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-green-50 p-6 shadow-lg dark:border-emerald-500/30 dark:!bg-gradient-to-r dark:!from-slate-950 dark:!via-emerald-950/45 dark:!to-slate-900",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center mb-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl flex items-center justify-center mr-4",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-white font-bold text-xl",
                                                                        children: "A"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 2465,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2464,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                    className: "text-lg font-bold text-emerald-800 dark:text-emerald-200",
                                                                    children: "Assessment"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2467,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2463,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "bg-white rounded-xl dark:!bg-slate-900/75 p-4 border border-emerald-100 mb-4 dark:border-emerald-500/20",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-gray-700 leading-relaxed text-sm dark:text-slate-200",
                                                                children: session.soapNote.assessment
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                lineNumber: 2470,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2469,
                                                            columnNumber: 23
                                                        }, this),
                                                        session.soapNote.assessmentExplanation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "bg-gradient-to-r from-primary-50 to-primary-100/60 dark:!bg-gradient-to-r dark:!from-slate-950 dark:!via-primary-900/32 dark:!to-slate-900 rounded-xl p-4 border border-primary-200 dark:border-primary-500/30",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center mb-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                                                                            className: "h-4 w-4 text-primary-600 dark:text-primary-300 mr-2"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2475,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "font-semibold text-primary-700 dark:text-primary-100 text-sm",
                                                                            children: "Educational Note"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2476,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2474,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-primary-800 dark:text-primary-200 leading-relaxed text-sm",
                                                                    children: session.soapNote.assessmentExplanation
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2478,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2473,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 2462,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "rounded-2xl border border-green-200 bg-gradient-to-r from-green-50 to-teal-50 p-6 shadow-lg dark:border-emerald-500/30 dark:!bg-gradient-to-r dark:!from-slate-950 dark:!via-emerald-950/40 dark:!to-slate-900",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center mb-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "w-12 h-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-xl flex items-center justify-center mr-4",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-white font-bold text-xl",
                                                                        children: "P"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                        lineNumber: 2486,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2485,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                    className: "text-lg font-bold text-green-800 dark:text-emerald-200",
                                                                    children: "Plan"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2488,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2484,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "bg-white rounded-xl dark:!bg-slate-900/75 p-4 border border-green-100 mb-4 dark:border-emerald-500/20",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-gray-700 leading-relaxed text-sm dark:text-slate-200",
                                                                children: session.soapNote.plan
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                lineNumber: 2491,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2490,
                                                            columnNumber: 23
                                                        }, this),
                                                        session.soapNote.planExplanation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "bg-gradient-to-r from-primary-50 to-primary-100/60 dark:!bg-gradient-to-r dark:!from-slate-950 dark:!via-primary-900/32 dark:!to-slate-900 rounded-xl p-4 border border-primary-200 dark:border-primary-500/30",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center mb-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                                                                            className: "h-4 w-4 text-primary-600 dark:text-primary-300 mr-2"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2496,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "font-semibold text-primary-700 dark:text-primary-100 text-sm",
                                                                            children: "Educational Note"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2497,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2495,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-primary-800 dark:text-primary-200 leading-relaxed text-sm",
                                                                    children: session.soapNote.planExplanation
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2499,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2494,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 2483,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                            lineNumber: 2419,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                    lineNumber: 2407,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                lineNumber: 2297,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                        lineNumber: 2265,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                lineNumber: 1219,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed bottom-6 right-6 z-50",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                    onClick: ()=>setIsDoctorChatOpen(!isDoctorChatOpen),
                    className: "rounded-full shadow-lg bg-gradient-to-r from-primary-500 to-primary-700 hover:from-primary-600 hover:to-primary-800 text-white px-6 py-3 animate-bounce",
                    size: "lg",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"], {
                            className: "h-5 w-5 mr-2"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                            lineNumber: 2519,
                            columnNumber: 11
                        }, this),
                        isDoctorChatOpen ? "Hide Doctor" : "Ask Doctor",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "ml-2 animate-pulse",
                            children: "💬"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                            lineNumber: 2521,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                    lineNumber: 2514,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                lineNumber: 2513,
                columnNumber: 7
            }, this),
            isDoctorChatOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed w-80 bg-card rounded-lg shadow-xl border border-border z-50 transition-all duration-300 ".concat(isDoctorChatMinimized ? 'h-12' : 'h-96'),
                style: {
                    left: chatPosition.x || 'calc(100vw - 340px)',
                    top: chatPosition.y || 'calc(100vh - 400px)'
                },
                onMouseDown: handleChatMouseDown,
                onMouseMove: handleChatMouseMove,
                onMouseUp: handleChatMouseUp,
                onMouseLeave: handleChatMouseUp,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "chat-header p-3 border-b bg-secondary rounded-t-lg cursor-move",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"], {
                                            className: "h-4 w-4 text-primary-600 dark:text-primary-300"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                            lineNumber: 2544,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-xs font-semibold text-foreground",
                                            children: "Ask Doctor"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                            lineNumber: 2545,
                                            columnNumber: 17
                                        }, this),
                                        studentDoctorChat.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "h-2 w-2 animate-pulse rounded-full bg-primary-500"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                            lineNumber: 2547,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                    lineNumber: 2543,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "ghost",
                                            size: "sm",
                                            onClick: ()=>setIsDoctorChatMinimized(!isDoctorChatMinimized),
                                            className: "h-6 w-6 p-0 hover:bg-accent",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minimize$2d$2$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Minimize2$3e$__["Minimize2"], {
                                                className: "h-3 w-3"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 2557,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                            lineNumber: 2551,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "ghost",
                                            size: "sm",
                                            onClick: ()=>{
                                                setIsDoctorChatOpen(false);
                                                setIsDoctorChatMinimized(false);
                                            },
                                            className: "h-6 w-6 p-0 hover:bg-destructive/10",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                className: "h-3 w-3"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 2568,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                            lineNumber: 2559,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                    lineNumber: 2550,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                            lineNumber: 2542,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                        lineNumber: 2541,
                        columnNumber: 11
                    }, this),
                    !isDoctorChatMinimized && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-64 overflow-y-auto p-3 space-y-2",
                                children: [
                                    studentDoctorChat.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "py-8 text-center text-xs text-muted-foreground",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"], {
                                                className: "mx-auto mb-2 h-8 w-8 text-muted-foreground"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 2579,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: "Ask the doctor any questions about the case"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 2580,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-1 text-xs",
                                                children: "Get guidance on clinical reasoning"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 2581,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                        lineNumber: 2578,
                                        columnNumber: 19
                                    }, this),
                                    studentDoctorChat.map((msg, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-1",
                                            children: [
                                                msg.role === "student" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex justify-end",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "bg-gradient-to-r from-primary-500 to-primary-700 text-white rounded-lg p-2 max-w-xs text-xs shadow-sm",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            children: msg.content
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2590,
                                                            columnNumber: 27
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                        lineNumber: 2589,
                                                        columnNumber: 25
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 2588,
                                                    columnNumber: 23
                                                }, this),
                                                msg.role === "doctor" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "rounded-lg border border-border bg-secondary p-2 text-xs",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "mb-1 flex items-center gap-1",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"], {
                                                                    className: "h-3 w-3 text-primary-600 dark:text-primary-300"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2598,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-xs font-medium text-primary-700 dark:text-primary-200",
                                                                    children: "Doctor"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                    lineNumber: 2599,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2597,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "prose prose-xs max-w-none text-xs text-foreground",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__["default"], {
                                                                remarkPlugins: [
                                                                    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$remark$2d$gfm$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"]
                                                                ],
                                                                components: {
                                                                    p: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "mb-1 last:mb-0",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2605,
                                                                            columnNumber: 52
                                                                        }, void 0);
                                                                    },
                                                                    h1: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                                            className: "mb-1 text-sm font-bold",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2606,
                                                                            columnNumber: 53
                                                                        }, void 0);
                                                                    },
                                                                    h2: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                                            className: "mb-1 text-xs font-semibold",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2607,
                                                                            columnNumber: 53
                                                                        }, void 0);
                                                                    },
                                                                    h3: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                            className: "mb-1 text-xs font-semibold",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2608,
                                                                            columnNumber: 53
                                                                        }, void 0);
                                                                    },
                                                                    ul: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                                            className: "mb-1 list-inside list-disc space-y-0.5",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2609,
                                                                            columnNumber: 53
                                                                        }, void 0);
                                                                    },
                                                                    ol: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                                                            className: "mb-1 list-inside list-decimal space-y-0.5",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2610,
                                                                            columnNumber: 53
                                                                        }, void 0);
                                                                    },
                                                                    li: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                                            className: "text-xs",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2611,
                                                                            columnNumber: 53
                                                                        }, void 0);
                                                                    },
                                                                    strong: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                            className: "font-semibold",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2612,
                                                                            columnNumber: 57
                                                                        }, void 0);
                                                                    },
                                                                    em: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                                            className: "italic",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2613,
                                                                            columnNumber: 53
                                                                        }, void 0);
                                                                    },
                                                                    code: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                                            className: "rounded bg-muted px-1 py-0.5 font-mono text-xs text-foreground",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2614,
                                                                            columnNumber: 55
                                                                        }, void 0);
                                                                    },
                                                                    blockquote: (param)=>{
                                                                        let { children } = param;
                                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
                                                                            className: "border-l-2 border-border pl-1 italic",
                                                                            children: children
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                            lineNumber: 2615,
                                                                            columnNumber: 61
                                                                        }, void 0);
                                                                    }
                                                                },
                                                                children: msg.content
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                lineNumber: 2602,
                                                                columnNumber: 27
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                            lineNumber: 2601,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                    lineNumber: 2596,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, idx, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                            lineNumber: 2586,
                                            columnNumber: 19
                                        }, this)),
                                    isDoctorResponding && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-lg border border-border bg-secondary p-2 text-xs",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mb-1 flex items-center gap-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"], {
                                                        className: "h-3 w-3 text-primary-600 dark:text-primary-300"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                        lineNumber: 2629,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs font-medium text-primary-700 dark:text-primary-200",
                                                        children: "Doctor"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                        lineNumber: 2630,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "ml-2 flex gap-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "h-1 w-1 animate-bounce rounded-full bg-primary-500"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                lineNumber: 2632,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "h-1 w-1 animate-bounce rounded-full bg-primary-400",
                                                                style: {
                                                                    animationDelay: "0.1s"
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                lineNumber: 2633,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "h-1 w-1 animate-bounce rounded-full bg-primary-400",
                                                                style: {
                                                                    animationDelay: "0.2s"
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                                lineNumber: 2634,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                        lineNumber: 2631,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 2628,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-muted-foreground",
                                                children: "Doctor is thinking..."
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 2637,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                        lineNumber: 2627,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                lineNumber: 2576,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-3 border-t bg-secondary rounded-b-lg",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$input$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Input"], {
                                            className: "flex-1 text-xs border-border focus:border-primary",
                                            value: studentQuestion,
                                            onChange: (e)=>setStudentQuestion(e.target.value),
                                            placeholder: "Ask the doctor...",
                                            disabled: isDoctorResponding,
                                            onKeyDown: (e)=>{
                                                if (e.key === "Enter" && !isDoctorResponding) handleStudentToDoctorQuestion();
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                            lineNumber: 2645,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                            onClick: handleStudentToDoctorQuestion,
                                            disabled: isDoctorResponding || !studentQuestion.trim(),
                                            size: "sm",
                                            className: "bg-gradient-to-r from-primary-500 to-primary-700 hover:from-primary-600 hover:to-primary-800 text-white",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"], {
                                                className: "h-3 w-3"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                                lineNumber: 2661,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                            lineNumber: 2655,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                    lineNumber: 2644,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                                lineNumber: 2643,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
                lineNumber: 2527,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/fyp/learning-interface.tsx",
        lineNumber: 1073,
        columnNumber: 5
    }, this);
}
_s(LearningInterface, "2p5A6z3AIzQSPlG8lnw8AweQFU8=");
_c = LearningInterface;
var _c;
__turbopack_context__.k.register(_c, "LearningInterface");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=frontent-next_src_app_components_medprep-ai_fyp_learning-interface_tsx_68771bae._.js.map