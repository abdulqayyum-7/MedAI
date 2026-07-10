(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "EnhancedLearningInterface",
    ()=>EnhancedLearningInterface
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react-markdown/lib/index.js [client] (ecmascript) <export Markdown as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/badge.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/tabs.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useTheme$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/hooks/useTheme.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/data-models.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$medical$2d$report$2d$modal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/shadow/medical-report-modal.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$report$2d$type$2d$selection$2d$modal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/shadow/report-type-selection-modal.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$report$2d$management$2d$modal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/shadow/report-management-modal.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$smart$2d$report$2d$popup$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/shadow/smart-report-popup.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$animated$2d$report$2d$cards$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/shadow/animated-report-cards.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$services$2f$report$2d$detection$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/services/report-detection.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$services$2f$parallel$2d$report$2d$generation$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/services/parallel-report-generation.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$services$2f$duplicate$2d$test$2d$prevention$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/services/duplicate-test-prevention.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadowModeStore.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$services$2f$conversation$2d$termination$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/services/conversation-termination.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$safe$2d$client$2d$fetch$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/api/safe-client-fetch.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-medprep-db-sync.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/format-clinical-text.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$clinical$2d$markdown$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$clinical$2d$test$2d$report$2d$view$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$test$2d$report$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-test-report.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$consultation$2d$end$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-consultation-end.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$services$2f$soap$2d$plan$2d$parser$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/services/soap-plan-parser.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/arrow-left.js [client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/chevron-left.js [client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/play.js [client] (ecmascript) <export default as Play>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/pause.js [client] (ecmascript) <export default as Pause>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/message-circle.js [client] (ecmascript) <export default as MessageCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/file-text.js [client] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/user.js [client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/stethoscope.js [client] (ecmascript) <export default as Stethoscope>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/clock.js [client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [client] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-alert.js [client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [client] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pill$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pill$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/pill.js [client] (ecmascript) <export default as Pill>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flask$2d$conical$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FlaskConical$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/flask-conical.js [client] (ecmascript) <export default as FlaskConical>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/book-open.js [client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/brain.js [client] (ecmascript) <export default as Brain>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/graduation-cap.js [client] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/activity.js [client] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/target.js [client] (ecmascript) <export default as Target>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/chevron-right.js [client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/refresh-cw.js [client] (ecmascript) <export default as RefreshCw>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/send.js [client] (ecmascript) <export default as Send>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/x.js [client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$play$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PlayCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-play.js [client] (ecmascript) <export default as PlayCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/shield.js [client] (ecmascript) <export default as Shield>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/loader-circle.js [client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/clipboard-list.js [client] (ecmascript) <export default as ClipboardList>");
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
function EnhancedLearningInterface(param) {
    let { session, onSessionUpdate, medicalCase: propMedicalCase, isFullHeight = true, onEndCase, onFinalizeShadowCase, onShowReplay } = param;
    var _session_conversation, _session_conversation1, _session_conversation2, _session_conversation_, _session_conversation3, _session_conversation4, _medicalCase_patientProfile, _medicalCase_patientProfile1, _medicalCase_patientProfile2, _medicalCase_patientProfile3, _medicalCase_symptoms, _session_patientProfile, _session_patientProfile1, _session_patientProfile2, _medicalCase_symptoms1;
    _s();
    const { config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useTheme$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useTheme"])();
    /** Latest `session` for async/closed-over callbacks so merges never drop `conversationId`. */ const sessionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(session);
    sessionRef.current = session;
    /** Keep JSON POST bodies under Next's default body limit; huge fullReport strings cause "Failed to fetch". */ const REPORT_SUMMARY_MAX = 4000;
    const REPORT_BODY_MAX = 12000;
    // Helper: normalize reports for prompts
    const mapReportsForPrompt = (reports)=>{
        return (reports || []).map((r)=>{
            const rawFull = r.fullReport || r.reportContent || r.summary || "";
            const summary = String(r.summary || "").slice(0, REPORT_SUMMARY_MAX);
            return {
                type: r.type,
                summary,
                fullReport: String(rawFull).slice(0, REPORT_BODY_MAX)
            };
        });
    };
    const getStructuredTestReport = (report)=>{
        var _report_structured;
        return (_report_structured = report.structured) !== null && _report_structured !== void 0 ? _report_structured : null;
    };
    /** Trim conversation copies sent to /api/learning/* to avoid oversized bodies. */ const sanitizeConversationForApi = function(msgs) {
        let maxMessages = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 32, maxContentLen = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 4000;
        return msgs.slice(-maxMessages).map((m)=>({
                ...m,
                content: String(m.content || "").slice(0, maxContentLen),
                ...m.explanation !== undefined ? {
                    explanation: String(m.explanation || "").slice(0, 1500)
                } : {}
            }));
    };
    // Helper: robust source of reports for follow-up
    const getReportsForPrompt = ()=>{
        var _getInitialSessionData;
        const available = getAllReports() || [];
        if (available.length > 0) return available;
        const initial = ("TURBOPACK compile-time truthy", 1) ? (_getInitialSessionData = getInitialSessionData()) === null || _getInitialSessionData === void 0 ? void 0 : _getInitialSessionData.reports : "TURBOPACK unreachable";
        return initial && initial.length > 0 ? initial : [];
    };
    // Helper: merged conversation for prompts (initial + current in follow-up)
    const getConversationForPrompt = ()=>{
        const currentConv = (session === null || session === void 0 ? void 0 : session.conversation) || [];
        if (getCurrentSessionPhase() === 'follow-up') {
            var _this;
            const initialConv = ((_this = getInitialSessionData === null || getInitialSessionData === void 0 ? void 0 : getInitialSessionData()) === null || _this === void 0 ? void 0 : _this.conversation) || [];
            const merged = [
                ...initialConv,
                ...currentConv
            ];
            console.log("📊 [CONVERSATION MERGE] Initial: ".concat(initialConv.length, ", Current: ").concat(currentConv.length, ", Merged: ").concat(merged.length));
            return merged;
        }
        return currentConv;
    };
    // Utility function to handle dark mode classes consistently
    const getDarkModeClasses = (lightClass, darkClass)=>{
        return "".concat(lightClass, " dark:").concat(darkClass);
    };
    // Hydration state to prevent SSR/client mismatch
    const [isHydrated, setIsHydrated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isPlaying, setIsPlaying] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isPaused, setIsPaused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isProcessing, setIsProcessing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [hasLoadedSession, setHasLoadedSession] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showPatientDetails, setShowPatientDetails] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const scrollAreaRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const thoughtsScrollRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // AI Supervisor state
    const [aiSupervisorEnabled, setAiSupervisorEnabled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [supervisorInterventions, setSupervisorInterventions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        "EnhancedLearningInterface.useState": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["clampSupervisorInterventions"])(session.supervisorInterventions)
    }["EnhancedLearningInterface.useState"]);
    const findInterventionForMessage = (interventions, message, speaker)=>{
        const role = speaker === "student" ? "student" : speaker === "patient" ? "patient" : "doctor";
        return interventions.find((int)=>int.messageId && message.id && int.messageId === message.id || int.question === message.content && int.role === role);
    };
    const recordSupervisorIntervention = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "EnhancedLearningInterface.useCallback[recordSupervisorIntervention]": (input)=>{
            const intervention = {
                id: "intervention-".concat(Date.now()),
                timestamp: new Date().toISOString(),
                role: input.role,
                question: input.question,
                ...input.messageId ? {
                    messageId: input.messageId
                } : {},
                reason: input.reason || "Supervisor flag",
                content: input.content
            };
            const base = sessionRef.current;
            const next = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["mergeShadowSupervisorInterventions"])(base.supervisorInterventions, intervention);
            setSupervisorInterventions(next);
            onSessionUpdate({
                ...base,
                supervisorInterventions: next,
                updatedAt: new Date().toISOString()
            });
            return intervention;
        }
    }["EnhancedLearningInterface.useCallback[recordSupervisorIntervention]"], [
        onSessionUpdate
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            if (!session.conversationId) return;
            const stored = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["clampSupervisorInterventions"])(session.supervisorInterventions);
            if (!stored.length) return;
            setSupervisorInterventions({
                "EnhancedLearningInterface.useEffect": (prev)=>{
                    const merged = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["unionSupervisorInterventions"])(prev, stored);
                    if (merged.length === prev.length && merged.every({
                        "EnhancedLearningInterface.useEffect": (item, i)=>{
                            var _prev_i;
                            return item.id === ((_prev_i = prev[i]) === null || _prev_i === void 0 ? void 0 : _prev_i.id);
                        }
                    }["EnhancedLearningInterface.useEffect"])) {
                        return prev;
                    }
                    return merged;
                }
            }["EnhancedLearningInterface.useEffect"]);
        }
    }["EnhancedLearningInterface.useEffect"], [
        session.conversationId,
        session.supervisorInterventions
    ]);
    // Nurse Report state
    const [nurseReportData, setNurseReportData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isLoadingNurseReport, setIsLoadingNurseReport] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Patient Information Modal state
    const [showPatientInfoModal, setShowPatientInfoModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Medical Report state
    const [showMedicalReportModal, setShowMedicalReportModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showReportTypeSelection, setShowReportTypeSelection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showReportManagement, setShowReportManagement] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [medicalReport, setMedicalReport] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isGeneratingReport, setIsGeneratingReport] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [conversationPaused, setConversationPaused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedReportType, setSelectedReportType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    // Intelligent Report Generation state
    const [showSmartReportPopup, setShowSmartReportPopup] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [detectedTests, setDetectedTests] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [currentDoctorThought, setCurrentDoctorThought] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [isGeneratingMultipleReports, setIsGeneratingMultipleReports] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [generationProgress, setGenerationProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        completed: 0,
        total: 0,
        current: "",
        percentage: 0
    });
    const [showGeneratedReports, setShowGeneratedReports] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Track report states during live conversation - now using shadow mode store
    // const [liveReportStates, setLiveReportStates] = useState<Array<{
    //   id: string;
    //   timestamp: string;
    //   reports: any[];
    //   doctorThoughtId: string;
    //   conversationIndex: number;
    // }>>([]);
    // Shadow mode store for reports and replay
    const shadowStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeStore"])();
    const { getAllReports, addReportToCache, addReportState, startReplayMode, exitReplayMode, addReplayState, isReplayMode, replayStates, currentReplayStep, nextReplayState, prevReplayState, getCurrentReplayState, getCurrentStateReports } = shadowStore;
    // Session phase management (from store - use fallback defaults)
    // Helper function to always get current session phase from store (not stale)
    const getCurrentSessionPhase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "EnhancedLearningInterface.useCallback[getCurrentSessionPhase]": ()=>{
            const currentPhase = shadowStore.getSessionPhase ? shadowStore.getSessionPhase() : shadowStore.sessionPhase || 'initial';
            return currentPhase;
        }
    }["EnhancedLearningInterface.useCallback[getCurrentSessionPhase]"], [
        shadowStore
    ]);
    const sessionPhase = getCurrentSessionPhase();
    const moveToFollowUp = shadowStore.moveToFollowUp;
    const getInitialSessionData = shadowStore.getInitialSessionData || (()=>shadowStore.initialSessionData || null);
    const getFollowUpSessionData = shadowStore.getFollowUpSessionData || (()=>shadowStore.followUpSessionData || null);
    // Debug: Monitor state changes (reduced logging)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            if (showSmartReportPopup) {
                console.log("🔍 [STATE DEBUG] Smart popup opened");
            }
        }
    }["EnhancedLearningInterface.useEffect"], [
        showSmartReportPopup
    ]);
    // Generate replay states from conversation history
    // Helper function to get current active mode
    const getCurrentMode = ()=>{
        if (studentQuestionMode) return 'student';
        return 'normal';
    };
    const generateReplayStatesFromConversation = async ()=>{
        try {
            // Clear existing replay states and start fresh
            const { replayStates, ...rest } = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeStore"].getState();
            __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeStore"].setState({
                ...rest,
                isReplayMode: true,
                replayMode: true,
                currentReplayStep: 0,
                replayStates: []
            });
            const conversation = session.conversation || [];
            const allReports = getAllReports();
            const currentMode = getCurrentMode();
            const replaySession = sessionRef.current;
            const fallbackThoughts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatSessionDoctorThoughts"])(replaySession.doctorThoughts);
            var _replaySession_differentialDiagnosis;
            const fallbackDiagnosis = (_replaySession_differentialDiagnosis = replaySession.differentialDiagnosis) !== null && _replaySession_differentialDiagnosis !== void 0 ? _replaySession_differentialDiagnosis : [];
            const turnMap = replaySession.shadowTurnsByDoctorIndex;
            console.log("🔍 [REPLAY DEBUG] Starting replay generation with", conversation.length, "messages and", allReports.length, "reports");
            console.log("🔍 [REPLAY DEBUG] Current mode:", currentMode);
            console.log("🔍 [REPLAY DEBUG] All reports:", allReports.map((r)=>({
                    type: r.type,
                    timestamp: r.timestamp
                })));
            let stateNumber = 1;
            // Process conversation messages in order
            for(let i = 0; i < conversation.length; i++){
                const message = conversation[i];
                if (message.role === 'doctor') {
                    var _thoughts_, _doctorTurnState_doctorQuestion;
                    const doctorIdx = conversation.slice(0, i + 1).filter((m)=>m.role === "doctor").length - 1;
                    const currentQuestionIndex = Math.max(0, doctorIdx);
                    const { thoughts } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["buildShadowTurnSnapshotUpToIndex"])(conversation, i, turnMap, fallbackThoughts, fallbackDiagnosis);
                    const diagnosis = getReplayDiagnosisAtMessageIndex(conversation, i, turnMap, fallbackThoughts, fallbackDiagnosis);
                    const doctorThoughtText = ((_thoughts_ = thoughts[thoughts.length - 1]) === null || _thoughts_ === void 0 ? void 0 : _thoughts_.thought) || "Clinical reasoning completed";
                    // Find intervention for this doctor question if any
                    const intervention = findInterventionForMessage(supervisorInterventions, message, message.role === "student" ? "student" : message.role === "patient" ? "patient" : "doctor");
                    // State: Doctor Question + Thought + Differential Diagnosis (all together)
                    const doctorTurnState = {
                        id: "state-".concat(stateNumber, "-").concat(Date.now()),
                        stateNumber,
                        timestamp: message.timestamp || new Date().toISOString(),
                        type: 'doctor-turn',
                        mode: currentMode,
                        doctorQuestion: message.content,
                        doctorThought: doctorThoughtText,
                        doctorDifferentialDiagnosis: diagnosis,
                        intervention: intervention || undefined,
                        reports: [],
                        canGoBack: stateNumber > 1,
                        canGoForward: true
                    };
                    addReplayState(doctorTurnState, {
                        advanceStep: false
                    });
                    console.log("🔍 [REPLAY DEBUG] Added doctor turn state ".concat(stateNumber, ":"), (_doctorTurnState_doctorQuestion = doctorTurnState.doctorQuestion) === null || _doctorTurnState_doctorQuestion === void 0 ? void 0 : _doctorTurnState_doctorQuestion.substring(0, 50));
                    stateNumber++;
                    // Group reports by questionIndex - get all reports generated for this specific doctor question
                    const reportsForThisQuestion = allReports.filter((report)=>report.questionIndex === currentQuestionIndex);
                    if (reportsForThisQuestion.length > 0) {
                        const reportReplayState = {
                            id: "state-".concat(stateNumber, "-").concat(Date.now()),
                            stateNumber,
                            timestamp: new Date().toISOString(),
                            type: 'reports-generated',
                            mode: currentMode,
                            reports: reportsForThisQuestion,
                            canGoBack: stateNumber > 1,
                            canGoForward: true
                        };
                        addReplayState(reportReplayState, {
                            advanceStep: false
                        });
                        console.log("🔍 [REPLAY DEBUG] Added report state ".concat(stateNumber, " for question ").concat(currentQuestionIndex, ":"), reportsForThisQuestion.length, "reports", reportsForThisQuestion.map((r)=>r.type));
                        stateNumber++;
                    }
                } else if (message.role === 'patient') {
                    var _patientTurnState_patientResponse;
                    const postDiagnosis = getReplayDiagnosisAtMessageIndex(conversation, i, turnMap, fallbackThoughts, fallbackDiagnosis);
                    // State: Patient Response + Post-Response Differential Diagnosis (all together)
                    const patientTurnState = {
                        id: "state-".concat(stateNumber, "-").concat(Date.now()),
                        stateNumber,
                        timestamp: message.timestamp || new Date().toISOString(),
                        type: 'patient-turn',
                        mode: currentMode,
                        patientResponse: message.content,
                        postResponseDifferentialDiagnosis: postDiagnosis,
                        reports: [],
                        canGoBack: stateNumber > 1,
                        canGoForward: true
                    };
                    addReplayState(patientTurnState, {
                        advanceStep: false
                    });
                    console.log("🔍 [REPLAY DEBUG] Added patient turn state ".concat(stateNumber, ":"), (_patientTurnState_patientResponse = patientTurnState.patientResponse) === null || _patientTurnState_patientResponse === void 0 ? void 0 : _patientTurnState_patientResponse.substring(0, 50));
                    stateNumber++;
                // No reports after patient responses - they're distributed after doctor questions
                }
            }
            // Add SOAP Note state if available
            if (soapNote) {
                const soapState = {
                    id: "state-".concat(stateNumber, "-").concat(Date.now()),
                    stateNumber,
                    timestamp: new Date().toISOString(),
                    type: 'soap-note',
                    mode: currentMode,
                    soapNote: soapNote,
                    reports: [],
                    canGoBack: stateNumber > 1,
                    canGoForward: true
                };
                addReplayState(soapState, {
                    advanceStep: false
                });
                console.log("🔍 [REPLAY DEBUG] Added SOAP note state ".concat(stateNumber));
                stateNumber++;
            }
            // Add Prescription state if available
            if (prescription) {
                const prescriptionState = {
                    id: "state-".concat(stateNumber, "-").concat(Date.now()),
                    stateNumber,
                    timestamp: new Date().toISOString(),
                    type: 'prescription',
                    mode: currentMode,
                    prescription: prescription,
                    reports: [],
                    canGoBack: stateNumber > 1,
                    canGoForward: true
                };
                addReplayState(prescriptionState, {
                    advanceStep: false
                });
                console.log("🔍 [REPLAY DEBUG] Added prescription state ".concat(stateNumber));
                stateNumber++;
            }
            // Add individual report states for final reports
            if (finalReports && finalReports.length > 0) {
                for (const report of finalReports){
                    const reportState = {
                        id: "state-".concat(stateNumber, "-").concat(Date.now()),
                        stateNumber,
                        timestamp: report.timestamp || new Date().toISOString(),
                        type: 'report',
                        mode: currentMode,
                        reportType: report.type,
                        reportContent: report.fullReport || report.summary,
                        reports: [
                            report
                        ],
                        canGoBack: stateNumber > 1,
                        canGoForward: true
                    };
                    addReplayState(reportState, {
                        advanceStep: false
                    });
                    console.log("🔍 [REPLAY DEBUG] Added final report state ".concat(stateNumber, ": ").concat(report.type));
                    stateNumber++;
                }
            }
            console.log("🔍 [REPLAY DEBUG] Generated ".concat(stateNumber - 1, " total states (including SOAP, Prescription, and Final Reports)"));
            // Debug: Check the actual replay states array
            const finalReplayStates = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeStore"].getState().replayStates;
            console.log("🔍 [REPLAY DEBUG] Final replay states count:", finalReplayStates.length);
            console.log("🔍 [REPLAY DEBUG] Final replay states:", finalReplayStates.map((state, index)=>{
                var _state_reports, _state_reports1;
                return {
                    index: index + 1,
                    type: state.type,
                    hasReports: ((_state_reports = state.reports) === null || _state_reports === void 0 ? void 0 : _state_reports.length) > 0,
                    reportCount: ((_state_reports1 = state.reports) === null || _state_reports1 === void 0 ? void 0 : _state_reports1.length) || 0
                };
            }));
            // Additional debug: Verify the store state
            const storeState = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeStore"].getState();
            console.log("🔍 [REPLAY DEBUG] Store state after generation:", {
                isReplayMode: storeState.isReplayMode,
                replayMode: storeState.replayMode,
                currentReplayStep: storeState.currentReplayStep,
                replayStatesLength: storeState.replayStates.length
            });
            // Update the last state to not have canGoForward
            if (finalReplayStates.length > 0) {
                const lastState = finalReplayStates[finalReplayStates.length - 1];
                lastState.canGoForward = false;
            }
            // Start replay mode at step 0 (states were appended without advancing step)
            startReplayMode(getCurrentMode());
            onShowReplay === null || onShowReplay === void 0 ? void 0 : onShowReplay();
            if ("TURBOPACK compile-time truthy", 1) {
                window.dispatchEvent(new CustomEvent("showReplayMode"));
            }
        } catch (error) {
            console.error("Error generating replay states:", error);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            console.log("🔍 [STATE DEBUG] detectedTests changed:", detectedTests.length, detectedTests);
        }
    }["EnhancedLearningInterface.useEffect"], [
        detectedTests
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            console.log("🔍 [STATE DEBUG] currentDoctorThought changed:", (currentDoctorThought === null || currentDoctorThought === void 0 ? void 0 : currentDoctorThought.substring(0, 50)) + "...");
        }
    }["EnhancedLearningInterface.useEffect"], [
        currentDoctorThought
    ]);
    // Focus management for accessibility
    const mainContentRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [announcement, setAnnouncement] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("");
    // Ensure hydration is complete before rendering theme-dependent content
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            setIsHydrated(true);
        }
    }["EnhancedLearningInterface.useEffect"], []);
    const isDarkMode = isHydrated && config.theme === "dark";
    // Fetch nurse report data
    const fetchNurseReport = async ()=>{
        if (!propMedicalCase || nurseReportData) return;
        setIsLoadingNurseReport(true);
        try {
            const response = await fetch('/api/learning/nurse-report', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    medicalCase: propMedicalCase,
                    mode: 'learning'
                })
            });
            if (response.ok) {
                const data = await response.json();
                setNurseReportData(data);
            } else {
                console.error('Failed to fetch nurse report:', await response.text());
            }
        } catch (error) {
            console.error('Error fetching nurse report:', error);
        } finally{
            setIsLoadingNurseReport(false);
        }
    };
    // Generate medical report - go directly to report type selection
    const generateMedicalReport = async ()=>{
        if (!session || !propMedicalCase) return;
        // Pause conversation for report generation (but don't interrupt current speech)
        setConversationPaused(true);
        console.log("Conversation paused for report generation - blocking new API calls");
        // Show report type selection directly
        setShowReportTypeSelection(true);
    };
    // Handle generating new report from report management modal
    const handleGenerateNewReport = async (reportType)=>{
        setSelectedReportType(reportType);
        setShowReportManagement(false);
        setShowReportTypeSelection(true);
    };
    // Handle report type selection
    const handleReportTypeSelected = async (reportType)=>{
        setSelectedReportType(reportType);
        setShowReportTypeSelection(false);
        setIsGeneratingReport(true);
        setConversationPaused(true);
        try {
            var _propMedicalCase_patientProfile, _propMedicalCase_patientProfile1, _propMedicalCase_patientProfile2, _propMedicalCase_patientProfile3;
            const response = await fetch("/api/learning/generate-report", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    requestedReports: [
                        reportType
                    ],
                    currentCase: {
                        chiefComplaint: propMedicalCase.chiefComplaint || 'Not specified',
                        symptoms: propMedicalCase.symptoms || [],
                        disease: propMedicalCase.disease || 'Unknown'
                    },
                    patientInfo: {
                        name: ((_propMedicalCase_patientProfile = propMedicalCase.patientProfile) === null || _propMedicalCase_patientProfile === void 0 ? void 0 : _propMedicalCase_patientProfile.name) || (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : (_propMedicalCase_patientProfile1 = propMedicalCase.patientProfile) === null || _propMedicalCase_patientProfile1 === void 0 ? void 0 : _propMedicalCase_patientProfile1.name) || 'Patient',
                        age: ((_propMedicalCase_patientProfile2 = propMedicalCase.patientProfile) === null || _propMedicalCase_patientProfile2 === void 0 ? void 0 : _propMedicalCase_patientProfile2.age) || (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : propMedicalCase.age) || 45,
                        gender: ((_propMedicalCase_patientProfile3 = propMedicalCase.patientProfile) === null || _propMedicalCase_patientProfile3 === void 0 ? void 0 : _propMedicalCase_patientProfile3.gender) || (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : propMedicalCase.gender) || 'Unknown'
                    }
                })
            });
            if (!response.ok) {
                throw new Error("Failed to generate medical report");
            }
            const data = await response.json();
            if (data.success && data.reports && data.reports.length > 0) {
                const r = data.reports[0];
                var _r_type;
                const structured = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$test$2d$report$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["structuredFromApiPayload"])(r, String((_r_type = r.type) !== null && _r_type !== void 0 ? _r_type : reportType));
                const currentQuestionIndex = Math.floor(session.conversation.length / 2);
                const reportWithMetadata = {
                    type: structured.type,
                    summary: structured.summary,
                    fullReport: structured.fullReportMarkdown,
                    reportContent: structured.fullReportMarkdown,
                    findings: structured.findings,
                    impression: structured.impression,
                    recommendations: structured.recommendations,
                    structured,
                    reportCategory: structured.category,
                    questionIndex: currentQuestionIndex,
                    conversationLength: session.conversation.length,
                    timestamp: new Date().toISOString()
                };
                addReportToCache(reportWithMetadata);
                console.log("📋 [SHADOW STORE] Added single report to cache:", reportWithMetadata.type, "for question index:", currentQuestionIndex);
                const header = structured.header;
                var _header_sex;
                setMedicalReport({
                    report_type: structured.type,
                    patient_name: header.patientName,
                    age: header.age,
                    gender: (_header_sex = header.sex) !== null && _header_sex !== void 0 ? _header_sex : header.gender,
                    findings: structured.findings,
                    impression: structured.impression,
                    recommendations: structured.recommendations,
                    generated_at: reportWithMetadata.timestamp,
                    raw_content: structured.fullReportMarkdown,
                    structured
                });
                setShowMedicalReportModal(true);
            } else {
                throw new Error(data.error || "Failed to generate report");
            }
        } catch (error) {
            console.error("Error generating medical report:", error);
            // Reset pause state on error
            setConversationPaused(false);
        } finally{
            setIsGeneratingReport(false);
        }
    };
    // Resume conversation after report
    const resumeConversation = async ()=>{
        // Reports are now managed by shadow mode store - no need for localStorage
        console.log("Resuming conversation - reports are managed by shadow mode store");
        setConversationPaused(false);
        setShowMedicalReportModal(false);
        setMedicalReport(null);
        setSelectedReportType('');
        console.log("Conversation resumed - continuing from where we left off");
    // The useEffect will handle the actual continuation
    // No need to call continueConversation here to avoid double execution
    };
    const [isEvaluating, setIsEvaluating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Fetch nurse report on component mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            if (propMedicalCase && !nurseReportData) {
                fetchNurseReport();
            }
        }
    }["EnhancedLearningInterface.useEffect"], [
        propMedicalCase
    ]);
    // Student Question Toggle state
    const [studentQuestionMode, setStudentQuestionMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [studentQuestionInput, setStudentQuestionInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("");
    // Ask Doctor Popup state
    const [showAskDoctorPopup, setShowAskDoctorPopup] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [askDoctorQuestion, setAskDoctorQuestion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [askDoctorResponse, setAskDoctorResponse] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("");
    // Doctor question explanations state
    const [questionExplanations, setQuestionExplanations] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(new Map());
    const [loadingExplanations, setLoadingExplanations] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [conversationMode, setConversationMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("manual");
    // Record and playback state
    const [conversationHistory, setConversationHistory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [currentPlaybackIndex, setCurrentPlaybackIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [isPlaybackMode, setIsPlaybackMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [playbackSpeed, setPlaybackSpeed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [isAutoPlaying, setIsAutoPlaying] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [playbackInterval, setPlaybackInterval] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Use refs for immediate, synchronous state management
    const conversationStatesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const [conversationStates, setConversationStates] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [currentStateIndex, setCurrentStateIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(-1);
    const currentStateIndexRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(-1);
    const isNavigatingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    /** Blocks auto next-question once termination / conclusion has started. */ const conversationEndingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const isDiagnosisReadyRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    /** Bumped when consultation is ending so stale in-flight turn APIs are ignored. */ const conversationTurnEpochRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const terminationCheckPromiseRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const isConsultationEnding = ()=>{
        if (getCurrentSessionPhase() === "follow-up") {
            return conversationEndingRef.current || sessionRef.current.isComplete === true;
        }
        return conversationEndingRef.current || isDiagnosisReadyRef.current || sessionRef.current.isComplete || sessionRef.current.diagnosisReady === true;
    };
    const captureTurnEpoch = ()=>conversationTurnEpochRef.current;
    const isTurnEpochStale = (epoch)=>epoch !== conversationTurnEpochRef.current;
    const markConversationEnding = ()=>{
        if (conversationEndingRef.current) return;
        conversationEndingRef.current = true;
        conversationTurnEpochRef.current += 1;
        if (autoContinueTimeoutRef.current) {
            clearTimeout(autoContinueTimeoutRef.current);
            autoContinueTimeoutRef.current = null;
        }
        clearStreaming();
        stopSpeaking();
        setIsProcessing(false);
    };
    /** Live TTS only at the latest step — not while stepping through Back/Next history. */ const shouldAllowSpeech = ()=>{
        if (isNavigatingRef.current) return false;
        const states = conversationStatesRef.current;
        if (states.length > 0 && currentStateIndexRef.current < states.length - 1) {
            return false;
        }
        return true;
    };
    const manualStatesRebuiltForRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [simulationEverStarted, setSimulationEverStarted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        "EnhancedLearningInterface.useState": ()=>{
            var _session_conversation;
            var _session_conversation_length, _session_lastSyncedMessageCount;
            return ((_session_conversation_length = (_session_conversation = session.conversation) === null || _session_conversation === void 0 ? void 0 : _session_conversation.length) !== null && _session_conversation_length !== void 0 ? _session_conversation_length : 0) > 0 || Boolean(session.conversationId && ((_session_lastSyncedMessageCount = session.lastSyncedMessageCount) !== null && _session_lastSyncedMessageCount !== void 0 ? _session_lastSyncedMessageCount : 0) > 0);
        }
    }["EnhancedLearningInterface.useState"]);
    // Refs to track latest values for state saving
    const latestDifferentialDiagnosisRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    /** Per message-index DD snapshots for accurate replay (live session). */ const ddSnapshotByMessageIndexRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])({});
    const doctorThoughtsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const getReplayDiagnosisAtMessageIndex = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "EnhancedLearningInterface.useCallback[getReplayDiagnosisAtMessageIndex]": function(conv, endIdx, turnMap) {
            let fallbackThoughts = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : [], fallbackDiagnosis = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : [];
            const snaps = ddSnapshotByMessageIndexRef.current;
            for(let j = endIdx; j >= 0; j--){
                var _snap_;
                const snap = snaps[j];
                if ((snap === null || snap === void 0 ? void 0 : snap.length) && ((_snap_ = snap[0]) === null || _snap_ === void 0 ? void 0 : _snap_.category) !== "loading") {
                    return snap.map({
                        "EnhancedLearningInterface.useCallback[getReplayDiagnosisAtMessageIndex]": (d)=>({
                                ...d
                            })
                    }["EnhancedLearningInterface.useCallback[getReplayDiagnosisAtMessageIndex]"]);
                }
            }
            const states = conversationStatesRef.current;
            const msgAt = conv[endIdx];
            if (msgAt) {
                for(let s = states.length - 1; s >= 0; s--){
                    var _st_diagnosis;
                    const st = states[s];
                    const last = st.messages[st.messages.length - 1];
                    var _last_content, _msgAt_content;
                    if (last && last.role === msgAt.role && String((_last_content = last.content) !== null && _last_content !== void 0 ? _last_content : "").trim() === String((_msgAt_content = msgAt.content) !== null && _msgAt_content !== void 0 ? _msgAt_content : "").trim() && ((_st_diagnosis = st.diagnosis) === null || _st_diagnosis === void 0 ? void 0 : _st_diagnosis.length)) {
                        return st.diagnosis.map({
                            "EnhancedLearningInterface.useCallback[getReplayDiagnosisAtMessageIndex]": (d)=>({
                                    ...d
                                })
                        }["EnhancedLearningInterface.useCallback[getReplayDiagnosisAtMessageIndex]"]);
                    }
                }
            }
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["buildShadowTurnSnapshotUpToIndex"])(conv, endIdx, turnMap, fallbackThoughts, fallbackDiagnosis).diagnosis;
        }
    }["EnhancedLearningInterface.useCallback[getReplayDiagnosisAtMessageIndex]"], []);
    const recordDdSnapshotForConversation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "EnhancedLearningInterface.useCallback[recordDdSnapshotForConversation]": (conv, dd)=>{
            var _dd_, _conv_, _thoughts_doctorTurnIdx, _thoughts_;
            if (!dd.length || ((_dd_ = dd[0]) === null || _dd_ === void 0 ? void 0 : _dd_.category) === "loading") return;
            const idx = Math.max(0, conv.length - 1);
            ddSnapshotByMessageIndexRef.current = {
                ...ddSnapshotByMessageIndexRef.current,
                [idx]: dd.map({
                    "EnhancedLearningInterface.useCallback[recordDdSnapshotForConversation]": (d)=>({
                            ...d
                        })
                }["EnhancedLearningInterface.useCallback[recordDdSnapshotForConversation]"])
            };
            const doctorTurnIdx = conv.filter({
                "EnhancedLearningInterface.useCallback[recordDdSnapshotForConversation]": (m)=>m.role === "doctor"
            }["EnhancedLearningInterface.useCallback[recordDdSnapshotForConversation]"]).length - (((_conv_ = conv[conv.length - 1]) === null || _conv_ === void 0 ? void 0 : _conv_.role) === "doctor" ? 1 : 0);
            if (doctorTurnIdx < 0) return;
            const thoughts = doctorThoughtsRef.current;
            var _thoughts_doctorTurnIdx_thought;
            const thought = (_thoughts_doctorTurnIdx_thought = (_thoughts_doctorTurnIdx = thoughts[doctorTurnIdx]) === null || _thoughts_doctorTurnIdx === void 0 ? void 0 : _thoughts_doctorTurnIdx.thought) !== null && _thoughts_doctorTurnIdx_thought !== void 0 ? _thoughts_doctorTurnIdx_thought : (_thoughts_ = thoughts[thoughts.length - 1]) === null || _thoughts_ === void 0 ? void 0 : _thoughts_.thought;
            var _sessionRef_current_shadowTurnsByDoctorIndex;
            const map = {
                ...(_sessionRef_current_shadowTurnsByDoctorIndex = sessionRef.current.shadowTurnsByDoctorIndex) !== null && _sessionRef_current_shadowTurnsByDoctorIndex !== void 0 ? _sessionRef_current_shadowTurnsByDoctorIndex : {}
            };
            map[String(doctorTurnIdx)] = {
                ...map[String(doctorTurnIdx)],
                ...thought ? {
                    doctorThought: thought
                } : {},
                differentialDiagnosis: dd.map({
                    "EnhancedLearningInterface.useCallback[recordDdSnapshotForConversation]": (d)=>({
                            ...d
                        })
                }["EnhancedLearningInterface.useCallback[recordDdSnapshotForConversation]"])
            };
            onSessionUpdate({
                ...sessionRef.current,
                shadowTurnsByDoctorIndex: map,
                differentialDiagnosis: dd
            });
        }
    }["EnhancedLearningInterface.useCallback[recordDdSnapshotForConversation]"], [
        onSessionUpdate
    ]);
    // Keep refs in sync with state
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            conversationStatesRef.current = conversationStates;
            currentStateIndexRef.current = currentStateIndex;
        }
    }["EnhancedLearningInterface.useEffect"], [
        conversationStates,
        currentStateIndex
    ]);
    // Resume: Back/Next use in-memory `conversationStates` — rebuild from DB transcript once.
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            var _session_conversation;
            if (conversationMode !== "manual") return;
            const cid = session.conversationId;
            if (!cid) return;
            var _session_conversation_length;
            const convLen = (_session_conversation_length = (_session_conversation = session.conversation) === null || _session_conversation === void 0 ? void 0 : _session_conversation.length) !== null && _session_conversation_length !== void 0 ? _session_conversation_length : 0;
            if (convLen < 2) return;
            if (conversationStatesRef.current.length > 0) return;
            if (manualStatesRebuiltForRef.current === cid) return;
            const built = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["buildManualConversationStatesFromSession"])(sessionRef.current, {
                skipEmptyInitialState: true
            });
            if (built.length < 1) return;
            setSimulationEverStarted(true);
            conversationStatesRef.current = built;
            currentStateIndexRef.current = built.length - 1;
            setConversationStates(built);
            setCurrentStateIndex(built.length - 1);
            manualStatesRebuiltForRef.current = cid;
            const last = built[built.length - 1];
            applyConversationNavState(last);
            console.log("[RESUME] Rebuilt ".concat(built.length, " manual states (index ").concat(built.length - 1, ") for ").concat(cid));
        }
    }["EnhancedLearningInterface.useEffect"], [
        conversationMode,
        session.conversationId,
        (_session_conversation = session.conversation) === null || _session_conversation === void 0 ? void 0 : _session_conversation.length
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            var _session_conversation;
            var _session_conversation_length;
            if (((_session_conversation_length = (_session_conversation = session.conversation) === null || _session_conversation === void 0 ? void 0 : _session_conversation.length) !== null && _session_conversation_length !== void 0 ? _session_conversation_length : 0) > 0) {
                setSimulationEverStarted(true);
            }
        }
    }["EnhancedLearningInterface.useEffect"], [
        (_session_conversation1 = session.conversation) === null || _session_conversation1 === void 0 ? void 0 : _session_conversation1.length
    ]);
    // Historical thoughts and diagnosis for replay
    const [historicalThoughts, setHistoricalThoughts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(new Map());
    const [historicalDiagnosis, setHistoricalDiagnosis] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(new Map());
    // Helper function to find the current exchange
    const findCurrentExchange = (playbackIndex)=>{
        // Count complete doctor-patient exchanges up to the current index
        let exchangeCount = 0;
        for(let i = 0; i < playbackIndex; i++){
            if (i < conversationHistory.length - 1) {
                const currentMessage = conversationHistory[i];
                const nextMessage = conversationHistory[i + 1];
                if (currentMessage.role === "doctor" && nextMessage.role === "patient") {
                    exchangeCount++;
                }
            }
        }
        return exchangeCount;
    };
    // Helper function to find the next complete exchange
    const findNextExchange = (currentIndex)=>{
        // First, check if we're at a doctor question and the next message is a patient response
        if (currentIndex < conversationHistory.length - 1) {
            const currentMessage = conversationHistory[currentIndex];
            const nextMessage = conversationHistory[currentIndex + 1];
            if (currentMessage.role === "doctor" && nextMessage.role === "patient") {
                return currentIndex + 1; // Return the patient response
            }
        }
        // If not, look for the next complete exchange
        for(let i = currentIndex + 1; i < conversationHistory.length - 1; i++){
            const currentMessage = conversationHistory[i];
            const nextMessage = conversationHistory[i + 1];
            if (currentMessage.role === "doctor" && nextMessage.role === "patient") {
                return i + 1; // Return index of the patient response
            }
        }
        return conversationHistory.length - 1; // Return last message if no complete exchange found
    };
    // Helper function to find the previous complete exchange
    const findPreviousExchange = (currentIndex)=>{
        // First, check if we're at a patient response and the previous message is a doctor question
        if (currentIndex > 0) {
            const currentMessage = conversationHistory[currentIndex];
            const prevMessage = conversationHistory[currentIndex - 1];
            if (currentMessage.role === "patient" && prevMessage.role === "doctor") {
                return currentIndex - 1; // Return the doctor question
            }
        }
        // If not, look for the previous complete exchange
        for(let i = currentIndex - 1; i > 0; i--){
            const currentMessage = conversationHistory[i];
            const prevMessage = conversationHistory[i - 1];
            if (currentMessage.role === "patient" && prevMessage.role === "doctor") {
                return i - 1; // Return index of the doctor question
            }
        }
        return 0; // Return first message if no complete exchange found
    };
    // Handle student mode toggle
    const handleStudentModeToggle = ()=>{
        const newMode = !studentQuestionMode;
        setStudentQuestionMode(newMode);
        if (!newMode && !session.isComplete && !isDiagnosisReady) {
            setStudentQuestionInput("");
            setIsProcessing(false);
            setConversationStatus("idle");
            setTimeout(()=>{
                continueConversation();
            }, 200);
        }
    };
    // Playback control functions
    const startPlayback = async ()=>{
        if (session.conversation.length === 0) return;
        // Generate replay states and trigger full replay interface
        await generateReplayStatesFromConversation();
    };
    // Start replay for INITIAL session (review mode)
    const startInitialPlayback = async ()=>{
        const initialData = getInitialSessionData();
        if (!initialData || !initialData.conversation || initialData.conversation.length === 0) return;
        const currentMode = getCurrentMode();
        // Reset replay and seed states from the initial session data
        const { replayStates: _old, ...rest } = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeStore"].getState();
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeStore"].setState({
            ...rest,
            isReplayMode: true,
            replayMode: true,
            currentReplayStep: 0,
            replayStates: [],
            currentReplayMode: currentMode
        });
        const conv = initialData.conversation;
        const fallbackThoughts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatSessionDoctorThoughts"])(initialData.doctorThoughts);
        var _initialData_differentialDiagnosis;
        const fallbackDiagnosis = (_initialData_differentialDiagnosis = initialData.differentialDiagnosis) !== null && _initialData_differentialDiagnosis !== void 0 ? _initialData_differentialDiagnosis : [];
        let stateNumber = 1;
        for(let i = 0; i < conv.length; i++){
            const m = conv[i];
            if (m.role === "doctor") {
                var _thoughts_;
                const { thoughts } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["buildShadowTurnSnapshotUpToIndex"])(conv, i, undefined, fallbackThoughts, fallbackDiagnosis);
                const diagnosis = getReplayDiagnosisAtMessageIndex(conv, i, undefined, fallbackThoughts, fallbackDiagnosis);
                const intervention = findInterventionForMessage(supervisorInterventions, m, "doctor");
                addReplayState({
                    id: "state-".concat(stateNumber, "-").concat(Date.now()),
                    stateNumber,
                    timestamp: m.timestamp || new Date().toISOString(),
                    type: "doctor-turn",
                    mode: currentMode,
                    doctorQuestion: m.content,
                    doctorThought: ((_thoughts_ = thoughts[thoughts.length - 1]) === null || _thoughts_ === void 0 ? void 0 : _thoughts_.thought) || "",
                    doctorDifferentialDiagnosis: diagnosis,
                    intervention: intervention || undefined,
                    reports: [],
                    canGoBack: stateNumber > 1,
                    canGoForward: true
                }, {
                    advanceStep: false
                });
                stateNumber++;
            } else if (m.role === "patient") {
                const postDiagnosis = getReplayDiagnosisAtMessageIndex(conv, i, undefined, fallbackThoughts, fallbackDiagnosis);
                addReplayState({
                    id: "state-".concat(stateNumber, "-").concat(Date.now()),
                    stateNumber,
                    timestamp: m.timestamp || new Date().toISOString(),
                    type: "patient-turn",
                    mode: currentMode,
                    patientResponse: m.content,
                    postResponseDifferentialDiagnosis: postDiagnosis,
                    reports: [],
                    canGoBack: stateNumber > 1,
                    canGoForward: true
                }, {
                    advanceStep: false
                });
                stateNumber++;
            }
        }
        // Mark last as no-forward
        const finalReplayStates = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeStore"].getState().replayStates;
        if (finalReplayStates.length > 0) {
            finalReplayStates[finalReplayStates.length - 1].canGoForward = false;
        }
        // trigger UI
        startReplayMode(getCurrentMode());
        onShowReplay === null || onShowReplay === void 0 ? void 0 : onShowReplay();
        if ("TURBOPACK compile-time truthy", 1) {
            window.dispatchEvent(new CustomEvent("showReplayMode"));
        }
    };
    const stopPlayback = ()=>{
        setIsPlaybackMode(false);
        setIsAutoPlaying(false);
        if (playbackInterval) {
            clearInterval(playbackInterval);
            setPlaybackInterval(null);
        }
    };
    const goToNext = ()=>{
        if (currentPlaybackIndex < conversationHistory.length - 1) {
            const nextIndex = findNextExchange(currentPlaybackIndex);
            setCurrentPlaybackIndex(nextIndex);
            setAnnouncement("Moved to conversation ".concat(nextIndex + 1, " of ").concat(conversationHistory.length));
        }
    };
    const goToPrevious = ()=>{
        if (currentPlaybackIndex > 0) {
            const prevIndex = findPreviousExchange(currentPlaybackIndex);
            setCurrentPlaybackIndex(prevIndex);
            setAnnouncement("Moved to conversation ".concat(prevIndex + 1, " of ").concat(conversationHistory.length));
        }
    };
    const toggleAutoPlay = ()=>{
        if (isAutoPlaying) {
            setIsAutoPlaying(false);
            if (playbackInterval) {
                clearInterval(playbackInterval);
                setPlaybackInterval(null);
            }
        } else {
            setIsAutoPlaying(true);
            const interval = setInterval(()=>{
                setCurrentPlaybackIndex((prev)=>{
                    if (prev >= conversationHistory.length - 1) {
                        setIsAutoPlaying(false);
                        clearInterval(interval);
                        return prev;
                    }
                    return prev + 1;
                });
            }, 2000 / playbackSpeed);
            setPlaybackInterval(interval);
        }
    };
    // Handle ask doctor popup
    const handleAskDoctorPopup = ()=>{
        setShowAskDoctorPopup(true);
        setAskDoctorQuestion("");
        setAskDoctorResponse("");
    };
    // Fetch explanation for a doctor question
    const fetchQuestionExplanation = async (questionId, question)=>{
        if (questionExplanations.has(questionId) || loadingExplanations.has(questionId)) {
            return;
        }
        setLoadingExplanations((prev)=>new Set(prev).add(questionId));
        try {
            const context = {
                caseId: session.caseId,
                disease: session.disease,
                symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
                patientProfile: session.patientProfile,
                conversationHistory: session.conversation
            };
            const response = await fetch("/api/learning/doctor-question-explanation", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    question,
                    context,
                    conversation: getConversationForPrompt()
                })
            });
            if (response.ok) {
                const { explanation } = await response.json();
                setQuestionExplanations((prev)=>new Map(prev).set(questionId, explanation));
            }
        } catch (error) {
            console.error("Error fetching question explanation:", error);
        } finally{
            setLoadingExplanations((prev)=>{
                const newSet = new Set(prev);
                newSet.delete(questionId);
                return newSet;
            });
        }
    };
    const handleAskDoctorSubmit = async ()=>{
        if (!askDoctorQuestion.trim() || isProcessing) return;
        setIsProcessing(true);
        try {
            var _medicalCase_symptoms, _session_patientProfile, _session_patientProfile1, _session_patientProfile2;
            const context = {
                caseId: session.caseId,
                specialty: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.specialty) || "General Medicine",
                difficulty: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.difficulty) || "Intermediate",
                chiefComplaint: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.chiefComplaint) || (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_symptoms = medicalCase.symptoms) === null || _medicalCase_symptoms === void 0 ? void 0 : _medicalCase_symptoms[0]) || "Not specified",
                patientAge: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.age) || ((_session_patientProfile = session.patientProfile) === null || _session_patientProfile === void 0 ? void 0 : _session_patientProfile.age) || "Not specified",
                patientGender: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.gender) || ((_session_patientProfile1 = session.patientProfile) === null || _session_patientProfile1 === void 0 ? void 0 : _session_patientProfile1.gender) || "Not specified",
                patientOccupation: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.occupation) || ((_session_patientProfile2 = session.patientProfile) === null || _session_patientProfile2 === void 0 ? void 0 : _session_patientProfile2.occupation) || "Not specified",
                symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
                medicalHistory: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.history) || [],
                vitalSigns: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.vitalSigns) || null,
                physicalExam: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.physicalExam) || null,
                labResults: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.labs) || null,
                disease: session.disease,
                patientProfile: session.patientProfile,
                conversationHistory: session.conversation.map((msg)=>({
                        role: msg.role,
                        content: msg.content,
                        timestamp: msg.timestamp
                    }))
            };
            const response = await fetch("/api/learning/ask-doctor", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    question: askDoctorQuestion,
                    context,
                    conversation: getConversationForPrompt()
                })
            });
            if (!response.ok) {
                throw new Error("Failed to get doctor response");
            }
            const { response: doctorResponse } = await response.json();
            setAskDoctorResponse(doctorResponse);
        } catch (error) {
            console.error("Error asking doctor:", error);
            setAskDoctorResponse("Sorry, I couldn't process your question. Please try again.");
        } finally{
            setIsProcessing(false);
        }
    };
    const handleCloseAskDoctorPopup = ()=>{
        setShowAskDoctorPopup(false);
        setAskDoctorQuestion("");
        setAskDoctorResponse("");
    };
    // Helper function to pause conversation
    const pauseConversation = ()=>{
        setConversationStatus("idle");
        setIsProcessing(false);
    };
    const handleConversationModeToggle = ()=>{
        const newMode = conversationMode === "auto" ? "manual" : "auto";
        setConversationMode(newMode);
        // If switching to auto mode and the last message is from a patient, continue the conversation
        if (newMode === "auto" && session.conversation.length > 0) {
            const lastMessage = session.conversation[session.conversation.length - 1];
            if (lastMessage.role === "patient" && !isProcessing && !session.isComplete) {
                setTimeout(()=>{
                    continueWithNextDoctorQuestion(session.conversation);
                }, 100);
            }
        }
        // If switching to manual mode, ensure conversation is paused
        if (newMode === "manual") {
            setIsProcessing(false);
            setConversationStatus("idle");
            // Cancel any pending auto timeout
            if (autoContinueTimeoutRef.current) {
                clearTimeout(autoContinueTimeoutRef.current);
                autoContinueTimeoutRef.current = null;
            }
        }
    };
    const handleContinueConversation = ()=>{
        var _session_conversation_;
        console.log('🔘 [CONTINUE BUTTON] Clicked');
        console.log('📊 [CONTINUE BUTTON] Current state:', {
            conversationLength: session.conversation.length,
            isComplete: session.isComplete,
            lastMessageRole: (_session_conversation_ = session.conversation[session.conversation.length - 1]) === null || _session_conversation_ === void 0 ? void 0 : _session_conversation_.role,
            conversationMode,
            sessionPhase,
            isProcessing
        });
        // Block continuation while viewing initial session (read-only)
        if (activeSessionView === 'initial') {
            console.log('⏸️ [CONTINUE BUTTON] Blocked - viewing initial session (read-only)');
            return;
        }
        if (session.conversation.length === 0) {
            console.log('⚠️ [CONTINUE BUTTON] No conversation - returning');
            return;
        }
        if (studentQuestionMode) {
            console.log('⚠️ [CONTINUE BUTTON] Student question mode active - returning');
            return;
        }
        if (isConsultationEnding()) {
            console.log('⏸️ [CONTINUE BUTTON] Consultation ending — no further turns');
            return;
        }
        if (conversationMode === "manual" && restoreLatestConversationState()) {
            return;
        }
        // Reset navigation flag
        isNavigatingRef.current = false;
        const lastMessage = sessionRef.current.conversation[sessionRef.current.conversation.length - 1];
        if (lastMessage.role === "doctor" && ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$consultation$2d$end$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["isDoctorClosingStatement"])(lastMessage.content) || sessionRef.current.diagnosisReady)) {
            if (getCurrentSessionPhase() === "follow-up") {
                console.log("✅ [CONTINUE BUTTON] Follow-up: doctor closing — use Complete Consultation, not initial Conclude");
                return;
            }
            console.log("✅ [CONTINUE BUTTON] Doctor closed the interview — showing Conclude Consultation");
            activateDiagnosisReadyUi();
            return;
        }
        // In manual mode, if the last message is from a patient, generate next doctor question
        if (conversationMode === "manual" && lastMessage.role === "patient") {
            console.log("✅ [CONTINUE BUTTON] Manual mode: termination check takes priority over in-flight APIs");
            if (autoContinueTimeoutRef.current) {
                clearTimeout(autoContinueTimeoutRef.current);
                autoContinueTimeoutRef.current = null;
            }
            void proceedAfterPatientTurn(sessionRef.current.conversation, {
                forceNextDoctor: true
            });
            return;
        }
        console.log("✅ [CONTINUE BUTTON] Calling continueConversation()");
        continueConversation();
    };
    // NEW CLEAN STATE MANAGEMENT - NO DELAYS, NO RACE CONDITIONS
    const addConversationState = (messages, thoughts, diagnosis)=>{
        if (isNavigatingRef.current) {
            console.log('🚫 Skip save - navigating');
            return;
        }
        const newState = {
            messages: [
                ...messages
            ],
            thoughts: [
                ...thoughts
            ],
            diagnosis: [
                ...diagnosis
            ],
            timestamp: new Date().toISOString()
        };
        // Get current states from ref for accuracy
        const currentStates = conversationStatesRef.current;
        const currentIdx = currentStateIndexRef.current;
        // Remove future states if we're in the middle and adding new content
        const newStates = currentIdx < currentStates.length - 1 ? [
            ...currentStates.slice(0, currentIdx + 1),
            newState
        ] : [
            ...currentStates,
            newState
        ];
        const newIndex = newStates.length - 1;
        // Update refs immediately (synchronous)
        conversationStatesRef.current = newStates;
        currentStateIndexRef.current = newIndex;
        // Update React state for UI
        setConversationStates(newStates);
        setCurrentStateIndex(newIndex);
        console.log("💾 State ".concat(newIndex + 1, "/").concat(newStates.length, " saved: ").concat(messages.length, " msgs, ").concat(thoughts.length, " thoughts, ").concat(diagnosis.length, " diag"));
    };
    const applyConversationNavState = (state)=>{
        const thoughts = [
            ...state.thoughts
        ];
        const diagnosis = [
            ...state.diagnosis
        ];
        setDoctorThoughts(thoughts);
        setDifferentialDiagnosis(diagnosis);
        latestDifferentialDiagnosisRef.current = diagnosis;
        const lastThought = thoughts[thoughts.length - 1];
        var _lastThought_thought;
        setCurrentThought((_lastThought_thought = lastThought === null || lastThought === void 0 ? void 0 : lastThought.thought) !== null && _lastThought_thought !== void 0 ? _lastThought_thought : "");
        lastSyncedThoughtsRef.current = JSON.stringify(thoughts);
        lastSyncedDiagnosisRef.current = JSON.stringify(diagnosis);
    };
    /** When browsing history with Back/Next, Continue restores the latest step instead of advancing from the past. */ const restoreLatestConversationState = ()=>{
        const states = conversationStatesRef.current;
        if (!states.length) return false;
        const latestIndex = states.length - 1;
        if (currentStateIndexRef.current >= latestIndex) return false;
        const state = states[latestIndex];
        currentStateIndexRef.current = latestIndex;
        setCurrentStateIndex(latestIndex);
        onSessionUpdate({
            ...sessionRef.current,
            conversation: [
                ...state.messages
            ]
        });
        applyConversationNavState(state);
        isNavigatingRef.current = false;
        console.log("[CONTINUE] Restored latest history step ".concat(latestIndex + 1, "/").concat(states.length));
        return true;
    };
    const handleBackState = ()=>{
        const minIndex = simulationEverStarted ? 1 : 0;
        if (currentStateIndexRef.current <= minIndex) return;
        stopSpeaking();
        isNavigatingRef.current = true;
        const newIndex = currentStateIndexRef.current - 1;
        const state = conversationStatesRef.current[newIndex];
        if (simulationEverStarted && state.messages.length === 0) {
            isNavigatingRef.current = false;
            return;
        }
        currentStateIndexRef.current = newIndex;
        setCurrentStateIndex(newIndex);
        onSessionUpdate({
            ...sessionRef.current,
            conversation: [
                ...state.messages
            ]
        });
        applyConversationNavState(state);
        console.log("⬅️ Back to state ".concat(newIndex + 1));
        setTimeout(()=>{
            isNavigatingRef.current = false;
        }, 500);
    };
    const handleNextState = ()=>{
        if (currentStateIndexRef.current >= conversationStatesRef.current.length - 1) return;
        stopSpeaking();
        isNavigatingRef.current = true;
        const newIndex = currentStateIndexRef.current + 1;
        const state = conversationStatesRef.current[newIndex];
        currentStateIndexRef.current = newIndex;
        setCurrentStateIndex(newIndex);
        onSessionUpdate({
            ...sessionRef.current,
            conversation: [
                ...state.messages
            ]
        });
        applyConversationNavState(state);
        console.log("➡️ Next to state ".concat(newIndex + 1));
        setTimeout(()=>{
            isNavigatingRef.current = false;
        }, 500);
    };
    // Enhanced API call wrapper with timing
    const makeAPICall = async (url, options, messageId, apiName)=>{
        const startTime = performance.now();
        try {
            const response = await fetch(url, options);
            const endTime = performance.now();
            const apiTime = Math.round(endTime - startTime);
            return {
                response,
                apiTime
            };
        } catch (error) {
            const endTime = performance.now();
            const apiTime = Math.round(endTime - startTime);
            console.error("📊 ".concat(apiName, " API Error after ").concat(apiTime, "ms:"), error);
            throw error;
        }
    };
    // Enhanced simulation states - using real conversation data
    const [messages, setMessages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    // Cleanup playback interval on unmount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            return ({
                "EnhancedLearningInterface.useEffect": ()=>{
                    if (playbackInterval) {
                        clearInterval(playbackInterval);
                    }
                }
            })["EnhancedLearningInterface.useEffect"];
        }
    }["EnhancedLearningInterface.useEffect"], [
        playbackInterval
    ]);
    const [isSpeaking, setIsSpeaking] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        doctor: false,
        patient: false
    });
    const [currentSpeaker, setCurrentSpeaker] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [speechSynthesis, setSpeechSynthesis] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const lastSpokenMessageRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const speechStartTimeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [streamingMessage, setStreamingMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const streamingTimeoutRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Enhanced speech and conversation states
    const [isAudioPaused, setIsAudioPaused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Keyboard navigation for accessibility
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            const handleKeyDown = {
                "EnhancedLearningInterface.useEffect.handleKeyDown": (event)=>{
                    if (isPlaybackMode) {
                        switch(event.key){
                            case 'ArrowLeft':
                                event.preventDefault();
                                if (currentPlaybackIndex > 0) {
                                    goToPrevious();
                                }
                                break;
                            case 'ArrowRight':
                                event.preventDefault();
                                if (currentPlaybackIndex < conversationHistory.length - 1) {
                                    goToNext();
                                }
                                break;
                            case ' ':
                                event.preventDefault();
                                toggleAutoPlay();
                                break;
                            case 'Escape':
                                event.preventDefault();
                                stopPlayback();
                                break;
                        }
                    }
                }
            }["EnhancedLearningInterface.useEffect.handleKeyDown"];
            window.addEventListener('keydown', handleKeyDown);
            return ({
                "EnhancedLearningInterface.useEffect": ()=>window.removeEventListener('keydown', handleKeyDown)
            })["EnhancedLearningInterface.useEffect"];
        }
    }["EnhancedLearningInterface.useEffect"], [
        isPlaybackMode,
        currentPlaybackIndex,
        conversationHistory.length
    ]);
    const [conversationStatus, setConversationStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("idle");
    const [isDiagnosisReady, setIsDiagnosisReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            isDiagnosisReadyRef.current = isDiagnosisReady;
        }
    }["EnhancedLearningInterface.useEffect"], [
        isDiagnosisReady
    ]);
    const [terminationDecision, setTerminationDecision] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showDiagnosisModal, setShowDiagnosisModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showConsultationCompleteModal, setShowConsultationCompleteModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showConsultationCompletedModal, setShowConsultationCompletedModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isFinalizingShadowCase, setIsFinalizingShadowCase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [sessionStartTime, setSessionStartTime] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(new Date());
    const [currentDuration, setCurrentDuration] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("0:00");
    // SOAP Note and Prescription states
    const [soapNote, setSoapNote] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [prescription, setPrescription] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    /** Stable copies for clinical docs modal (avoids blank UI on tab/layout remount). */ const soapNoteRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])("");
    const prescriptionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])("");
    const [finalReports, setFinalReports] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isGeneratingSOAP, setIsGeneratingSOAP] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isGeneratingPrescription, setIsGeneratingPrescription] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isGeneratingFinalReports, setIsGeneratingFinalReports] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showConcludeButton, setShowConcludeButton] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showSOAPModal, setShowSOAPModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showPrescriptionModal, setShowPrescriptionModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [currentReportIndex, setCurrentReportIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [extractedTestNames, setExtractedTestNames] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [viewingDocumentType, setViewingDocumentType] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [viewingReportIndex, setViewingReportIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [isViewingIndividualReport, setIsViewingIndividualReport] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [primaryDiagnosis, setPrimaryDiagnosis] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('');
    /** SOAP, Rx, prior dx, and initial snapshot for follow-up LLM routes. */ const getShadowFollowUpApiExtras = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "EnhancedLearningInterface.useCallback[getShadowFollowUpApiExtras]": ()=>{
            var _ref, _ref1;
            const initialData = (_ref1 = (_ref = ("TURBOPACK compile-time truthy", 1) ? getInitialSessionData() : "TURBOPACK unreachable") !== null && _ref !== void 0 ? _ref : session.shadowInitialSnapshot) !== null && _ref1 !== void 0 ? _ref1 : null;
            return {
                soapNote: soapNote || session.shadowSoapNote || "",
                prescription: prescription || session.shadowPrescription || "",
                previousDiagnosis: primaryDiagnosis || "",
                initialSessionSnapshot: initialData
            };
        }
    }["EnhancedLearningInterface.useCallback[getShadowFollowUpApiExtras]"], [
        soapNote,
        prescription,
        primaryDiagnosis,
        session.shadowSoapNote,
        session.shadowPrescription,
        session.shadowInitialSnapshot,
        getInitialSessionData
    ]);
    // Integrated session view toggle (initial vs current)
    const [activeSessionView, setActiveSessionView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])('current');
    const speechQueueRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const currentUtteranceRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const isPlayingSpeechRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const spokenMessagesRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(new Set());
    const autoContinueTimeoutRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [doctorThoughts, setDoctorThoughts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [currentThought, setCurrentThought] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [isGeneratingThought, setIsGeneratingThought] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [differentialDiagnosis, setDifferentialDiagnosis] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([
        {
            condition: "Primary Diagnosis",
            probability: 0,
            reason: "Most likely based on presenting symptoms and history",
            category: "primary"
        },
        {
            condition: "Secondary Consideration",
            probability: 0,
            reason: "Alternative diagnosis requiring further evaluation",
            category: "secondary"
        },
        {
            condition: "Rare Condition",
            probability: 0,
            reason: "Less common but important to consider",
            category: "rare"
        },
        {
            condition: "Rule Out",
            probability: 0,
            reason: "Important differential requiring exclusion",
            category: "rule-out"
        }
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            doctorThoughtsRef.current = doctorThoughts;
        }
    }["EnhancedLearningInterface.useEffect"], [
        doctorThoughts
    ]);
    // Debug differential diagnosis state changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            console.log("🔍 Differential Diagnosis State Changed:", {
                length: differentialDiagnosis === null || differentialDiagnosis === void 0 ? void 0 : differentialDiagnosis.length,
                data: differentialDiagnosis
            });
            // Also update the ref for state saving
            latestDifferentialDiagnosisRef.current = differentialDiagnosis;
        }
    }["EnhancedLearningInterface.useEffect"], [
        differentialDiagnosis
    ]);
    // Track if we're syncing to prevent loops
    const isSyncingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const hasInitializedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const wasInReplayModeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(isReplayMode);
    // Keep track of last synced values to prevent infinite loops
    const lastSyncedThoughtsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])('');
    const lastSyncedDiagnosisRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])('');
    const resetFollowUpConsultationUi = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "EnhancedLearningInterface.useCallback[resetFollowUpConsultationUi]": ()=>{
            conversationEndingRef.current = false;
            isDiagnosisReadyRef.current = false;
            setIsDiagnosisReady(false);
            setShowConcludeButton(false);
            setConversationStatus("idle");
            setTerminationDecision(null);
        }
    }["EnhancedLearningInterface.useCallback[resetFollowUpConsultationUi]"], []);
    const activateDiagnosisReadyUi = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "EnhancedLearningInterface.useCallback[activateDiagnosisReadyUi]": (opts)=>{
            if (getCurrentSessionPhase() === "follow-up") {
                return;
            }
            if (soapNote) return;
            conversationEndingRef.current = true;
            isDiagnosisReadyRef.current = true;
            setIsDiagnosisReady(true);
            setConversationStatus("diagnosis-ready");
            setShowConcludeButton(true);
            pauseConversation();
            if ((opts === null || opts === void 0 ? void 0 : opts.persistSession) !== false) {
                const cur = sessionRef.current;
                if (!cur.diagnosisReady) {
                    onSessionUpdate({
                        ...cur,
                        diagnosisReady: true,
                        isComplete: false
                    });
                }
            }
        }
    }["EnhancedLearningInterface.useCallback[activateDiagnosisReadyUi]"], [
        soapNote,
        onSessionUpdate,
        getCurrentSessionPhase
    ]);
    const restoreDiagnosisReadyUiFromSession = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "EnhancedLearningInterface.useCallback[restoreDiagnosisReadyUiFromSession]": (source)=>{
            var _source_shadowPhase;
            const phase = (_source_shadowPhase = source.shadowPhase) !== null && _source_shadowPhase !== void 0 ? _source_shadowPhase : getCurrentSessionPhase();
            var _source_conversation;
            const conv = (_source_conversation = source.conversation) !== null && _source_conversation !== void 0 ? _source_conversation : [];
            const last = conv[conv.length - 1];
            var _last_content;
            const closingDoctor = (last === null || last === void 0 ? void 0 : last.role) === "doctor" && (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$consultation$2d$end$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["isDoctorClosingStatement"])(String((_last_content = last.content) !== null && _last_content !== void 0 ? _last_content : ""));
            if (phase === "follow-up") {
                resetFollowUpConsultationUi();
                return;
            }
            if (!source.diagnosisReady && !closingDoctor) return;
            if (soapNote) return;
            activateDiagnosisReadyUi({
                persistSession: !source.diagnosisReady
            });
        }
    }["EnhancedLearningInterface.useCallback[restoreDiagnosisReadyUiFromSession]"], [
        soapNote,
        activateDiagnosisReadyUi,
        getCurrentSessionPhase,
        resetFollowUpConsultationUi
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            restoreDiagnosisReadyUiFromSession(session);
        }
    }["EnhancedLearningInterface.useEffect"], [
        session.diagnosisReady,
        session.conversationId,
        (_session_conversation2 = session.conversation) === null || _session_conversation2 === void 0 ? void 0 : _session_conversation2.length,
        (_session_conversation3 = session.conversation) === null || _session_conversation3 === void 0 ? void 0 : (_session_conversation_ = _session_conversation3[session.conversation.length - 1]) === null || _session_conversation_ === void 0 ? void 0 : _session_conversation_.content,
        restoreDiagnosisReadyUiFromSession
    ]);
    /** Show Conclude only on the latest history step when diagnosis-ready (initial session only). */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            if (sessionPhase === "follow-up") {
                setShowConcludeButton(false);
                return;
            }
            if (!isDiagnosisReady && !session.diagnosisReady) {
                return;
            }
            const states = conversationStatesRef.current;
            const atLatest = states.length === 0 || currentStateIndexRef.current >= states.length - 1;
            setShowConcludeButton(atLatest);
        }
    }["EnhancedLearningInterface.useEffect"], [
        sessionPhase,
        isDiagnosisReady,
        session.diagnosisReady,
        currentStateIndex
    ]);
    // Initialize doctor thoughts and differential diagnosis from session on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            if (!hasInitializedRef.current && session) {
                restoreDiagnosisReadyUiFromSession(session);
                // Restore doctor thoughts from session if available
                if (session.doctorThoughts && session.doctorThoughts.length > 0) {
                    console.log("🔄 [INIT] Loading doctor thoughts from session:", session.doctorThoughts.length);
                    const formattedThoughts = session.doctorThoughts.map({
                        "EnhancedLearningInterface.useEffect.formattedThoughts": (thought)=>({
                                time: thought.timestamp || thought.createdAt || new Date().toISOString(),
                                thought: thought.content || thought.thought || "",
                                apiTime: thought.apiTime
                            })
                    }["EnhancedLearningInterface.useEffect.formattedThoughts"]);
                    setDoctorThoughts(formattedThoughts);
                    // Update last synced ref to prevent immediate re-sync
                    lastSyncedThoughtsRef.current = JSON.stringify(formattedThoughts);
                }
                // Restore differential diagnosis from session if available
                if (session.differentialDiagnosis && session.differentialDiagnosis.length > 0) {
                    console.log("🔄 [INIT] Loading differential diagnosis from session:", session.differentialDiagnosis.length);
                    setDifferentialDiagnosis(session.differentialDiagnosis);
                    // Update last synced ref to prevent immediate re-sync
                    lastSyncedDiagnosisRef.current = JSON.stringify(session.differentialDiagnosis);
                }
                hasInitializedRef.current = true;
            }
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }
    }["EnhancedLearningInterface.useEffect"], []); // Only run once on mount
    // Restore follow-up phase from DB resume (shadowProgress metadata)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            var _shadowStore_getSessionPhase;
            if (!isHydrated) return;
            if (session.shadowPhase !== "follow-up" && sessionPhase !== "follow-up") return;
            resetFollowUpConsultationUi();
            var _session_shadowInitialSnapshot;
            const snap = (_session_shadowInitialSnapshot = session.shadowInitialSnapshot) !== null && _session_shadowInitialSnapshot !== void 0 ? _session_shadowInitialSnapshot : ("TURBOPACK compile-time truthy", 1) ? getInitialSessionData() : "TURBOPACK unreachable";
            var _shadowStore_getSessionPhase1;
            const storePhase = (_shadowStore_getSessionPhase1 = (_shadowStore_getSessionPhase = shadowStore.getSessionPhase) === null || _shadowStore_getSessionPhase === void 0 ? void 0 : _shadowStore_getSessionPhase.call(shadowStore)) !== null && _shadowStore_getSessionPhase1 !== void 0 ? _shadowStore_getSessionPhase1 : shadowStore.sessionPhase;
            if (snap && storePhase !== "follow-up" && typeof moveToFollowUp === "function") {
                moveToFollowUp(snap);
            }
        }
    }["EnhancedLearningInterface.useEffect"], [
        isHydrated,
        session.shadowPhase,
        session.shadowInitialSnapshot,
        session.conversationId,
        sessionPhase,
        getInitialSessionData,
        moveToFollowUp,
        resetFollowUpConsultationUi
    ]);
    /** After refresh, DB transcript may still include initial visit — keep follow-up thread only. */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            var _snap_conversation, _snap_conversation1;
            if (!isHydrated) return;
            if (session.shadowPhase !== "follow-up" && sessionPhase !== "follow-up") return;
            var _session_shadowInitialSnapshot;
            const snap = (_session_shadowInitialSnapshot = session.shadowInitialSnapshot) !== null && _session_shadowInitialSnapshot !== void 0 ? _session_shadowInitialSnapshot : ("TURBOPACK compile-time truthy", 1) ? getInitialSessionData() : "TURBOPACK unreachable";
            const initialCount = session.shadowInitialMessageCount;
            if (!snap && (initialCount == null || initialCount <= 0)) return;
            var _session_conversation;
            const current = (_session_conversation = session.conversation) !== null && _session_conversation !== void 0 ? _session_conversation : [];
            const sliced = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["splitFollowUpMessagesFromAll"])(current, {
                sessionPhase: "follow-up",
                initialMessageCount: initialCount !== null && initialCount !== void 0 ? initialCount : snap === null || snap === void 0 ? void 0 : (_snap_conversation = snap.conversation) === null || _snap_conversation === void 0 ? void 0 : _snap_conversation.length,
                initialSessionSnapshot: snap !== null && snap !== void 0 ? snap : undefined
            });
            if (sliced.length >= current.length) return;
            onSessionUpdate({
                ...sessionRef.current,
                conversation: sliced,
                shadowPhase: "follow-up",
                shadowInitialMessageCount: initialCount !== null && initialCount !== void 0 ? initialCount : snap === null || snap === void 0 ? void 0 : (_snap_conversation1 = snap.conversation) === null || _snap_conversation1 === void 0 ? void 0 : _snap_conversation1.length,
                shadowInitialSnapshot: snap !== null && snap !== void 0 ? snap : session.shadowInitialSnapshot,
                lastSyncedMessageCount: sliced.length
            });
        }
    }["EnhancedLearningInterface.useEffect"], [
        isHydrated,
        session.shadowPhase,
        session.conversationId,
        (_session_conversation4 = session.conversation) === null || _session_conversation4 === void 0 ? void 0 : _session_conversation4.length,
        session.shadowInitialMessageCount,
        session.shadowInitialSnapshot,
        sessionPhase,
        getInitialSessionData,
        onSessionUpdate
    ]);
    // Restore SOAP note and prescription from initial session data when in follow-up mode
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            if (!isHydrated || sessionPhase !== "follow-up" && session.shadowPhase !== "follow-up") {
                return;
            }
            var _getInitialSessionData, _ref;
            const initialData = (_ref = (_getInitialSessionData = getInitialSessionData === null || getInitialSessionData === void 0 ? void 0 : getInitialSessionData()) !== null && _getInitialSessionData !== void 0 ? _getInitialSessionData : session.shadowInitialSnapshot) !== null && _ref !== void 0 ? _ref : null;
            if (initialData) {
                var _session_shadowSoapNote;
                // Restore SOAP note if available and not already set
                const soapSrc = (_session_shadowSoapNote = session.shadowSoapNote) !== null && _session_shadowSoapNote !== void 0 ? _session_shadowSoapNote : initialData.soapNote;
                if (soapSrc && !soapNote) {
                    soapNoteRef.current = soapSrc;
                    setSoapNote(soapSrc);
                    console.log('✅ [FOLLOW-UP RESTORE] Restored SOAP note from initial session data');
                }
                var _session_shadowPrescription;
                // Restore prescription if available and not already set
                const rxSrc = (_session_shadowPrescription = session.shadowPrescription) !== null && _session_shadowPrescription !== void 0 ? _session_shadowPrescription : initialData.prescription;
                if (rxSrc && !prescription) {
                    prescriptionRef.current = rxSrc;
                    setPrescription(rxSrc);
                    console.log('✅ [FOLLOW-UP RESTORE] Restored prescription from initial session data');
                }
                // Restore final reports if available
                if (initialData.reports && initialData.reports.length > 0 && finalReports.length === 0) {
                    setFinalReports(initialData.reports);
                    console.log('✅ [FOLLOW-UP RESTORE] Restored', initialData.reports.length, 'reports from initial session data');
                }
            }
        }
    }["EnhancedLearningInterface.useEffect"], [
        isHydrated,
        sessionPhase,
        session.shadowPhase,
        session.shadowSoapNote,
        session.shadowPrescription,
        session.shadowInitialSnapshot,
        getInitialSessionData,
        soapNote,
        prescription,
        finalReports.length
    ]);
    // Restore state when exiting replay mode
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            // Detect when we exit replay mode (transition from true to false)
            if (wasInReplayModeRef.current && !isReplayMode && session) {
                console.log("🔄 [EXIT REPLAY] Restoring doctor thoughts and differential diagnosis");
                // Restore from session
                if (session.doctorThoughts && session.doctorThoughts.length > 0) {
                    const formattedThoughts = session.doctorThoughts.map({
                        "EnhancedLearningInterface.useEffect.formattedThoughts": (thought)=>({
                                time: thought.timestamp || thought.createdAt || new Date().toISOString(),
                                thought: thought.content || thought.thought || "",
                                apiTime: thought.apiTime
                            })
                    }["EnhancedLearningInterface.useEffect.formattedThoughts"]);
                    setDoctorThoughts(formattedThoughts);
                    // Update last synced ref to prevent immediate re-sync
                    lastSyncedThoughtsRef.current = JSON.stringify(formattedThoughts);
                }
                if (session.differentialDiagnosis && session.differentialDiagnosis.length > 0) {
                    setDifferentialDiagnosis(session.differentialDiagnosis);
                    // Update last synced ref to prevent immediate re-sync
                    lastSyncedDiagnosisRef.current = JSON.stringify(session.differentialDiagnosis);
                }
            }
            wasInReplayModeRef.current = isReplayMode;
        }
    }["EnhancedLearningInterface.useEffect"], [
        isReplayMode,
        session
    ]);
    // Sync doctor thoughts and differential diagnosis to session whenever they change
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            if (session && !isReplayMode && !isSyncingRef.current && hasInitializedRef.current) {
                // Serialize current state to compare with last sync
                const currentThoughtsStr = JSON.stringify(doctorThoughts);
                const currentDiagnosisStr = JSON.stringify(differentialDiagnosis);
                // Only update if data actually changed since last sync
                const thoughtsChanged = currentThoughtsStr !== lastSyncedThoughtsRef.current && doctorThoughts.length > 0;
                const diagnosisChanged = currentDiagnosisStr !== lastSyncedDiagnosisRef.current && differentialDiagnosis.length > 0 && !differentialDiagnosis.every({
                    "EnhancedLearningInterface.useEffect": (d)=>d.probability === 0
                }["EnhancedLearningInterface.useEffect"]);
                if (thoughtsChanged || diagnosisChanged) {
                    console.log("💾 [SYNC] Syncing doctor thoughts and differential diagnosis to session");
                    isSyncingRef.current = true;
                    const updatedSession = {
                        ...sessionRef.current,
                        doctorThoughts: doctorThoughts.map({
                            "EnhancedLearningInterface.useEffect": (t)=>({
                                    id: "thought-".concat(t.time),
                                    content: t.thought,
                                    timestamp: t.time,
                                    context: "Live session",
                                    apiTime: t.apiTime
                                })
                        }["EnhancedLearningInterface.useEffect"]),
                        differentialDiagnosis: differentialDiagnosis
                    };
                    // Update last synced values
                    lastSyncedThoughtsRef.current = currentThoughtsStr;
                    lastSyncedDiagnosisRef.current = currentDiagnosisStr;
                    onSessionUpdate(updatedSession);
                    isSyncingRef.current = false;
                }
            }
        }
    }["EnhancedLearningInterface.useEffect"], [
        doctorThoughts,
        differentialDiagnosis,
        isReplayMode
    ]); // Removed session and onSessionUpdate from dependencies to prevent loop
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
        demographics: "overview",
        medicalHistory: "conditions",
        socialHistory: "lifestyle",
        familyHistory: "genetics",
        chiefComplaint: "primary",
        presentingSymptoms: "current",
        vitalSigns: "current",
        clinicalNotes: "nursing",
        initialAssessment: "clinical",
        learningGuidelines: "objectives",
        clinicalTips: "diagnosis",
        keyAreas: "focus",
        redFlags: "urgent",
        sessionProgress: "overview"
    });
    // Conversation handling functions
    const startConversation = async ()=>{
        if (session.conversation.length > 0) return;
        if (studentQuestionMode) return;
        // Save initial empty state BEFORE starting conversation (only in manual mode)
        if (conversationMode === "manual") {
            console.log("[START] Current states: ".concat(conversationStatesRef.current.length));
            if (conversationStatesRef.current.length === 0) {
                console.log('[START] Saving initial empty state...');
                addConversationState([], [], differentialDiagnosis);
            }
        }
        // Report states are managed by shadow mode store, no need to clear local state
        setIsPlaying(true);
        setIsProcessing(true);
        try {
            var _session_patientProfile, _session_patientProfile1, _session_patientProfile2;
            const context = {
                caseId: session.caseId,
                disease: session.disease,
                symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
                patientProfile: session.patientProfile,
                conversationHistory: []
            };
            const doctorMessage = {
                id: "doctor-".concat(Date.now()),
                role: "doctor",
                content: "",
                explanation: "",
                timestamp: new Date().toISOString()
            };
            const { response, apiTime } = await makeAPICall("/api/learning/doctor-question", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    currentCase: {
                        chiefComplaint: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.chiefComplaint) || 'Not specified',
                        symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
                        disease: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.disease) || session.disease
                    },
                    patientInfo: {
                        name: ((_session_patientProfile = session.patientProfile) === null || _session_patientProfile === void 0 ? void 0 : _session_patientProfile.name) || 'Patient',
                        age: ((_session_patientProfile1 = session.patientProfile) === null || _session_patientProfile1 === void 0 ? void 0 : _session_patientProfile1.age) || 'Unknown',
                        gender: ((_session_patientProfile2 = session.patientProfile) === null || _session_patientProfile2 === void 0 ? void 0 : _session_patientProfile2.gender) || 'Unknown'
                    },
                    reports: mapReportsForPrompt(getCurrentSessionPhase() === 'follow-up' ? getReportsForPrompt() : []),
                    conversation: getConversationForPrompt(),
                    mode: getCurrentSessionPhase(),
                    isFollowUp: getCurrentSessionPhase() === 'follow-up',
                    ...getCurrentSessionPhase() === 'follow-up' ? getShadowFollowUpApiExtras() : {}
                })
            }, doctorMessage.id, "Doctor Question");
            if (!response.ok) {
                throw new Error("Failed to generate doctor question");
            }
            const { question } = await response.json();
            // Update the message with the actual content
            doctorMessage.content = question;
            doctorMessage.explanation = "";
            // Start streaming the doctor question immediately
            streamText(question, "doctor", ()=>{
                // After streaming completes, add to conversation
                const updatedSession = {
                    ...sessionRef.current,
                    conversation: [
                        doctorMessage
                    ]
                };
                onSessionUpdate(updatedSession);
                clearStreaming();
                // Generate doctor thought immediately after doctor question
                generateDoctorThought("Doctor asked question", [
                    doctorMessage
                ]).then(async (updatedThoughts)=>{
                    // Trigger parallel API calls after initial doctor question (now without doctor thought)
                    // Pass the updated conversation that includes the doctor message
                    const updatedDiagnosis = await handleParallelAPICalls(doctorMessage, [
                        doctorMessage
                    ]);
                    // Save state AFTER both doctor thought and parallel API calls complete
                    // Use returned thoughts and diagnosis directly (no refs, no delays!)
                    if (conversationMode === "manual") {
                        addConversationState([
                            doctorMessage
                        ], updatedThoughts, updatedDiagnosis);
                    }
                }).catch((err)=>{
                    console.error("[Shadow] Doctor thought → parallel APIs pipeline failed:", err);
                });
            }, doctorMessage.id);
        } catch (error) {
            console.error("Error starting conversation:", error);
        } finally{
            setIsProcessing(false);
        }
    };
    const continueConversation = async ()=>{
        console.log('🚀 [CONTINUE CONVERSATION] Function called');
        console.log('📊 [CONTINUE CONVERSATION] Checks:', {
            isComplete: session.isComplete,
            isDiagnosisReady,
            conversationPaused,
            isPaused,
            studentQuestionMode,
            conversationLength: session.conversation.length
        });
        if (isConsultationEnding()) {
            console.log('❌ [CONTINUE CONVERSATION] Blocked: consultation ending');
            return;
        }
        // Check if conversation is paused - block new conversation flow
        if (conversationPaused || isPaused) {
            console.log("❌ [CONTINUE CONVERSATION] Blocked: Conversation paused");
            return;
        }
        if (studentQuestionMode) {
            console.log("❌ [CONTINUE CONVERSATION] Blocked: Student question mode");
            setIsProcessing(false);
            return;
        }
        console.log("✅ [CONTINUE CONVERSATION] Continuing conversation in ".concat(conversationMode, " mode"));
        setIsProcessing(true);
        try {
            // If conversation is empty, start with doctor's first question
            if (session.conversation.length === 0) {
                var _session_patientProfile, _session_patientProfile1, _session_patientProfile2;
                console.log("Starting conversation with doctor question");
                // Save initial empty state BEFORE starting (only in manual mode)
                if (conversationMode === "manual") {
                    console.log("[CONTINUE] Current states: ".concat(conversationStatesRef.current.length));
                    if (conversationStatesRef.current.length === 0) {
                        console.log('[CONTINUE] Saving initial empty state...');
                        addConversationState([], [], differentialDiagnosis);
                    }
                }
                const context = {
                    caseId: session.caseId,
                    disease: session.disease,
                    symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
                    patientProfile: session.patientProfile,
                    conversationHistory: []
                };
                const doctorResponse = await fetch("/api/learning/doctor-question", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        currentCase: {
                            chiefComplaint: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.chiefComplaint) || 'Not specified',
                            symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
                            disease: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.disease) || session.disease
                        },
                        patientInfo: {
                            name: ((_session_patientProfile = session.patientProfile) === null || _session_patientProfile === void 0 ? void 0 : _session_patientProfile.name) || 'Patient',
                            age: ((_session_patientProfile1 = session.patientProfile) === null || _session_patientProfile1 === void 0 ? void 0 : _session_patientProfile1.age) || 'Unknown',
                            gender: ((_session_patientProfile2 = session.patientProfile) === null || _session_patientProfile2 === void 0 ? void 0 : _session_patientProfile2.gender) || 'Unknown'
                        },
                        // follow-up should include reports; initial should not
                        reports: mapReportsForPrompt(getCurrentSessionPhase() === 'follow-up' ? getReportsForPrompt() : []),
                        conversation: getConversationForPrompt(),
                        mode: getCurrentSessionPhase(),
                        isFollowUp: getCurrentSessionPhase() === 'follow-up',
                        ...getCurrentSessionPhase() === 'follow-up' ? getShadowFollowUpApiExtras() : {}
                    })
                });
                if (!doctorResponse.ok) {
                    throw new Error("Failed to generate doctor question");
                }
                const { question } = await doctorResponse.json();
                const doctorMessage = {
                    id: "doctor-".concat(Date.now()),
                    role: "doctor",
                    content: question,
                    explanation: "",
                    timestamp: new Date().toISOString()
                };
                // Calculate timing for doctor question
                const doctorTextLength = question.length;
                const doctorSpeechDuration = Math.max(doctorTextLength * 50, 2000);
                // Start streaming the doctor question immediately
                streamText(question, "doctor", ()=>{
                    // After streaming completes, add to conversation and start speech
                    const updatedSession = {
                        ...sessionRef.current,
                        conversation: [
                            doctorMessage
                        ]
                    };
                    onSessionUpdate(updatedSession);
                    clearStreaming();
                    // Generate doctor thought immediately after doctor question
                    generateDoctorThought("Doctor asked question", [
                        doctorMessage
                    ]).then(async (updatedThoughts)=>{
                        // Trigger parallel API calls after doctor question (now without doctor thought)
                        // Pass the updated conversation that includes the doctor message
                        const updatedDiagnosis = await handleParallelAPICalls(doctorMessage, [
                            doctorMessage
                        ]);
                        // Save state AFTER both doctor thought and parallel API calls complete
                        if (conversationMode === "manual") {
                            addConversationState([
                                doctorMessage
                            ], updatedThoughts, updatedDiagnosis);
                        }
                    }).catch((err)=>{
                        console.error("[Shadow] Doctor thought → parallel APIs pipeline failed:", err);
                    });
                }, doctorMessage.id);
                setIsPlaying(false);
                return;
            }
            const lastMessage = session.conversation[session.conversation.length - 1];
            if (lastMessage.role === "doctor") {
                // Check if conversation is paused for report generation - block new patient responses
                if (conversationPaused) {
                    console.log("Conversation paused for report generation - blocking new patient response");
                    return;
                }
                console.log("Generating patient response to doctor question:", lastMessage.content.substring(0, 50));
                // Use merged conversation for follow-up sessions
                const conversationForContext = getConversationForPrompt();
                const context = {
                    caseId: session.caseId,
                    disease: session.disease,
                    symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
                    patientProfile: session.patientProfile,
                    conversationHistory: conversationForContext.map((msg)=>({
                            role: msg.role,
                            content: msg.content,
                            timestamp: msg.timestamp
                        }))
                };
                setConversationStatus("patient-responding");
                const turnEpoch = captureTurnEpoch();
                const patientMessage = {
                    id: "patient-".concat(Date.now()),
                    role: "patient",
                    content: "",
                    timestamp: new Date().toISOString()
                };
                // Use consistent patient ID across all API calls
                const consistentPatientId = (session === null || session === void 0 ? void 0 : session.caseId) || (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.id) || "patient-".concat(Date.now());
                console.log('🔍 [PATIENT RESPONSE] Using consistent patient ID:', consistentPatientId);
                console.log('🎭 [PATIENT RESPONSE] Generating response to:', lastMessage.content.substring(0, 100));
                console.log('📋 [PATIENT RESPONSE] Available reports:', getAllReports().map((r)=>r.type));
                console.log('🔄 [PATIENT RESPONSE] Session phase:', sessionPhase);
                const { response: patientResponse, apiTime } = await makeAPICall("/api/learning/patient-response", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        question: lastMessage.content,
                        context: {
                            ...context,
                            reports: mapReportsForPrompt(getReportsForPrompt()),
                            isFollowUp: getCurrentSessionPhase() === 'follow-up',
                            previousDiagnosis: getCurrentSessionPhase() === 'follow-up' ? primaryDiagnosis : undefined,
                            ...getCurrentSessionPhase() === 'follow-up' ? getShadowFollowUpApiExtras() : {}
                        },
                        mode: getCurrentSessionPhase(),
                        isFollowUp: getCurrentSessionPhase() === 'follow-up',
                        patientId: consistentPatientId
                    })
                }, patientMessage.id, "Patient Response");
                console.log('✅ [PATIENT RESPONSE] API call completed');
                if (isConsultationEnding() || isTurnEpochStale(turnEpoch)) {
                    console.log("⏭️ [PATIENT RESPONSE] Discarded — consultation ending or superseded");
                    setConversationStatus("idle");
                    setIsProcessing(false);
                    return;
                }
                if (!patientResponse.ok) {
                    // Add error message to conversation
                    const errorMessage = {
                        id: "patient-error-".concat(Date.now()),
                        role: "patient",
                        content: "⚠️ I'm having trouble responding right now. Could you please ask again?",
                        timestamp: new Date().toISOString()
                    };
                    const updatedSession = {
                        ...sessionRef.current,
                        conversation: [
                            ...sessionRef.current.conversation,
                            errorMessage
                        ]
                    };
                    onSessionUpdate(updatedSession);
                    setConversationStatus("idle");
                    return;
                }
                let { response: patientResponseText, isComplete } = await patientResponse.json();
                // Truncate response if too long (client-side fallback)
                const sentences = patientResponseText.split(/[.!?]+/);
                if (sentences.length > 2) {
                    patientResponseText = sentences.slice(0, 2).join(".") + ".";
                }
                // Update the message with the actual content
                patientMessage.content = patientResponseText;
                const updatedConversation = [
                    ...sessionRef.current.conversation,
                    patientMessage
                ];
                if (isComplete) {
                    const updatedSession = {
                        ...sessionRef.current,
                        conversation: updatedConversation,
                        isComplete: true
                    };
                    onSessionUpdate(updatedSession);
                    setIsPlaying(false);
                    return;
                }
                // Calculate speech duration for patient response
                const patientTextLength = patientResponseText.length;
                const estimatedPatientSpeechDuration = Math.max(patientTextLength * 50, 3000); // 50ms per character, minimum 3 seconds
                // Note: Doctor thought and differential diagnosis are now handled in parallel API calls
                // Start streaming the patient response immediately
                streamText(patientResponseText, "patient", ()=>{
                    if (isConsultationEnding() || isTurnEpochStale(turnEpoch)) {
                        clearStreaming();
                        return;
                    }
                    // After streaming completes, add to conversation
                    const updatedSession = {
                        ...sessionRef.current,
                        conversation: updatedConversation
                    };
                    onSessionUpdate(updatedSession);
                    clearStreaming();
                    // Update differential diagnosis after patient response
                    void updateDifferentialDiagnosis(updatedConversation).then((updatedDiagnosis)=>{
                        if (conversationMode === "manual") {
                            addConversationState(updatedConversation, doctorThoughts, updatedDiagnosis);
                        }
                    }).catch(()=>undefined);
                    // Note: Parallel API calls are only triggered after doctor questions, not patient responses
                    // Wait for speech to complete before checking termination
                    waitForSpeechCompletion(()=>{
                        setTimeout(()=>{
                            void proceedAfterPatientTurn(updatedConversation);
                        }, 500);
                    });
                }, patientMessage.id);
            // Old timeout logic removed - now handled in the callback above
            } else {
                // Last message is from patient — run termination check before any new doctor question
                pauseConversation();
                if (conversationMode === "auto") {
                    const delayBeforeNextTurn = 3000;
                    if (autoContinueTimeoutRef.current) {
                        clearTimeout(autoContinueTimeoutRef.current);
                    }
                    autoContinueTimeoutRef.current = setTimeout(()=>{
                        autoContinueTimeoutRef.current = null;
                        if (conversationEndingRef.current || isDiagnosisReadyRef.current || sessionRef.current.isComplete) {
                            return;
                        }
                        void proceedAfterPatientTurn(sessionRef.current.conversation);
                    }, delayBeforeNextTurn);
                }
            }
        } catch (error) {
            console.error("Error continuing conversation:", error);
        } finally{
            setIsProcessing(false);
        }
    };
    // Wait for speech completion before proceeding
    const waitForSpeechCompletion = (callback)=>{
        const checkSpeechStatus = ()=>{
            const isQueueEmpty = speechQueueRef.current.length === 0;
            const isNotPlaying = !isPlayingSpeechRef.current;
            const isNotPaused = !isAudioPaused;
            // If audio is paused but there are items in queue, try to resume
            if (!isQueueEmpty && isAudioPaused && !isPlayingSpeechRef.current) {
                resumeAudio();
            }
            // If audio is playing but marked as paused, fix the state
            if (isPlayingSpeechRef.current && isAudioPaused) {
                setIsAudioPaused(false);
            }
            if (isQueueEmpty && isNotPlaying && isNotPaused) {
                callback();
            } else {
                // Check again in 200ms
                setTimeout(checkSpeechStatus, 200);
            }
        };
        // Start checking immediately
        checkSpeechStatus();
    };
    // Calculate real-time case progress metrics
    const calculateCaseProgress = ()=>{
        // Use current duration if diagnosis is ready (timer stopped)
        let duration = currentDuration;
        if (!isDiagnosisReady) {
            // Calculate duration only if diagnosis is not ready
            const now = new Date();
            const durationMs = now.getTime() - sessionStartTime.getTime();
            const minutes = Math.floor(durationMs / 60000);
            const seconds = Math.floor(durationMs % 60000 / 1000);
            duration = "".concat(minutes, ":").concat(seconds.toString().padStart(2, "0"));
        }
        // Count questions asked (doctor messages)
        const questionsAsked = session.conversation.filter((msg)=>msg.role === "doctor").length;
        // Calculate key findings from conversation content
        const keyFindings = calculateKeyFindings();
        return {
            duration,
            questionsAsked,
            keyFindings
        };
    };
    // Calculate key findings from conversation content
    const calculateKeyFindings = ()=>{
        const findings = new Set();
        // Extract key medical terms and findings from conversation
        const medicalTerms = [
            "pain",
            "fever",
            "nausea",
            "vomiting",
            "headache",
            "dizziness",
            "fatigue",
            "shortness of breath",
            "chest pain",
            "abdominal pain",
            "back pain",
            "swelling",
            "rash",
            "bleeding",
            "weight loss",
            "weight gain",
            "hypertension",
            "diabetes",
            "allergy",
            "medication",
            "surgery",
            "family history",
            "smoking",
            "alcohol",
            "exercise",
            "diet"
        ];
        session.conversation.forEach((msg)=>{
            const content = msg.content.toLowerCase();
            medicalTerms.forEach((term)=>{
                if (content.includes(term)) {
                    findings.add(term);
                }
            });
        });
        // Also count differential diagnosis items
        findings.add("Differential diagnosis: ".concat((differentialDiagnosis === null || differentialDiagnosis === void 0 ? void 0 : differentialDiagnosis.length) || 0, " conditions"));
        // Count symptoms mentioned
        if (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) {
            findings.add("Symptoms: ".concat(medicalCase.symptoms.length, " reported"));
        }
        return findings.size;
    };
    // Initialize speech synthesis
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            if ("object" !== "undefined" && "speechSynthesis" in window) {
                const synth = window.speechSynthesis;
                setSpeechSynthesis(synth);
                // Ensure voices are loaded
                const loadVoices = {
                    "EnhancedLearningInterface.useEffect.loadVoices": ()=>{
                        const voices = synth.getVoices();
                        if (voices.length > 0) {}
                    }
                }["EnhancedLearningInterface.useEffect.loadVoices"];
                // Load voices immediately if available
                loadVoices();
                // Also listen for voiceschanged event
                synth.addEventListener("voiceschanged", loadVoices);
                // Initialize speech synthesis with a dummy utterance (required by some browsers)
                const initSpeech = {
                    "EnhancedLearningInterface.useEffect.initSpeech": ()=>{
                        const testUtterance = new SpeechSynthesisUtterance("");
                        testUtterance.volume = 0;
                        synth.speak(testUtterance);
                    }
                }["EnhancedLearningInterface.useEffect.initSpeech"];
                // Initialize on first user interaction
                const handleFirstInteraction = {
                    "EnhancedLearningInterface.useEffect.handleFirstInteraction": ()=>{
                        initSpeech();
                        document.removeEventListener("click", handleFirstInteraction);
                        document.removeEventListener("keydown", handleFirstInteraction);
                    }
                }["EnhancedLearningInterface.useEffect.handleFirstInteraction"];
                document.addEventListener("click", handleFirstInteraction);
                document.addEventListener("keydown", handleFirstInteraction);
                return ({
                    "EnhancedLearningInterface.useEffect": ()=>{
                        synth.removeEventListener("voiceschanged", loadVoices);
                        document.removeEventListener("click", handleFirstInteraction);
                        document.removeEventListener("keydown", handleFirstInteraction);
                    }
                })["EnhancedLearningInterface.useEffect"];
            }
        }
    }["EnhancedLearningInterface.useEffect"], []);
    // Enhanced speech queue system with real-time streaming and timing
    const addToSpeechQueue = (text, voice, messageId)=>{
        if (!shouldAllowSpeech()) return;
        const speechStartTime = performance.now();
        speechQueueRef.current.push({
            text,
            voice,
            messageId,
            speechStartTime
        });
        processNextInQueue();
    };
    const processNextInQueue = ()=>{
        if (isPlayingSpeechRef.current || speechQueueRef.current.length === 0) {
            return;
        }
        // If audio is paused, try to resume it
        if (isAudioPaused) {
            resumeAudio();
            return;
        }
        // If audio is playing but marked as paused, fix the state
        if (isPlayingSpeechRef.current && isAudioPaused) {
            setIsAudioPaused(false);
        }
        const nextItem = speechQueueRef.current.shift();
        if (!nextItem || !speechSynthesis) {
            return;
        }
        isPlayingSpeechRef.current = true;
        const utterance = new SpeechSynthesisUtterance(nextItem.text);
        currentUtteranceRef.current = utterance;
        // Set voice characteristics based on speaker
        if (nextItem.voice === "doctor") {
            utterance.rate = 0.9;
            utterance.pitch = 0.8;
            utterance.volume = 0.9;
            const voices = speechSynthesis.getVoices();
            const maleVoice = voices.find((voice)=>voice.name.includes("Male") || voice.name.includes("David") || voice.name.includes("Alex") || voice.name.includes("Daniel"));
            if (maleVoice) utterance.voice = maleVoice;
        } else {
            utterance.rate = 1.0;
            utterance.pitch = 1.0;
            utterance.volume = 0.8;
            const voices = speechSynthesis.getVoices();
            const femaleVoice = voices.find((voice)=>voice.name.includes("Female") || voice.name.includes("Samantha") || voice.name.includes("Karen") || voice.name.includes("Victoria"));
            if (femaleVoice) utterance.voice = femaleVoice;
        }
        utterance.onstart = ()=>{
            setIsSpeaking((prev)=>({
                    ...prev,
                    [nextItem.voice]: true
                }));
            setCurrentSpeaker(nextItem.voice);
            speechStartTimeRef.current = Date.now();
        };
        utterance.onend = ()=>{
            setIsSpeaking((prev)=>({
                    ...prev,
                    [nextItem.voice]: false
                }));
            if (currentSpeaker === nextItem.voice) {
                setCurrentSpeaker(null);
            }
            speechStartTimeRef.current = null;
            isPlayingSpeechRef.current = false;
            currentUtteranceRef.current = null;
            // Process next item in queue
            setTimeout(()=>processNextInQueue(), 100);
        };
        utterance.onerror = (event)=>{
            console.error("Speech synthesis error:", event.error, event);
            setIsSpeaking((prev)=>({
                    ...prev,
                    [nextItem.voice]: false
                }));
            if (currentSpeaker === nextItem.voice) {
                setCurrentSpeaker(null);
            }
            speechStartTimeRef.current = null;
            isPlayingSpeechRef.current = false;
            currentUtteranceRef.current = null;
            // Process next item in queue even on error
            setTimeout(()=>processNextInQueue(), 100);
        };
        // Ensure speech synthesis is not paused before speaking
        if (speechSynthesis.paused) {
            speechSynthesis.resume();
        }
        try {
            speechSynthesis.speak(utterance);
        } catch (error) {
            console.error("Error speaking utterance:", error);
            isPlayingSpeechRef.current = false;
            currentUtteranceRef.current = null;
        }
    };
    // Enhanced pause/resume functions
    const pauseAudio = ()=>{
        if (speechSynthesis && currentUtteranceRef.current) {
            speechSynthesis.pause();
            setIsAudioPaused(true);
        }
    };
    const resumeAudio = ()=>{
        if (speechSynthesis && currentUtteranceRef.current) {
            speechSynthesis.resume();
            setIsAudioPaused(false);
            // Process any queued items
            processNextInQueue();
        }
    };
    // Stop all speech and clear queue
    const stopSpeaking = ()=>{
        if (speechSynthesis) {
            speechSynthesis.cancel();
            setIsSpeaking({
                doctor: false,
                patient: false
            });
            setCurrentSpeaker(null);
            speechQueueRef.current = [];
            isPlayingSpeechRef.current = false;
            currentUtteranceRef.current = null;
            setIsAudioPaused(false);
        // Don't clear spoken messages - they should remain tracked to prevent duplicates
        }
    };
    // Smart auto-scroll function - scrolls to bottom to show latest message
    const smartAutoScroll = ()=>{
        if (!scrollAreaRef.current) return;
        const scrollContainer = scrollAreaRef.current;
        // Force scroll to bottom after a short delay to ensure DOM is updated
        setTimeout(()=>{
            scrollContainer.scrollTo({
                top: scrollContainer.scrollHeight,
                behavior: "smooth"
            });
        }, 100);
        // Also force scroll immediately (fallback for instant updates)
        requestAnimationFrame(()=>{
            scrollContainer.scrollTop = scrollContainer.scrollHeight;
        });
    };
    // Enhanced text streaming function with continuous speech
    const streamText = (text, role, onComplete, messageId)=>{
        const words = text.split(" ");
        let currentIndex = 0;
        let currentText = "";
        let speechBuffer = "";
        let hasStartedSpeaking = false;
        setStreamingMessage({
            role,
            content: "",
            isComplete: false
        });
        const messageKey = "".concat(role, "-").concat(text.substring(0, 50));
        spokenMessagesRef.current.add(messageKey);
        const streamNextWord = ()=>{
            if (currentIndex < words.length) {
                const word = words[currentIndex];
                currentText += (currentIndex > 0 ? " " : "") + word;
                speechBuffer += (speechBuffer ? " " : "") + word;
                setStreamingMessage({
                    role,
                    content: currentText,
                    isComplete: false
                });
                currentIndex++;
                // Start speaking after we have enough words (10-15 words) or if we hit a sentence end
                if (!hasStartedSpeaking && (speechBuffer.split(" ").length >= 10 || word.endsWith(".") || word.endsWith("!") || word.endsWith("?") || currentIndex >= words.length)) {
                    console.log("Starting speech for ".concat(role, ' with: "').concat(speechBuffer, '..."'));
                    addToSpeechQueue(text, role, messageId); // Speak the entire text
                    hasStartedSpeaking = true;
                }
                // Stream at different speeds based on role
                const streamDelay = role === "doctor" ? 60 : 80; // Faster streaming for real-time feel
                streamingTimeoutRef.current = setTimeout(streamNextWord, streamDelay);
            } else {
                // If we haven't started speaking yet (short message), start now
                if (!hasStartedSpeaking) {
                    console.log("Starting speech for ".concat(role, ' (end of message): "').concat(text, '"'));
                    addToSpeechQueue(text, role, messageId);
                }
                setStreamingMessage({
                    role,
                    content: currentText,
                    isComplete: true
                });
                // Smart auto-scroll conversation to bottom
                smartAutoScroll();
                if (onComplete) onComplete();
            }
        };
        streamNextWord();
    };
    // Clear streaming
    const clearStreaming = ()=>{
        if (streamingTimeoutRef.current) {
            clearTimeout(streamingTimeoutRef.current);
            streamingTimeoutRef.current = null;
        }
        setStreamingMessage(null);
    };
    const getPriorDifferentialDiagnosis = ()=>{
        const fromRef = latestDifferentialDiagnosisRef.current.filter((d)=>d.category !== "loading");
        if (fromRef.length > 0) return fromRef;
        return differentialDiagnosis.filter((d)=>d.category !== "loading");
    };
    const applyDifferentialDiagnosisFailure = ()=>{
        const prior = getPriorDifferentialDiagnosis();
        if (prior.length > 0) {
            setDifferentialDiagnosis(prior);
            return prior;
        }
        setDifferentialDiagnosis([]);
        return [];
    };
    // Update differential diagnosis based on conversation
    const updateDifferentialDiagnosis = async (conversation)=>{
        // Check if conversation is paused for report generation
        if (conversationPaused) {
            console.log("Conversation paused for report generation");
            return differentialDiagnosis;
        }
        try {
            var _session_patientProfile, _session_patientProfile1, _session_patientProfile2, _conversation_filter_slice_, _conversation_filter_slice_1;
            console.log('🔍 [DIFFERENTIAL DIAGNOSIS] Starting differential diagnosis update...');
            // Add loading state immediately
            setDifferentialDiagnosis([
                {
                    condition: "Analyzing...",
                    probability: 0,
                    reason: "Generating differential diagnosis",
                    category: "loading"
                }
            ]);
            const context = {
                caseId: session.caseId,
                disease: session.disease,
                symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
                patientProfile: session.patientProfile,
                conversationHistory: conversation,
                nurseReport: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.nurseReport) || null
            };
            // Use consistent patient ID across all API calls
            const consistentPatientId = (session === null || session === void 0 ? void 0 : session.caseId) || (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.id) || "patient-".concat(Date.now());
            console.log('📋 [DIFFERENTIAL DIAGNOSIS] Request data:', {
                context,
                conversationLength: conversation.length,
                patientId: consistentPatientId
            });
            const startTime = Date.now();
            const ddFetch = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$safe$2d$client$2d$fetch$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["safeClientFetch"])("/api/learning/differential-diagnosis", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                timeoutMs: 90_000,
                body: JSON.stringify({
                    currentCase: {
                        chiefComplaint: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.chiefComplaint) || "Not specified",
                        symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
                        disease: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.disease) || session.disease
                    },
                    patientInfo: {
                        name: ((_session_patientProfile = session.patientProfile) === null || _session_patientProfile === void 0 ? void 0 : _session_patientProfile.name) || "Patient",
                        age: ((_session_patientProfile1 = session.patientProfile) === null || _session_patientProfile1 === void 0 ? void 0 : _session_patientProfile1.age) || "Unknown",
                        gender: ((_session_patientProfile2 = session.patientProfile) === null || _session_patientProfile2 === void 0 ? void 0 : _session_patientProfile2.gender) || "Unknown"
                    },
                    doctorQuestion: ((_conversation_filter_slice_ = conversation.filter((msg)=>msg.role === "doctor").slice(-1)[0]) === null || _conversation_filter_slice_ === void 0 ? void 0 : _conversation_filter_slice_.content) || "",
                    doctorThought: doctorThoughts.length > 0 ? doctorThoughts[doctorThoughts.length - 1].thought : "",
                    patientResponse: ((_conversation_filter_slice_1 = conversation.filter((msg)=>msg.role === "patient").slice(-1)[0]) === null || _conversation_filter_slice_1 === void 0 ? void 0 : _conversation_filter_slice_1.content) || "",
                    reports: mapReportsForPrompt(getCurrentSessionPhase() === "follow-up" ? getReportsForPrompt() : []),
                    conversation: getConversationForPrompt(),
                    mode: getCurrentSessionPhase(),
                    isFollowUp: getCurrentSessionPhase() === "follow-up"
                })
            });
            const responseTime = Date.now() - startTime;
            if (!ddFetch.ok) {
                console.warn("⚠️ [DIFFERENTIAL DIAGNOSIS] Unavailable (".concat(ddFetch.error, ") — keeping prior list"));
                return applyDifferentialDiagnosisFailure();
            }
            const response = ddFetch.response;
            if (!response.ok) {
                console.warn("⚠️ [DIFFERENTIAL DIAGNOSIS] HTTP ".concat(response.status, " — keeping prior list"));
                return applyDifferentialDiagnosisFailure();
            }
            const { diagnosis, degraded } = await response.json();
            if (degraded === true) {
                console.warn("⚠️ [DIFFERENTIAL DIAGNOSIS] Server degraded response — keeping prior list");
                return applyDifferentialDiagnosisFailure();
            }
            console.log('✅ [DIFFERENTIAL DIAGNOSIS] Generated diagnosis:', diagnosis);
            // Ensure diagnosis is an array before mapping
            if (Array.isArray(diagnosis)) {
                // Add API timing to each diagnosis item
                const diagnosisWithTiming = diagnosis.map((item)=>({
                        ...item,
                        apiTime: responseTime
                    }));
                setDifferentialDiagnosis(diagnosisWithTiming);
                recordDdSnapshotForConversation(conversation, diagnosisWithTiming);
                console.log("🔍 Updated differential diagnosis via updateDifferentialDiagnosis:", diagnosis);
                return diagnosisWithTiming; // Return for immediate use
            } else {
                console.error("❌ [DIFFERENTIAL DIAGNOSIS] Diagnosis is not an array:", diagnosis);
                // Set a default diagnosis if the response is invalid
                setDifferentialDiagnosis([]);
                return [];
            }
        } catch (error) {
            console.error("Error updating differential diagnosis:", error);
            const prior = applyDifferentialDiagnosisFailure();
            if (prior.length > 0) return prior;
            const defaultDiagnosis = [
                {
                    condition: "Primary Diagnosis",
                    probability: 0,
                    reason: "Most likely based on presenting symptoms and history",
                    category: "primary"
                },
                {
                    condition: "Secondary Consideration",
                    probability: 0,
                    reason: "Alternative diagnosis requiring further evaluation",
                    category: "secondary"
                },
                {
                    condition: "Rare Condition",
                    probability: 0,
                    reason: "Less common but important to consider",
                    category: "rare"
                },
                {
                    condition: "Rule Out",
                    probability: 0,
                    reason: "Important differential requiring exclusion",
                    category: "rule-out"
                }
            ];
            setDifferentialDiagnosis(defaultDiagnosis);
            return defaultDiagnosis;
        }
    };
    // Continue with next doctor question generation
    const continueWithNextDoctorQuestion = async (updatedConversation)=>{
        try {
            var _session_patientProfile, _session_patientProfile1, _session_patientProfile2;
            if (conversationEndingRef.current || isDiagnosisReadyRef.current || sessionRef.current.isComplete) {
                console.log("BLOCKED: Consultation ending or complete — not generating another doctor question");
                return;
            }
            // Check if conversation is paused - block new doctor questions
            if (conversationPaused || isPaused) {
                console.log("BLOCKED: Conversation paused - not generating next doctor question");
                return;
            }
            if (studentQuestionMode) {
                pauseConversation();
                return;
            }
            setConversationStatus("doctor-thinking");
            console.log("Generating next doctor question after patient response");
            const turnEpoch = captureTurnEpoch();
            // Use merged conversation for follow-up sessions
            const conversationForContext = getConversationForPrompt();
            const context = {
                caseId: session.caseId,
                disease: session.disease,
                symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
                patientProfile: session.patientProfile,
                conversationHistory: conversationForContext.length > 0 ? conversationForContext : updatedConversation
            };
            // Generate next doctor question
            const nextDoctorMessage = {
                id: "doctor-".concat(Date.now()),
                role: "doctor",
                content: "",
                explanation: "",
                timestamp: new Date().toISOString()
            };
            const { response: nextDoctorResponse, apiTime } = await makeAPICall("/api/learning/doctor-question", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    currentCase: {
                        chiefComplaint: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.chiefComplaint) || 'Not specified',
                        symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
                        disease: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.disease) || session.disease
                    },
                    patientInfo: {
                        name: ((_session_patientProfile = session.patientProfile) === null || _session_patientProfile === void 0 ? void 0 : _session_patientProfile.name) || 'Patient',
                        age: ((_session_patientProfile1 = session.patientProfile) === null || _session_patientProfile1 === void 0 ? void 0 : _session_patientProfile1.age) || 'Unknown',
                        gender: ((_session_patientProfile2 = session.patientProfile) === null || _session_patientProfile2 === void 0 ? void 0 : _session_patientProfile2.gender) || 'Unknown'
                    },
                    reports: mapReportsForPrompt(getCurrentSessionPhase() === 'follow-up' ? getReportsForPrompt() : []),
                    conversation: getConversationForPrompt(),
                    mode: getCurrentSessionPhase(),
                    isFollowUp: getCurrentSessionPhase() === 'follow-up',
                    ...getCurrentSessionPhase() === 'follow-up' ? getShadowFollowUpApiExtras() : {}
                })
            }, nextDoctorMessage.id, "Doctor Question");
            if (isConsultationEnding() || isTurnEpochStale(turnEpoch)) {
                console.log("⏭️ [DOCTOR QUESTION] Discarded — consultation ending or superseded");
                setConversationStatus("idle");
                return;
            }
            if (!nextDoctorResponse.ok) {
                // Add error message to conversation
                const errorMessage = {
                    id: "doctor-error-".concat(Date.now()),
                    role: "doctor",
                    content: "⚠️ Doctor could not respond. Please retry.",
                    timestamp: new Date().toISOString()
                };
                const errorSession = {
                    ...sessionRef.current,
                    conversation: [
                        ...updatedConversation,
                        errorMessage
                    ]
                };
                onSessionUpdate(errorSession);
                setConversationStatus("idle");
                return;
            }
            const { question: nextQuestion } = await nextDoctorResponse.json();
            // Update the message with the actual content
            nextDoctorMessage.content = nextQuestion;
            nextDoctorMessage.explanation = "";
            setConversationStatus("idle");
            // Update differential diagnosis after next doctor question
            void updateDifferentialDiagnosis([
                ...updatedConversation,
                nextDoctorMessage
            ]).catch(()=>undefined);
            // Start streaming the next doctor question
            console.log("🎬 Starting next doctor question streaming...");
            streamText(nextQuestion, "doctor", ()=>{
                if (isConsultationEnding() || isTurnEpochStale(turnEpoch)) {
                    clearStreaming();
                    return;
                }
                console.log("🎬 Next doctor question streaming completed - triggering parallel API calls");
                // After streaming completes, add to conversation
                const finalUpdatedSession = {
                    ...sessionRef.current,
                    conversation: [
                        ...updatedConversation,
                        nextDoctorMessage
                    ]
                };
                onSessionUpdate(finalUpdatedSession);
                clearStreaming();
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$consultation$2d$end$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["isDoctorClosingStatement"])(nextDoctorMessage.content)) {
                    console.log("✅ [DOCTOR QUESTION] Closing statement detected — Conclude Consultation");
                    activateDiagnosisReadyUi();
                    if (conversationMode === "manual") {
                        addConversationState([
                            ...updatedConversation,
                            nextDoctorMessage
                        ], doctorThoughts, latestDifferentialDiagnosisRef.current);
                    }
                    return;
                }
                // Generate doctor thought immediately after doctor question
                generateDoctorThought("Doctor asked question", [
                    nextDoctorMessage
                ]).then(async (updatedThoughts)=>{
                    if (isConsultationEnding()) return updatedThoughts;
                    // Trigger parallel API calls after doctor question (now without doctor thought)
                    console.log("🚀 About to call handleParallelAPICalls for next doctor question...");
                    const updatedDiagnosis = await handleParallelAPICalls(nextDoctorMessage, [
                        ...updatedConversation,
                        nextDoctorMessage
                    ]);
                    // Save state AFTER both doctor thought and parallel API calls complete
                    if (conversationMode === "manual") {
                        addConversationState([
                            ...updatedConversation,
                            nextDoctorMessage
                        ], updatedThoughts, updatedDiagnosis);
                    }
                }).catch((err)=>{
                    console.error("[Shadow] Doctor thought → parallel APIs pipeline failed:", err);
                });
            }, nextDoctorMessage.id);
        } catch (error) {
            console.error("Error generating next doctor question:", error);
            setConversationStatus("idle");
            // Add error message to conversation
            const errorMessage = {
                id: "doctor-error-".concat(Date.now()),
                role: "doctor",
                content: "⚠️ Doctor could not respond. Please retry.",
                timestamp: new Date().toISOString()
            };
            const errorSession = {
                ...sessionRef.current,
                conversation: [
                    ...updatedConversation,
                    errorMessage
                ]
            };
            onSessionUpdate(errorSession);
        }
    };
    // Generate SOAP Note and Prescription (triggered by Conclude button)
    const handleConcludeConversation = async ()=>{
        try {
            var _medicalCase_nurseReport, _medicalCase_patientProfile, _medicalCase_patientProfile1, _medicalCase_patientProfile2, _medicalCase_patientProfile3, _medicalCase_patientProfile4, _medicalCase_patientProfile5, _medicalCase_patientProfile6, _medicalCase_patientProfile7, _medicalCase_patientProfile8, _medicalCase_patientProfile9, _medicalCase_patientProfile10, _medicalCase_patientProfile11, _medicalCase_patientProfile12;
            console.log('📋 [CONCLUDE] Starting SOAP note and prescription generation...');
            setShowConcludeButton(false);
            onSessionUpdate({
                ...sessionRef.current,
                diagnosisReady: false
            });
            // Step 1: Generate SOAP Note
            setIsGeneratingSOAP(true);
            // Extract vitals from various possible locations
            let vitalsData = {};
            if ((medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_nurseReport = medicalCase.nurseReport) === null || _medicalCase_nurseReport === void 0 ? void 0 : _medicalCase_nurseReport.vitals) && Object.keys(medicalCase.nurseReport.vitals).length > 0) {
                vitalsData = medicalCase.nurseReport.vitals;
            } else if ((medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.vitals) && Object.keys(medicalCase.vitals).length > 0) {
                vitalsData = medicalCase.vitals;
            } else if ((medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.vitalSigns) && Object.keys(medicalCase.vitalSigns).length > 0) {
                vitalsData = medicalCase.vitalSigns;
            }
            console.log('📊 [SOAP GENERATION] Extracted vitals:', vitalsData);
            const soapResponse = await fetch('/api/learning/generate-soap-note', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    patientInfo: {
                        name: (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile = medicalCase.patientProfile) === null || _medicalCase_patientProfile === void 0 ? void 0 : _medicalCase_patientProfile.name) || 'Patient',
                        age: (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile1 = medicalCase.patientProfile) === null || _medicalCase_patientProfile1 === void 0 ? void 0 : _medicalCase_patientProfile1.age) || (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.age) || 'Unknown',
                        gender: (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile2 = medicalCase.patientProfile) === null || _medicalCase_patientProfile2 === void 0 ? void 0 : _medicalCase_patientProfile2.gender) || (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.gender) || 'Unknown',
                        occupation: (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile3 = medicalCase.patientProfile) === null || _medicalCase_patientProfile3 === void 0 ? void 0 : _medicalCase_patientProfile3.occupation) || (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.occupation) || 'Not specified',
                        chiefComplaint: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.chiefComplaint) || (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile4 = medicalCase.patientProfile) === null || _medicalCase_patientProfile4 === void 0 ? void 0 : _medicalCase_patientProfile4.chiefComplaint) || 'Not specified',
                        symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile5 = medicalCase.patientProfile) === null || _medicalCase_patientProfile5 === void 0 ? void 0 : _medicalCase_patientProfile5.symptoms) || [],
                        vitals: vitalsData,
                        allergies: (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile6 = medicalCase.patientProfile) === null || _medicalCase_patientProfile6 === void 0 ? void 0 : _medicalCase_patientProfile6.allergies) || 'NKDA',
                        medicalHistory: (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile7 = medicalCase.patientProfile) === null || _medicalCase_patientProfile7 === void 0 ? void 0 : _medicalCase_patientProfile7.medicalHistory) || (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.medicalHistory) || 'Not specified'
                    },
                    conversation: getConversationForPrompt(),
                    doctorThoughts: doctorThoughts,
                    differentialDiagnosis: differentialDiagnosis,
                    currentCase: medicalCase,
                    reports: getAllReports()
                })
            });
            if (!soapResponse.ok) {
                throw new Error('Failed to generate SOAP note');
            }
            const soapData = await soapResponse.json();
            var _soapData_soapNote;
            const generatedSOAP = String((_soapData_soapNote = soapData.soapNote) !== null && _soapData_soapNote !== void 0 ? _soapData_soapNote : "").trim();
            if (!generatedSOAP) {
                throw new Error("SOAP note generation returned empty content");
            }
            console.log("✅ [SOAP GENERATION] SOAP note generated successfully");
            console.log("📄 [SOAP GENERATION] SOAP note length:", generatedSOAP.length);
            soapNoteRef.current = generatedSOAP;
            setSoapNote(generatedSOAP);
            setIsGeneratingSOAP(false);
            // Step 2: Extract primary diagnosis from SOAP note
            const diagnosisMatch = generatedSOAP.match(/Primary diagnosis:\s*(.+?)(?:\n\n|\n-|\n\*\*|$)/i);
            const extractedDiagnosis = diagnosisMatch ? diagnosisMatch[1].trim() : "Clinical diagnosis based on assessment";
            setPrimaryDiagnosis(extractedDiagnosis); // Store for follow-up session
            // Step 3: Generate Prescription
            setIsGeneratingPrescription(true);
            const prescriptionResponse = await fetch('/api/learning/generate-prescription', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    patientInfo: {
                        name: (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile8 = medicalCase.patientProfile) === null || _medicalCase_patientProfile8 === void 0 ? void 0 : _medicalCase_patientProfile8.name) || 'Patient',
                        age: (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile9 = medicalCase.patientProfile) === null || _medicalCase_patientProfile9 === void 0 ? void 0 : _medicalCase_patientProfile9.age) || (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.age) || 'Unknown',
                        gender: (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile10 = medicalCase.patientProfile) === null || _medicalCase_patientProfile10 === void 0 ? void 0 : _medicalCase_patientProfile10.gender) || (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.gender) || 'Unknown',
                        weight: (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile11 = medicalCase.patientProfile) === null || _medicalCase_patientProfile11 === void 0 ? void 0 : _medicalCase_patientProfile11.weight) || 'Not specified',
                        allergies: (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile12 = medicalCase.patientProfile) === null || _medicalCase_patientProfile12 === void 0 ? void 0 : _medicalCase_patientProfile12.allergies) || 'NKDA'
                    },
                    soapNote: soapData.soapNote,
                    diagnosis: extractedDiagnosis,
                    currentCase: medicalCase,
                    reports: getAllReports()
                })
            });
            if (!prescriptionResponse.ok) {
                throw new Error('Failed to generate prescription');
            }
            const prescriptionData = await prescriptionResponse.json();
            var _prescriptionData_prescription;
            const generatedRx = String((_prescriptionData_prescription = prescriptionData.prescription) !== null && _prescriptionData_prescription !== void 0 ? _prescriptionData_prescription : "").trim();
            prescriptionRef.current = generatedRx;
            setPrescription(generatedRx);
            setIsGeneratingPrescription(false);
            console.log("✅ [PRESCRIPTION GENERATION] Prescription generated successfully");
            // Step 4: Parse Plan section and extract test names (but don't generate reports yet)
            const testNames = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$services$2f$soap$2d$plan$2d$parser$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["soapPlanParserService"].parseTestsFromPlan(generatedSOAP);
            console.log("🔬 [TEST EXTRACTION] Extracted tests from SOAP Plan:", testNames);
            setExtractedTestNames(testNames);
            // Open modal only once both documents exist (prevents tab layout swap with empty body)
            setViewingDocumentType(null);
            setShowSOAPModal(true);
            console.log("✅ [CONCLUDE] SOAP and Prescription ready — modal opened", {
                soapLen: generatedSOAP.length,
                rxLen: generatedRx.length
            });
        } catch (error) {
            console.error('❌ [CONCLUDE] Error:', error);
            setIsGeneratingSOAP(false);
            setIsGeneratingPrescription(false);
            setIsGeneratingFinalReports(false);
            setShowConcludeButton(true); // Re-show button on error
        }
    };
    // Generate medical test reports (triggered by button in SOAP modal)
    const handleGenerateReports = async ()=>{
        try {
            var _medicalCase_patientProfile, _medicalCase_patientProfile1, _medicalCase_patientProfile2, _medicalCase_patientProfile3;
            console.log('🔬 [GENERATE REPORTS] Starting medical test report generation...');
            console.log('🔬 [GENERATE REPORTS] Test names to generate:', extractedTestNames);
            if (extractedTestNames.length === 0) {
                console.log('⚠️ [GENERATE REPORTS] No tests found in SOAP Plan. Skipping report generation.');
                // Still show prescription modal
                setShowSOAPModal(false);
                setShowPrescriptionModal(true);
                return;
            }
            setIsGeneratingFinalReports(true);
            const reportResults = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$services$2f$parallel$2d$report$2d$generation$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["parallelReportGenerationService"].generateReportsFromTests(extractedTestNames, {
                name: (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile = medicalCase.patientProfile) === null || _medicalCase_patientProfile === void 0 ? void 0 : _medicalCase_patientProfile.name) || 'Patient',
                age: (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile1 = medicalCase.patientProfile) === null || _medicalCase_patientProfile1 === void 0 ? void 0 : _medicalCase_patientProfile1.age) || (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.age) || 'Unknown',
                gender: (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile2 = medicalCase.patientProfile) === null || _medicalCase_patientProfile2 === void 0 ? void 0 : _medicalCase_patientProfile2.gender) || (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.gender) || 'Unknown',
                occupation: (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile3 = medicalCase.patientProfile) === null || _medicalCase_patientProfile3 === void 0 ? void 0 : _medicalCase_patientProfile3.occupation) || (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.occupation) || 'Not specified'
            }, session.conversation, doctorThoughts, differentialDiagnosis, soapNote, medicalCase, (progress)=>{
                console.log("📊 [REPORT PROGRESS] ".concat(progress.completed, "/").concat(progress.total, " - ").concat(progress.current));
            });
            // Convert successful reports to the Report format
            const generatedReports = reportResults.filter((result)=>result.success && result.report).map((result)=>{
                const r = result.report;
                const structured = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$test$2d$report$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["structuredFromApiPayload"])(r, result.testType);
                return {
                    type: structured.type,
                    summary: structured.summary,
                    fullReport: structured.fullReportMarkdown,
                    reportContent: structured.fullReportMarkdown,
                    findings: structured.findings,
                    impression: structured.impression,
                    recommendations: structured.recommendations,
                    structured,
                    reportCategory: structured.category,
                    timestamp: new Date().toISOString()
                };
            });
            setFinalReports(generatedReports);
            setIsGeneratingFinalReports(false);
            console.log("✅ [GENERATE REPORTS] Generated ".concat(generatedReports.length, " reports successfully"));
            // Close SOAP modal and show reports sequentially
            setShowSOAPModal(false);
            setIsViewingIndividualReport(false); // Sequential viewing mode
            if (generatedReports.length > 0) {
                setCurrentReportIndex(0); // Start showing first report
            }
        } catch (error) {
            console.error('❌ [GENERATE REPORTS] Error generating reports:', error);
            setIsGeneratingFinalReports(false);
            // Close modal even on error
            setShowSOAPModal(false);
        }
    };
    // Handle next action after SOAP modal (without generating reports - deprecated)
    const handleSOAPNext = ()=>{
        setShowSOAPModal(false);
        setShowPrescriptionModal(true);
    };
    // Handle next action after Prescription modal
    const handlePrescriptionNext = ()=>{
        setShowPrescriptionModal(false);
        if (finalReports.length > 0) {
            setCurrentReportIndex(0);
        }
    };
    // Handle next report
    const handleNextReport = ()=>{
        if (currentReportIndex < finalReports.length - 1) {
            setCurrentReportIndex(currentReportIndex + 1);
        } else {
            // All reports viewed, show consultation complete modal
            setCurrentReportIndex(-1);
            setShowConsultationCompleteModal(true);
        }
    };
    // Handle previous report
    const handlePreviousReport = ()=>{
        if (currentReportIndex > 0) {
            setCurrentReportIndex(currentReportIndex - 1);
        }
    };
    // Generate final AI conclusion message when conversation should terminate
    // Handle moving to follow-up consultation session
    const handleMoveToFollowUpSession = async ()=>{
        try {
            var _medicalCase_patientProfile, _medicalCase_patientProfile1, _medicalCase_patientProfile2;
            console.log('🔄 [FOLLOW-UP] Starting transition to follow-up consultation...');
            // Step 1: Preserve initial session data
            const initialData = {
                conversation: [
                    ...sessionRef.current.conversation
                ],
                soapNote: soapNote || '',
                prescription: prescription || '',
                reports: finalReports || [],
                differentialDiagnosis: [
                    ...differentialDiagnosis
                ],
                doctorThoughts: [
                    ...doctorThoughts
                ],
                timestamp: new Date().toISOString()
            };
            console.log('📊 [FOLLOW-UP] Initial session data preserved:', {
                conversationLength: initialData.conversation.length,
                hasSOAP: !!initialData.soapNote,
                hasPrescription: !!initialData.prescription,
                reportsCount: initialData.reports.length
            });
            // Count at end of initial visit (DB keeps full transcript; metadata uses this to split on resume).
            const initialMessageCount = initialData.conversation.length;
            const shadowFollowUpFields = {
                shadowPhase: "follow-up",
                shadowInitialMessageCount: initialMessageCount,
                shadowInitialSnapshot: initialData,
                shadowSoapNote: initialData.soapNote,
                shadowPrescription: initialData.prescription,
                diagnosisReady: false,
                isComplete: false,
                lastSyncedMessageCount: 0
            };
            resetFollowUpConsultationUi();
            isDiagnosisReadyRef.current = false;
            onSessionUpdate({
                ...sessionRef.current,
                ...shadowFollowUpFields
            });
            // Step 2: Move to follow-up phase in store
            if (typeof moveToFollowUp === 'function') {
                moveToFollowUp(initialData);
            } else {
                // Fallback: directly set state if action not available (older store shape)
                __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeStore"].setState({
                    sessionPhase: 'follow-up',
                    initialSessionData: initialData
                });
            }
            // Step 3: Close the consultation complete modal
            setShowConsultationCompleteModal(false);
            // Step 4: Generate follow-up greeting from AI
            console.log('👋 [FOLLOW-UP] Generating AI greeting...');
            const greetingResponse = await fetch('/api/learning/follow-up-greeting', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    patientInfo: {
                        name: (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile = medicalCase.patientProfile) === null || _medicalCase_patientProfile === void 0 ? void 0 : _medicalCase_patientProfile.name) || 'Patient',
                        age: (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile1 = medicalCase.patientProfile) === null || _medicalCase_patientProfile1 === void 0 ? void 0 : _medicalCase_patientProfile1.age) || (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.age) || 'Unknown',
                        gender: (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile2 = medicalCase.patientProfile) === null || _medicalCase_patientProfile2 === void 0 ? void 0 : _medicalCase_patientProfile2.gender) || (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.gender) || 'Unknown'
                    },
                    soapNote: initialData.soapNote,
                    prescription: initialData.prescription,
                    reports: initialData.reports,
                    previousDiagnosis: primaryDiagnosis || 'Clinical assessment completed',
                    daysSinceLastVisit: 7
                })
            });
            if (!greetingResponse.ok) {
                throw new Error('Failed to generate follow-up greeting');
            }
            const { greeting } = await greetingResponse.json();
            console.log('✅ [FOLLOW-UP] Greeting generated:', greeting.substring(0, 100));
            // Clear initial-session messages from the live thread before the follow-up greeting
            onSessionUpdate({
                ...sessionRef.current,
                ...shadowFollowUpFields,
                conversation: [],
                isFollowUp: true
            });
            // Stream greeting first, then persist (avoids duplicate bubble + saved message)
            const greetingId = "follow-up-greeting-".concat(Date.now());
            const greetingMessage = {
                id: greetingId,
                role: "doctor",
                content: greeting,
                timestamp: new Date().toISOString(),
                isFollowUp: true
            };
            streamText(greeting, "doctor", ()=>{
                onSessionUpdate({
                    ...sessionRef.current,
                    ...shadowFollowUpFields,
                    conversation: [
                        greetingMessage
                    ],
                    isFollowUp: true
                });
                clearStreaming();
                if (conversationMode === "manual") {
                    addConversationState([
                        greetingMessage
                    ], [], []);
                }
            }, greetingId);
            // Step 8: Restore SOAP/Prescription from initial session data (keep them visible in follow-up)
            // These should remain available from the initial consultation
            if (initialData.soapNote) {
                soapNoteRef.current = initialData.soapNote;
                setSoapNote(initialData.soapNote);
                console.log('✅ [FOLLOW-UP] Restored SOAP note from initial session');
            }
            if (initialData.prescription) {
                prescriptionRef.current = initialData.prescription;
                setPrescription(initialData.prescription);
                console.log('✅ [FOLLOW-UP] Restored prescription from initial session');
            }
            // Keep final reports from initial session as well
            if (initialData.reports && initialData.reports.length > 0) {
                setFinalReports(initialData.reports);
                console.log('✅ [FOLLOW-UP] Restored', initialData.reports.length, 'reports from initial session');
            }
            setExtractedTestNames([]);
            resetFollowUpConsultationUi();
            // Step 9: Reset conversation controls
            setConversationStatus('idle');
            setIsProcessing(false);
            setIsPaused(false);
            setConversationPaused(false);
            // Step 10: Clear differential diagnosis and doctor thoughts for fresh follow-up
            setDifferentialDiagnosis([]);
            setDoctorThoughts([]);
            // Step 11: Reset conversation states tracking
            if (conversationStatesRef.current) {
                conversationStatesRef.current = [];
                setCurrentStateIndex(0);
                console.log('🔄 [FOLLOW-UP] Reset conversation states');
            }
            console.log('✅ [FOLLOW-UP] Transition complete - ready for follow-up consultation');
            // Step 13: Auto-trigger continuation after a brief delay (if in auto mode)
            if (conversationMode === 'auto') {
                setTimeout(()=>{
                    console.log('🔄 [FOLLOW-UP] Auto-continuing conversation after greeting');
                    continueConversation();
                }, 2000); // Wait 2 seconds after greeting
            }
        } catch (error) {
            console.error('❌ [FOLLOW-UP] Error transitioning to follow-up:', error);
            alert('Failed to start follow-up consultation. Please try again.');
        }
    };
    const generateFinalDoctorConclusion = async (conversation)=>{
        if (isDiagnosisReadyRef.current) {
            setShowConcludeButton(true);
            return;
        }
        markConversationEnding();
        try {
            console.log('🎬 [FINAL CONCLUSION] Generating AI conclusion message...');
            const isFollowUpSession = getCurrentSessionPhase() === "follow-up";
            const response = await fetch('/api/learning/doctor-question', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    caseId: session.caseId,
                    currentCase: medicalCase,
                    patientInfo: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.patientProfile) || session.patientProfile,
                    conversation: isFollowUpSession ? getConversationForPrompt() : conversation,
                    reports: mapReportsForPrompt(isFollowUpSession ? getReportsForPrompt() : []),
                    disease: session.disease,
                    mode: getCurrentSessionPhase(),
                    isFollowUp: isFollowUpSession,
                    isConclusion: true,
                    ...isFollowUpSession ? getShadowFollowUpApiExtras() : {},
                    ...isFollowUpSession ? {} : {
                        instruction: "Based on the comprehensive conversation history, you have gathered sufficient clinical information to make a diagnosis. Generate a brief, professional conclusion statement indicating that you have enough information and will now formulate your assessment. The statement should:\n- Acknowledge the information gathered\n- Be empathetic and professional\n- Indicate readiness to conclude the consultation\n- Be 2-3 sentences maximum\nDo NOT ask any more questions. This is a conclusion statement only."
                    }
                })
            });
            if (!response.ok) {
                throw new Error('Failed to generate conclusion');
            }
            const data = await response.json();
            const conclusionText = data.question || data.nextQuestion || "I believe I have gathered enough information to make a comprehensive assessment of your condition. Let me conclude our consultation.";
            console.log('✅ [FINAL CONCLUSION] AI conclusion generated:', conclusionText);
            // Add the AI-generated conclusion to conversation
            const finalDoctorMessage = {
                id: "msg-final-".concat(Date.now()),
                role: "doctor",
                content: conclusionText,
                timestamp: new Date().toISOString()
            };
            const updatedConversation = [
                ...conversation,
                finalDoctorMessage
            ];
            console.log('📝 [FINAL CONCLUSION] Final conversation length:', updatedConversation.length);
            if (isFollowUpSession) {
                onSessionUpdate({
                    ...sessionRef.current,
                    conversation: updatedConversation
                });
                setConversationStatus("idle");
                console.log('✅ [FINAL CONCLUSION] Follow-up wrap-up complete — use Complete Consultation');
                return;
            }
            console.log('🎯 [FINAL CONCLUSION] Setting showConcludeButton to TRUE');
            activateDiagnosisReadyUi({
                persistSession: false
            });
            onSessionUpdate({
                ...sessionRef.current,
                conversation: updatedConversation,
                diagnosisReady: true,
                isComplete: false
            });
            console.log('✅ [FINAL CONCLUSION] State updates complete - Conclude button should now be visible');
        } catch (error) {
            console.error('❌ [FINAL CONCLUSION] Error generating conclusion:', error);
            const isFollowUpSession = getCurrentSessionPhase() === "follow-up";
            // Fallback to hardcoded message if API fails
            const fallbackMessage = {
                id: "msg-final-".concat(Date.now()),
                role: "doctor",
                content: isFollowUpSession ? "Thank you for coming back to review your results with me. We've covered the key findings and next steps — please reach out if anything changes before your next appointment." : "I believe I have gathered enough information to make a comprehensive assessment of your condition. Let me conclude our consultation.",
                timestamp: new Date().toISOString()
            };
            const updatedConversation = [
                ...conversation,
                fallbackMessage
            ];
            if (isFollowUpSession) {
                onSessionUpdate({
                    ...sessionRef.current,
                    conversation: updatedConversation
                });
                return;
            }
            activateDiagnosisReadyUi({
                persistSession: false
            });
            onSessionUpdate({
                ...sessionRef.current,
                conversation: updatedConversation,
                diagnosisReady: true,
                isComplete: false
            });
        }
    };
    // Check if conversation should be terminated (deduped; conclusion wins over in-flight turn APIs)
    const checkConversationTermination = async (conversation)=>{
        if (isConsultationEnding()) return true;
        if (terminationCheckPromiseRef.current) {
            return terminationCheckPromiseRef.current;
        }
        const runCheck = async ()=>{
            try {
                if (isConsultationEnding()) return true;
                const currentPhase = getCurrentSessionPhase();
                const isFollowUpSession = currentPhase === "follow-up";
                const doctorMessages = conversation.filter((msg)=>msg.role === "doctor").length;
                const patientMessages = conversation.filter((msg)=>msg.role === "patient").length;
                const exchanges = Math.min(doctorMessages, patientMessages);
                if (!isFollowUpSession && exchanges < 2) {
                    return false;
                }
                if (isFollowUpSession && (conversation.length < 4 || exchanges < 2)) {
                    return false;
                }
                const context = {
                    caseId: session.caseId,
                    disease: session.disease,
                    symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
                    patientProfile: session.patientProfile,
                    conversationHistory: conversation,
                    nurseReport: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.nurseReport) || null,
                    mode: currentPhase,
                    isFollowUp: isFollowUpSession,
                    ...isFollowUpSession ? {
                        reports: mapReportsForPrompt(getReportsForPrompt()),
                        ...getShadowFollowUpApiExtras()
                    } : {}
                };
                const decision = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$services$2f$conversation$2d$termination$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["conversationTerminationService"].shouldTerminateConversation(context);
                console.log("🔍 Termination decision:", decision);
                setTerminationDecision(decision);
                if (!decision.shouldTerminate) return false;
                console.log("✅ Termination approved — conclusion overrides any in-flight doctor/patient/student responses");
                markConversationEnding();
                await generateFinalDoctorConclusion(conversation);
                return true;
            } catch (error) {
                console.error("Error checking conversation termination:", error);
                return false;
            }
        };
        const promise = runCheck();
        terminationCheckPromiseRef.current = promise;
        try {
            return await promise;
        } finally{
            if (terminationCheckPromiseRef.current === promise) {
                terminationCheckPromiseRef.current = null;
            }
        }
    };
    /** After a patient reply: terminate with conclusion or ask the next doctor question. */ const proceedAfterPatientTurn = async (conversation, opts)=>{
        if (isConsultationEnding()) return;
        const ended = await checkConversationTermination(conversation);
        if (ended || isConsultationEnding()) return;
        if (studentQuestionMode || conversationPaused || isPaused) {
            pauseConversation();
            return;
        }
        const askNext = (opts === null || opts === void 0 ? void 0 : opts.forceNextDoctor) === true || conversationMode === "auto";
        if (askNext) {
            await continueWithNextDoctorQuestion(conversation);
        } else {
            pauseConversation();
        }
    };
    // Intelligent Report Detection and Handling (legacy - for pattern matching)
    const detectAndHandleReportRecommendations = async (doctorThought, conversationHistory)=>{
        try {
            console.log("🔍 [REPORT DETECTION] Analyzing doctor thought:", doctorThought);
            // Analyze doctor's thought for test recommendations
            const detectionResult = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$services$2f$report$2d$detection$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["reportDetectionService"].analyzeDoctorThought(doctorThought, false);
            console.log("🔍 [REPORT DETECTION] Detection result:", {
                hasRecommendations: detectionResult.hasRecommendations,
                detectedTestsCount: detectionResult.detectedTests.length,
                detectedTests: detectionResult.detectedTests
            });
            if (detectionResult.hasRecommendations && detectionResult.detectedTests.length > 0) {
                console.log("🔍 [REPORT DETECTION] ✅ Detected test recommendations:", detectionResult.detectedTests);
                // Get patient ID for duplicate checking
                const patientId = (session === null || session === void 0 ? void 0 : session.caseId) || (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.id) || "patient-".concat(Date.now());
                // Check for duplicates and filter out already available tests
                const filteredTests = [];
                const duplicateNotes = [];
                for (const test of detectionResult.detectedTests){
                    try {
                        const duplicateCheck = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$services$2f$duplicate$2d$test$2d$prevention$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["duplicateTestPreventionService"].checkForDuplicate({
                            testType: test.type,
                            patientId,
                            specificTestName: test.type
                        });
                        if (duplicateCheck.isDuplicate) {
                            console.log("🚫 [DUPLICATE PREVENTION] Preventing duplicate ".concat(test.type, " request"));
                            duplicateNotes.push(duplicateCheck.systemNote || "[SYSTEM NOTE: ".concat(test.type, " report already available in patient records.]"));
                        // Note: System note added to duplicate prevention (no longer using context manager)
                        } else {
                            console.log("✅ [DUPLICATE PREVENTION] ".concat(test.type, " is available for generation"));
                            filteredTests.push(test);
                        }
                    } catch (error) {
                        console.error("❌ [DUPLICATE PREVENTION] Error checking ".concat(test.type, ":"), error);
                        // If duplicate check fails, allow the test to proceed
                        filteredTests.push(test);
                    }
                }
                // Show duplicate notes if any
                if (duplicateNotes.length > 0) {
                    console.log("📝 [DUPLICATE PREVENTION] Duplicate notes:", duplicateNotes);
                // You could show these notes in the UI if needed
                }
                // Only proceed if there are tests that can be generated
                if (filteredTests.length > 0) {
                    console.log("🔍 [REPORT DETECTION] ✅ Filtered tests available for generation:", filteredTests);
                    // Store filtered detection results
                    setDetectedTests(filteredTests);
                    setCurrentDoctorThought(doctorThought);
                    console.log("🔍 [REPORT DETECTION] State updated - filteredTests:", filteredTests.length);
                    console.log("🔍 [REPORT DETECTION] Showing smart popup for user selection");
                    console.log("🔍 [REPORT DETECTION] Setting showSmartReportPopup to true");
                    // Show smart popup for user selection
                    setShowSmartReportPopup(true);
                    setConversationPaused(true);
                    console.log("🔍 [REPORT DETECTION] Popup state set - should show popup now");
                } else {
                    console.log("🔍 [REPORT DETECTION] ❌ All detected tests are duplicates - no new tests to generate");
                }
            } else {
                console.log("🔍 [REPORT DETECTION] ❌ No test recommendations detected");
            }
        } catch (error) {
            console.error("❌ [REPORT DETECTION] Error in report detection:", error);
        }
    };
    // Handle generating selected reports
    const handleGenerateSelectedReports = async (selectedTests)=>{
        if (selectedTests.length === 0) return;
        setIsGeneratingMultipleReports(true);
        setShowSmartReportPopup(false);
        setShowGeneratedReports(true);
        try {
            var _propMedicalCase_patientProfile, _propMedicalCase_patientProfile1, _propMedicalCase_patientProfile2, _propMedicalCase_patientProfile3, _propMedicalCase_patientProfile4, _propMedicalCase_patientProfile5, _propMedicalCase_patientProfile6, _propMedicalCase_patientProfile7, _propMedicalCase_patientProfile8, _propMedicalCase_patientProfile9;
            // Build comprehensive patient info for report generation
            const patientInfo = {
                // Basic demographics
                name: (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : (_propMedicalCase_patientProfile = propMedicalCase.patientProfile) === null || _propMedicalCase_patientProfile === void 0 ? void 0 : _propMedicalCase_patientProfile.name) || 'Patient',
                age: (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : (_propMedicalCase_patientProfile1 = propMedicalCase.patientProfile) === null || _propMedicalCase_patientProfile1 === void 0 ? void 0 : _propMedicalCase_patientProfile1.age) || 45,
                gender: (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : (_propMedicalCase_patientProfile2 = propMedicalCase.patientProfile) === null || _propMedicalCase_patientProfile2 === void 0 ? void 0 : _propMedicalCase_patientProfile2.gender) || 'Unknown',
                // Current presentation
                chiefComplaint: (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : propMedicalCase.chiefComplaint) || (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : (_propMedicalCase_patientProfile3 = propMedicalCase.patientProfile) === null || _propMedicalCase_patientProfile3 === void 0 ? void 0 : _propMedicalCase_patientProfile3.chiefComplaint) || 'Not specified',
                symptoms: (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : propMedicalCase.symptoms) || [],
                disease: (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : propMedicalCase.diseaseName) || (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : propMedicalCase.disease) || 'Under investigation',
                // Medical history
                medicalHistory: Array.isArray(propMedicalCase === null || propMedicalCase === void 0 ? void 0 : propMedicalCase.history) ? propMedicalCase.history.join(', ') : (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : propMedicalCase.history) || 'Not specified',
                pastMedicalHistory: (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : (_propMedicalCase_patientProfile4 = propMedicalCase.patientProfile) === null || _propMedicalCase_patientProfile4 === void 0 ? void 0 : _propMedicalCase_patientProfile4.pastMedicalHistory) || 'Not specified',
                familyHistory: (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : (_propMedicalCase_patientProfile5 = propMedicalCase.patientProfile) === null || _propMedicalCase_patientProfile5 === void 0 ? void 0 : _propMedicalCase_patientProfile5.familyHistory) || 'Not specified',
                socialHistory: (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : (_propMedicalCase_patientProfile6 = propMedicalCase.patientProfile) === null || _propMedicalCase_patientProfile6 === void 0 ? void 0 : _propMedicalCase_patientProfile6.socialHistory) || 'Not specified',
                medications: (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : (_propMedicalCase_patientProfile7 = propMedicalCase.patientProfile) === null || _propMedicalCase_patientProfile7 === void 0 ? void 0 : _propMedicalCase_patientProfile7.medications) || 'Not specified',
                allergies: (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : (_propMedicalCase_patientProfile8 = propMedicalCase.patientProfile) === null || _propMedicalCase_patientProfile8 === void 0 ? void 0 : _propMedicalCase_patientProfile8.allergies) || 'None known',
                // Clinical data
                vitals: (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : propMedicalCase.vitalSigns) || {},
                physicalExam: (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : propMedicalCase.physicalExam) || 'Not performed',
                // Additional context
                occupation: (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : (_propMedicalCase_patientProfile9 = propMedicalCase.patientProfile) === null || _propMedicalCase_patientProfile9 === void 0 ? void 0 : _propMedicalCase_patientProfile9.occupation) || 'Not specified'
            };
            const results = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$services$2f$parallel$2d$report$2d$generation$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["parallelReportGenerationService"].generateReports(selectedTests, patientInfo, session.conversation || [], currentDoctorThought, (session === null || session === void 0 ? void 0 : session.caseId) || (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : propMedicalCase.id) || "patient-".concat(Date.now()), (progress)=>{
                setGenerationProgress(progress);
            });
            // Process successful results
            const successfulReports = results.filter((result)=>result.success && result.report).map((result)=>{
                var _propMedicalCase_patientProfile, _propMedicalCase_patientProfile1, _propMedicalCase_patientProfile2;
                return {
                    id: "report-".concat(Date.now(), "-").concat(Math.random().toString(36).substr(2, 9)),
                    reportType: result.testType,
                    reportContent: result.report,
                    patientInfo: {
                        name: (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : (_propMedicalCase_patientProfile = propMedicalCase.patientProfile) === null || _propMedicalCase_patientProfile === void 0 ? void 0 : _propMedicalCase_patientProfile.name) || 'Patient',
                        age: (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : (_propMedicalCase_patientProfile1 = propMedicalCase.patientProfile) === null || _propMedicalCase_patientProfile1 === void 0 ? void 0 : _propMedicalCase_patientProfile1.age) || 45,
                        gender: (propMedicalCase === null || propMedicalCase === void 0 ? void 0 : (_propMedicalCase_patientProfile2 = propMedicalCase.patientProfile) === null || _propMedicalCase_patientProfile2 === void 0 ? void 0 : _propMedicalCase_patientProfile2.gender) || 'Unknown'
                    },
                    timestamp: new Date().toISOString(),
                    doctorThoughtContext: currentDoctorThought
                };
            });
            // Convert to shadow mode report format with new structured content
            // Calculate questionIndex - count doctor messages in conversation (conversation alternates doctor/patient)
            const currentQuestionIndex = Math.floor(session.conversation.length / 2);
            const shadowModeReports = successfulReports.map((report)=>{
                const raw = report.reportContent;
                const structured = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$test$2d$report$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["structuredFromApiPayload"])(raw, report.reportType);
                return {
                    type: structured.type,
                    summary: structured.summary,
                    fullReport: structured.fullReportMarkdown,
                    reportContent: structured.fullReportMarkdown,
                    findings: structured.findings,
                    impression: structured.impression,
                    structured,
                    reportCategory: structured.category,
                    timestamp: report.timestamp,
                    questionIndex: currentQuestionIndex,
                    conversationLength: session.conversation.length
                };
            });
            // Add reports to cache
            shadowModeReports.forEach((report)=>{
                addReportToCache(report);
                console.log("📋 [SHADOW STORE] Added report to cache:", report.type, "for question index:", report.questionIndex);
            });
            // Verify reports were added
            const allReportsAfter = getAllReports();
            console.log("📋 [SHADOW STORE] Total reports after adding:", allReportsAfter.length);
            console.log("📋 [SHADOW STORE] All reports:", allReportsAfter.map((r)=>({
                    type: r.type,
                    timestamp: r.timestamp
                })));
            // Insert report state into timeline
            console.log("🧾 [STATE] Inserting report state (".concat(shadowModeReports.length, " reports)"));
            addReportState(shadowModeReports, currentDoctorThought);
            // Report states are now automatically available through shadow mode store
            console.log("📋 [REPORTS] Reports saved to shadow mode store:", shadowModeReports.length, "reports");
            console.log("📋 [REPORT GENERATION] Successfully generated and cached reports:", successfulReports.length);
        } catch (error) {
            console.error("Error generating reports:", error);
        } finally{
            setIsGeneratingMultipleReports(false);
        }
    };
    // Handle continue conversation after reports
    const handleContinueAfterReports = ()=>{
        setShowGeneratedReports(false);
        setConversationPaused(false);
        console.log("🔄 Conversation resumed with new report context");
    };
    const handleGoToDashboardAfterFollowUp = async ()=>{
        if (getCurrentSessionPhase() !== "follow-up") return;
        if (isFinalizingShadowCase) return;
        setIsFinalizingShadowCase(true);
        try {
            if (onFinalizeShadowCase) {
                await onFinalizeShadowCase();
            }
            setShowConsultationCompleteModal(false);
            setShowConsultationCompletedModal(false);
            window.location.href = "/dashboard";
        } catch (error) {
            console.error("[Shadow] Failed to finalize case before dashboard:", error);
            setIsFinalizingShadowCase(false);
        }
    };
    // Generate real-time doctor thoughts
    const generateDoctorThought = async (context, conversationHistory)=>{
        if (isGeneratingThought) return doctorThoughts;
        // Check if conversation is paused for report generation
        if (conversationPaused) {
            console.log("Conversation paused for report generation");
            return doctorThoughts;
        }
        setIsGeneratingThought(true);
        setCurrentThought("");
        // Use consistent patient ID across all API calls
        const consistentPatientId = (session === null || session === void 0 ? void 0 : session.caseId) || (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.id) || "patient-".concat(Date.now());
        console.log('🔍 [DOCTOR THOUGHT] Using consistent patient ID:', consistentPatientId);
        try {
            var _medicalCase_patientProfile;
            const response = await fetch("/api/learning/doctor-thought", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    context,
                    conversation: getConversationForPrompt(),
                    currentCase: medicalCase,
                    patientInfo: {
                        age: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.age) || "Not specified",
                        gender: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.gender) || "Not specified",
                        name: (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_patientProfile = medicalCase.patientProfile) === null || _medicalCase_patientProfile === void 0 ? void 0 : _medicalCase_patientProfile.name) || "Patient",
                        occupation: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.occupation) || "Not specified"
                    },
                    instruction: "Generate exactly 2 lines of focused clinical reasoning that synthesizes all available patient data (conversation history, patient info, reports). Be concise but comprehensive - think like a senior attending physician making a quick but thorough assessment.",
                    medicalReport: medicalReport || null,
                    reports: mapReportsForPrompt(getCurrentSessionPhase() === 'follow-up' ? getReportsForPrompt() : []),
                    mode: getCurrentSessionPhase(),
                    isFollowUp: getCurrentSessionPhase() === 'follow-up',
                    patientId: consistentPatientId
                })
            });
            if (!response.ok) {
                throw new Error("Failed to generate doctor thought");
            }
            const { thought, redFlags, fullResponse } = await response.json();
            console.log("🔍 [DOCTOR THOUGHT] Received response:", {
                thought,
                redFlags
            });
            // Add thought to history
            const newThought = {
                time: new Date().toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: false
                }),
                thought: thought
            };
            const updatedThoughts = [
                ...doctorThoughts,
                newThought
            ];
            setDoctorThoughts(updatedThoughts);
            setCurrentThought(thought);
            // Store thought with the current conversation length as key
            const conversationKey = session.conversation.length.toString();
            setHistoricalThoughts((prev)=>{
                const newMap = new Map(prev);
                // Store only the thoughts for this specific conversation point
                const existingThoughts = newMap.get(conversationKey) || [];
                newMap.set(conversationKey, [
                    ...existingThoughts,
                    newThought
                ]);
                return newMap;
            });
            setIsGeneratingThought(false);
            return updatedThoughts;
        } catch (error) {
            console.error("Error generating doctor thought:", error);
            setCurrentThought("Analyzing patient presentation...");
            setIsGeneratingThought(false);
            return doctorThoughts;
        }
    };
    const evaluateWithAISupervisor = async (question, role)=>{
        if (!aiSupervisorEnabled) return null;
        // Check if conversation is paused for report generation
        if (conversationPaused) {
            console.log("Conversation paused for report generation");
            return null;
        }
        const startTime = Date.now();
        setIsEvaluating(true);
        try {
            const context = {
                disease: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.disease) || session.disease,
                symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
                patientProfile: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.patientProfile) || session.patientProfile,
                conversationHistory: session.conversation || []
            };
            const response = await fetch("/api/learning/ai-supervisor", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    question,
                    role,
                    context
                })
            });
            const responseTime = Date.now() - startTime;
            console.log("🛡️ AI Supervisor API Response Time: ".concat(responseTime, "ms"));
            if (!response.ok) {
                throw new Error("Failed to evaluate with AI supervisor");
            }
            const { evaluation } = await response.json();
            if (evaluation.shouldIntervene) {
                const speakerRole = role === "student" ? "student" : role === "patient" ? "patient" : "doctor";
                return recordSupervisorIntervention({
                    role: speakerRole,
                    question,
                    reason: evaluation.interventionReason,
                    content: evaluation.content
                });
            }
            return null;
        } catch (error) {
            console.error("Error evaluating with AI supervisor:", error);
            return null;
        } finally{
            setIsEvaluating(false);
        }
    };
    // Test API connectivity (simplified - no doctor thought call)
    const testAPIConnectivity = async ()=>{
        try {
            // Simple connectivity test without making actual API calls
            console.log("🔍 API Connectivity Test - Skipping actual API call to prevent duplicate doctor thought calls");
            return true; // Assume API is available
        } catch (error) {
            console.error("🔍 API Connectivity Test - Error:", error);
            return false;
        }
    };
    // Track last message that triggered API calls to prevent duplicates
    const lastAPITriggerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const studentQuestionSubmitRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    // Parallel API calls after doctor question or patient response
    const handleParallelAPICalls = async (message, conversationHistory)=>{
        const startTime = Date.now();
        console.log("🚀 Starting parallel API calls after ".concat(message.role, " message..."));
        console.log("📝 Message content:", message.content);
        console.log("📊 Conversation history length:", conversationHistory.length);
        var _message_id;
        // Prevent duplicate API calls for the same message
        const messageKey = "".concat((_message_id = message.id) !== null && _message_id !== void 0 ? _message_id : message.timestamp, "-").concat(message.role);
        if (lastAPITriggerRef.current === messageKey) {
            console.log("BLOCKED: Duplicate API call prevented for message:", messageKey);
            return differentialDiagnosis;
        }
        lastAPITriggerRef.current = messageKey;
        // Check if conversation is paused - block API calls
        if (isPaused || conversationPaused) {
            console.log("BLOCKED: Conversation paused - skipping API calls");
            return differentialDiagnosis;
        }
        // Check network connectivity
        if (!navigator.onLine) {
            console.warn("⚠️ Network is offline - skipping API calls");
            return differentialDiagnosis;
        }
        // Test API connectivity first
        const isAPIAvailable = await testAPIConnectivity();
        if (!isAPIAvailable) {
            console.warn("⚠️ API is not available - skipping API calls");
            return differentialDiagnosis;
        }
        // Prepare context for all API calls
        const safeConversation = sanitizeConversationForApi(conversationHistory);
        const context = {
            caseId: session.caseId,
            disease: session.disease,
            symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
            patientProfile: session.patientProfile,
            conversationHistory: safeConversation
        };
        // Variable to capture the latest diagnosis from API
        let latestDiagnosis = differentialDiagnosis;
        // Create all API calls as promises
        const apiCalls = [];
        // 1. AI Supervisor Evaluation
        if (aiSupervisorEnabled) {
            apiCalls.push((async ()=>{
                const startTime = Date.now();
                try {
                    const response = await fetch("/api/learning/ai-supervisor", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            question: message.content,
                            role: message.role,
                            context: {
                                disease: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.disease) || session.disease,
                                symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
                                patientProfile: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.patientProfile) || session.patientProfile,
                                conversationHistory: safeConversation
                            }
                        })
                    });
                    const responseTime = Date.now() - startTime;
                    console.log("🛡️ AI Supervisor API Response Time: ".concat(responseTime, "ms"));
                    if (response.ok) {
                        const { evaluation } = await response.json();
                        if (evaluation.shouldIntervene) {
                            const speakerRole = message.role === "student" ? "student" : message.role === "patient" ? "patient" : "doctor";
                            recordSupervisorIntervention({
                                role: speakerRole,
                                question: message.content,
                                messageId: message.id,
                                reason: evaluation.interventionReason,
                                content: evaluation.content
                            });
                        }
                    } else {
                        console.warn("AI Supervisor API returned non-ok status:", response.status);
                    }
                } catch (error) {
                    console.error("AI Supervisor API Error:", error);
                // Don't throw - let other API calls continue
                }
            })());
        }
        // Doctor Thought is now handled separately in the main conversation flow
        // This ensures the correct sequence: doctor question -> doctor thought -> differential diagnosis -> patient response
        // 2. Differential Diagnosis Update (Optimized)
        apiCalls.push((async ()=>{
            const startTime = Date.now();
            console.log("🔍 [DIFFERENTIAL DIAGNOSIS] Starting optimized differential diagnosis generation...");
            // Add loading state immediately
            setDifferentialDiagnosis([
                {
                    condition: "Analyzing...",
                    probability: 0,
                    reason: "Generating differential diagnosis",
                    category: "loading"
                }
            ]);
            // Optimize: Only send recent context (last 3 exchanges)
            const recentConversation = sanitizeConversationForApi(conversationHistory.slice(-6), 8, 3500);
            const optimizedContext = {
                ...context,
                conversationHistory: recentConversation
            };
            const requestBody = {
                context: optimizedContext,
                conversation: recentConversation,
                currentCase: medicalCase ? {
                    id: medicalCase.id,
                    disease: medicalCase.disease,
                    chiefComplaint: medicalCase.chiefComplaint,
                    symptoms: medicalCase.symptoms || [],
                    specialty: medicalCase.specialty,
                    patientProfile: medicalCase.patientProfile
                } : null,
                medicalReport: null
            };
            try {
                // Use regular API for consistency
                const response = await fetch("/api/learning/differential-diagnosis", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        ...requestBody,
                        // Ensure follow-up sends reports; initial can omit
                        reports: mapReportsForPrompt(getCurrentSessionPhase() === 'follow-up' ? getReportsForPrompt() : []),
                        mode: getCurrentSessionPhase(),
                        isFollowUp: getCurrentSessionPhase() === 'follow-up' // Always pass isFollowUp
                    })
                });
                if (!response.ok) {
                    console.warn("⚠️ [DIFFERENTIAL DIAGNOSIS] HTTP ".concat(response.status, " — keeping prior list"));
                    const prior = getPriorDifferentialDiagnosis();
                    if (prior.length > 0) {
                        setDifferentialDiagnosis(prior);
                        latestDiagnosis = prior;
                    }
                    return;
                }
                const { diagnosis, degraded } = await response.json();
                const responseTime = Date.now() - startTime;
                if (degraded === true) {
                    console.warn("⚠️ [DIFFERENTIAL DIAGNOSIS] Degraded — keeping prior list");
                    const prior = getPriorDifferentialDiagnosis();
                    if (prior.length > 0) {
                        setDifferentialDiagnosis(prior);
                        latestDiagnosis = prior;
                    }
                    return;
                }
                if (Array.isArray(diagnosis) && diagnosis.length > 0) {
                    setDifferentialDiagnosis(diagnosis);
                    latestDiagnosis = diagnosis; // Capture for immediate return
                    // Store diagnosis with the current conversation length as key
                    const conversationKey = session.conversation.length.toString();
                    setHistoricalDiagnosis((prev)=>{
                        const newMap = new Map(prev);
                        newMap.set(conversationKey, diagnosis);
                        return newMap;
                    });
                    console.log("🔍 Differential Diagnosis Complete:", diagnosis);
                } else {
                    console.error("❌ Diagnosis is not an array:", diagnosis);
                    setDifferentialDiagnosis([]);
                    latestDiagnosis = [];
                }
            } catch (error) {
                console.error("Differential Diagnosis API Error:", error);
                const prior = getPriorDifferentialDiagnosis();
                if (prior.length > 0) {
                    setDifferentialDiagnosis(prior);
                    latestDiagnosis = prior;
                } else {
                    setDifferentialDiagnosis([]);
                    latestDiagnosis = [];
                }
            }
        })());
        // Note: Patient Response Generation is handled separately in the main conversation flow
        // This parallel API call is only for doctor questions, not patient responses
        // Execute all API calls in parallel with extended timeout for streaming
        console.log("🚀 Executing ".concat(apiCalls.length, " optimized parallel API calls..."));
        try {
            await Promise.race([
                Promise.allSettled(apiCalls),
                new Promise((resolve)=>setTimeout(resolve, 60_000))
            ]);
            const totalTime = Date.now() - startTime;
            console.log("✅ All optimized parallel API calls completed in: ".concat(totalTime, "ms"));
            console.log("📊 Returning diagnosis with ".concat(latestDiagnosis.length, " items"));
            // Return the captured diagnosis from API for immediate use
            return latestDiagnosis;
        } catch (error) {
            console.error("Error in optimized parallel API calls:", error);
            console.error("Error details:", error instanceof Error ? error.message : "Unknown error");
            // Don't throw - let the conversation continue
            return latestDiagnosis;
        }
    };
    const handleStudentQuestion = async ()=>{
        const trimmed = studentQuestionInput.trim();
        if (!trimmed || isProcessing || studentQuestionSubmitRef.current) return;
        // Check if conversation is paused for report generation
        if (conversationPaused) {
            console.log("Conversation paused for report generation");
            return;
        }
        if (isConsultationEnding()) return;
        studentQuestionSubmitRef.current = true;
        setIsProcessing(true);
        setStudentQuestionInput("");
        const turnEpoch = captureTurnEpoch();
        try {
            var _sessionRef_current_conversation;
            const conv = (_sessionRef_current_conversation = sessionRef.current.conversation) !== null && _sessionRef_current_conversation !== void 0 ? _sessionRef_current_conversation : [];
            const last = conv[conv.length - 1];
            var _last_content;
            if ((last === null || last === void 0 ? void 0 : last.role) === "student" && String((_last_content = last.content) !== null && _last_content !== void 0 ? _last_content : "").trim() === trimmed) {
                return;
            }
            // Create student message
            const studentMessage = {
                id: "student-".concat(Date.now()),
                role: "student",
                content: trimmed,
                timestamp: new Date().toISOString()
            };
            var _sessionRef_current_conversation1;
            // Add student message to conversation
            const updatedConversation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["dedupeShadowConversationMessages"])([
                ...(_sessionRef_current_conversation1 = sessionRef.current.conversation) !== null && _sessionRef_current_conversation1 !== void 0 ? _sessionRef_current_conversation1 : [],
                studentMessage
            ]);
            onSessionUpdate({
                ...sessionRef.current,
                conversation: updatedConversation
            });
            // Trigger parallel API calls for student question
            const startTime = Date.now();
            console.log("🚀 Starting parallel API calls after student question...");
            const apiCalls = [];
            // 1. AI Supervisor Evaluation
            if (aiSupervisorEnabled) {
                apiCalls.push((async ()=>{
                    const startTime = Date.now();
                    try {
                        const response = await fetch("/api/learning/ai-supervisor", {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify({
                                question: trimmed,
                                role: "student",
                                context: {
                                    disease: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.disease) || session.disease,
                                    symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
                                    patientProfile: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.patientProfile) || session.patientProfile,
                                    conversationHistory: updatedConversation
                                }
                            })
                        });
                        const responseTime = Date.now() - startTime;
                        console.log("🛡️ AI Supervisor API Response Time: ".concat(responseTime, "ms"));
                        if (response.ok) {
                            const { evaluation } = await response.json();
                            if (evaluation.shouldIntervene) {
                                recordSupervisorIntervention({
                                    role: "student",
                                    question: trimmed,
                                    messageId: studentMessage.id,
                                    reason: evaluation.interventionReason,
                                    content: evaluation.content
                                });
                            }
                        }
                    } catch (error) {
                        console.error("AI Supervisor API Error:", error);
                    }
                })());
            }
            // 2. Patient Response Generation
            apiCalls.push((async ()=>{
                const startTime = Date.now();
                try {
                    const context = {
                        caseId: session.caseId,
                        disease: session.disease,
                        symptoms: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || [],
                        patientProfile: session.patientProfile,
                        conversationHistory: updatedConversation
                    };
                    // Use consistent patient ID across all API calls
                    const consistentPatientId = (session === null || session === void 0 ? void 0 : session.caseId) || (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.id) || "patient-".concat(Date.now());
                    console.log('🔍 [PATIENT RESPONSE] Using consistent patient ID:', consistentPatientId);
                    const response = await fetch("/api/learning/patient-response", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            context,
                            conversation: updatedConversation,
                            question: trimmed,
                            patientId: consistentPatientId
                        })
                    });
                    const responseTime = Date.now() - startTime;
                    console.log("👤 Patient Response API Response Time: ".concat(responseTime, "ms"));
                    if (response.ok) {
                        const { response: patientText } = await response.json();
                        if (isConsultationEnding() || isTurnEpochStale(turnEpoch)) {
                            console.log("⏭️ [STUDENT→PATIENT] Discarded — consultation ending or superseded");
                            return;
                        }
                        const patientMessage = {
                            id: "patient-".concat(Date.now()),
                            role: "patient",
                            content: patientText,
                            timestamp: new Date().toISOString()
                        };
                        var _sessionRef_current_conversation;
                        // Update conversation with patient response (use latest session so supervisor flags are not dropped)
                        const finalConversation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["dedupeShadowConversationMessages"])([
                            ...(_sessionRef_current_conversation = sessionRef.current.conversation) !== null && _sessionRef_current_conversation !== void 0 ? _sessionRef_current_conversation : updatedConversation,
                            patientMessage
                        ]);
                        onSessionUpdate({
                            ...sessionRef.current,
                            conversation: finalConversation
                        });
                        void updateDifferentialDiagnosis(finalConversation).catch(()=>undefined);
                    }
                } catch (error) {
                    console.error("Patient Response API Error:", error);
                }
            })());
            // Execute all API calls in parallel
            try {
                await Promise.all(apiCalls);
                const totalTime = Date.now() - startTime;
                console.log("✅ All parallel API calls completed in: ".concat(totalTime, "ms"));
            } catch (error) {
                console.error("Error in parallel API calls:", error);
            }
        } catch (error) {
            console.error("Error handling student question:", error);
        } finally{
            studentQuestionSubmitRef.current = false;
            setIsProcessing(false);
        }
    };
    // Update messages when conversation changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            const dedupedConversation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["dedupeShadowConversationMessages"])(session.conversation);
            const conversationMessages = dedupedConversation.map({
                "EnhancedLearningInterface.useEffect.conversationMessages": (msg, index)=>{
                    var _msg_id;
                    return {
                        speaker: msg.role === "doctor" ? "doctor" : msg.role === "student" ? "student" : "patient",
                        text: msg.content,
                        time: new Date(msg.timestamp).toLocaleTimeString("en-US", {
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: false
                        }),
                        id: (_msg_id = msg.id) !== null && _msg_id !== void 0 ? _msg_id : "conv-".concat(index)
                    };
                }
            }["EnhancedLearningInterface.useEffect.conversationMessages"]);
            setMessages(conversationMessages);
            // Smart auto-scroll when new messages are added - use multiple timeouts to ensure scroll happens
            if (conversationMessages.length > 0) {
                // Immediate scroll attempt
                setTimeout({
                    "EnhancedLearningInterface.useEffect": ()=>smartAutoScroll()
                }["EnhancedLearningInterface.useEffect"], 100);
                // Second attempt after DOM fully updates
                setTimeout({
                    "EnhancedLearningInterface.useEffect": ()=>smartAutoScroll()
                }["EnhancedLearningInterface.useEffect"], 300);
                // Third attempt for longer content like interventions
                setTimeout({
                    "EnhancedLearningInterface.useEffect": ()=>smartAutoScroll()
                }["EnhancedLearningInterface.useEffect"], 500);
            }
        }
    }["EnhancedLearningInterface.useEffect"], [
        session.conversation
    ]);
    // Handle speech queue processing when audio is resumed
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            if (!isAudioPaused) {
                processNextInQueue();
            }
        }
    }["EnhancedLearningInterface.useEffect"], [
        isAudioPaused
    ]);
    // Scroll when supervisor interventions are added (they can be long)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            if (supervisorInterventions.length > 0) {
                setTimeout({
                    "EnhancedLearningInterface.useEffect": ()=>smartAutoScroll()
                }["EnhancedLearningInterface.useEffect"], 200);
                setTimeout({
                    "EnhancedLearningInterface.useEffect": ()=>smartAutoScroll()
                }["EnhancedLearningInterface.useEffect"], 500);
                setTimeout({
                    "EnhancedLearningInterface.useEffect": ()=>smartAutoScroll()
                }["EnhancedLearningInterface.useEffect"], 800);
            }
        }
    }["EnhancedLearningInterface.useEffect"], [
        supervisorInterventions.length
    ]);
    // Scroll when streaming message completes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            if (streamingMessage === null || streamingMessage === void 0 ? void 0 : streamingMessage.isComplete) {
                setTimeout({
                    "EnhancedLearningInterface.useEffect": ()=>smartAutoScroll()
                }["EnhancedLearningInterface.useEffect"], 200);
                setTimeout({
                    "EnhancedLearningInterface.useEffect": ()=>smartAutoScroll()
                }["EnhancedLearningInterface.useEffect"], 500);
            }
        }
    }["EnhancedLearningInterface.useEffect"], [
        streamingMessage === null || streamingMessage === void 0 ? void 0 : streamingMessage.isComplete
    ]);
    // Fallback: Ensure speech happens for complete messages if streaming speech fails
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            if (session.conversation.length > 0 && !isPaused && !streamingMessage && shouldAllowSpeech()) {
                const latestMessage = session.conversation[session.conversation.length - 1];
                const messageKey = "".concat(latestMessage.role, "-").concat(latestMessage.content.substring(0, 50));
                // Only speak if this message hasn't been spoken yet and no speech is queued/playing
                if (!spokenMessagesRef.current.has(messageKey) && speechQueueRef.current.length === 0 && !isPlayingSpeechRef.current) {
                    console.log("Fallback speech for: ".concat(latestMessage.role, ' - "').concat(latestMessage.content.substring(0, 50), '..."'));
                    spokenMessagesRef.current.add(messageKey);
                    addToSpeechQueue(latestMessage.content, latestMessage.role);
                }
            }
        }
    }["EnhancedLearningInterface.useEffect"], [
        session.conversation.length,
        isPaused,
        streamingMessage
    ]);
    // Handle pause/resume for conversation flow
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            if (isPaused) {
                setConversationStatus("paused");
            } else if (conversationStatus === "paused") {
                setConversationStatus("idle");
            }
        }
    }["EnhancedLearningInterface.useEffect"], [
        isPaused
    ]);
    // Auto-continue conversation when not paused and not processing
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            if (!isPaused && !isProcessing && !session.isComplete && !isDiagnosisReady && !conversationEndingRef.current && session.conversation.length > 0 && !studentQuestionMode) {
                const lastMessage = session.conversation[session.conversation.length - 1];
                // Auto-continue after doctor questions to generate patient response (only in auto mode)
                if (lastMessage.role === "doctor" && conversationMode === "auto" && !conversationPaused) {
                    // Calculate delay based on doctor question length
                    const textLength = lastMessage.content.length;
                    const estimatedSpeechDuration = Math.max(textLength * 50, 2000); // 50ms per character, minimum 2 seconds
                    const speechDelay = estimatedSpeechDuration + 2000; // Add 2 seconds buffer for speech completion
                    console.log("Doctor question length: ".concat(textLength, " chars, estimated speech duration: ").concat(estimatedSpeechDuration, "ms, delay: ").concat(speechDelay, "ms"));
                    const autoContinueTimer = setTimeout({
                        "EnhancedLearningInterface.useEffect.autoContinueTimer": ()=>{
                            if (!isPaused && !isProcessing && !session.isComplete && !isDiagnosisReadyRef.current && !conversationEndingRef.current && !conversationPaused) {
                                console.log("Auto-continuing after doctor question to generate patient response");
                                continueConversation();
                            } else if (conversationPaused) {
                                console.log("BLOCKED: Auto-continue skipped - conversation paused for report generation");
                            }
                        }
                    }["EnhancedLearningInterface.useEffect.autoContinueTimer"], speechDelay);
                    return ({
                        "EnhancedLearningInterface.useEffect": ()=>clearTimeout(autoContinueTimer)
                    })["EnhancedLearningInterface.useEffect"];
                }
            // Note: Patient responses now handle their own next doctor question generation
            // No auto-continue needed after patient responses
            }
        }
    }["EnhancedLearningInterface.useEffect"], [
        isPaused,
        isProcessing,
        session.isComplete,
        session.conversation.length,
        studentQuestionMode,
        conversationMode,
        conversationPaused
    ]);
    // Cleanup timeouts on unmount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            return ({
                "EnhancedLearningInterface.useEffect": ()=>{
                    if (streamingTimeoutRef.current) {
                        clearTimeout(streamingTimeoutRef.current);
                    }
                    if (autoContinueTimeoutRef.current) {
                        clearTimeout(autoContinueTimeoutRef.current);
                    }
                }
            })["EnhancedLearningInterface.useEffect"];
        }
    }["EnhancedLearningInterface.useEffect"], []);
    // Auto-scroll to latest thought when new thoughts are added
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            if (thoughtsScrollRef.current && (doctorThoughts.length > 0 || currentThought)) {
                const scrollContainer = thoughtsScrollRef.current;
                // Smooth scroll to bottom with a small delay to ensure content is rendered
                setTimeout({
                    "EnhancedLearningInterface.useEffect": ()=>{
                        scrollContainer.scrollTo({
                            top: scrollContainer.scrollHeight,
                            behavior: "smooth"
                        });
                    }
                }["EnhancedLearningInterface.useEffect"], 100);
            }
        }
    }["EnhancedLearningInterface.useEffect"], [
        doctorThoughts.length,
        currentThought
    ]);
    // Update duration in real-time (stops when diagnosis is ready)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EnhancedLearningInterface.useEffect": ()=>{
            // Don't update timer if diagnosis is ready
            if (isDiagnosisReady) {
                return;
            }
            const interval = setInterval({
                "EnhancedLearningInterface.useEffect.interval": ()=>{
                    const progress = calculateCaseProgress();
                    setCurrentDuration(progress.duration);
                }
            }["EnhancedLearningInterface.useEffect.interval"], 1000); // Update every second
            return ({
                "EnhancedLearningInterface.useEffect": ()=>clearInterval(interval)
            })["EnhancedLearningInterface.useEffect"];
        }
    }["EnhancedLearningInterface.useEffect"], [
        sessionStartTime,
        session.conversation.length,
        (differentialDiagnosis === null || differentialDiagnosis === void 0 ? void 0 : differentialDiagnosis.length) || 0,
        isDiagnosisReady
    ]);
    const toggleSection = (section)=>{
        setCollapsedSections((prev)=>({
                ...prev,
                [section]: !prev[section]
            }));
    };
    const setActiveTabForSection = (section, tab)=>{
        setActiveTabs((prev)=>({
                ...prev,
                [section]: tab
            }));
    };
    // Get medical case data
    const medicalCase = propMedicalCase || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sampleCases"].find((c)=>c.id === session.caseId);
    if (!medicalCase) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen bg-gray-50 flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-2xl font-bold text-gray-900 mb-4",
                        children: "Case Not Found"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                        lineNumber: 4994,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-gray-600 mb-6",
                        children: "The requested learning case could not be found."
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                        lineNumber: 4997,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                lineNumber: 4993,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
            lineNumber: 4992,
            columnNumber: 7
        }, this);
    }
    // Show loading state until hydration is complete
    if (!isHydrated) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-screen w-full flex items-center justify-center bg-gray-50",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500 mx-auto"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                        lineNumber: 5010,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-4 text-gray-600",
                        children: "Loading..."
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                        lineNumber: 5011,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                lineNumber: 5009,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
            lineNumber: 5008,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: mainContentRef,
        className: "".concat(isFullHeight ? 'h-screen' : 'h-full', " w-full overflow-hidden flex flex-col transition-colors duration-300 ").concat(isDarkMode ? "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" : "bg-gradient-to-br from-gray-50 via-white to-gray-100"),
        role: "main",
        "aria-label": "Enhanced Learning Interface",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-b px-8 py-4 flex justify-between items-center transition-colors duration-300 ".concat(isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-gray-200"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-50",
                                children: "Shadow Mode"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 5038,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-slate-500 dark:text-slate-400 hidden sm:block",
                                children: "Supervised clinical interview simulation"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 5041,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                        lineNumber: 5037,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "px-3 py-1 bg-emerald-600 dark:bg-emerald-700 text-white dark:text-gray-100 rounded-full font-semibold text-sm",
                                children: medicalCase.title || "Case #".concat(medicalCase.id)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 5048,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "px-3 py-1 rounded-full text-sm ".concat(isDarkMode ? "bg-slate-700 text-gray-300" : "bg-gray-200 text-gray-700"),
                                children: medicalCase.difficulty || "Intermediate"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 5051,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                        lineNumber: 5047,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-4 ml-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3",
                                children: [
                                    conversationStatus === "diagnosis-ready" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setShowDiagnosisModal(true),
                                        className: "flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium transition-all bg-emerald-600 hover:bg-emerald-700 text-white",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                size: 14
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 5072,
                                                columnNumber: 21
                                            }, this),
                                            "Diagnosis Ready!"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 5068,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: handleStudentModeToggle,
                                        className: "flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium transition-all ".concat(studentQuestionMode ? "bg-purple-600 hover:bg-purple-700 text-white" : "bg-gray-600 hover:bg-gray-700 text-white"),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"], {
                                                size: 14
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 5086,
                                                columnNumber: 15
                                            }, this),
                                            "Student Mode"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 5078,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setShowPatientInfoModal(true),
                                        className: "flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium transition-all bg-purple-600 hover:bg-purple-700 text-white",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                size: 14
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 5095,
                                                columnNumber: 15
                                            }, this),
                                            "Patient Info"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 5091,
                                        columnNumber: 13
                                    }, this),
                                    getAllReports().length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>{
                                            setShowGeneratedReports(true);
                                            setIsViewingIndividualReport(false); // Show all reports first
                                            setCurrentReportIndex(-1); // Reset to show list
                                        },
                                        className: "flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium bg-green-600 hover:bg-green-700 text-white transition-colors cursor-pointer",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flask$2d$conical$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FlaskConical$3e$__["FlaskConical"], {
                                                size: 14
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 5109,
                                                columnNumber: 17
                                            }, this),
                                            "Reports (",
                                            getAllReports().length,
                                            ")"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 5101,
                                        columnNumber: 15
                                    }, this),
                                    soapNote && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>{
                                            setViewingDocumentType('soap');
                                            setShowSOAPModal(true);
                                        },
                                        className: "flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium bg-purple-600 hover:bg-purple-700 text-white transition-colors cursor-pointer",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__["ClipboardList"], {
                                                size: 14
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 5123,
                                                columnNumber: 17
                                            }, this),
                                            "SOAP Note"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 5116,
                                        columnNumber: 15
                                    }, this),
                                    prescription && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>{
                                            setViewingDocumentType('prescription');
                                            setShowPrescriptionModal(true);
                                        },
                                        className: "flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium bg-pink-600 hover:bg-pink-700 text-white transition-colors cursor-pointer",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pill$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pill$3e$__["Pill"], {
                                                size: 14
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 5137,
                                                columnNumber: 17
                                            }, this),
                                            "Prescription"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 5130,
                                        columnNumber: 15
                                    }, this),
                                    isEvaluating && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2 text-sm text-blue-600",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                className: "w-4 h-4 animate-spin"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 5145,
                                                columnNumber: 17
                                            }, this),
                                            "Evaluating..."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 5144,
                                        columnNumber: 15
                                    }, this),
                                    (isSpeaking.doctor || isSpeaking.patient) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-2 h-2 bg-blue-400 rounded-full animate-pulse"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 5154,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: currentSpeaker === "doctor" ? "Doctor Speaking" : "Patient Speaking"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 5155,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 5153,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 5065,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 px-3 py-2 rounded-md border transition-colors duration-300 ".concat(isDarkMode ? "bg-slate-900 border-slate-600 text-slate-200" : "bg-white border-gray-300 text-gray-800 shadow-sm"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                        size: 14,
                                        className: "text-gray-500 dark:text-slate-400"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 5170,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-mono text-sm font-medium tracking-wider",
                                        children: currentDuration
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 5171,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 5165,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "outline",
                                        size: "sm",
                                        onClick: ()=>window.location.href = "/dashboard",
                                        className: "".concat(isDarkMode ? "text-gray-300 border-gray-600 hover:bg-slate-700" : "text-gray-600 border-gray-300 hover:bg-gray-100"),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                                size: 16,
                                                className: "mr-2"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 5187,
                                                columnNumber: 15
                                            }, this),
                                            "Back"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 5177,
                                        columnNumber: 13
                                    }, this),
                                    finalReports.length > 0 && !showConsultationCompleteModal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "outline",
                                        size: "sm",
                                        onClick: ()=>{
                                            console.log("📋 [CONSULTATION] Opening consultation complete modal");
                                            setShowConsultationCompleteModal(true);
                                        },
                                        className: "".concat(isDarkMode ? "text-emerald-300 border-emerald-600 hover:bg-emerald-900/20" : "text-emerald-600 border-emerald-300 hover:bg-emerald-50"),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                size: 16,
                                                className: "mr-2"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 5206,
                                                columnNumber: 17
                                            }, this),
                                            "Consultation Page"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 5193,
                                        columnNumber: 15
                                    }, this),
                                    onEndCase && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                        variant: "outline",
                                        size: "sm",
                                        onClick: ()=>{
                                            // Report states are managed by shadow mode store
                                            onEndCase();
                                        },
                                        className: "".concat(isDarkMode ? "text-red-300 border-red-600 hover:bg-red-900/20" : "text-red-600 border-red-300 hover:bg-red-50"),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                size: 16,
                                                className: "mr-2"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 5225,
                                                columnNumber: 17
                                            }, this),
                                            "End Case"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 5212,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 5176,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                        lineNumber: 5063,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                lineNumber: 5029,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 flex overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 flex flex-col border-r transition-colors duration-300 ".concat(isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-gray-200"),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-6 border-b transition-colors duration-300 ".concat(isDarkMode ? "bg-slate-900 border-slate-700" : "bg-gray-100 border-gray-200"),
                                style: {
                                    minHeight: '200px'
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-full grid grid-cols-2 gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative rounded-xl overflow-hidden border-2 flex items-center justify-center transition-all duration-300 ".concat(isDarkMode ? "bg-slate-800" : "bg-gray-200", " ").concat(isSpeaking.doctor ? "border-blue-400 shadow-lg shadow-blue-400/50" : isDarkMode ? "border-slate-600" : "border-gray-300"),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute top-4 left-4 px-3 py-1 bg-black bg-opacity-70 text-gray-100 text-sm rounded-full font-semibold flex items-center gap-2 z-10",
                                                    children: [
                                                        "AI Doctor",
                                                        isSpeaking.doctor && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex gap-1",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "w-1 h-1 bg-blue-400 rounded-full animate-pulse"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 5269,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "w-1 h-1 bg-blue-400 rounded-full animate-pulse",
                                                                    style: {
                                                                        animationDelay: "0.2s"
                                                                    }
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 5270,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "w-1 h-1 bg-blue-400 rounded-full animate-pulse",
                                                                    style: {
                                                                        animationDelay: "0.4s"
                                                                    }
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 5274,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 5268,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 5265,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "relative z-0",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "w-24 h-24 rounded-full border-4 flex items-center justify-center transition-all duration-300 ".concat(isSpeaking.doctor ? "bg-blue-600 border-blue-300 shadow-lg shadow-blue-400/50" : "bg-slate-700 border-white"),
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "text-4xl transition-all duration-300 ".concat(isSpeaking.doctor ? "animate-pulse" : ""),
                                                                children: "👨‍⚕️"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 5289,
                                                                columnNumber: 21
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 5282,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "absolute bottom-2 right-2 w-4 h-4 rounded-full border-2 border-white transition-all duration-300 ".concat(isSpeaking.doctor ? "bg-blue-400 animate-pulse" : "bg-green-500")
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 5297,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 5281,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 5254,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative rounded-xl overflow-hidden border-2 flex items-center justify-center transition-all duration-300 ".concat(isDarkMode ? "bg-slate-800" : "bg-gray-200", " ").concat(isSpeaking.patient ? "border-green-400 shadow-lg shadow-green-400/50" : isDarkMode ? "border-slate-600" : "border-gray-300"),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute top-4 left-4 px-3 py-1 bg-black bg-opacity-70 text-gray-100 text-sm rounded-full font-semibold flex items-center gap-2 z-10",
                                                    children: [
                                                        "AI Patient",
                                                        isSpeaking.patient && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex gap-1",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "w-1 h-1 bg-green-400 rounded-full animate-pulse"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 5323,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "w-1 h-1 bg-green-400 rounded-full animate-pulse",
                                                                    style: {
                                                                        animationDelay: "0.2s"
                                                                    }
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 5324,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "w-1 h-1 bg-green-400 rounded-full animate-pulse",
                                                                    style: {
                                                                        animationDelay: "0.4s"
                                                                    }
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 5328,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 5322,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 5319,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "relative z-0",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "w-24 h-24 rounded-full border-4 flex items-center justify-center transition-all duration-300 ".concat(isSpeaking.patient ? "bg-green-600 border-green-300 shadow-lg shadow-green-400/50" : "bg-slate-700 border-white"),
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "text-4xl transition-all duration-300 ".concat(isSpeaking.patient ? "animate-pulse" : ""),
                                                                children: "🧑"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 5343,
                                                                columnNumber: 21
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 5336,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "absolute bottom-2 right-2 w-4 h-4 rounded-full border-2 border-white transition-all duration-300 ".concat(isSpeaking.patient ? "bg-green-400 animate-pulse" : "bg-green-500")
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 5351,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 5335,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 5308,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 5252,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 5244,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1 flex flex-col transition-colors duration-300 bg-white dark:bg-slate-800",
                                children: [
                                    sessionPhase === 'follow-up' && activeSessionView === 'current' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 border-l-4 border-emerald-500 dark:border-emerald-600 px-6 py-3",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center w-10 h-10 bg-emerald-500 dark:bg-emerald-600 rounded-full",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$refresh$2d$cw$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__RefreshCw$3e$__["RefreshCw"], {
                                                        className: "w-5 h-5 text-white"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 5370,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 5369,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex-1",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                            className: "font-semibold text-emerald-900 dark:text-emerald-100 flex items-center gap-2",
                                                            children: [
                                                                "Follow-Up Consultation",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                                    className: "bg-emerald-600 dark:bg-emerald-700 text-white text-xs",
                                                                    children: "Session 2"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 5375,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 5373,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm text-emerald-700 dark:text-emerald-300",
                                                            children: "Patient has returned with test results from initial visit. All previous reports are available for review."
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 5379,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 5372,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                    variant: "outline",
                                                    size: "sm",
                                                    onClick: ()=>{
                                                        setActiveSessionView('initial');
                                                    },
                                                    className: "text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-600 hover:bg-emerald-100 dark:hover:bg-emerald-800",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                            className: "w-4 h-4 mr-1"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 5391,
                                                            columnNumber: 21
                                                        }, this),
                                                        "View Initial Session"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 5383,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 5368,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 5367,
                                        columnNumber: 15
                                    }, this),
                                    sessionPhase === 'follow-up' && activeSessionView === 'initial' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-l-4 border-blue-500 dark:border-blue-600 px-6 py-3",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-center w-10 h-10 bg-blue-500 dark:bg-blue-600 rounded-full",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__["ClipboardList"], {
                                                        className: "w-5 h-5 text-white"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 5403,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 5402,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex-1",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                            className: "font-semibold text-blue-900 dark:text-blue-100 flex items-center gap-2",
                                                            children: [
                                                                "Initial Consultation (Review Mode)",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                                    className: "bg-blue-600 dark:bg-blue-700 text-white text-xs",
                                                                    children: "Session 1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 5408,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 5406,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm text-blue-700 dark:text-blue-300",
                                                            children: "Reviewing the conversation and diagnosis from the first visit"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 5412,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 5405,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                    variant: "outline",
                                                    size: "sm",
                                                    onClick: ()=>{
                                                        setActiveSessionView('current');
                                                    },
                                                    className: "text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-600 hover:bg-blue-100 dark:hover:bg-blue-800",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                            className: "w-4 h-4 mr-1"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 5424,
                                                            columnNumber: 21
                                                        }, this),
                                                        "Go to Current Session"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 5416,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 5401,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 5400,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "px-6 py-3 border-b flex justify-between items-center transition-colors duration-300 border-gray-200 dark:border-slate-700",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "text-lg font-bold flex items-center gap-2 text-gray-900 dark:text-gray-100",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {
                                                        size: 20
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 5433,
                                                        columnNumber: 17
                                                    }, this),
                                                    sessionPhase === 'follow-up' ? 'Follow-Up Conversation' : 'Live Conversation',
                                                    sessionPhase === 'initial' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                        variant: "secondary",
                                                        className: "text-xs",
                                                        children: "Initial Consultation"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 5436,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 5432,
                                                columnNumber: 15
                                            }, this),
                                            session.conversation.length === 0 && !simulationEverStarted ? sessionPhase === 'follow-up' && activeSessionView === 'initial' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                onClick: startInitialPlayback,
                                                className: "bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 text-white dark:text-gray-100 text-sm py-1.5 px-3 h-auto",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                                        size: 14,
                                                        className: "mr-1.5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 5447,
                                                        columnNumber: 21
                                                    }, this),
                                                    "Replay"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 5443,
                                                columnNumber: 19
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                onClick: startConversation,
                                                disabled: isProcessing,
                                                className: "bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-700 dark:hover:bg-emerald-800 text-white dark:text-gray-100 text-sm py-1.5 px-3 h-auto",
                                                children: isProcessing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-1.5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 5458,
                                                            columnNumber: 25
                                                        }, this),
                                                        "Starting..."
                                                    ]
                                                }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                                            size: 14,
                                                            className: "mr-1.5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 5463,
                                                            columnNumber: 25
                                                        }, this),
                                                        "Start Simulation"
                                                    ]
                                                }, void 0, true)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 5451,
                                                columnNumber: 19
                                            }, this) : session.isComplete && !isPlaybackMode ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2",
                                                children: sessionPhase === 'follow-up' && activeSessionView === 'initial' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                    onClick: startInitialPlayback,
                                                    className: "bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 text-white dark:text-gray-100 text-sm py-1.5 px-3 h-auto",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                                            size: 14,
                                                            className: "mr-1.5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 5476,
                                                            columnNumber: 23
                                                        }, this),
                                                        "Replay"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 5472,
                                                    columnNumber: 21
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                    onClick: startPlayback,
                                                    className: "bg-blue-600 hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800 text-white dark:text-gray-100 text-sm py-1.5 px-3 h-auto",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                                            size: 14,
                                                            className: "mr-1.5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 5484,
                                                            columnNumber: 23
                                                        }, this),
                                                        "Replay"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 5480,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 5470,
                                                columnNumber: 17
                                            }, this) : isPlaybackMode ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                        onClick: goToPrevious,
                                                        disabled: currentPlaybackIndex === 0,
                                                        "aria-label": "Go to previous conversation",
                                                        className: "bg-gray-600 hover:bg-gray-700 text-white text-sm py-1.5 px-2 h-auto",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                                size: 14,
                                                                className: "mr-1 rotate-180"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 5498,
                                                                columnNumber: 21
                                                            }, this),
                                                            "Back"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 5492,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                        onClick: toggleAutoPlay,
                                                        className: "text-sm py-1.5 px-2 h-auto ".concat(isAutoPlaying ? "bg-red-600 hover:bg-red-700 text-white" : "bg-green-600 hover:bg-green-700 text-white"),
                                                        children: isAutoPlaying ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pause$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pause$3e$__["Pause"], {
                                                                    size: 14,
                                                                    className: "mr-1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 5511,
                                                                    columnNumber: 25
                                                                }, this),
                                                                "Pause"
                                                            ]
                                                        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$play$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Play$3e$__["Play"], {
                                                                    size: 14,
                                                                    className: "mr-1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 5516,
                                                                    columnNumber: 25
                                                                }, this),
                                                                "Play"
                                                            ]
                                                        }, void 0, true)
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 5501,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                        onClick: goToNext,
                                                        disabled: currentPlaybackIndex === conversationHistory.length - 1,
                                                        "aria-label": "Go to next conversation",
                                                        className: "bg-gray-600 hover:bg-gray-700 text-white text-sm py-1.5 px-2 h-auto",
                                                        children: [
                                                            "Next",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                                size: 14,
                                                                className: "ml-1"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 5528,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 5521,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                        onClick: stopPlayback,
                                                        className: "bg-gray-500 hover:bg-gray-600 text-white text-sm py-1.5 px-2 h-auto",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                                size: 14,
                                                                className: "mr-1"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 5534,
                                                                columnNumber: 21
                                                            }, this),
                                                            "Exit"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 5530,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-xs text-gray-500",
                                                        children: [
                                                            currentPlaybackIndex + 1,
                                                            " / ",
                                                            conversationHistory.length
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 5537,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 5491,
                                                columnNumber: 17
                                            }, this) : !session.isComplete ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2",
                                                children: [
                                                    conversationStatus === "doctor-thinking" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                        className: "bg-blue-600 dark:bg-blue-700 text-white dark:text-gray-100",
                                                        children: "Doctor Thinking..."
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 5545,
                                                        columnNumber: 21
                                                    }, this),
                                                    conversationStatus === "patient-responding" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                        className: "bg-green-600 dark:bg-green-700 text-white dark:text-gray-100",
                                                        children: "Patient Responding..."
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 5550,
                                                        columnNumber: 21
                                                    }, this),
                                                    conversationStatus === "paused" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                        className: "bg-amber-600 dark:bg-amber-700 text-white dark:text-gray-100",
                                                        children: "Paused"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 5555,
                                                        columnNumber: 21
                                                    }, this),
                                                    isProcessing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "animate-spin rounded-full h-4 w-4 border-b-2 border-emerald-400 mr-2"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 5562,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-emerald-400",
                                                                children: "Processing..."
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 5563,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true) : conversationMode === "manual" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                onClick: handleBackState,
                                                                disabled: currentStateIndex <= (simulationEverStarted ? 1 : 0) || isProcessing,
                                                                className: "flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium transition-all bg-gray-600 hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white",
                                                                title: "Back to previous state (".concat(currentStateIndex, " of ").concat(conversationStates.length, ")"),
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                                                        className: "w-3 h-3"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                        lineNumber: 5577,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    "Back"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 5568,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                onClick: handleContinueConversation,
                                                                disabled: isProcessing || sessionPhase !== "follow-up" && (isDiagnosisReady || showConcludeButton),
                                                                className: "bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white text-sm py-1.5 px-3 rounded-md transition-colors flex items-center gap-1.5",
                                                                children: isProcessing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "w-3 h-3 border border-white border-t-transparent rounded-full animate-spin"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                            lineNumber: 5593,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        "Processing..."
                                                                    ]
                                                                }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$play$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__PlayCircle$3e$__["PlayCircle"], {
                                                                            className: "w-3 h-3"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                            lineNumber: 5598,
                                                                            columnNumber: 31
                                                                        }, this),
                                                                        "Continue"
                                                                    ]
                                                                }, void 0, true)
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 5582,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                onClick: handleNextState,
                                                                disabled: currentStateIndex >= conversationStates.length - 1 || isProcessing,
                                                                className: "flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium transition-all bg-gray-600 hover:bg-gray-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white",
                                                                title: "Next state (".concat(currentStateIndex + 2, " of ").concat(conversationStates.length, ")"),
                                                                children: [
                                                                    "Next",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                                        className: "w-3 h-3"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                        lineNumber: 5612,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 5605,
                                                                columnNumber: 23
                                                            }, this),
                                                            conversationStates.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "text-xs text-gray-400 ml-1",
                                                                children: [
                                                                    currentStateIndex + 1,
                                                                    " / ",
                                                                    conversationStates.length
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 5617,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 5566,
                                                        columnNumber: 21
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-2",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                            className: "bg-emerald-600 text-white",
                                                            children: "Auto-Continuing"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 5624,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 5623,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 5542,
                                                columnNumber: 17
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Badge"], {
                                                className: "bg-green-600 text-white",
                                                children: "Complete"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 5631,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 5431,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        ref: scrollAreaRef,
                                        className: "h-[calc(70vh-120px)] overflow-y-auto px-6 py-4 pb-8 space-y-3 scroll-smooth conversation-scroll",
                                        children: (()=>{
                                            const initialData = getInitialSessionData();
                                            const showingInitial = sessionPhase === 'follow-up' && activeSessionView === 'initial' && initialData;
                                            const convList = isPlaybackMode ? conversationHistory.slice(0, currentPlaybackIndex + 1) : showingInitial ? initialData.conversation : messages;
                                            if (convList.length === 0) {
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-center text-gray-400 py-8",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {
                                                            size: 48,
                                                            className: "mx-auto mb-4 opacity-50"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 5647,
                                                            columnNumber: 19
                                                        }, this),
                                                        simulationEverStarted ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            children: [
                                                                "Use ",
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                    children: "Next"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 5652,
                                                                    columnNumber: 28
                                                                }, this),
                                                                " to return to your saved conversation."
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 5652,
                                                            columnNumber: 21
                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            children: 'Click "Start Simulation" to begin the conversation'
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 5654,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 5646,
                                                    columnNumber: 17
                                                }, this);
                                            }
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    convList.map((msg, idx)=>{
                                                        // Normalize message to display format
                                                        let displayMsg;
                                                        const raw = msg;
                                                        if (isPlaybackMode) {
                                                            displayMsg = {
                                                                speaker: raw.role === "doctor" ? "doctor" : raw.role === "patient" ? "patient" : "student",
                                                                text: raw.content,
                                                                time: new Date(raw.timestamp).toLocaleTimeString("en-US", {
                                                                    hour: "2-digit",
                                                                    minute: "2-digit",
                                                                    hour12: false
                                                                }),
                                                                id: raw.id
                                                            };
                                                        } else {
                                                            // If already in display shape, keep as is; otherwise map from ChatMessage
                                                            if (raw && typeof raw === 'object' && 'speaker' in raw && 'text' in raw) {
                                                                displayMsg = raw;
                                                            } else {
                                                                displayMsg = {
                                                                    speaker: raw.role === "doctor" ? "doctor" : raw.role === "patient" ? "patient" : "student",
                                                                    text: raw.content,
                                                                    time: new Date(raw.timestamp).toLocaleTimeString("en-US", {
                                                                        hour: "2-digit",
                                                                        minute: "2-digit",
                                                                        hour12: false
                                                                    }),
                                                                    id: raw.id
                                                                };
                                                            }
                                                        }
                                                        // Check if there's an intervention for this message
                                                        const intervention = findInterventionForMessage(supervisorInterventions, {
                                                            id: displayMsg.id,
                                                            content: displayMsg.text
                                                        }, displayMsg.speaker);
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "space-y-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex gap-3 ".concat(displayMsg.speaker === "patient" ? "justify-end" : "justify-start"),
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "max-w-[75%] ".concat(displayMsg.speaker === "patient" ? "order-2" : ""),
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "rounded-lg px-4 py-2 transition-all duration-300 ".concat(displayMsg.speaker === "doctor" ? "bg-blue-600 dark:bg-blue-700 text-white dark:text-gray-100" : displayMsg.speaker === "student" ? "bg-purple-600 dark:bg-purple-700 text-white dark:text-gray-100" : "bg-green-600 dark:bg-green-700 text-white dark:text-gray-100", " ").concat(displayMsg.speaker === "doctor" && isSpeaking.doctor || displayMsg.speaker === "patient" && isSpeaking.patient ? "ring-2 ring-opacity-50 animate-pulse" : ""),
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                        className: "font-semibold text-xs mb-1 opacity-90 flex items-center gap-2",
                                                                                        children: [
                                                                                            displayMsg.speaker === "doctor" ? "AI Doctor" : displayMsg.speaker === "student" ? "Student" : "AI Patient",
                                                                                            (displayMsg.speaker === "doctor" && isSpeaking.doctor || displayMsg.speaker === "patient" && isSpeaking.patient) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                                className: "flex gap-1",
                                                                                                children: [
                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                                        className: "w-1 h-1 bg-white rounded-full animate-pulse"
                                                                                                    }, void 0, false, {
                                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                                        lineNumber: 5733,
                                                                                                        columnNumber: 31
                                                                                                    }, this),
                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                                        className: "w-1 h-1 bg-white rounded-full animate-pulse",
                                                                                                        style: {
                                                                                                            animationDelay: "0.2s"
                                                                                                        }
                                                                                                    }, void 0, false, {
                                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                                        lineNumber: 5734,
                                                                                                        columnNumber: 37
                                                                                                    }, this),
                                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                                        className: "w-1 h-1 bg-white rounded-full animate-pulse",
                                                                                                        style: {
                                                                                                            animationDelay: "0.4s"
                                                                                                        }
                                                                                                    }, void 0, false, {
                                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                                        lineNumber: 5738,
                                                                                                        columnNumber: 37
                                                                                                    }, this)
                                                                                                ]
                                                                                            }, void 0, true, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                                lineNumber: 5732,
                                                                                                columnNumber: 29
                                                                                            }, this)
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                        lineNumber: 5723,
                                                                                        columnNumber: 25
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                                        className: "text-sm whitespace-pre-wrap break-words",
                                                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatClinicalText"])(displayMsg.text)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                        lineNumber: 5745,
                                                                                        columnNumber: 27
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                lineNumber: 5709,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            displayMsg.speaker === "doctor" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "mt-2 px-2",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                        onClick: ()=>fetchQuestionExplanation(displayMsg.id, displayMsg.text),
                                                                                        disabled: loadingExplanations.has(displayMsg.id),
                                                                                        className: "\n                                    text-xs font-medium px-3 py-1.5 rounded-full transition-all duration-200 \n                                    flex items-center gap-1.5 shadow-sm border\n                                    ".concat(loadingExplanations.has(displayMsg.id) ? 'bg-gray-100 text-gray-500 border-gray-200 cursor-not-allowed' : questionExplanations.has(displayMsg.id) ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100' : 'bg-gray-50 dark:bg-slate-700 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-500 hover:shadow-md', "\n                                  "),
                                                                                        children: loadingExplanations.has(displayMsg.id) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                                            children: [
                                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                                    className: "w-3 h-3 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                                    lineNumber: 5769,
                                                                                                    columnNumber: 39
                                                                                                }, this),
                                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                                    children: "Loading explanation..."
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                                    lineNumber: 5770,
                                                                                                    columnNumber: 39
                                                                                                }, this)
                                                                                            ]
                                                                                        }, void 0, true) : questionExplanations.has(displayMsg.id) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                                            children: [
                                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                                                    className: "w-3 h-3",
                                                                                                    fill: "currentColor",
                                                                                                    viewBox: "0 0 20 20",
                                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                                                        fillRule: "evenodd",
                                                                                                        d: "M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",
                                                                                                        clipRule: "evenodd"
                                                                                                    }, void 0, false, {
                                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                                        lineNumber: 5775,
                                                                                                        columnNumber: 41
                                                                                                    }, this)
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                                    lineNumber: 5774,
                                                                                                    columnNumber: 39
                                                                                                }, this),
                                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                                    children: "Explanation loaded"
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                                    lineNumber: 5777,
                                                                                                    columnNumber: 39
                                                                                                }, this)
                                                                                            ]
                                                                                        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                                            children: [
                                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                                                    className: "w-3 h-3",
                                                                                                    fill: "none",
                                                                                                    stroke: "currentColor",
                                                                                                    viewBox: "0 0 24 24",
                                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                                                        strokeLinecap: "round",
                                                                                                        strokeLinejoin: "round",
                                                                                                        strokeWidth: 2,
                                                                                                        d: "M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                                                                                    }, void 0, false, {
                                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                                        lineNumber: 5782,
                                                                                                        columnNumber: 41
                                                                                                    }, this)
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                                    lineNumber: 5781,
                                                                                                    columnNumber: 39
                                                                                                }, this),
                                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                                    children: "Why did doctor ask this?"
                                                                                                }, void 0, false, {
                                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                                    lineNumber: 5784,
                                                                                                    columnNumber: 39
                                                                                                }, this)
                                                                                            ]
                                                                                        }, void 0, true)
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                        lineNumber: 5753,
                                                                                        columnNumber: 33
                                                                                    }, this),
                                                                                    questionExplanations.has(displayMsg.id) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                        className: "mt-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded text-xs text-blue-700 dark:text-blue-300",
                                                                                        children: [
                                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                                children: "Why this question:"
                                                                                            }, void 0, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                                lineNumber: 5792,
                                                                                                columnNumber: 37
                                                                                            }, this),
                                                                                            " ",
                                                                                            questionExplanations.get(displayMsg.id)
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                        lineNumber: 5791,
                                                                                        columnNumber: 35
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                lineNumber: 5752,
                                                                                columnNumber: 31
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-xs text-gray-500 mt-1 block px-2",
                                                                                children: displayMsg.time
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                lineNumber: 5798,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                        lineNumber: 5704,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 5697,
                                                                    columnNumber: 25
                                                                }, this),
                                                                intervention && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "ml-4 p-3 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-400 rounded-r-lg",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex items-center space-x-2 mb-2",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"], {
                                                                                    className: "w-4 h-4 text-red-500"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                    lineNumber: 5808,
                                                                                    columnNumber: 31
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "font-medium text-sm text-red-700 dark:text-red-300",
                                                                                    children: "AI Supervisor Intervention"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                    lineNumber: 5809,
                                                                                    columnNumber: 31
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "text-xs text-red-600 dark:text-red-400",
                                                                                    children: new Date(intervention.timestamp).toLocaleTimeString()
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                    lineNumber: 5812,
                                                                                    columnNumber: 31
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                            lineNumber: 5807,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-sm text-red-800 dark:text-red-200 mb-2",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                    children: "Issue:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                    lineNumber: 5817,
                                                                                    columnNumber: 31
                                                                                }, this),
                                                                                " ",
                                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatClinicalText"])(intervention.reason)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                            lineNumber: 5816,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-sm text-red-700 dark:text-red-300",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                    children: "Recommendation:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                    lineNumber: 5820,
                                                                                    columnNumber: 31
                                                                                }, this),
                                                                                " ",
                                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatClinicalText"])(intervention.content)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                            lineNumber: 5819,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 5806,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, idx, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 5696,
                                                            columnNumber: 23
                                                        }, this);
                                                    }),
                                                    streamingMessage && !(convList.length > 0 && (()=>{
                                                        const last = convList[convList.length - 1];
                                                        var _last_role;
                                                        const lastRole = (_last_role = last.role) !== null && _last_role !== void 0 ? _last_role : last.speaker;
                                                        var _last_content, _ref;
                                                        const lastText = String((_ref = (_last_content = last.content) !== null && _last_content !== void 0 ? _last_content : last.text) !== null && _ref !== void 0 ? _ref : "").trim();
                                                        return streamingMessage.role === lastRole && streamingMessage.content.trim() === lastText;
                                                    })()) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex gap-3 ".concat(streamingMessage.role === "patient" ? "justify-end" : "justify-start"),
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "max-w-[75%] ".concat(streamingMessage.role === "patient" ? "order-2" : ""),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "rounded-lg px-4 py-2 transition-all duration-300 ".concat(streamingMessage.role === "doctor" ? "bg-blue-600 dark:bg-blue-700 text-white dark:text-gray-100" : "bg-green-600 dark:bg-green-700 text-white dark:text-gray-100", " ").concat(!streamingMessage.isComplete ? "ring-2 ring-opacity-50 animate-pulse" : ""),
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "font-semibold text-xs mb-1 opacity-90 flex items-center gap-2",
                                                                            children: [
                                                                                streamingMessage.role === "doctor" ? "AI Doctor" : "AI Patient",
                                                                                !streamingMessage.isComplete && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                    className: "flex gap-1",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                            className: "w-1 h-1 bg-white rounded-full animate-pulse"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                            lineNumber: 5879,
                                                                                            columnNumber: 33
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                            className: "w-1 h-1 bg-white rounded-full animate-pulse",
                                                                                            style: {
                                                                                                animationDelay: "0.2s"
                                                                                            }
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                            lineNumber: 5880,
                                                                                            columnNumber: 33
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                            className: "w-1 h-1 bg-white rounded-full animate-pulse",
                                                                                            style: {
                                                                                                animationDelay: "0.4s"
                                                                                            }
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                            lineNumber: 5884,
                                                                                            columnNumber: 33
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                    lineNumber: 5878,
                                                                                    columnNumber: 31
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                            lineNumber: 5873,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-sm whitespace-pre-wrap break-words",
                                                                            children: [
                                                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatClinicalText"])(streamingMessage.content),
                                                                                !streamingMessage.isComplete && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "animate-pulse ml-1",
                                                                                    children: "|"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                    lineNumber: 5894,
                                                                                    columnNumber: 31
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                            lineNumber: 5891,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 5862,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-xs text-gray-500 mt-1 block px-2",
                                                                    children: new Date().toLocaleTimeString("en-US", {
                                                                        hour: "2-digit",
                                                                        minute: "2-digit",
                                                                        hour12: false
                                                                    })
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 5898,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 5857,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 5850,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true);
                                        })()
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 5634,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 5364,
                                columnNumber: 9
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                        lineNumber: 5236,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-[30%] lg:w-[30%] md:w-[35%] sm:w-[40%] flex flex-col transition-colors duration-300 bg-gray-50 dark:bg-slate-850",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "h-[300px] border-r flex flex-col transition-colors duration-300 ".concat(isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-gray-200"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "px-4 py-3 border-b transition-colors duration-300 ".concat(isDarkMode ? "border-slate-700" : "border-gray-200"),
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-lg font-bold flex items-center gap-2 ".concat(isDarkMode ? "text-gray-100" : "text-gray-900"),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"], {
                                                    size: 20,
                                                    className: "text-purple-400"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 5935,
                                                    columnNumber: 17
                                                }, this),
                                                "Doctor's Thought Process"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 5930,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 5925,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        ref: thoughtsScrollRef,
                                        className: "flex-1 overflow-y-auto px-4 py-3 space-y-3 scroll-smooth doctor-thoughts-scroll",
                                        children: (isPlaybackMode ? // During replay, show thoughts that were generated up to the current conversation point
                                        (()=>{
                                            // Get all thoughts that were generated up to the current conversation point
                                            const allThoughts = [];
                                            for(let i = 1; i <= currentPlaybackIndex + 1; i++){
                                                const thoughtsForPoint = historicalThoughts.get(i.toString()) || [];
                                                allThoughts.push(...thoughtsForPoint);
                                            }
                                            // If no historical thoughts, show all current thoughts as fallback
                                            if (allThoughts.length === 0) {
                                                const initialData = getInitialSessionData();
                                                return sessionPhase === 'follow-up' && activeSessionView === 'initial' && initialData ? initialData.doctorThoughts || [] : doctorThoughts;
                                            }
                                            return allThoughts;
                                        })() : // Normal mode - show all thoughts (or initial if viewing initial)
                                        (()=>{
                                            const initialData = getInitialSessionData();
                                            return sessionPhase === 'follow-up' && activeSessionView === 'initial' && initialData ? initialData.doctorThoughts || [] : doctorThoughts;
                                        })()).map((thought, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "border-l-4 border-purple-500 p-4 rounded-r-lg transition-colors duration-300 ".concat(isDarkMode ? "bg-purple-900 bg-opacity-30" : "bg-purple-50 border-purple-300", " ").concat(thought.loading ? 'animate-pulse' : ''),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center justify-between mb-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-xs text-purple-400 font-semibold",
                                                                children: thought.time
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 5980,
                                                                columnNumber: 21
                                                            }, this),
                                                            thought.loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "animate-spin rounded-full h-3 w-3 border-b-2 border-purple-400"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 5984,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 5979,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm ".concat(isDarkMode ? "text-gray-200" : "text-gray-700"),
                                                        children: thought.thought
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 5987,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, idx, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 5971,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 5939,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 5918,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1 border-r flex flex-col transition-colors duration-300 ".concat(isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-gray-200"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "px-4 py-3 border-b transition-colors duration-300 ".concat(isDarkMode ? "border-slate-700" : "border-gray-200"),
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-lg font-bold flex items-center gap-2 ".concat(isDarkMode ? "text-gray-100" : "text-gray-900"),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"], {
                                                    size: 20,
                                                    className: "text-green-400"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 6018,
                                                    columnNumber: 17
                                                }, this),
                                                "AI Supervisor",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "px-2 py-1 text-xs rounded-full ".concat(aiSupervisorEnabled ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"),
                                                    children: aiSupervisorEnabled ? "Active" : "Inactive"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 6020,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 6013,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 6008,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex-1 overflow-y-auto px-4 py-3 space-y-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex justify-between items-center mb-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-sm ".concat(isDarkMode ? "text-gray-300" : "text-gray-700"),
                                                        children: [
                                                            "Interventions: ",
                                                            supervisorInterventions.length
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6035,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>setAiSupervisorEnabled(!aiSupervisorEnabled),
                                                        className: "px-2 py-1 text-xs rounded ".concat(aiSupervisorEnabled ? "bg-green-100 text-green-800 hover:bg-green-200" : "bg-gray-100 text-gray-800 hover:bg-gray-200"),
                                                        children: aiSupervisorEnabled ? "Disable" : "Enable"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6038,
                                                        columnNumber: 15
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6034,
                                                columnNumber: 19
                                            }, this),
                                            studentQuestionMode && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mb-2 p-2 bg-purple-50 dark:bg-purple-900/20 rounded text-xs",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-1 mb-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"], {
                                                                className: "w-3 h-3 text-purple-500"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6053,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-medium text-purple-700 dark:text-purple-300",
                                                                children: "Student Mode Active"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6054,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6052,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-purple-600 dark:text-purple-400 mb-2",
                                                        children: "Students can ask questions directly to the patient"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6058,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "space-y-2",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex gap-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                    type: "text",
                                                                    value: studentQuestionInput,
                                                                    onChange: (e)=>setStudentQuestionInput(e.target.value),
                                                                    placeholder: "Ask the patient a question...",
                                                                    className: "flex-1 px-2 py-1 text-xs border border-purple-200 dark:border-purple-700 rounded bg-white dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-purple-500",
                                                                    onKeyDown: (e)=>{
                                                                        if (e.key === "Enter" && !e.shiftKey && !isProcessing) {
                                                                            e.preventDefault();
                                                                            void handleStudentQuestion();
                                                                        }
                                                                    },
                                                                    disabled: isProcessing
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 6065,
                                                                    columnNumber: 15
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    onClick: handleStudentQuestion,
                                                                    disabled: !studentQuestionInput.trim() || isProcessing,
                                                                    className: "px-2 py-1 text-xs bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded transition-colors",
                                                                    children: isProcessing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "w-3 h-3 border border-white border-t-transparent rounded-full animate-spin"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                        lineNumber: 6085,
                                                                        columnNumber: 27
                                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"], {
                                                                        className: "w-3 h-3"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                        lineNumber: 6087,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 6079,
                                                                    columnNumber: 15
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6064,
                                                            columnNumber: 13
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6063,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6051,
                                                columnNumber: 17
                                            }, this),
                                            !studentQuestionMode && !session.isComplete && !isDiagnosisReady && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mb-2 p-2 bg-blue-50 dark:bg-blue-900/20 rounded text-xs",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-1 mb-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__["Stethoscope"], {
                                                                className: "w-3 h-3 text-blue-500"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6098,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-medium text-blue-700 dark:text-blue-300",
                                                                children: "AI Doctor Active"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6099,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6097,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-blue-600 dark:text-blue-400",
                                                        children: "AI doctor will continue the conversation automatically"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6103,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6096,
                                                columnNumber: 17
                                            }, this),
                                            supervisorInterventions.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-2",
                                                children: supervisorInterventions.slice(-3).map((intervention, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "p-2 rounded text-xs ".concat(isDarkMode ? "bg-red-900/20 border border-red-800" : "bg-red-50 border border-red-200"),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex items-center gap-1 mb-1",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                                                        className: "w-3 h-3 text-red-500"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                        lineNumber: 6122,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-medium text-red-700 dark:text-red-300",
                                                                        children: intervention.role
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                        lineNumber: 6123,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6121,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-red-600 dark:text-red-400 break-words",
                                                                children: intervention.reason
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6127,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, intervention.id, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6113,
                                                        columnNumber: 21
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6111,
                                                columnNumber: 17
                                            }, this),
                                            supervisorInterventions.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-center ".concat(isDarkMode ? "text-gray-400" : "text-gray-500"),
                                                children: "No interventions yet"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6136,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 6031,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 6001,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                        lineNumber: 5916,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-[40%] lg:w-[40%] md:w-[35%] sm:w-[60%] flex flex-col transition-colors duration-300 bg-white dark:bg-slate-800",
                        style: {
                            maxWidth: '500px'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "px-6 py-4 border-b transition-colors duration-300 border-gray-200 dark:border-slate-700",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-lg font-bold text-gray-900 dark:text-white",
                                    children: "Differential Diagnosis"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 6151,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 6150,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1 overflow-y-auto px-4 py-3 space-y-4 scroll-smooth",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "border rounded-lg p-4 transition-colors duration-300 ".concat(isDarkMode ? "bg-slate-700 border-slate-600" : "bg-gray-50 border-gray-200"),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "font-semibold text-sm mb-3 flex items-center justify-between ".concat(isDarkMode ? "text-white" : "text-gray-900"),
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "Differential Diagnosis"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6169,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 6164,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "space-y-3",
                                            children: (isPlaybackMode ? // During replay, show diagnosis that was generated up to the current conversation point
                                            (()=>{
                                                // Get the latest diagnosis that was generated up to the current conversation point
                                                let latestDiagnosis = [];
                                                for(let i = 1; i <= currentPlaybackIndex + 1; i++){
                                                    const diagnosisForPoint = historicalDiagnosis.get(i.toString()) || [];
                                                    if (diagnosisForPoint.length > 0) {
                                                        latestDiagnosis = diagnosisForPoint;
                                                    }
                                                }
                                                // If no historical diagnosis, show current diagnosis as fallback
                                                if (latestDiagnosis.length === 0) {
                                                    const initialData = getInitialSessionData();
                                                    return sessionPhase === 'follow-up' && activeSessionView === 'initial' && initialData ? initialData.differentialDiagnosis || [] : differentialDiagnosis || [];
                                                }
                                                return latestDiagnosis;
                                            })() : // Normal mode - show current diagnosis (or initial)
                                            (()=>{
                                                const initialData = getInitialSessionData();
                                                return sessionPhase === 'follow-up' && activeSessionView === 'initial' && initialData ? initialData.differentialDiagnosis || [] : differentialDiagnosis || [];
                                            })()).length > 0 ? (isPlaybackMode ? // During replay, show diagnosis that was generated up to the current conversation point
                                            (()=>{
                                                // Get the latest diagnosis that was generated up to the current conversation point
                                                let latestDiagnosis = [];
                                                for(let i = 1; i <= currentPlaybackIndex + 1; i++){
                                                    const diagnosisForPoint = historicalDiagnosis.get(i.toString()) || [];
                                                    if (diagnosisForPoint.length > 0) {
                                                        latestDiagnosis = diagnosisForPoint;
                                                    }
                                                }
                                                // If no historical diagnosis, show current diagnosis as fallback
                                                if (latestDiagnosis.length === 0) {
                                                    const initialData = getInitialSessionData();
                                                    return sessionPhase === 'follow-up' && activeSessionView === 'initial' && initialData ? initialData.differentialDiagnosis || [] : differentialDiagnosis || [];
                                                }
                                                return latestDiagnosis;
                                            })() : (()=>{
                                                const initialData = getInitialSessionData();
                                                return sessionPhase === 'follow-up' && activeSessionView === 'initial' && initialData ? initialData.differentialDiagnosis || [] : differentialDiagnosis || [];
                                            })()).map((diagnosis, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "border rounded-lg p-3 transition-colors duration-300 ".concat(isDarkMode ? "bg-slate-600 border-slate-500" : "bg-white border-gray-300", " ").concat(diagnosis.category === 'loading' ? 'animate-pulse' : ''),
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex justify-between items-start mb-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center gap-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                            className: "font-semibold text-xs ".concat(isDarkMode ? "text-white" : "text-gray-900"),
                                                                            children: diagnosis.condition
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                            lineNumber: 6241,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        diagnosis.category === 'loading' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "animate-spin rounded-full h-3 w-3 border-b-2 border-emerald-400"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                            lineNumber: 6249,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 6240,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-lg font-bold text-emerald-400",
                                                                    children: [
                                                                        diagnosis.probability,
                                                                        "%"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 6252,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6239,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "w-full rounded-full h-1.5 mb-2 ".concat(isDarkMode ? "bg-slate-900" : "bg-gray-200"),
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "bg-gradient-to-r from-emerald-500 to-emerald-600 h-1.5 rounded-full transition-all",
                                                                style: {
                                                                    width: "".concat(diagnosis.probability, "%")
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6261,
                                                                columnNumber: 23
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6256,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs leading-relaxed ".concat(isDarkMode ? "text-gray-400" : "text-gray-600"),
                                                            children: diagnosis.reason
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6266,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, idx, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 6231,
                                                    columnNumber: 19
                                                }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-center py-4 ".concat(isDarkMode ? "text-gray-400" : "text-gray-500"),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm",
                                                        children: "No differential diagnosis available yet"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6277,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs mt-1",
                                                        children: "Continue the conversation to generate diagnosis"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6278,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6276,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 6171,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 6157,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 6155,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                        lineNumber: 6146,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                lineNumber: 5234,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-live": "polite",
                "aria-atomic": "true",
                className: "sr-only",
                children: announcement
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                lineNumber: 6289,
                columnNumber: 7
            }, this),
            showPatientInfoModal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-50 flex items-center justify-center p-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-black/60 backdrop-blur-sm",
                        onClick: ()=>setShowPatientInfoModal(false)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                        lineNumber: 6301,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-slate-700",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sticky top-0 bg-gradient-to-r from-purple-500 to-purple-600 text-white p-6 rounded-t-2xl",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-10 h-10 bg-white/20 rounded-full flex items-center justify-center",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                        className: "w-6 h-6"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6313,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 6312,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                            className: "text-2xl font-bold",
                                                            children: "Patient Information"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6316,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-purple-100",
                                                            children: "Complete patient details and clinical data"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6317,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 6315,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 6311,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setShowPatientInfoModal(false),
                                            className: "w-8 h-8 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                className: "w-5 h-5"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6326,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 6322,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 6310,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 6309,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-6 space-y-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-gray-50 dark:bg-slate-800 rounded-xl p-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2 mb-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                        className: "w-5 h-5 text-purple-600"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6336,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-lg font-semibold text-gray-900 dark:text-white",
                                                        children: "Demographics"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6337,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6335,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "grid grid-cols-2 gap-4 text-sm",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex justify-between",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-gray-600 dark:text-gray-400",
                                                                children: "Name:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6343,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-medium text-gray-900 dark:text-white",
                                                                children: ((_medicalCase_patientProfile = medicalCase.patientProfile) === null || _medicalCase_patientProfile === void 0 ? void 0 : _medicalCase_patientProfile.name) || "Patient"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6344,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6342,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex justify-between",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-gray-600 dark:text-gray-400",
                                                                children: "Age:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6349,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-medium text-gray-900 dark:text-white",
                                                                children: [
                                                                    ((_medicalCase_patientProfile1 = medicalCase.patientProfile) === null || _medicalCase_patientProfile1 === void 0 ? void 0 : _medicalCase_patientProfile1.age) || "Unknown",
                                                                    " years"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6350,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6348,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex justify-between",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-gray-600 dark:text-gray-400",
                                                                children: "Gender:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6355,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-medium text-gray-900 dark:text-white",
                                                                children: ((_medicalCase_patientProfile2 = medicalCase.patientProfile) === null || _medicalCase_patientProfile2 === void 0 ? void 0 : _medicalCase_patientProfile2.gender) || "Unknown"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6356,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6354,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex justify-between",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-gray-600 dark:text-gray-400",
                                                                children: "Occupation:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6361,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-medium text-gray-900 dark:text-white",
                                                                children: ((_medicalCase_patientProfile3 = medicalCase.patientProfile) === null || _medicalCase_patientProfile3 === void 0 ? void 0 : _medicalCase_patientProfile3.occupation) || "Unknown"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6362,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6360,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6341,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 6334,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-blue-50 dark:bg-blue-900/20 rounded-xl p-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2 mb-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                                        className: "w-5 h-5 text-blue-600"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6372,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-lg font-semibold text-gray-900 dark:text-white",
                                                        children: "Chief Complaint"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6373,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6371,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-gray-700 dark:text-gray-300",
                                                children: (nurseReportData === null || nurseReportData === void 0 ? void 0 : nurseReportData.chiefComplaint) || ((_medicalCase_symptoms = medicalCase.symptoms) === null || _medicalCase_symptoms === void 0 ? void 0 : _medicalCase_symptoms[0]) || "Patient presents with symptoms requiring evaluation"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6377,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 6370,
                                        columnNumber: 15
                                    }, this),
                                    medicalCase.symptoms && medicalCase.symptoms.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-orange-50 dark:bg-orange-900/20 rounded-xl p-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2 mb-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"], {
                                                        className: "w-5 h-5 text-orange-600"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6388,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-lg font-semibold text-gray-900 dark:text-white",
                                                        children: "Symptoms"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6389,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6387,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex flex-wrap gap-2",
                                                children: medicalCase.symptoms.map((symptom, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm border bg-white dark:bg-slate-700 border-gray-300 dark:border-slate-600 text-gray-700 dark:text-gray-300",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-orange-500 text-xs",
                                                                children: "•"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6399,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: symptom
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6400,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, index, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6395,
                                                        columnNumber: 23
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6393,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 6386,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-green-50 dark:bg-green-900/20 rounded-xl p-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2 mb-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                                        className: "w-5 h-5 text-green-600"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6410,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-lg font-semibold text-gray-900 dark:text-white",
                                                        children: "Current Vitals"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6411,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6409,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "grid grid-cols-2 gap-4 text-sm",
                                                children: (()=>{
                                                    const vitals = (nurseReportData === null || nurseReportData === void 0 ? void 0 : nurseReportData.vitalSigns) || medicalCase.vitalSigns;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                        children: [
                                                            (vitals === null || vitals === void 0 ? void 0 : vitals.bloodPressure) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-gray-600 dark:text-gray-400",
                                                                        children: "BP:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                        lineNumber: 6422,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-medium text-gray-900 dark:text-white",
                                                                        children: vitals.bloodPressure
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                        lineNumber: 6423,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6421,
                                                                columnNumber: 27
                                                            }, this),
                                                            (vitals === null || vitals === void 0 ? void 0 : vitals.heartRate) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-gray-600 dark:text-gray-400",
                                                                        children: "HR:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                        lineNumber: 6430,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-medium text-gray-900 dark:text-white",
                                                                        children: [
                                                                            vitals.heartRate,
                                                                            " bpm"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                        lineNumber: 6431,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6429,
                                                                columnNumber: 27
                                                            }, this),
                                                            (vitals === null || vitals === void 0 ? void 0 : vitals.temperature) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-gray-600 dark:text-gray-400",
                                                                        children: "Temp:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                        lineNumber: 6438,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-medium text-gray-900 dark:text-white",
                                                                        children: vitals.temperature
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                        lineNumber: 6439,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6437,
                                                                columnNumber: 27
                                                            }, this),
                                                            (vitals === null || vitals === void 0 ? void 0 : vitals.respiratoryRate) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-gray-600 dark:text-gray-400",
                                                                        children: "RR:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                        lineNumber: 6446,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-medium text-gray-900 dark:text-white",
                                                                        children: [
                                                                            vitals.respiratoryRate,
                                                                            " /min"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                        lineNumber: 6447,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6445,
                                                                columnNumber: 27
                                                            }, this),
                                                            (vitals === null || vitals === void 0 ? void 0 : vitals.oxygenSaturation) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-gray-600 dark:text-gray-400",
                                                                        children: "SpO₂:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                        lineNumber: 6454,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-medium text-gray-900 dark:text-white",
                                                                        children: [
                                                                            vitals.oxygenSaturation,
                                                                            "%"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                        lineNumber: 6455,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6453,
                                                                columnNumber: 27
                                                            }, this),
                                                            !vitals && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "col-span-2 text-center py-4",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-sm text-gray-500 dark:text-gray-400",
                                                                    children: isLoadingNurseReport ? "Loading vitals..." : "Vitals not available"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 6462,
                                                                    columnNumber: 29
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6461,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true);
                                                })()
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6415,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 6408,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-purple-50 dark:bg-purple-900/20 rounded-xl p-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2 mb-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                        className: "w-5 h-5 text-purple-600"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6476,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-lg font-semibold text-gray-900 dark:text-white",
                                                        children: "Generated Reports"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6477,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6475,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-3",
                                                children: (()=>{
                                                    // Get reports from shadow mode store
                                                    const reports = getAllReports();
                                                    if (reports.length === 0) {
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-center py-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                                    className: "w-8 h-8 mx-auto mb-2 text-gray-400"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 6489,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-sm text-gray-500 dark:text-gray-400",
                                                                    children: "No reports generated yet"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 6490,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-xs text-gray-400 dark:text-gray-500",
                                                                    children: "Generate your first report to get started"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 6491,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6488,
                                                            columnNumber: 25
                                                        }, this);
                                                    }
                                                    return reports.map((report, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-200 dark:border-slate-600 hover:shadow-md transition-shadow",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center justify-between mb-2",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex items-center gap-2",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                                                    className: "w-4 h-4 text-purple-600"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                    lineNumber: 6503,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "font-medium text-gray-900 dark:text-white",
                                                                                    children: [
                                                                                        report.type,
                                                                                        " Report"
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                    lineNumber: 6504,
                                                                                    columnNumber: 29
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                            lineNumber: 6502,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-xs text-gray-500 dark:text-gray-400",
                                                                            children: new Date(report.timestamp).toLocaleDateString()
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                            lineNumber: 6508,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 6501,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-sm text-gray-600 dark:text-gray-300",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "line-clamp-2",
                                                                        children: report.summary ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                    children: "Summary:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                    lineNumber: 6516,
                                                                                    columnNumber: 33
                                                                                }, this),
                                                                                " ",
                                                                                report.summary,
                                                                                "..."
                                                                            ]
                                                                        }, void 0, true) : null
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                        lineNumber: 6513,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 6512,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, report.id || "".concat(report.type, "-").concat(index), true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6497,
                                                            columnNumber: 23
                                                        }, this));
                                                })()
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6481,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 6474,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 6332,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                        lineNumber: 6307,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                lineNumber: 6299,
                columnNumber: 9
            }, this),
            showDiagnosisModal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-50 flex items-center justify-center p-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-black/60 backdrop-blur-sm",
                        onClick: ()=>setShowDiagnosisModal(false)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                        lineNumber: 6535,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-slate-700",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sticky top-0 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white p-6 rounded-t-2xl",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-10 h-10 bg-white/20 rounded-full flex items-center justify-center",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                        className: "w-6 h-6"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6547,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 6546,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                            className: "text-2xl font-bold",
                                                            children: "Diagnosis Ready!"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6550,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-emerald-100",
                                                            children: "Sufficient clinical information gathered"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6551,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 6549,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 6545,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setShowDiagnosisModal(false),
                                            className: "w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                className: "w-5 h-5"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6560,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 6556,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 6544,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 6543,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-6 space-y-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-gray-50 dark:bg-slate-800 rounded-xl p-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2 mb-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                                                        className: "w-5 h-5 text-blue-600"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6570,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-lg font-semibold text-gray-900 dark:text-white",
                                                        children: "Patient Summary"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6571,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6569,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-gray-600 dark:text-gray-400",
                                                                children: "Name"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6577,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "font-medium text-gray-900 dark:text-white",
                                                                children: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.name) || "Patient"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6580,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6576,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-gray-600 dark:text-gray-400",
                                                                children: "Age"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6585,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "font-medium text-gray-900 dark:text-white",
                                                                children: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.age) || ((_session_patientProfile = session.patientProfile) === null || _session_patientProfile === void 0 ? void 0 : _session_patientProfile.age) || "Not specified"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6588,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6584,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-gray-600 dark:text-gray-400",
                                                                children: "Gender"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6595,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "font-medium text-gray-900 dark:text-white",
                                                                children: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.gender) || ((_session_patientProfile1 = session.patientProfile) === null || _session_patientProfile1 === void 0 ? void 0 : _session_patientProfile1.gender) || "Not specified"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6598,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6594,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-gray-600 dark:text-gray-400",
                                                                children: "Occupation"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6605,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "font-medium text-gray-900 dark:text-white",
                                                                children: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.occupation) || ((_session_patientProfile2 = session.patientProfile) === null || _session_patientProfile2 === void 0 ? void 0 : _session_patientProfile2.occupation) || "Not specified"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6608,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6604,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6575,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 6568,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-blue-50 dark:bg-blue-900/20 rounded-xl p-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2 mb-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$stethoscope$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Stethoscope$3e$__["Stethoscope"], {
                                                        className: "w-5 h-5 text-blue-600"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6620,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-lg font-semibold text-gray-900 dark:text-white",
                                                        children: "Chief Complaint & Presentation"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6621,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6619,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-gray-600 dark:text-gray-400 mb-1",
                                                                children: "Primary Complaint"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6627,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "font-medium text-gray-900 dark:text-white",
                                                                children: (medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.chiefComplaint) || (medicalCase === null || medicalCase === void 0 ? void 0 : (_medicalCase_symptoms1 = medicalCase.symptoms) === null || _medicalCase_symptoms1 === void 0 ? void 0 : _medicalCase_symptoms1[0]) || "Not specified"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6630,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6626,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-gray-600 dark:text-gray-400 mb-1",
                                                                children: "Key Symptoms"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6637,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex flex-wrap gap-2",
                                                                children: ((medicalCase === null || medicalCase === void 0 ? void 0 : medicalCase.symptoms) || []).map((symptom, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "px-3 py-1 bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 rounded-full text-sm",
                                                                        children: symptom
                                                                    }, index, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                        lineNumber: 6643,
                                                                        columnNumber: 27
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6640,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6636,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6625,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 6618,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-amber-50 dark:bg-amber-900/20 rounded-xl p-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2 mb-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"], {
                                                        className: "w-5 h-5 text-amber-600"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6659,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-lg font-semibold text-gray-900 dark:text-white",
                                                        children: "Key Clinical Findings"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6660,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6658,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-3",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm text-gray-600 dark:text-gray-400 mb-2",
                                                            children: "Conversation Highlights"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6666,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "bg-white dark:bg-slate-800 rounded-lg p-3 max-h-32 overflow-y-auto",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "space-y-2",
                                                                children: session.conversation.slice(-3).map((msg, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "text-sm ".concat(msg.role === "doctor" ? "text-blue-700 dark:text-blue-300" : "text-green-700 dark:text-green-300"),
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "font-medium",
                                                                                children: msg.role === "doctor" ? "Doctor:" : "Patient:"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                                lineNumber: 6680,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            " ",
                                                                            msg.content
                                                                        ]
                                                                    }, index, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                        lineNumber: 6672,
                                                                        columnNumber: 27
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6670,
                                                                columnNumber: 23
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6669,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 6665,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6664,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 6657,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2 mb-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"], {
                                                        className: "w-5 h-5 text-emerald-600"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6695,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-lg font-semibold text-gray-900 dark:text-white",
                                                        children: "Differential Diagnosis"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6696,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6694,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-3",
                                                children: differentialDiagnosis === null || differentialDiagnosis === void 0 ? void 0 : differentialDiagnosis.map((diagnosis, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "bg-white dark:bg-slate-800 rounded-lg p-4",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between items-start mb-2",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                        className: "font-semibold text-gray-900 dark:text-white",
                                                                        children: diagnosis.condition
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                        lineNumber: 6707,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "text-lg font-bold text-emerald-600",
                                                                        children: [
                                                                            diagnosis.probability,
                                                                            "%"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                        lineNumber: 6710,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6706,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2 mb-2",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "bg-gradient-to-r from-emerald-500 to-emerald-600 h-2 rounded-full transition-all",
                                                                    style: {
                                                                        width: "".concat(diagnosis.probability, "%")
                                                                    }
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 6715,
                                                                    columnNumber: 25
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6714,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-gray-600 dark:text-gray-400",
                                                                children: diagnosis.reason
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6720,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, index, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6702,
                                                        columnNumber: 21
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6700,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 6693,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-indigo-50 dark:bg-indigo-900/20 rounded-xl p-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2 mb-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                        className: "w-5 h-5 text-indigo-600"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6731,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-lg font-semibold text-gray-900 dark:text-white",
                                                        children: "Case Statistics"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6732,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6730,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "grid grid-cols-2 gap-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-2xl font-bold text-indigo-600",
                                                                children: currentDuration
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6738,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-gray-600 dark:text-gray-400",
                                                                children: "Duration"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6741,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6737,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-2xl font-bold text-indigo-600",
                                                                children: session.conversation.filter((msg)=>msg.role === "doctor").length
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6746,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-gray-600 dark:text-gray-400",
                                                                children: "Questions Asked"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6753,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6745,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6736,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 6729,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-purple-50 dark:bg-purple-900/20 rounded-xl p-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2 mb-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                                                        className: "w-5 h-5 text-purple-600"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6763,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-lg font-semibold text-gray-900 dark:text-white",
                                                        children: "Recommended Next Steps"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6764,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6762,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-start gap-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "w-6 h-6 bg-purple-100 dark:bg-purple-800 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-xs font-bold text-purple-600",
                                                                    children: "1"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 6771,
                                                                    columnNumber: 23
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6770,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-gray-700 dark:text-gray-300",
                                                                children: "Order appropriate diagnostic tests based on differential diagnosis"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6775,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6769,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-start gap-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "w-6 h-6 bg-purple-100 dark:bg-purple-800 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-xs font-bold text-purple-600",
                                                                    children: "2"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 6782,
                                                                    columnNumber: 23
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6781,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-gray-700 dark:text-gray-300",
                                                                children: "Consider immediate interventions if red flags are present"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6786,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6780,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-start gap-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "w-6 h-6 bg-purple-100 dark:bg-purple-800 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-xs font-bold text-purple-600",
                                                                    children: "3"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                    lineNumber: 6792,
                                                                    columnNumber: 23
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6791,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-sm text-gray-700 dark:text-gray-300",
                                                                children: "Refer to appropriate specialist if needed"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                                lineNumber: 6796,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6790,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6768,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 6761,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200 dark:border-slate-700",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>{
                                                    setShowDiagnosisModal(false);
                                                    // Navigate to dashboard
                                                    window.location.href = "/dashboard";
                                                },
                                                className: "flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors flex items-center justify-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                        className: "w-5 h-5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6814,
                                                        columnNumber: 19
                                                    }, this),
                                                    "Complete Case"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6806,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>{
                                                    console.log("📚 [STUDY CASE] Study Case More clicked - closing modal and staying in interface");
                                                    // Exit replay mode if active (to return to normal learning interface)
                                                    if (isReplayMode) {
                                                        console.log("📚 [STUDY CASE] Exiting replay mode");
                                                        exitReplayMode();
                                                    }
                                                    // Simply close the diagnosis modal and stay in the learning interface
                                                    setShowDiagnosisModal(false);
                                                    console.log("📚 [STUDY CASE] Modal closed - remaining in learning interface");
                                                },
                                                className: "flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-colors flex items-center justify-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                                                        className: "w-5 h-5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 6834,
                                                        columnNumber: 19
                                                    }, this),
                                                    "Study Case More"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6817,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 6805,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 6566,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                        lineNumber: 6541,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                lineNumber: 6533,
                columnNumber: 9
            }, this),
            showAskDoctorPopup && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-2xl mx-4 max-h-[80vh] flex flex-col",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between p-6 border-b border-gray-200 dark:border-slate-700",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {
                                                className: "w-5 h-5 text-blue-600 dark:text-blue-400"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6851,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 6850,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-lg font-semibold text-gray-900 dark:text-white",
                                                    children: "Ask Doctor a Question"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 6854,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm text-gray-500 dark:text-gray-400",
                                                    children: "Get educational insights from the AI doctor"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 6857,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 6853,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 6849,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleCloseAskDoctorPopup,
                                    className: "p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-full transition-colors",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        className: "w-5 h-5 text-gray-500 dark:text-gray-400"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 6866,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 6862,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 6848,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex-1 overflow-y-auto p-6 space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2",
                                            children: "Your Question"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 6874,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                            value: askDoctorQuestion,
                                            onChange: (e)=>setAskDoctorQuestion(e.target.value),
                                            placeholder: "Ask the AI doctor about this case, medical concepts, or clinical reasoning...",
                                            className: "w-full px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm transition-colors bg-white dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400",
                                            rows: 4,
                                            disabled: isProcessing
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 6877,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 6873,
                                    columnNumber: 15
                                }, this),
                                askDoctorResponse && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2 mb-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-2 h-2 bg-blue-500 rounded-full"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 6891,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-sm font-semibold text-blue-700 dark:text-blue-300",
                                                    children: "Doctor's Response:"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 6892,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 6890,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-sm text-gray-700 dark:text-gray-300 leading-relaxed prose prose-sm max-w-none dark:prose-invert",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__["default"], {
                                                components: {
                                                    h1: (param)=>{
                                                        let { children } = param;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                            className: "text-lg font-bold mb-2 text-gray-900 dark:text-white",
                                                            children: children
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6899,
                                                            columnNumber: 47
                                                        }, void 0);
                                                    },
                                                    h2: (param)=>{
                                                        let { children } = param;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                            className: "text-base font-semibold mb-2 text-gray-800 dark:text-gray-200",
                                                            children: children
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6900,
                                                            columnNumber: 47
                                                        }, void 0);
                                                    },
                                                    h3: (param)=>{
                                                        let { children } = param;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                            className: "text-sm font-semibold mb-1 text-gray-700 dark:text-gray-300",
                                                            children: children
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6901,
                                                            columnNumber: 47
                                                        }, void 0);
                                                    },
                                                    p: (param)=>{
                                                        let { children } = param;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mb-2",
                                                            children: children
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6902,
                                                            columnNumber: 46
                                                        }, void 0);
                                                    },
                                                    ul: (param)=>{
                                                        let { children } = param;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                            className: "list-disc list-inside mb-2 space-y-1",
                                                            children: children
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6903,
                                                            columnNumber: 47
                                                        }, void 0);
                                                    },
                                                    ol: (param)=>{
                                                        let { children } = param;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                                            className: "list-decimal list-inside mb-2 space-y-1",
                                                            children: children
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6904,
                                                            columnNumber: 47
                                                        }, void 0);
                                                    },
                                                    li: (param)=>{
                                                        let { children } = param;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            className: "text-sm",
                                                            children: children
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6905,
                                                            columnNumber: 47
                                                        }, void 0);
                                                    },
                                                    strong: (param)=>{
                                                        let { children } = param;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                            className: "font-semibold text-gray-900 dark:text-white",
                                                            children: children
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6906,
                                                            columnNumber: 51
                                                        }, void 0);
                                                    },
                                                    em: (param)=>{
                                                        let { children } = param;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                            className: "italic",
                                                            children: children
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6907,
                                                            columnNumber: 47
                                                        }, void 0);
                                                    },
                                                    code: (param)=>{
                                                        let { children } = param;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                            className: "bg-gray-100 dark:bg-gray-800 px-1 py-0.5 rounded text-xs font-mono",
                                                            children: children
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6908,
                                                            columnNumber: 49
                                                        }, void 0);
                                                    },
                                                    blockquote: (param)=>{
                                                        let { children } = param;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
                                                            className: "border-l-4 border-blue-500 pl-4 italic text-gray-600 dark:text-gray-400",
                                                            children: children
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 6909,
                                                            columnNumber: 55
                                                        }, void 0);
                                                    }
                                                },
                                                children: askDoctorResponse
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6897,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 6896,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 6889,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 6871,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-end gap-3 p-6 border-t border-gray-200 dark:border-slate-700",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleCloseAskDoctorPopup,
                                    className: "px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors",
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 6921,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleAskDoctorSubmit,
                                    disabled: !askDoctorQuestion.trim() || isProcessing,
                                    className: "flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-medium rounded-lg transition-colors",
                                    children: isProcessing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                className: "w-4 h-4 animate-spin"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6934,
                                                columnNumber: 21
                                            }, this),
                                            "Asking..."
                                        ]
                                    }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$send$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Send$3e$__["Send"], {
                                                className: "w-4 h-4"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 6939,
                                                columnNumber: 21
                                            }, this),
                                            "Ask Doctor"
                                        ]
                                    }, void 0, true)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 6927,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 6920,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                    lineNumber: 6846,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                lineNumber: 6845,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$report$2d$type$2d$selection$2d$modal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ReportTypeSelectionModal"], {
                isOpen: showReportTypeSelection,
                onClose: ()=>{
                    setShowReportTypeSelection(false);
                    // Resume conversation if user closes without selecting
                    setConversationPaused(false);
                    console.log("Conversation resumed - report generation cancelled");
                },
                onSelectReportType: handleReportTypeSelected,
                isGenerating: isGeneratingReport
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                lineNumber: 6950,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$report$2d$management$2d$modal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ReportManagementModal"], {
                isOpen: showReportManagement,
                onClose: ()=>{
                    setShowReportManagement(false);
                    // Resume conversation if user closes without generating
                    setConversationPaused(false);
                },
                onGenerateNew: handleGenerateNewReport,
                medicalReport: medicalReport,
                isGeneratingReport: isGeneratingReport,
                patientInfo: session === null || session === void 0 ? void 0 : session.patientProfile,
                caseId: session === null || session === void 0 ? void 0 : session.caseId
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                lineNumber: 6963,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$medical$2d$report$2d$modal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["MedicalReportModal"], {
                isOpen: showMedicalReportModal,
                onClose: ()=>setShowMedicalReportModal(false),
                report: medicalReport,
                onResumeConversation: resumeConversation,
                reportType: selectedReportType
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                lineNumber: 6978,
                columnNumber: 7
            }, this),
            showSmartReportPopup && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$smart$2d$report$2d$popup$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SmartReportPopup"], {
                isOpen: showSmartReportPopup,
                onClose: ()=>{
                    setShowSmartReportPopup(false);
                    setConversationPaused(false);
                },
                onGenerateReports: handleGenerateSelectedReports,
                detectedTests: detectedTests,
                isGenerating: isGeneratingMultipleReports,
                doctorThought: currentDoctorThought
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                lineNumber: 6989,
                columnNumber: 9
            }, this),
            showGeneratedReports && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-gray-50 dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-6 border-b border-gray-200 dark:border-slate-700",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                    className: "w-6 h-6 text-gray-100"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 7010,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 7009,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                        className: "text-2xl font-bold text-gray-900 dark:text-gray-100",
                                                        children: "Generated Reports"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 7013,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-sm text-gray-600 dark:text-gray-400",
                                                        children: "Based on doctor's clinical recommendations"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 7016,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 7012,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 7008,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setShowGeneratedReports(false),
                                        className: "w-8 h-8 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 rounded-full flex items-center justify-center transition-colors",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                            className: "w-5 h-5 text-gray-500 dark:text-gray-400"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7025,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 7021,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 7007,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7006,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-6 overflow-y-auto max-h-[calc(90vh-120px)]",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$shadow$2f$animated$2d$report$2d$cards$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AnimatedReportCards"], {
                                reports: getAllReports().map((report)=>({
                                        id: report.type + '-' + report.timestamp,
                                        reportType: report.type,
                                        structured: report.structured,
                                        reportContent: {
                                            reportContent: report.reportContent || report.fullReport,
                                            type: report.type,
                                            summary: report.summary,
                                            fullReport: report.fullReport,
                                            timestamp: report.timestamp,
                                            structured: report.structured
                                        },
                                        patientInfo: (session === null || session === void 0 ? void 0 : session.patientProfile) || {
                                            name: 'Unknown',
                                            age: 'Unknown',
                                            gender: 'Unknown'
                                        },
                                        timestamp: report.timestamp
                                    })),
                                onContinueConversation: handleContinueAfterReports,
                                onReportClick: (reportIndex)=>{
                                    // Find the report in finalReports array
                                    const allReports = getAllReports();
                                    const clickedReport = allReports[reportIndex];
                                    const finalReportIndex = finalReports.findIndex((r)=>r.type === clickedReport.type && r.timestamp === clickedReport.timestamp);
                                    if (finalReportIndex >= 0) {
                                        setCurrentReportIndex(finalReportIndex);
                                        setIsViewingIndividualReport(true);
                                        setShowGeneratedReports(false); // Close the reports modal
                                    }
                                },
                                isGenerating: isGeneratingMultipleReports,
                                generationProgress: generationProgress
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 7031,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7030,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                    lineNumber: 7005,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                lineNumber: 7004,
                columnNumber: 9
            }, this),
            showConcludeButton && sessionPhase !== "follow-up" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed bottom-6 right-6 z-50",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    initial: {
                        opacity: 0,
                        y: 20,
                        scale: 0.9
                    },
                    animate: {
                        opacity: 1,
                        y: 0,
                        scale: 1
                    },
                    transition: {
                        duration: 0.4,
                        type: "spring"
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                        onClick: handleConcludeConversation,
                        disabled: isGeneratingSOAP || isGeneratingPrescription || isGeneratingFinalReports,
                        className: "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold px-8 py-6 rounded-xl shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 flex items-center gap-3 text-lg",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                className: "w-6 h-6"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 7083,
                                columnNumber: 15
                            }, this),
                            "Conclude Consultation"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                        lineNumber: 7078,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                    lineNumber: 7073,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                lineNumber: 7072,
                columnNumber: 9
            }, this),
            getCurrentSessionPhase() === 'follow-up' && soapNote && prescription && extractedTestNames.length === 0 && finalReports.length === 0 && !showConsultationCompletedModal && !showSOAPModal && !showPrescriptionModal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed bottom-6 right-6 z-50",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    initial: {
                        opacity: 0,
                        y: 20,
                        scale: 0.9
                    },
                    animate: {
                        opacity: 1,
                        y: 0,
                        scale: 1
                    },
                    transition: {
                        duration: 0.4,
                        type: "spring"
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                        onClick: ()=>{
                            console.log('✅ [COMPLETE CONSULTATION] Opening consultation completed modal');
                            setShowConsultationCompletedModal(true);
                        },
                        className: "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold px-8 py-6 rounded-xl shadow-2xl hover:shadow-green-500/50 transition-all duration-300 flex items-center gap-3 text-lg",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                className: "w-6 h-6"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 7112,
                                columnNumber: 15
                            }, this),
                            "Complete Consultation"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                        lineNumber: 7105,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                    lineNumber: 7100,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                lineNumber: 7099,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                children: (isGeneratingSOAP || isGeneratingPrescription) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    className: "fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-[60] backdrop-blur-sm",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            scale: 0.9,
                            opacity: 0
                        },
                        animate: {
                            scale: 1,
                            opacity: 1
                        },
                        exit: {
                            scale: 0.9,
                            opacity: 0
                        },
                        className: "bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-8 max-w-md w-full mx-4",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col items-center gap-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "relative",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                            className: "w-16 h-16 text-purple-600 animate-spin"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7136,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute inset-0 w-16 h-16 border-4 border-purple-200 rounded-full animate-pulse"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7137,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7135,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-center space-y-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-xl font-bold text-gray-900 dark:text-white",
                                            children: [
                                                isGeneratingSOAP && !isGeneratingPrescription && "Generating SOAP Note...",
                                                isGeneratingPrescription && !isGeneratingSOAP && "Generating Prescription...",
                                                isGeneratingSOAP && isGeneratingPrescription && "Generating Clinical Documentation..."
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7141,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-gray-600 dark:text-gray-400",
                                            children: "Please wait while AI creates your clinical documentation"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7146,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7140,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["motion"].div, {
                                        className: "h-full bg-gradient-to-r from-purple-600 to-pink-600",
                                        initial: {
                                            width: "0%"
                                        },
                                        animate: {
                                            width: isGeneratingSOAP && !isGeneratingPrescription ? "50%" : "100%"
                                        },
                                        transition: {
                                            duration: 0.5
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 7152,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7151,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex gap-4 text-sm text-gray-500 dark:text-gray-400",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2",
                                            children: [
                                                isGeneratingSOAP ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                    className: "w-4 h-4 animate-spin text-purple-600"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 7163,
                                                    columnNumber: 23
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                    className: "w-4 h-4 text-green-600"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 7165,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "SOAP Note"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 7167,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7161,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2",
                                            children: [
                                                isGeneratingPrescription ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                    className: "w-4 h-4 animate-spin text-purple-600"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 7171,
                                                    columnNumber: 23
                                                }, this) : !isGeneratingSOAP ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                    className: "w-4 h-4 text-green-600"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 7173,
                                                    columnNumber: 23
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                    className: "w-4 h-4 text-gray-400"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 7175,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Prescription"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 7177,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7169,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7160,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7134,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                        lineNumber: 7128,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                    lineNumber: 7122,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                lineNumber: 7120,
                columnNumber: 7
            }, this),
            showSOAPModal && (soapNoteRef.current || soapNote) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[70] p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    initial: {
                        opacity: 0,
                        scale: 0.95
                    },
                    animate: {
                        opacity: 1,
                        scale: 1
                    },
                    className: "bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "shrink-0 bg-gradient-to-r from-purple-600 to-indigo-600 p-6 text-white",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__["ClipboardList"], {
                                        className: "w-8 h-8"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 7196,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "text-2xl font-bold",
                                                children: viewingDocumentType === 'soap' ? 'SOAP Note' : 'Clinical Documentation'
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 7198,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-purple-100 text-sm",
                                                children: viewingDocumentType === 'soap' ? 'Clinical Documentation' : 'SOAP Note & Prescription'
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 7201,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 7197,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 7195,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7194,
                            columnNumber: 13
                        }, this),
                        prescription && viewingDocumentType !== 'soap' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Tabs"], {
                            defaultValue: "soap",
                            className: "flex min-h-0 flex-1 flex-col overflow-hidden",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["TabsList"], {
                                    className: "w-full shrink-0 grid grid-cols-2 rounded-none border-b",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                                            value: "soap",
                                            className: "gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__["ClipboardList"], {
                                                    className: "w-4 h-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 7213,
                                                    columnNumber: 21
                                                }, this),
                                                "SOAP Note"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7212,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                                            value: "prescription",
                                            className: "gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pill$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pill$3e$__["Pill"], {
                                                    className: "w-4 h-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 7217,
                                                    columnNumber: 21
                                                }, this),
                                                "Prescription"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7216,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7211,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["TabsContent"], {
                                    value: "soap",
                                    className: "mt-0 min-h-[min(58vh,calc(90vh-13rem))] flex-1 overflow-y-auto p-6 focus-visible:outline-none data-[state=inactive]:hidden",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$clinical$2d$markdown$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ClinicalMarkdown"], {
                                        children: soapNoteRef.current || soapNote
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 7226,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7222,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["TabsContent"], {
                                    value: "prescription",
                                    className: "mt-0 min-h-[min(58vh,calc(90vh-13rem))] flex-1 overflow-y-auto p-6 focus-visible:outline-none data-[state=inactive]:hidden",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$clinical$2d$markdown$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ClinicalMarkdown"], {
                                        children: prescriptionRef.current || prescription
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 7232,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7228,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7210,
                            columnNumber: 15
                        }, this) : /* Show only SOAP Note content when opened later */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "min-h-[min(58vh,calc(90vh-10rem))] flex-1 overflow-y-auto p-6",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$clinical$2d$markdown$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ClinicalMarkdown"], {
                                children: soapNoteRef.current || soapNote
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 7238,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7237,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "shrink-0 border-t border-gray-200 dark:border-slate-700 bg-white p-4 flex justify-between items-center dark:bg-slate-800",
                            children: [
                                viewingDocumentType !== 'soap' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-sm text-gray-600 dark:text-gray-400",
                                    children: extractedTestNames.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "📋 ",
                                            extractedTestNames.length,
                                            " diagnostic test(s) identified in plan"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 7247,
                                        columnNumber: 21
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "No diagnostic tests in plan"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 7249,
                                        columnNumber: 21
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7245,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex gap-3 ".concat(viewingDocumentType === 'soap' ? 'ml-auto' : ''),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "outline",
                                            onClick: ()=>{
                                                setShowSOAPModal(false);
                                                // If viewed from completion screen, show completion modal again
                                                if (viewingDocumentType === 'soap' && finalReports.length > 0) {
                                                    setShowConsultationCompleteModal(true);
                                                    setViewingDocumentType(null);
                                                }
                                            },
                                            className: "px-6",
                                            disabled: isGeneratingFinalReports,
                                            children: "Close"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7254,
                                            columnNumber: 17
                                        }, this),
                                        viewingDocumentType !== 'soap' && finalReports.length === 0 && extractedTestNames.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                            onClick: handleGenerateReports,
                                            disabled: isGeneratingFinalReports,
                                            className: "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 flex items-center gap-2",
                                            children: isGeneratingFinalReports ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                        className: "w-4 h-4 animate-spin"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 7278,
                                                        columnNumber: 25
                                                    }, this),
                                                    "Generating Reports..."
                                                ]
                                            }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flask$2d$conical$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FlaskConical$3e$__["FlaskConical"], {
                                                        className: "w-4 h-4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 7283,
                                                        columnNumber: 25
                                                    }, this),
                                                    "Generate Reports & Continue"
                                                ]
                                            }, void 0, true)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7271,
                                            columnNumber: 19
                                        }, this),
                                        viewingDocumentType !== 'soap' && finalReports.length === 0 && extractedTestNames.length === 0 && getCurrentSessionPhase() === 'follow-up' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                            onClick: ()=>{
                                                setShowSOAPModal(false);
                                                setShowConsultationCompletedModal(true);
                                            },
                                            className: "bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-8 flex items-center gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                                    className: "w-4 h-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 7298,
                                                    columnNumber: 21
                                                }, this),
                                                "Complete Consultation"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7291,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7253,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7242,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                    lineNumber: 7189,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                lineNumber: 7188,
                columnNumber: 9
            }, this),
            showPrescriptionModal && prescription && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[70] p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    initial: {
                        opacity: 0,
                        scale: 0.95
                    },
                    animate: {
                        opacity: 1,
                        scale: 1
                    },
                    className: "bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "shrink-0 bg-gradient-to-r from-pink-600 to-rose-600 p-6 text-white",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pill$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pill$3e$__["Pill"], {
                                        className: "w-8 h-8"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 7318,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "text-2xl font-bold",
                                                children: "Patient Prescription"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 7320,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-pink-100 text-sm",
                                                children: "Medications and Treatment Plan"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 7321,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 7319,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 7317,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7316,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "min-h-0 flex-1 overflow-y-auto p-6",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "prose prose-sm max-w-none dark:prose-invert",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__["default"], {
                                    children: prescription
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7327,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 7326,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7325,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "shrink-0 border-t border-gray-200 dark:border-slate-700 bg-white p-4 flex justify-end gap-3 dark:bg-slate-800",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "outline",
                                    onClick: ()=>{
                                        setShowPrescriptionModal(false);
                                        // If viewed from completion screen, show completion modal again
                                        if (viewingDocumentType === 'prescription' && finalReports.length > 0) {
                                            setShowConsultationCompleteModal(true);
                                            setViewingDocumentType(null);
                                        }
                                    },
                                    className: "px-6",
                                    children: "Close"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7331,
                                    columnNumber: 15
                                }, this),
                                !(currentReportIndex === -1 && finalReports.length > 0) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: handlePrescriptionNext,
                                    className: "bg-gradient-to-r from-pink-600 to-rose-600 text-white px-6",
                                    disabled: finalReports.length === 0,
                                    children: [
                                        finalReports.length > 0 ? 'Next: View Reports' : 'No Reports Generated',
                                        finalReports.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                            className: "w-4 h-4 ml-2"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7353,
                                            columnNumber: 47
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7347,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7330,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                    lineNumber: 7311,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                lineNumber: 7310,
                columnNumber: 9
            }, this),
            currentReportIndex >= 0 && finalReports[currentReportIndex] && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-[70] p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    initial: {
                        opacity: 0,
                        x: 50
                    },
                    animate: {
                        opacity: 1,
                        x: 0
                    },
                    exit: {
                        opacity: 0,
                        x: -50
                    },
                    className: "bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "shrink-0 bg-gradient-to-r from-indigo-600 to-blue-600 p-6 text-white",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flask$2d$conical$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FlaskConical$3e$__["FlaskConical"], {
                                                className: "w-8 h-8"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 7374,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                        className: "text-2xl font-bold",
                                                        children: finalReports[currentReportIndex].type
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 7376,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-indigo-100 text-sm",
                                                        children: [
                                                            "Report ",
                                                            currentReportIndex + 1,
                                                            " of ",
                                                            finalReports.length
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                        lineNumber: 7377,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                lineNumber: 7375,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 7373,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Badge"], {
                                        variant: "secondary",
                                        className: "text-sm",
                                        children: "Test Report"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 7382,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 7372,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7371,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "min-h-0 flex-1 overflow-y-auto p-6",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "rounded-lg border border-slate-200 bg-gradient-to-br from-slate-50 to-blue-50 p-4 dark:border-slate-700 dark:from-slate-900 dark:to-blue-950 sm:p-6",
                                children: (()=>{
                                    const structured = getStructuredTestReport(finalReports[currentReportIndex]);
                                    return structured ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$clinical$2d$test$2d$report$2d$view$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ClinicalTestReportView"], {
                                        report: structured
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 7394,
                                        columnNumber: 21
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-slate-600 dark:text-slate-400",
                                        children: "This report has no structured data. Regenerate the report to view the formatted layout."
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 7396,
                                        columnNumber: 21
                                    }, this);
                                })()
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 7388,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7387,
                            columnNumber: 13
                        }, this),
                        !isViewingIndividualReport ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "shrink-0 border-t border-gray-200 dark:border-slate-700 bg-white p-4 flex justify-between items-center dark:bg-slate-800",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "outline",
                                    onClick: handlePreviousReport,
                                    disabled: currentReportIndex === 0,
                                    className: "px-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                            className: "w-4 h-4 mr-2"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7413,
                                            columnNumber: 19
                                        }, this),
                                        "Previous"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7407,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-sm text-gray-600 dark:text-gray-400",
                                    children: [
                                        currentReportIndex + 1,
                                        " / ",
                                        finalReports.length
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7416,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: handleNextReport,
                                    className: "bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-6",
                                    children: [
                                        currentReportIndex < finalReports.length - 1 ? 'Next Report' : 'Complete',
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                            className: "w-4 h-4 ml-2"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7424,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7419,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7406,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "border-t border-gray-200 dark:border-slate-700 p-4 flex justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                variant: "outline",
                                onClick: ()=>{
                                    setCurrentReportIndex(-1);
                                    setIsViewingIndividualReport(false);
                                    // If viewed from completion screen, show completion modal again
                                    if (finalReports.length > 0) {
                                        setShowConsultationCompleteModal(true);
                                    }
                                },
                                className: "px-8",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        className: "w-4 h-4 mr-2"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 7441,
                                        columnNumber: 19
                                    }, this),
                                    "Close"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 7429,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7428,
                            columnNumber: 15
                        }, this)
                    ]
                }, currentReportIndex, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                    lineNumber: 7364,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                lineNumber: 7363,
                columnNumber: 9
            }, this),
            showConsultationCompleteModal && finalReports.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    initial: {
                        opacity: 0,
                        scale: 0.9
                    },
                    animate: {
                        opacity: 1,
                        scale: 1
                    },
                    className: "bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-2xl w-full p-8 relative",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>{
                                console.log("❌ [MODAL] Closing consultation complete modal");
                                setShowConsultationCompleteModal(false);
                            },
                            className: "absolute top-4 right-4 w-10 h-10 bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 rounded-full flex items-center justify-center transition-colors z-10",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                className: "w-5 h-5 text-gray-700 dark:text-gray-300"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 7466,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7459,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-center mb-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                        className: "w-12 h-12 text-white"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 7471,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7470,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-2xl font-bold mb-2",
                                    children: "Consultation Complete!"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7473,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-gray-600 dark:text-gray-400",
                                    children: [
                                        "You have reviewed the SOAP note, prescription, and all ",
                                        finalReports.length,
                                        " diagnostic report",
                                        finalReports.length !== 1 ? 's' : '',
                                        "."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7474,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7469,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "font-semibold text-lg mb-3 flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__["ClipboardList"], {
                                            className: "w-5 h-5 text-purple-600"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7482,
                                            columnNumber: 17
                                        }, this),
                                        "Clinical Documentation"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7481,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-2 gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "outline",
                                            onClick: ()=>{
                                                setViewingDocumentType('soap');
                                                setShowConsultationCompleteModal(false);
                                                setShowSOAPModal(true);
                                            },
                                            className: "flex items-center gap-2 justify-start h-auto py-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__["ClipboardList"], {
                                                    className: "w-5 h-5 text-purple-600"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 7495,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-left",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "font-semibold",
                                                            children: "SOAP Note"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 7497,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-xs text-gray-500",
                                                            children: "View clinical note"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 7498,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 7496,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7486,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "outline",
                                            onClick: ()=>{
                                                setViewingDocumentType('prescription');
                                                setShowConsultationCompleteModal(false);
                                                setShowPrescriptionModal(true);
                                            },
                                            className: "flex items-center gap-2 justify-start h-auto py-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pill$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pill$3e$__["Pill"], {
                                                    className: "w-5 h-5 text-pink-600"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 7510,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-left",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "font-semibold",
                                                            children: "Prescription"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 7512,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-xs text-gray-500",
                                                            children: "View medications"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 7513,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 7511,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7501,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7485,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7480,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "font-semibold text-lg mb-3 flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flask$2d$conical$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FlaskConical$3e$__["FlaskConical"], {
                                            className: "w-5 h-5 text-blue-600"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7522,
                                            columnNumber: 17
                                        }, this),
                                        "Diagnostic Reports (",
                                        finalReports.length,
                                        ")"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7521,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-2 gap-3 max-h-64 overflow-y-auto",
                                    children: finalReports.map((report, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "outline",
                                            onClick: ()=>{
                                                setViewingReportIndex(index);
                                                setCurrentReportIndex(index);
                                                setIsViewingIndividualReport(true); // Flag to show only this report
                                                setShowConsultationCompleteModal(false);
                                            },
                                            className: "flex items-center gap-2 justify-start h-auto py-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flask$2d$conical$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FlaskConical$3e$__["FlaskConical"], {
                                                    className: "w-5 h-5 text-blue-600"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 7538,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-left",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "font-semibold text-sm",
                                                            children: report.type
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 7540,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-xs text-gray-500",
                                                            children: [
                                                                "Report ",
                                                                index + 1
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 7541,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 7539,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, index, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7527,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7525,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7520,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: ()=>{
                                        console.log("📚 [STUDY CASE] Study Case More clicked - closing modal");
                                        // Exit replay mode if active (to return to normal learning interface)
                                        if (isReplayMode) {
                                            console.log("📚 [STUDY CASE] Exiting replay mode");
                                            exitReplayMode();
                                        }
                                        // Close the consultation complete modal
                                        setShowConsultationCompleteModal(false);
                                        console.log("📚 [STUDY CASE] Modal closed - remaining in learning interface");
                                    },
                                    className: "w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white h-12 flex items-center justify-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"], {
                                            className: "w-5 h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7567,
                                            columnNumber: 17
                                        }, this),
                                        "Study Case More"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7550,
                                    columnNumber: 15
                                }, this),
                                sessionPhase === 'follow-up' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: ()=>void handleGoToDashboardAfterFollowUp(),
                                    disabled: isFinalizingShadowCase,
                                    className: "w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white h-12 flex items-center justify-center gap-2",
                                    children: [
                                        isFinalizingShadowCase ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                            className: "w-5 h-5 animate-spin"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7578,
                                            columnNumber: 21
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                            className: "w-5 h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7580,
                                            columnNumber: 21
                                        }, this),
                                        isFinalizingShadowCase ? "Saving…" : "Dashboard"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7572,
                                    columnNumber: 17
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: handleMoveToFollowUpSession,
                                    className: "w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white h-12 flex items-center justify-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                            className: "w-5 h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7589,
                                            columnNumber: 19
                                        }, this),
                                        "Move to Follow-Up Session"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7585,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7549,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                    lineNumber: 7453,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                lineNumber: 7452,
                columnNumber: 9
            }, this),
            showConsultationCompletedModal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["motion"].div, {
                    initial: {
                        opacity: 0,
                        scale: 0.9
                    },
                    animate: {
                        opacity: 1,
                        scale: 1
                    },
                    className: "bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-2xl w-full p-8 relative",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>{
                                console.log("❌ [MODAL] Closing consultation completed modal");
                                setShowConsultationCompletedModal(false);
                            },
                            className: "absolute top-4 right-4 w-10 h-10 bg-gray-200 dark:bg-slate-700 hover:bg-gray-300 dark:hover:bg-slate-600 rounded-full flex items-center justify-center transition-colors z-10",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                className: "w-5 h-5 text-gray-700 dark:text-gray-300"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 7616,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7609,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-center mb-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                                        className: "w-12 h-12 text-white"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 7621,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7620,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-2xl font-bold mb-2",
                                    children: "Consultation Completed!"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7623,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-gray-600 dark:text-gray-400",
                                    children: "The follow-up consultation has been completed successfully. All clinical documentation has been reviewed and no additional tests are required at this time."
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7624,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7619,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "font-semibold text-lg mb-3 flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__["ClipboardList"], {
                                            className: "w-5 h-5 text-purple-600"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7632,
                                            columnNumber: 17
                                        }, this),
                                        "Clinical Documentation"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7631,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-2 gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "outline",
                                            onClick: ()=>{
                                                setViewingDocumentType('soap');
                                                setShowConsultationCompletedModal(false);
                                                setShowSOAPModal(true);
                                            },
                                            className: "flex items-center gap-2 justify-start h-auto py-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__["ClipboardList"], {
                                                    className: "w-5 h-5 text-purple-600"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 7645,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-left",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "font-semibold",
                                                            children: "SOAP Note"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 7647,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-xs text-gray-500",
                                                            children: "View clinical note"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 7648,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 7646,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7636,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                            variant: "outline",
                                            onClick: ()=>{
                                                setViewingDocumentType('prescription');
                                                setShowConsultationCompletedModal(false);
                                                setShowPrescriptionModal(true);
                                            },
                                            className: "flex items-center gap-2 justify-start h-auto py-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pill$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pill$3e$__["Pill"], {
                                                    className: "w-5 h-5 text-pink-600"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 7660,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-left",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "font-semibold",
                                                            children: "Prescription"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 7662,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-xs text-gray-500",
                                                            children: "View medications"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                            lineNumber: 7663,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                                    lineNumber: 7661,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7651,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7635,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7630,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: ()=>{
                                        console.log("📚 [STUDY CASE] Study Case More clicked - closing modal");
                                        // Exit replay mode if active (to return to normal learning interface)
                                        if (isReplayMode) {
                                            console.log("📚 [STUDY CASE] Exiting replay mode");
                                            exitReplayMode();
                                        }
                                        // Close the consultation completed modal
                                        setShowConsultationCompletedModal(false);
                                        console.log("📚 [STUDY CASE] Modal closed - remaining in learning interface");
                                    },
                                    className: "w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white h-12 flex items-center justify-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Brain$3e$__["Brain"], {
                                            className: "w-5 h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7688,
                                            columnNumber: 17
                                        }, this),
                                        "Study Case More"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7671,
                                    columnNumber: 15
                                }, this),
                                sessionPhase === 'follow-up' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: ()=>void handleGoToDashboardAfterFollowUp(),
                                    disabled: isFinalizingShadowCase,
                                    className: "w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white h-12 flex items-center justify-center gap-2",
                                    children: [
                                        isFinalizingShadowCase ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                            className: "w-5 h-5 animate-spin"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7699,
                                            columnNumber: 21
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                            className: "w-5 h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                            lineNumber: 7701,
                                            columnNumber: 21
                                        }, this),
                                        isFinalizingShadowCase ? "Saving…" : "Dashboard"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7693,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                            lineNumber: 7670,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                    lineNumber: 7603,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                lineNumber: 7602,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: handleAskDoctorPopup,
                className: "fixed bottom-20 right-8 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 px-4 py-3 z-50 group",
                title: "Ask Doctor a Question",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute -top-1 -right-1 w-3 h-3 text-white opacity-80 group-hover:opacity-100 transition-opacity",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    viewBox: "0 0 24 24",
                                    fill: "currentColor",
                                    className: "w-full h-full",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2L12 17.6l-6 4.8 2.4-7.2L2 9.2h7.6L12 2z"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 7721,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7720,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 7719,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute -bottom-1 -left-1 w-2 h-2 text-white opacity-60 group-hover:opacity-80 transition-opacity",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    viewBox: "0 0 24 24",
                                    fill: "currentColor",
                                    className: "w-full h-full",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M12 2l1.5 4.5h4.5l-3.5 2.5 1.5 4.5L12 13l-3.5 2.5 1.5-4.5L6 6.5h4.5L12 2z"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                        lineNumber: 7726,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                    lineNumber: 7725,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 7724,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageCircle$3e$__["MessageCircle"], {
                                className: "w-5 h-5"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                                lineNumber: 7730,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                        lineNumber: 7717,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-sm font-medium",
                        children: "Ask Doctor"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                        lineNumber: 7732,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
                lineNumber: 7712,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/medprep-ai/shadow/enhanced-learning-interface.tsx",
        lineNumber: 5018,
        columnNumber: 5
    }, this);
}
_s(EnhancedLearningInterface, "BxOvvMoP5D2kYPe/ZyY52LsBJJ4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useTheme$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useTheme"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeStore"]
    ];
});
_c = EnhancedLearningInterface;
var _c;
__turbopack_context__.k.register(_c, "EnhancedLearningInterface");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=043f9_src_app_components_medprep-ai_shadow_enhanced-learning-interface_tsx_2b855582._.js.map