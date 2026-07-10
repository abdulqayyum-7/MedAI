module.exports = [
"[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>BulkDocxUploader
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/use-toast.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/api-http-error.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/markdown-parser-utils.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$docx$2d$to$2d$markdown$2d$converter$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/docx-to-markdown-converter.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/questions/questions.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/systems/systems.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$topics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/content/topics.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$subtopics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/content/subtopics.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$categories$2f$categories$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/categories/categories.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$products$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/products/products.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$auto$2d$match$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/metadata-auto-match.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$metadata$2d$validation$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/question-metadata-validation.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$bulk$2d$metadata$2d$validation$2d$panel$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/bulk-metadata-validation-panel.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$parse$2d$metadata$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/parse-metadata-utils.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-check.js [ssr] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-x.js [ssr] (ecmascript) <export default as XCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-alert.js [ssr] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/loader-circle.js [ssr] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/file-text.js [ssr] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$folder$2d$open$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FolderOpen$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/folder-open.js [ssr] (ecmascript) <export default as FolderOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$pen$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Edit$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/square-pen.js [ssr] (ecmascript) <export default as Edit>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/chevron-down.js [ssr] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/chevron-up.js [ssr] (ecmascript) <export default as ChevronUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/plus.js [ssr] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/x.js [ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/alert-dialog.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$migration$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/migration-utils.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
function BulkDocxUploader({ onQuestionsCreated, onCancel, defaultTopicId, onQuestionEdit }) {
    const { toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["useToast"])();
    const [isProcessing, setIsProcessing] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [isCreating, setIsCreating] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [uploadMode, setUploadMode] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("files");
    const [summary, setSummary] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [errors, setErrors] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [warnings, setWarnings] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [questionMetadata, setQuestionMetadata] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({});
    const [expandedQuestions, setExpandedQuestions] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(new Set());
    const [addToDbContext, setAddToDbContext] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [addToDbLoading, setAddToDbLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [addToDbError, setAddToDbError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [deleteConfirm, setDeleteConfirm] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [deleteLoading, setDeleteLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [alreadyExistsMessage, setAlreadyExistsMessage] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const fileInputRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(null);
    const directoryInputRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(null);
    const questionsService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["QuestionsService"]();
    // Services for dropdowns
    const systemsService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["SystemsService"](), []);
    const topicsService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$topics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["TopicsService"](), []);
    const categoriesService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$categories$2f$categories$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["CategoriesService"](), []);
    const productsService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$products$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["ProductsService"](), []);
    // State for dropdowns
    const [systems, setSystems] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [topics, setTopics] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({});
    const [subtopics, setSubtopics] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({});
    const [loadingSystems, setLoadingSystems] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [loadingTopics, setLoadingTopics] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({});
    const [loadingSubtopics, setLoadingSubtopics] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({});
    const [categories, setCategories] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loadingCategories, setLoadingCategories] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [products, setProducts] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loadingProducts, setLoadingProducts] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const subtopicsService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$subtopics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["SubtopicsService"](), []);
    // Load products on mount (for Add System)
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        setLoadingProducts(true);
        productsService.getProducts({
            status: "ACTIVE"
        }).then((response)=>{
            const data = Array.isArray(response) ? response : response?.data || [];
            setProducts(data);
        }).catch(()=>setProducts([])).finally(()=>setLoadingProducts(false));
    }, [
        productsService
    ]);
    // Load categories on mount
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        setLoadingCategories(true);
        categoriesService.getCategories({
            status: "ACTIVE"
        }).then((response)=>{
            const data = Array.isArray(response) ? response : response?.data || [];
            setCategories(data);
        }).catch(()=>setCategories([])).finally(()=>setLoadingCategories(false));
    }, [
        categoriesService
    ]);
    // Load systems on mount
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        setLoadingSystems(true);
        systemsService.getSystems({
            status: "ACTIVE",
            listAll: true
        }).then((response)=>{
            const data = Array.isArray(response) ? response : response?.data || [];
            setSystems(data);
        }).catch(()=>setSystems([])).finally(()=>setLoadingSystems(false));
    }, [
        systemsService
    ]);
    // Reconcile parsed/editable names -> IDs so dropdowns auto-populate
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (!summary?.results?.length) return;
        let cancelled = false;
        const run = async ()=>{
            for (const result of summary.results){
                if (cancelled || result.status !== "success" || !result.questionData) continue;
                const fileName = result.fileName;
                const current = questionMetadata[fileName] || {};
                const parsed = result.questionData;
                let nextCategoryId = current.categoryId || "";
                let nextProductId = current.productId || "";
                let nextSystemId = current.systemId || "";
                let nextTopicId = current.topicId || "";
                let nextSubtopicId = current.subtopicId || "";
                if (!nextCategoryId) {
                    const m = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$auto$2d$match$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["pickByName"])(categories, current.categoryName || parsed.category);
                    if (m?.id) nextCategoryId = m.id;
                }
                if (!nextProductId) {
                    const m = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$auto$2d$match$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["pickByName"])(products, current.productName || parsed.product);
                    if (m?.id) nextProductId = m.id;
                }
                if (!nextSystemId) {
                    const m = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$auto$2d$match$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["pickByName"])(systems, current.systemName || parsed.system, nextProductId ? (item)=>item?.productId === nextProductId || item?.product?.id === nextProductId : undefined);
                    if (m?.id) {
                        nextSystemId = m.id;
                        nextProductId = nextProductId || m.productId || m.product?.id || "";
                    }
                }
                if (!nextTopicId && nextSystemId) {
                    let topicList = topics[nextSystemId] || [];
                    if (!topicList.length) topicList = await loadTopics(nextSystemId, false);
                    const m = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$auto$2d$match$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["pickByName"])(topicList, current.topicName || parsed.topic);
                    if (m?.id) nextTopicId = m.id;
                }
                if (!nextSubtopicId && nextTopicId) {
                    let subtopicList = subtopics[nextTopicId] || [];
                    if (!subtopicList.length) subtopicList = await loadSubtopics(nextTopicId, false);
                    const m = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$auto$2d$match$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["pickByName"])(subtopicList, current.subtopicName || parsed.subtopic);
                    if (m?.id) nextSubtopicId = m.id;
                }
                if (nextCategoryId !== (current.categoryId || "") || nextProductId !== (current.productId || "") || nextSystemId !== (current.systemId || "") || nextTopicId !== (current.topicId || "") || nextSubtopicId !== (current.subtopicId || "")) {
                    setQuestionMetadata((prev)=>({
                            ...prev,
                            [fileName]: {
                                ...prev[fileName] ?? {
                                    productId: "",
                                    systemId: "",
                                    topicId: "",
                                    subtopicId: "",
                                    categoryId: ""
                                },
                                categoryId: nextCategoryId,
                                productId: nextProductId,
                                systemId: nextSystemId,
                                topicId: nextTopicId,
                                subtopicId: nextSubtopicId
                            }
                        }));
                    if (nextSystemId && nextSystemId !== (current.systemId || "")) {
                        void loadTopics(nextSystemId);
                    }
                    if (nextTopicId && nextTopicId !== (current.topicId || "")) {
                        void loadSubtopics(nextTopicId);
                    }
                }
            }
        };
        run();
        return ()=>{
            cancelled = true;
        };
    }, [
        summary?.results,
        questionMetadata,
        categories,
        products,
        systems,
        topics,
        subtopics
    ]);
    // Load topics when system changes
    // Load topics when system changes
    const loadTopics = async (systemId, skipStateUpdate = false)=>{
        if (!systemId) return [];
        if (!skipStateUpdate && loadingTopics[systemId]) return topics[systemId] || [];
        if (!skipStateUpdate) {
            setLoadingTopics((prev)=>({
                    ...prev,
                    [systemId]: true
                }));
        }
        try {
            const response = await topicsService.getTopics({
                systemId,
                status: "ACTIVE",
                listAll: true
            });
            const data = Array.isArray(response) ? response : response?.data || [];
            if (!skipStateUpdate) {
                setTopics((prev)=>({
                        ...prev,
                        [systemId]: data
                    }));
            }
            return data;
        } catch (error) {
            console.error("Error loading topics:", error);
            const emptyData = [];
            if (!skipStateUpdate) {
                setTopics((prev)=>({
                        ...prev,
                        [systemId]: emptyData
                    }));
            }
            return emptyData;
        } finally{
            if (!skipStateUpdate) {
                setLoadingTopics((prev)=>({
                        ...prev,
                        [systemId]: false
                    }));
            }
        }
    };
    // Load subtopics when topic is selected for any question
    const loadSubtopics = async (topicId, skipStateUpdate = false, forceRefresh = false)=>{
        if (!topicId) return [];
        // Only use cache when we have loaded items; empty arrays must be refetchable
        if (!forceRefresh && subtopics[topicId]?.length > 0) {
            return subtopics[topicId];
        }
        if (!skipStateUpdate) {
            setLoadingSubtopics((prev)=>({
                    ...prev,
                    [topicId]: true
                }));
        }
        try {
            const response = await subtopicsService.getSubtopics({
                topicId,
                status: "ACTIVE",
                listAll: true
            });
            const data = Array.isArray(response) ? response : response?.data || [];
            if (!skipStateUpdate) {
                setSubtopics((prev)=>({
                        ...prev,
                        [topicId]: data
                    }));
            }
            return data;
        } catch  {
            const emptyData = [];
            if (!skipStateUpdate) {
                setSubtopics((prev)=>({
                        ...prev,
                        [topicId]: emptyData
                    }));
            }
            return emptyData;
        } finally{
            if (!skipStateUpdate) {
                setLoadingSubtopics((prev)=>({
                        ...prev,
                        [topicId]: false
                    }));
            }
        }
    };
    const updateQuestionMetadata = (fileName, updates, skipClearing = false)=>{
        setQuestionMetadata((prev)=>{
            const current = prev[fileName] || {
                productId: "",
                systemId: "",
                topicId: "",
                subtopicId: ""
            };
            const updated = {
                ...current,
                ...updates
            };
            if (skipClearing) {
                if (updates.systemId && updates.systemId !== current.systemId) {
                    loadTopics(updates.systemId);
                }
                if (updates.topicId && updates.topicId !== current.topicId) {
                    loadSubtopics(updates.topicId);
                }
                return {
                    ...prev,
                    [fileName]: updated
                };
            }
            // Clear dependent fields
            if (updates.productId !== undefined && updates.productId !== current.productId) {
                updated.systemId = "";
                updated.topicId = "";
                updated.subtopicId = "";
                updated.systemName = undefined;
                updated.topicName = undefined;
                updated.subtopicName = undefined;
                const selectedProduct = products.find((p)=>p.id === updates.productId);
                if (updates.productName === undefined && selectedProduct?.name) {
                    updated.productName = selectedProduct.name;
                }
            }
            if (updates.systemId !== undefined && updates.systemId !== current.systemId) {
                updated.topicId = "";
                updated.subtopicId = "";
                updated.topicName = undefined;
                updated.subtopicName = undefined;
                if (updates.systemId) {
                    loadTopics(updates.systemId);
                }
                const selectedSystem = systems.find((c)=>c.id === updates.systemId);
                if (selectedSystem?.productId || selectedSystem?.product?.id) {
                    updated.productId = selectedSystem.productId || selectedSystem.product.id;
                }
                if (updates.systemName === undefined && selectedSystem?.name) {
                    updated.systemName = selectedSystem.name;
                }
            }
            if (updates.topicId !== undefined && updates.topicId !== current.topicId) {
                updated.subtopicId = "";
                updated.subtopicName = undefined;
                if (updates.topicId) {
                    loadSubtopics(updates.topicId);
                    const systemId = updates.systemId || current.systemId;
                    const systemTopics = systemId ? topics[systemId] || [] : [];
                    const selectedTopic = systemTopics.find((t)=>t.id === updates.topicId);
                    if (updates.topicName === undefined && selectedTopic?.name) {
                        updated.topicName = selectedTopic.name;
                    }
                }
            }
            if (updates.subtopicId !== undefined && updates.subtopicId !== current.subtopicId) {
                const topicId = updates.topicId || current.topicId;
                if (topicId && updates.subtopicId) {
                    const topicSubtopics = subtopics[topicId] || [];
                    const selectedSubtopic = topicSubtopics.find((s)=>s.id === updates.subtopicId);
                    if (updates.subtopicName === undefined && selectedSubtopic?.name) {
                        updated.subtopicName = selectedSubtopic.name;
                    }
                }
            }
            if (updates.systemId === "") {
                updated.systemName = undefined;
                updated.topicName = undefined;
                updated.subtopicName = undefined;
            }
            if (updates.topicId === "") {
                updated.topicName = undefined;
                updated.subtopicName = undefined;
            }
            if (updates.subtopicId === "") {
                updated.subtopicName = undefined;
            }
            return {
                ...prev,
                [fileName]: updated
            };
        });
    };
    // Process a single DOCX file
    const processDocxFile = async (file)=>{
        const fileName = file.name;
        const warnings = [];
        try {
            console.log(`[BulkDocxUploader] Processing DOCX file: ${fileName}`);
            // Step 1: Extract HTML (with image placeholders) and images from DOCX
            const { html, images } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$docx$2d$to$2d$markdown$2d$converter$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["extractDocxText"])(file);
            const hierarchyFromHtml = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$parse$2d$metadata$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["extractDocxHierarchyMetadata"])(html);
            console.log(`[BulkDocxUploader] Extracted content from ${fileName}:`, {
                htmlLength: html.length,
                imagesCount: images.length
            });
            // Step 2: Upload images first
            const imageMapping = {};
            if (images.length > 0) {
                for (const image of images){
                    try {
                        // Convert ArrayBufferLike to ArrayBuffer for Blob constructor
                        // ArrayBufferLike can be ArrayBuffer or SharedArrayBuffer, but Blob needs ArrayBuffer
                        let buffer;
                        if (image.buffer instanceof ArrayBuffer) {
                            buffer = image.buffer;
                        } else {
                            // Create a new ArrayBuffer and copy the data
                            buffer = new ArrayBuffer(image.buffer.byteLength);
                            new Uint8Array(buffer).set(new Uint8Array(image.buffer));
                        }
                        const blob = new Blob([
                            buffer
                        ], {
                            type: image.contentType
                        });
                        const imageFile = new File([
                            blob
                        ], image.name, {
                            type: image.contentType
                        });
                        const result = await questionsService.uploadImage(imageFile);
                        imageMapping[image.name] = result.url;
                    } catch (uploadError) {
                        warnings.push(`Failed to upload image ${image.name}: ${uploadError.message}`);
                        imageMapping[image.name] = `[IMAGE_UPLOAD_FAILED:${image.name}]`;
                    }
                }
            }
            // Step 3: Convert DOCX to Markdown using backend LLM service
            const { markdown } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$docx$2d$to$2d$markdown$2d$converter$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["convertDocxToMarkdown"])(file);
            // Step 4: Replace image placeholders with uploaded URLs
            let processedMarkdown = markdown;
            let replacementCount = 0;
            console.log(`[BulkDocxUploader] Step 4: Replacing image placeholders for ${fileName}...`);
            console.log(`[BulkDocxUploader] Image mapping:`, Object.keys(imageMapping).length, "images");
            console.log(`[BulkDocxUploader] Markdown length:`, markdown.length);
            console.log(`[BulkDocxUploader] Sample markdown (first 500 chars):`, markdown.substring(0, 500));
            // Check if markdown contains any placeholders
            const allPlaceholders = markdown.match(/\[IMAGE_PLACEHOLDER:[^\]]+\]/g);
            console.log(`[BulkDocxUploader] Found placeholders in markdown:`, allPlaceholders);
            for (const [imageName, url] of Object.entries(imageMapping)){
                const escapedName = imageName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                let found = false;
                // Format 1: ![alt]([IMAGE_PLACEHOLDER:name])
                const format1Pattern = new RegExp(`!\\[([^\\]]*)\\]\\(\\[IMAGE_PLACEHOLDER:${escapedName}\\]\\)`, "g");
                const format1Matches = processedMarkdown.match(format1Pattern);
                if (format1Matches && format1Matches.length > 0) {
                    processedMarkdown = processedMarkdown.replace(format1Pattern, (match, alt)=>{
                        found = true;
                        replacementCount++;
                        return `![${alt || "Image"}](${url})`;
                    });
                    console.log(`[BulkDocxUploader] ✅ Replaced Format 1 for ${imageName}`);
                }
                // Format 2: [IMAGE_PLACEHOLDER:name] - Standalone placeholder
                const format2Pattern = new RegExp(`\\[IMAGE_PLACEHOLDER:${escapedName}\\]`, "g");
                const format2Matches = processedMarkdown.match(format2Pattern);
                if (format2Matches && format2Matches.length > 0) {
                    processedMarkdown = processedMarkdown.replace(format2Pattern, ()=>{
                        if (!found) replacementCount++;
                        found = true;
                        return url;
                    });
                    console.log(`[BulkDocxUploader] ✅ Replaced Format 2 for ${imageName}`);
                }
                // Format 3: [IMAGE: description] [IMAGE_PLACEHOLDER:name]
                const format3Pattern = new RegExp(`\\[IMAGE:[^\\]]+\\]\\s*\\[IMAGE_PLACEHOLDER:${escapedName}\\]`, "g");
                const format3Matches = processedMarkdown.match(format3Pattern);
                if (format3Matches && format3Matches.length > 0) {
                    processedMarkdown = processedMarkdown.replace(format3Pattern, (match)=>{
                        const descMatch = match.match(/\[IMAGE:\s*([^\]]+)\]/);
                        const description = descMatch ? descMatch[1] : "Image";
                        if (!found) replacementCount++;
                        found = true;
                        return `![${description}](${url})`;
                    });
                    console.log(`[BulkDocxUploader] ✅ Replaced Format 3 for ${imageName}`);
                }
                // Format 4: ![alt](name) - LLM might use just the filename
                const format4Pattern = new RegExp(`!\\[([^\\]]*)\\]\\(${escapedName}\\)`, "g");
                const format4Matches = processedMarkdown.match(format4Pattern);
                if (format4Matches && format4Matches.length > 0) {
                    processedMarkdown = processedMarkdown.replace(format4Pattern, (match, alt)=>{
                        if (!found) replacementCount++;
                        found = true;
                        return `![${alt || "Image"}](${url})`;
                    });
                    console.log(`[BulkDocxUploader] ✅ Replaced Format 4 for ${imageName}`);
                }
                if (!found) {
                    console.warn(`[BulkDocxUploader] ⚠️ No placeholder found for image: ${imageName}`);
                }
            }
            const finalImageUrlCount = (processedMarkdown.match(/https?:\/\/[^\s)]+\.(jpg|jpeg|png|gif|webp|svg)/gi) || []).length;
            console.log(`[BulkDocxUploader] After replacement:`, {
                replacements: replacementCount,
                imageURLsInMarkdown: finalImageUrlCount,
                expectedImages: images.length
            });
            if (images.length > 0 && replacementCount < images.length) {
                warnings.push(`Only ${replacementCount} of ${images.length} image placeholders were replaced in Markdown`);
            }
            // Step 5: Parse markdown as produced (no structural rewriting)
            const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["parseMarkdown"])(processedMarkdown);
            const hierarchy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$parse$2d$metadata$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["mergeParsedHierarchy"])({
                category: parsed.category,
                product: parsed.product,
                system: parsed.system,
                topic: parsed.topic,
                subtopic: parsed.subtopic,
                mcqTitle: parsed.title
            }, hierarchyFromHtml);
            console.log(`[BulkDocxUploader] Parsed data for ${fileName}:`, {
                hasStem: !!parsed.stem,
                optionsCount: parsed.options?.length || 0,
                hasCorrectAnswer: !!parsed.correctAnswer,
                category: hierarchy.category,
                product: hierarchy.product,
                system: hierarchy.system
            });
            // Step 6: Replace image paths in parsed content
            const updatedStem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["replaceImagePaths"])(parsed.stem || "", imageMapping);
            const updatedMainExplanation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["replaceImagePathsInBlocks"])(parsed.mainExplanation || [], imageMapping);
            const updatedPerAnswerExplanations = {};
            for (const [key, blocks] of Object.entries(parsed.perAnswerExplanations || {})){
                updatedPerAnswerExplanations[key] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["replaceImagePathsInBlocks"])(blocks, imageMapping);
            }
            // Convert to question data format
            const questionData = {
                stem: updatedStem,
                productId: parsed.productId,
                product: hierarchy.product || parsed.product,
                category: hierarchy.category || parsed.category,
                title: hierarchy.mcqTitle || parsed.title,
                mcqTitle: hierarchy.mcqTitle || parsed.title,
                system: hierarchy.system || parsed.system,
                topic: hierarchy.topic || parsed.topic,
                subtopic: hierarchy.subtopic || parsed.subtopic,
                options: parsed.options,
                explanation: updatedMainExplanation,
                perAnswerExplanations: updatedPerAnswerExplanations,
                tags: parsed.tags,
                questionId: parsed.questionId
            };
            console.log(`[BulkDocxUploader] Final questionData for ${fileName}:`, {
                system: questionData.system,
                productId: questionData.productId,
                topic: questionData.topic
            });
            return {
                fileName,
                status: "success",
                warnings: warnings.length > 0 ? warnings : undefined,
                questionData
            };
        } catch (err) {
            console.error(`[BulkDocxUploader] Error processing ${fileName}:`, err);
            return {
                fileName,
                status: "error",
                error: err.message || "Failed to parse DOCX file"
            };
        }
    };
    // Handle multiple file upload
    const handleMultipleFilesUpload = async (files)=>{
        console.log("[BulkDocxUploader] handleMultipleFilesUpload called with", files.length, "files");
        setIsProcessing(true);
        setErrors([]);
        setWarnings([]);
        setSummary(null);
        const docxFiles = [];
        // Separate DOCX files
        Array.from(files).forEach((file)=>{
            const fileName = file.name.toLowerCase();
            if (fileName.endsWith(".docx") || fileName.endsWith(".doc")) {
                docxFiles.push(file);
            }
        });
        if (docxFiles.length === 0) {
            setErrors([
                "No DOCX (.docx or .doc) files found in selection"
            ]);
            setIsProcessing(false);
            return;
        }
        const results = [];
        // Process each DOCX file
        console.log("[BulkDocxUploader] Processing", docxFiles.length, "DOCX files");
        for (const docxFile of docxFiles){
            console.log("[BulkDocxUploader] Processing file:", docxFile.name);
            const result = await processDocxFile(docxFile);
            console.log("[BulkDocxUploader] Result for", docxFile.name, ":", result.status, result.questionData ? "has data" : "no data");
            if (result.questionData) {
                console.log("[BulkDocxUploader] Parsed values:", {
                    system: result.questionData.system,
                    category: result.questionData.category,
                    topic: result.questionData.topic
                });
            }
            results.push(result);
        }
        // Create summary
        const summary = {
            total: results.length,
            successful: results.filter((r)=>r.status === "success" && r.questionData).length,
            failed: results.filter((r)=>r.status === "error").length,
            skipped: results.filter((r)=>r.status === "skipped").length,
            results
        };
        setSummary(summary);
        setIsProcessing(false);
        // Collect warnings
        const allWarnings = results.filter((r)=>r.warnings && r.warnings.length > 0).flatMap((r)=>r.warnings || []);
        if (allWarnings.length > 0) {
            setWarnings(allWarnings);
        }
    };
    // Handle directory upload (browser limitation: treats as files)
    const handleDirectoryUpload = async (files)=>{
        await handleMultipleFilesUpload(files);
    };
    // Add to DB: create Category/Product/System/Topic/Subtopic and select it
    const handleAddToDbSubmit = async ()=>{
        if (!addToDbContext) return;
        const { type, fileName } = addToDbContext;
        const name = (addToDbContext.parsedName || "").trim();
        if (!name) {
            setAddToDbError("Name is required");
            return;
        }
        setAddToDbError(null);
        const nameLower = name.toLowerCase();
        // Pre-check: if same name already exists in DB, show "already exists" modal and select it (don't call create)
        if (type === "category") {
            const existingCategory = categories.find((t)=>String(t?.name ?? "").trim().toLowerCase() === nameLower);
            if (existingCategory) {
                setQuestionMetadata((prev)=>({
                        ...prev,
                        [fileName]: {
                            ...prev[fileName],
                            categoryId: existingCategory.id,
                            categoryName: existingCategory.name
                        }
                    }));
                setAddToDbContext(null);
                setAlreadyExistsMessage("This Category already exists. We've selected it for you.");
                return;
            }
        } else if (type === "product") {
            const existingProduct = products.find((p)=>String(p?.name ?? "").trim().toLowerCase() === nameLower);
            if (existingProduct) {
                setQuestionMetadata((prev)=>({
                        ...prev,
                        [fileName]: {
                            ...prev[fileName],
                            productId: existingProduct.id,
                            productName: existingProduct.name
                        }
                    }));
                setAddToDbContext(null);
                setAlreadyExistsMessage("This Product already exists. We've selected it for you.");
                return;
            }
        } else if (type === "system") {
            const productId = questionMetadata[fileName]?.productId || products[0]?.id;
            if (productId) {
                const existingSystem = systems.find((c)=>(c.productId === productId || c.product?.id === productId) && String(c?.name ?? "").trim().toLowerCase() === nameLower);
                if (existingSystem) {
                    setQuestionMetadata((prev)=>({
                            ...prev,
                            [fileName]: {
                                ...prev[fileName],
                                productId,
                                systemId: existingSystem.id,
                                topicId: "",
                                systemName: existingSystem.name,
                                topicName: undefined
                            }
                        }));
                    loadTopics(existingSystem.id);
                    setAddToDbContext(null);
                    setAlreadyExistsMessage("This System already exists. We've selected it for you.");
                    return;
                }
            }
        } else if (type === "topic") {
            const systemId = questionMetadata[fileName]?.systemId;
            if (systemId) {
                let topicList = topics[systemId] ?? [];
                if (topicList.length === 0) {
                    const list = await topicsService.getTopics({
                        systemId,
                        status: "ACTIVE",
                        listAll: true
                    });
                    topicList = Array.isArray(list) ? list : list?.data ?? [];
                    setTopics((prev)=>({
                            ...prev,
                            [systemId]: topicList
                        }));
                }
                const existingTopic = topicList.find((t)=>String(t?.name ?? "").trim().toLowerCase() === nameLower);
                if (existingTopic) {
                    setQuestionMetadata((prev)=>({
                            ...prev,
                            [fileName]: {
                                ...prev[fileName],
                                topicId: existingTopic.id,
                                topicName: existingTopic.name
                            }
                        }));
                    setAddToDbContext(null);
                    setAlreadyExistsMessage("This Topic already exists. We've selected it for you.");
                    return;
                }
            }
        } else if (type === "subtopic") {
            const topicId = questionMetadata[fileName]?.topicId;
            if (topicId) {
                let subtopicList = subtopics[topicId] ?? [];
                if (subtopicList.length === 0) {
                    subtopicList = await loadSubtopics(topicId, true, true);
                    setSubtopics((prev)=>({
                            ...prev,
                            [topicId]: subtopicList
                        }));
                }
                const existingSubtopic = subtopicList.find((s)=>String(s?.name ?? "").trim().toLowerCase() === nameLower);
                if (existingSubtopic) {
                    setQuestionMetadata((prev)=>({
                            ...prev,
                            [fileName]: {
                                ...prev[fileName],
                                subtopicId: existingSubtopic.id,
                                subtopicName: existingSubtopic.name
                            }
                        }));
                    setAddToDbContext(null);
                    setAlreadyExistsMessage("This Subtopic already exists. We've selected it for you.");
                    return;
                }
            }
        }
        setAddToDbLoading(true);
        try {
            if (type === "category") {
                const slug = name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
                const res = await categoriesService.createCategory({
                    name,
                    slug,
                    isActive: true
                });
                const id = res?.id ?? res?.data?.id;
                if (id) {
                    const list = await categoriesService.getCategories({
                        status: "ACTIVE"
                    });
                    const data = Array.isArray(list) ? list : list?.data || [];
                    setCategories(data);
                    setQuestionMetadata((prev)=>({
                            ...prev,
                            [fileName]: {
                                ...prev[fileName],
                                categoryId: id,
                                categoryName: name
                            }
                        }));
                    setAddToDbContext(null);
                }
            } else if (type === "product") {
                const categoryId = questionMetadata[fileName]?.categoryId || undefined;
                const res = await productsService.createProduct({
                    name,
                    isActive: true,
                    categoryId
                });
                const id = res?.id ?? res?.data?.id;
                if (id) {
                    const list = await productsService.getProducts({
                        status: "ACTIVE"
                    });
                    const data = Array.isArray(list) ? list : list?.data || [];
                    setProducts(data);
                    setQuestionMetadata((prev)=>({
                            ...prev,
                            [fileName]: {
                                ...prev[fileName],
                                productId: id,
                                productName: name
                            }
                        }));
                    setAddToDbContext(null);
                }
            } else if (type === "system") {
                const productId = questionMetadata[fileName]?.productId || products[0]?.id;
                if (!productId) {
                    setAddToDbError("Select a product first");
                    setAddToDbLoading(false);
                    return;
                }
                const res = await systemsService.createSystem({
                    productId,
                    name,
                    isActive: true
                });
                const id = res?.id ?? res?.data?.id;
                if (id) {
                    const list = await systemsService.getSystems({
                        status: "ACTIVE",
                        listAll: true
                    });
                    const data = Array.isArray(list) ? list : list?.data || [];
                    setSystems(data);
                    setQuestionMetadata((prev)=>({
                            ...prev,
                            [fileName]: {
                                ...prev[fileName],
                                productId,
                                systemId: id,
                                topicId: "",
                                systemName: name,
                                topicName: undefined
                            }
                        }));
                    loadTopics(id);
                    setAddToDbContext(null);
                }
            } else if (type === "topic") {
                const systemId = questionMetadata[fileName]?.systemId;
                if (!systemId) {
                    setAddToDbError("Select a system first");
                    setAddToDbLoading(false);
                    return;
                }
                const res = await topicsService.createTopic({
                    systemId,
                    name,
                    isActive: true
                });
                const id = res?.id ?? res?.data?.id;
                if (id) {
                    const list = await topicsService.getTopics({
                        systemId,
                        status: "ACTIVE",
                        listAll: true
                    });
                    const data = Array.isArray(list) ? list : list?.data || [];
                    setTopics((prev)=>({
                            ...prev,
                            [systemId]: data
                        }));
                    setQuestionMetadata((prev)=>({
                            ...prev,
                            [fileName]: {
                                ...prev[fileName],
                                topicId: id,
                                topicName: name
                            }
                        }));
                    setAddToDbContext(null);
                }
            } else if (type === "subtopic") {
                const topicId = questionMetadata[fileName]?.topicId;
                if (!topicId) {
                    setAddToDbError("Select a topic first");
                    setAddToDbLoading(false);
                    return;
                }
                const res = await subtopicsService.createSubtopic({
                    topicId,
                    name,
                    isActive: true
                });
                const id = res?.id ?? res?.data?.id;
                if (id) {
                    let list = await loadSubtopics(topicId, true, true);
                    if (!list.some((s)=>s.id === id)) {
                        list = [
                            ...list,
                            {
                                id,
                                name,
                                topicId
                            }
                        ];
                    }
                    setSubtopics((prev)=>({
                            ...prev,
                            [topicId]: list
                        }));
                    setQuestionMetadata((prev)=>({
                            ...prev,
                            [fileName]: {
                                ...prev[fileName],
                                subtopicId: id,
                                subtopicName: name
                            }
                        }));
                    setAddToDbContext(null);
                } else {
                    setAddToDbError("Subtopic was created but no ID was returned. Please refresh and try again.");
                }
            }
        } catch (e) {
            const rawMessage = e?.message || e?.response?.data?.message || String(e?.response?.data) || "";
            const status = e?.response?.status ?? e?.status;
            const lower = String(rawMessage).toLowerCase();
            const isDuplicate = lower.includes("already exists") || lower.includes("unique constraint") || lower.includes("duplicate") || lower.includes("p2002") || status === 409 || status === 500 && (lower.includes("unique") || lower.includes("duplicate"));
            const label = type === "category" ? "Category" : type === "product" ? "Product" : type === "system" ? "System" : type === "topic" ? "Topic" : "Subtopic";
            if (isDuplicate) {
                if (type === "category") {
                    const list = await categoriesService.getCategories({
                        status: "ACTIVE"
                    });
                    const data = Array.isArray(list) ? list : list?.data || [];
                    setCategories(data);
                    const existing = data.find((t)=>String(t?.name).trim().toLowerCase() === name.toLowerCase());
                    if (existing) {
                        setQuestionMetadata((prev)=>({
                                ...prev,
                                [fileName]: {
                                    ...prev[fileName],
                                    categoryId: existing.id,
                                    categoryName: existing.name
                                }
                            }));
                        setAddToDbContext(null);
                        setAddToDbError(null);
                        setAlreadyExistsMessage(`This ${label} already exists. We've selected it for you.`);
                    } else {
                        setAddToDbError(`${label} with this name already exists. Please select it from the dropdown.`);
                    }
                } else if (type === "product") {
                    const list = await productsService.getProducts({
                        status: "ACTIVE"
                    });
                    const data = Array.isArray(list) ? list : list?.data || [];
                    setProducts(data);
                    const existing = data.find((p)=>String(p?.name).trim().toLowerCase() === name.toLowerCase());
                    if (existing) {
                        setQuestionMetadata((prev)=>({
                                ...prev,
                                [fileName]: {
                                    ...prev[fileName],
                                    productId: existing.id,
                                    productName: existing.name
                                }
                            }));
                        setAddToDbContext(null);
                        setAddToDbError(null);
                        setAlreadyExistsMessage(`This ${label} already exists. We've selected it for you.`);
                    } else {
                        setAddToDbError(`${label} with this name already exists. Please select it from the dropdown.`);
                    }
                } else if (type === "system") {
                    const list = await systemsService.getSystems({
                        status: "ACTIVE",
                        listAll: true
                    });
                    const data = Array.isArray(list) ? list : list?.data || [];
                    setSystems(data);
                    const existing = data.find((c)=>String(c?.name).trim().toLowerCase() === name.toLowerCase());
                    if (existing) {
                        setQuestionMetadata((prev)=>({
                                ...prev,
                                [fileName]: {
                                    ...prev[fileName],
                                    productId: existing.productId,
                                    systemId: existing.id,
                                    topicId: "",
                                    systemName: existing.name,
                                    topicName: undefined
                                }
                            }));
                        loadTopics(existing.id);
                        setAddToDbContext(null);
                        setAddToDbError(null);
                        setAlreadyExistsMessage(`This ${label} already exists. We've selected it for you.`);
                    } else {
                        setAddToDbError(`${label} with this name already exists. Please select it from the dropdown.`);
                    }
                } else if (type === "topic") {
                    const systemId = questionMetadata[fileName]?.systemId;
                    if (systemId) {
                        const list = await topicsService.getTopics({
                            systemId,
                            status: "ACTIVE",
                            listAll: true
                        });
                        const data = Array.isArray(list) ? list : list?.data || [];
                        setTopics((prev)=>({
                                ...prev,
                                [systemId]: data
                            }));
                        const existing = data.find((t)=>String(t?.name).trim().toLowerCase() === name.toLowerCase());
                        if (existing) {
                            setQuestionMetadata((prev)=>({
                                    ...prev,
                                    [fileName]: {
                                        ...prev[fileName],
                                        topicId: existing.id,
                                        topicName: existing.name
                                    }
                                }));
                            setAddToDbContext(null);
                            setAddToDbError(null);
                            setAlreadyExistsMessage(`This ${label} already exists. We've selected it for you.`);
                        } else {
                            setAddToDbError(`${label} with this name already exists. Please select it from the dropdown.`);
                        }
                    }
                } else if (type === "subtopic") {
                    const topicId = questionMetadata[fileName]?.topicId;
                    if (topicId) {
                        const list = await loadSubtopics(topicId, true, true);
                        setSubtopics((prev)=>({
                                ...prev,
                                [topicId]: list
                            }));
                        const existing = list.find((s)=>String(s?.name).trim().toLowerCase() === name.toLowerCase());
                        if (existing) {
                            setQuestionMetadata((prev)=>({
                                    ...prev,
                                    [fileName]: {
                                        ...prev[fileName],
                                        subtopicId: existing.id,
                                        subtopicName: existing.name
                                    }
                                }));
                            setAddToDbContext(null);
                            setAddToDbError(null);
                            setAlreadyExistsMessage(`This ${label} already exists. We've selected it for you.`);
                        } else {
                            setAddToDbError(`${label} with this name already exists. Please select it from the dropdown.`);
                        }
                    }
                }
            } else {
                setAddToDbError(rawMessage || "Failed to create");
            }
        } finally{
            setAddToDbLoading(false);
        }
    };
    // Delete from DB: open confirmation modal, then perform delete on confirm
    const handleDeleteCategory = (fileName)=>{
        const id = questionMetadata[fileName]?.categoryId;
        if (!id) return;
        const category = categories.find((t)=>t.id === id);
        setDeleteConfirm({
            type: "category",
            fileName,
            id,
            name: category?.name ?? id
        });
    };
    const handleDeleteProduct = (fileName)=>{
        const id = questionMetadata[fileName]?.productId;
        if (!id) return;
        const product = products.find((p)=>p.id === id);
        setDeleteConfirm({
            type: "product",
            fileName,
            id,
            name: product?.name ?? id
        });
    };
    const handleDeleteSystem = (fileName)=>{
        const id = questionMetadata[fileName]?.systemId;
        if (!id) return;
        const system = systems.find((c)=>c.id === id);
        setDeleteConfirm({
            type: "system",
            fileName,
            id,
            name: system?.name ?? id
        });
    };
    const handleDeleteTopic = (fileName)=>{
        const id = questionMetadata[fileName]?.topicId;
        const systemId = questionMetadata[fileName]?.systemId;
        if (!id || !systemId) return;
        const topicList = topics[systemId] || [];
        const topic = topicList.find((t)=>t.id === id);
        setDeleteConfirm({
            type: "topic",
            fileName,
            id,
            name: topic?.name ?? id,
            systemId
        });
    };
    const performDelete = async ()=>{
        if (!deleteConfirm) return;
        setDeleteLoading(true);
        try {
            const { type, fileName, id, systemId } = deleteConfirm;
            if (type === "category") {
                await categoriesService.delete(id);
                const list = await categoriesService.getCategories({
                    status: "ACTIVE"
                });
                const data = Array.isArray(list) ? list : list?.data || [];
                setCategories(data);
                setQuestionMetadata((prev)=>({
                        ...prev,
                        [fileName]: {
                            ...prev[fileName],
                            categoryId: undefined,
                            categoryName: undefined
                        }
                    }));
            } else if (type === "product") {
                await productsService.delete(id);
                const list = await productsService.getProducts({
                    status: "ACTIVE"
                });
                const data = Array.isArray(list) ? list : list?.data || [];
                setProducts(data);
                setQuestionMetadata((prev)=>({
                        ...prev,
                        [fileName]: {
                            ...prev[fileName],
                            productId: "",
                            productName: undefined
                        }
                    }));
            } else if (type === "system") {
                await systemsService.delete(id);
                const list = await systemsService.getSystems({
                    status: "ACTIVE",
                    listAll: true
                });
                const data = Array.isArray(list) ? list : list?.data || [];
                setSystems(data);
                setTopics((prev)=>{
                    const next = {
                        ...prev
                    };
                    delete next[id];
                    return next;
                });
                setQuestionMetadata((prev)=>({
                        ...prev,
                        [fileName]: {
                            ...prev[fileName],
                            systemId: "",
                            topicId: "",
                            systemName: undefined,
                            topicName: undefined
                        }
                    }));
            } else if (type === "topic" && systemId) {
                await topicsService.delete(id);
                const list = await topicsService.getTopics({
                    systemId,
                    status: "ACTIVE",
                    listAll: true
                });
                const data = Array.isArray(list) ? list : list?.data || [];
                setTopics((prev)=>({
                        ...prev,
                        [systemId]: data
                    }));
                setQuestionMetadata((prev)=>({
                        ...prev,
                        [fileName]: {
                            ...prev[fileName],
                            topicId: "",
                            topicName: undefined
                        }
                    }));
            }
            setDeleteConfirm(null);
        } catch (e) {
            toast({
                title: "Error",
                description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getApiErrorMessage"])(e, "Failed to delete"),
                variant: "destructive"
            });
        } finally{
            setDeleteLoading(false);
        }
    };
    // Metadata update logic is handled by updateQuestionMetadata
    const metadataValidation = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>summary?.results ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$metadata$2d$validation$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["buildBulkMetadataValidationReport"])(summary.results, questionMetadata) : {
            isComplete: true,
            issues: []
        }, [
        summary?.results,
        questionMetadata
    ]);
    const metadataIssuesByFile = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>{
        const map = new Map();
        metadataValidation.issues.forEach((issue)=>map.set(issue.fileName, issue));
        return map;
    }, [
        metadataValidation.issues
    ]);
    // Create questions from processed files
    const handleCreateQuestions = async ()=>{
        if (!summary || summary.successful === 0) {
            setErrors([
                "No successfully parsed questions to create"
            ]);
            return;
        }
        const successfulResults = summary.results.filter((r)=>r.status === "success" && r.questionData);
        if (successfulResults.length === 0) {
            setErrors([
                "No successfully parsed questions to create"
            ]);
            return;
        }
        // Ensure all questions have complete metadata
        const validation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$metadata$2d$validation$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["buildBulkMetadataValidationReport"])(successfulResults, questionMetadata);
        if (!validation.isComplete) {
            setErrors((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$metadata$2d$validation$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["formatBulkMetadataValidationErrors"])(validation));
            return;
        }
        setIsCreating(true);
        setErrors([]);
        const createdQuestionIds = [];
        const updatedResults = [];
        try {
            // Import QuestionChoicesService dynamically
            const { QuestionChoicesService } = await __turbopack_context__.A("[project]/frontent-next/src/app/services/questions/question-choices.service.ts [ssr] (ecmascript, async loader)");
            const choicesService = new QuestionChoicesService();
            for (const result of successfulResults){
                try {
                    const questionData = result.questionData;
                    const metadata = questionMetadata[result.fileName];
                    if (!metadata?.topicId || !metadata.topicId.trim()) {
                        continue; // Skip if no topic ID
                    }
                    const questionSubtopicId = metadata.subtopicId;
                    const questionTopicId = metadata.topicId;
                    const questionSystemId = metadata.systemId;
                    const questionCategoryId = metadata.categoryId;
                    const systemToUse = metadata.systemName ?? systems.find((c)=>c.id === questionSystemId)?.name ?? questionData.system ?? "";
                    const productToUse = metadata.productName ?? products.find((p)=>p.id === metadata.productId)?.name ?? questionData.product ?? "";
                    const titleToUse = metadata.title ?? questionData.title ?? "";
                    const oldFormatData = {
                        stem: questionData.stem,
                        options: questionData.options,
                        system: systemToUse,
                        explanation: questionData.explanation,
                        perAnswerExplanations: questionData.perAnswerExplanations,
                        tags: questionData.tags || [],
                        topicId: questionTopicId,
                        questionId: questionData.questionId
                    };
                    // Convert to new/editor format (blocks etc.)
                    const newFormatData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$migration$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["convertOldQuestionToNew"])(oldFormatData);
                    const fullFormatData = {
                        stem: newFormatData.stem || [],
                        choices: newFormatData.choices || [],
                        perAnswerExplanations: newFormatData.perAnswerExplanations || {},
                        mainExplanation: newFormatData.mainExplanation || [],
                        metadata: {
                            ...newFormatData.metadata,
                            system: systemToUse,
                            subtopicId: questionSubtopicId,
                            topicId: questionTopicId,
                            systemId: questionSystemId,
                            categoryId: questionCategoryId
                        }
                    };
                    const convertedBack = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$migration$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["convertNewQuestionToOld"])(fullFormatData);
                    let questionText = questionData.stem || "";
                    if (!questionText && Array.isArray(convertedBack.questionStemBlocks) && convertedBack.questionStemBlocks.length > 0) {
                        const firstTextBlock = convertedBack.questionStemBlocks.find((block)=>block.type === "TEXT" || block.type === "text");
                        if (firstTextBlock?.data?.markdown) {
                            questionText = firstTextBlock.data.markdown;
                        } else if (firstTextBlock?.data?.html) {
                            questionText = firstTextBlock.data.html.replace(/<[^>]*>/g, "").trim();
                        }
                    }
                    if (!questionText.trim()) {
                        questionText = "Question from DOCX";
                        console.warn(`[BulkDocxUploader] No question text found for ${result.fileName}, using default`);
                    }
                    const questionPayload = {
                        topicId: questionTopicId,
                        question: questionText.trim(),
                        difficulty: "medium",
                        points: 1,
                        isActive: true
                    };
                    if (questionSubtopicId?.trim()) {
                        questionPayload.subtopicId = questionSubtopicId.trim();
                    }
                    if (convertedBack.system) questionPayload.system = convertedBack.system;
                    // Tags (including questionId marker)
                    const tagsArray = [];
                    if (convertedBack.tags && Array.isArray(convertedBack.tags)) {
                        for (const tag of convertedBack.tags){
                            if (tag && String(tag).trim() && !String(tag).startsWith("__questionId:")) {
                                tagsArray.push(String(tag).trim());
                            }
                        }
                    }
                    const parsedQuestionId = convertedBack.metadata?.questionId || questionData.questionId;
                    if (parsedQuestionId && String(parsedQuestionId).trim()) {
                        tagsArray.push(`__questionId:${String(parsedQuestionId).trim()}`);
                    }
                    if (titleToUse && String(titleToUse).trim()) {
                        tagsArray.push(`__mcqTitle:${String(titleToUse).trim()}`);
                    }
                    if (productToUse && String(productToUse).trim()) {
                        tagsArray.push(`__product:${String(productToUse).trim()}`);
                    }
                    if (tagsArray.length > 0) {
                        questionPayload.tags = tagsArray;
                    }
                    // Question stem blocks
                    if (Array.isArray(convertedBack.questionStemBlocks) && convertedBack.questionStemBlocks.length > 0) {
                        questionPayload.questionStemBlocks = convertedBack.questionStemBlocks.map((block, idx)=>({
                                type: block.type || "TEXT",
                                order: typeof block.order === "number" ? block.order : idx,
                                data: block.data || {}
                            }));
                    }
                    // Explanation blocks
                    if (Array.isArray(convertedBack.explanation) && convertedBack.explanation.length > 0) {
                        questionPayload.explanationBlocks = convertedBack.explanation.map((block, idx)=>({
                                type: block.type || "TEXT",
                                order: typeof block.order === "number" ? block.order : idx,
                                data: block.data || {}
                            }));
                    }
                    // Per-answer explanations
                    if (convertedBack.perAnswerExplanations && Object.keys(convertedBack.perAnswerExplanations).length > 0) {
                        questionPayload.perAnswerExplanations = {};
                        for (const [label, blocks] of Object.entries(convertedBack.perAnswerExplanations)){
                            if (Array.isArray(blocks) && blocks.length > 0) {
                                questionPayload.perAnswerExplanations[label] = blocks.map((block, idx)=>({
                                        type: block.type || "TEXT",
                                        order: typeof block.order === "number" ? block.order : idx,
                                        data: block.data || {}
                                    }));
                            }
                        }
                    }
                    // Create question
                    const created = await questionsService.createQuestion(questionPayload);
                    const questionId = typeof created === "object" && "id" in created ? created.id : created.id;
                    if (!questionId) {
                        throw new Error("Failed to get question ID after creation");
                    }
                    // Create choices
                    const choices = convertedBack.options || [];
                    for (const choice of choices){
                        try {
                            await choicesService.createQuestionChoice({
                                questionId,
                                text: choice.text || "",
                                isCorrect: choice.correct || false,
                                order: choice.label === "A" ? 0 : choice.label === "B" ? 1 : choice.label === "C" ? 2 : choice.label === "D" ? 3 : 4
                            });
                        } catch (choiceError) {
                            console.error(`[BulkDocxUploader] Failed to create choice ${choice.label}:`, choiceError);
                        }
                    }
                    createdQuestionIds.push(questionId);
                    updatedResults.push({
                        ...result,
                        questionId
                    });
                } catch (err) {
                    console.error(`Failed to create question for ${result.fileName}:`, err);
                    updatedResults.push({
                        ...result,
                        status: "error",
                        error: err.message || "Failed to create question"
                    });
                }
            }
            // Update summary with created question IDs
            const updatedSummary = {
                ...summary,
                results: summary.results.map((r)=>{
                    const updated = updatedResults.find((ur)=>ur.fileName === r.fileName);
                    return updated || r;
                })
            };
            setSummary(updatedSummary);
        } finally{
            setIsCreating(false);
        }
        if (createdQuestionIds.length > 0 && onQuestionsCreated) {
            onQuestionsCreated(createdQuestionIds);
        }
    };
    // Toggle question expansion
    const toggleQuestion = (fileName)=>{
        setExpandedQuestions((prev)=>{
            const newSet = new Set(prev);
            if (newSet.has(fileName)) {
                newSet.delete(fileName);
            } else {
                newSet.add(fileName);
            }
            return newSet;
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
        className: "border p-6 dark:border-slate-600/35 dark:bg-slate-900/20",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "min-w-0 space-y-6 overflow-x-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-start justify-between gap-3 md:gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "min-w-0 flex-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                                        className: "text-2xl font-bold break-words",
                                        children: "DOCX Upload (AI Conversion)"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                        lineNumber: 1367,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-muted-foreground mt-1 break-words",
                                        children: "Upload multiple DOCX files. They will be converted to Markdown, then parsed automatically. Images will be extracted and uploaded."
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                        lineNumber: 1370,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                lineNumber: 1366,
                                columnNumber: 11
                            }, this),
                            onCancel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "flex-shrink-0",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "outline",
                                    onClick: onCancel,
                                    className: "dark:border-slate-600 dark:bg-slate-800/90 dark:text-slate-100 dark:hover:bg-slate-700",
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                    lineNumber: 1376,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                lineNumber: 1375,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                        lineNumber: 1365,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                variant: uploadMode === "files" ? "default" : "outline",
                                onClick: ()=>setUploadMode("files"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                        className: "mr-2 h-4 w-4"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                        lineNumber: 1393,
                                        columnNumber: 13
                                    }, this),
                                    "Upload Files"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                lineNumber: 1389,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                variant: uploadMode === "directory" ? "default" : "outline",
                                onClick: ()=>setUploadMode("directory"),
                                disabled: true,
                                title: "Directory upload not fully supported in browsers",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$folder$2d$open$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FolderOpen$3e$__["FolderOpen"], {
                                        className: "mr-2 h-4 w-4"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                        lineNumber: 1402,
                                        columnNumber: 13
                                    }, this),
                                    "Upload Directory (Coming Soon)"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                lineNumber: 1396,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                        lineNumber: 1388,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                ref: fileInputRef,
                                type: "file",
                                accept: ".docx,.doc",
                                multiple: true,
                                onChange: (e)=>{
                                    if (e.target.files) {
                                        handleMultipleFilesUpload(e.target.files);
                                    }
                                },
                                className: "hidden"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                lineNumber: 1409,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                onClick: ()=>fileInputRef.current?.click(),
                                disabled: isProcessing,
                                className: "w-full",
                                children: isProcessing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                            className: "mr-2 h-4 w-4 animate-spin"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                            lineNumber: 1428,
                                            columnNumber: 17
                                        }, this),
                                        "Processing..."
                                    ]
                                }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                            className: "mr-2 h-4 w-4"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                            lineNumber: 1433,
                                            columnNumber: 17
                                        }, this),
                                        "Select DOCX Files"
                                    ]
                                }, void 0, true)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                lineNumber: 1421,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                        lineNumber: 1408,
                        columnNumber: 9
                    }, this),
                    isProcessing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "rounded-lg border border-blue-500/30 bg-blue-500/10 p-4 dark:border-blue-400/20 dark:bg-blue-500/10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                    className: "h-5 w-5 animate-spin text-blue-600 dark:text-blue-400"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                    lineNumber: 1444,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                    className: "text-blue-700 dark:text-blue-200",
                                    children: "Converting DOCX files to Markdown, then parsing..."
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                    lineNumber: 1445,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                            lineNumber: 1443,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                        lineNumber: 1442,
                        columnNumber: 11
                    }, this),
                    errors.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "p-4 bg-destructive/10 border border-destructive/30 rounded-lg",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                className: "font-semibold text-destructive mb-2",
                                children: "Errors:"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                lineNumber: 1453,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("ul", {
                                className: "list-disc list-inside space-y-1 text-sm text-destructive",
                                children: errors.map((error, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                        children: error
                                    }, idx, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                        lineNumber: 1456,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                lineNumber: 1454,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                        lineNumber: 1452,
                        columnNumber: 11
                    }, this),
                    warnings.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                className: "font-semibold text-yellow-600 mb-2",
                                children: "Warnings:"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                lineNumber: 1465,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("ul", {
                                className: "list-disc list-inside space-y-1 text-sm text-yellow-600",
                                children: warnings.map((warning, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                        children: warning
                                    }, idx, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                        lineNumber: 1468,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                lineNumber: 1466,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                        lineNumber: 1464,
                        columnNumber: 11
                    }, this),
                    summary && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "min-w-0 max-w-full space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "grid min-w-0 max-w-full grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
                                        className: "min-w-0 border p-4 dark:border-slate-600/40 dark:bg-slate-800/45 dark:text-slate-50",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "text-2xl font-bold tabular-nums",
                                                children: summary.total
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                lineNumber: 1479,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "text-sm text-muted-foreground dark:text-slate-400",
                                                children: "Total Files"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                lineNumber: 1480,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                        lineNumber: 1478,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
                                        className: "min-w-0 border border-green-500/30 bg-green-500/10 p-4 dark:border-emerald-500/35 dark:bg-emerald-500/[0.12]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "text-2xl font-bold text-green-600 tabular-nums dark:text-emerald-300",
                                                children: summary.successful
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                lineNumber: 1483,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "text-sm text-muted-foreground dark:text-slate-400",
                                                children: "Successful"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                lineNumber: 1484,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                        lineNumber: 1482,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
                                        className: "min-w-0 border border-red-500/30 bg-red-500/10 p-4 dark:border-red-500/35 dark:bg-red-500/[0.12]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "text-2xl font-bold text-red-600 tabular-nums dark:text-red-300",
                                                children: summary.failed
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                lineNumber: 1487,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "text-sm text-muted-foreground dark:text-slate-400",
                                                children: "Failed"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                lineNumber: 1488,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                        lineNumber: 1486,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
                                        className: "min-w-0 border border-yellow-500/30 bg-yellow-500/10 p-4 dark:border-amber-500/35 dark:bg-amber-500/[0.12]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "text-2xl font-bold text-yellow-600 tabular-nums dark:text-amber-300",
                                                children: summary.skipped
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                lineNumber: 1491,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "text-sm text-muted-foreground dark:text-slate-400",
                                                children: "Skipped"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                lineNumber: 1492,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                        lineNumber: 1490,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                lineNumber: 1477,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "min-w-0 space-y-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                        className: "font-semibold text-foreground dark:text-slate-100",
                                        children: "Processed Files:"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                        lineNumber: 1498,
                                        columnNumber: 15
                                    }, this),
                                    summary.results.map((result)=>{
                                        const fileMeta = questionMetadata[result.fileName];
                                        const topicDisplay = fileMeta?.topicId ? fileMeta?.topicName ?? (topics[fileMeta?.systemId ?? ""] ?? []).find((t)=>t.id === fileMeta?.topicId)?.name ?? "" : "";
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
                                            className: "min-w-0 border p-4 dark:border-slate-500/45 dark:bg-slate-800/25",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-wrap items-start justify-between gap-2 md:gap-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                            className: "flex items-start gap-2 md:gap-3 min-w-0 flex-1",
                                                            children: [
                                                                result.status === "success" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                                    className: "h-5 w-5 text-green-600"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                    lineNumber: 1510,
                                                                    columnNumber: 25
                                                                }, this) : result.status === "error" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                                                                    className: "h-5 w-5 text-red-600"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                    lineNumber: 1512,
                                                                    columnNumber: 25
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                                                    className: "h-5 w-5 text-yellow-600"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                    lineNumber: 1514,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                    className: "min-w-0",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            className: "font-medium break-words",
                                                                            children: result.fileName
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1517,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        result.questionData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            className: "text-xs text-muted-foreground break-words mt-0.5",
                                                                            children: [
                                                                                "(",
                                                                                result.questionData.system,
                                                                                " - ",
                                                                                result.questionData.category,
                                                                                ")"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1521,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        result.status === "success" && metadataIssuesByFile.get(result.fileName) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            className: "mt-1 text-xs text-amber-600 dark:text-amber-400 break-words",
                                                                            children: [
                                                                                "Missing:",
                                                                                " ",
                                                                                metadataIssuesByFile.get(result.fileName).missingLabels.join(", ")
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1526,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                    lineNumber: 1516,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                            lineNumber: 1508,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center gap-2 flex-shrink-0",
                                                            children: [
                                                                result.questionData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                    variant: "ghost",
                                                                    size: "sm",
                                                                    onClick: ()=>toggleQuestion(result.fileName),
                                                                    children: expandedQuestions.has(result.fileName) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                                                        className: "h-4 w-4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                        lineNumber: 1541,
                                                                        columnNumber: 29
                                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                                        className: "h-4 w-4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                        lineNumber: 1543,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                    lineNumber: 1535,
                                                                    columnNumber: 25
                                                                }, this),
                                                                result.questionId && onQuestionEdit && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                    variant: "ghost",
                                                                    size: "sm",
                                                                    onClick: ()=>onQuestionEdit(result.questionId),
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$pen$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Edit$3e$__["Edit"], {
                                                                        className: "h-4 w-4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                        lineNumber: 1553,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                    lineNumber: 1548,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                            lineNumber: 1533,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                    lineNumber: 1507,
                                                    columnNumber: 19
                                                }, this),
                                                result.error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: "mt-2 text-sm text-red-600",
                                                    children: result.error
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                    lineNumber: 1560,
                                                    columnNumber: 21
                                                }, this),
                                                expandedQuestions.has(result.fileName) && result.questionData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: "mt-4 space-y-4 rounded-lg border border-border bg-muted/50 p-4 dark:border-slate-600/30 dark:bg-slate-800/30",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                            className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                    className: "order-[-1]",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                                                            className: "mb-1 block text-xs font-medium text-foreground dark:text-slate-200",
                                                                            children: "Product"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1569,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        result.questionData.product && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                                            className: "mb-1 break-words text-[11px] text-muted-foreground dark:text-slate-400",
                                                                            children: [
                                                                                "Parsed: ",
                                                                                result.questionData.product
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1571,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            className: "mb-1",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                className: "w-full rounded border border-input bg-background p-1.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                                                                placeholder: result.questionData.product ? `Parsed: ${result.questionData.product}` : "Name (editable)",
                                                                                value: fileMeta?.productName || result.questionData.product || "",
                                                                                onChange: (e)=>updateQuestionMetadata(result.fileName, {
                                                                                        productName: e.target.value
                                                                                    })
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                lineNumber: 1576,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1575,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            className: "flex flex-wrap gap-1",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("select", {
                                                                                    className: "flex-1 rounded border border-input bg-background p-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                                                                    value: fileMeta?.productId || "",
                                                                                    onChange: (e)=>{
                                                                                        const productId = e.target.value || "";
                                                                                        const selected = products.find((p)=>p.id === productId);
                                                                                        updateQuestionMetadata(result.fileName, {
                                                                                            productId,
                                                                                            categoryId: productId ? selected?.categoryId || fileMeta?.categoryId || "" : fileMeta?.categoryId || "",
                                                                                            productName: selected?.name ?? (productId ? fileMeta?.productName : undefined)
                                                                                        });
                                                                                    },
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                                                                            value: "",
                                                                                            children: "Select Product"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                            lineNumber: 1600,
                                                                                            columnNumber: 31
                                                                                        }, this),
                                                                                        products.filter((p)=>{
                                                                                            const selectedCategoryId = fileMeta?.categoryId;
                                                                                            if (!selectedCategoryId) return true;
                                                                                            return p.categoryId === selectedCategoryId;
                                                                                        }).map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                                                                                value: p.id,
                                                                                                children: p.name
                                                                                            }, p.id, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                                lineNumber: 1608,
                                                                                                columnNumber: 33
                                                                                            }, this))
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1585,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0",
                                                                                    onClick: ()=>setAddToDbContext({
                                                                                            type: "product",
                                                                                            fileName: result.fileName,
                                                                                            parsedName: (fileMeta?.productName || result.questionData.product || "New Product").trim()
                                                                                        }),
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                                        className: "h-4 w-4"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                        lineNumber: 1618,
                                                                                        columnNumber: 31
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1611,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0 text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950/45 dark:hover:text-red-300",
                                                                                    title: "Delete selected product from database",
                                                                                    disabled: !fileMeta?.productId,
                                                                                    onClick: ()=>handleDeleteProduct(result.fileName),
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                                                        className: "h-4 w-4"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                        lineNumber: 1629,
                                                                                        columnNumber: 31
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1620,
                                                                                    columnNumber: 29
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1584,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                    lineNumber: 1568,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                    className: "order-[-2]",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                                                            className: "mb-1 block text-xs font-medium text-foreground dark:text-slate-200",
                                                                            children: "Category"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1636,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        result.questionData.category && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                                            className: "mb-1 break-words text-[11px] text-muted-foreground dark:text-slate-400",
                                                                            children: [
                                                                                "Parsed: ",
                                                                                result.questionData.category
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1638,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            className: "mb-1",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                className: "w-full rounded border border-input bg-background p-1.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                                                                placeholder: result.questionData.category ? `Parsed: ${result.questionData.category}` : "Name (editable)",
                                                                                value: fileMeta?.categoryName || "",
                                                                                onChange: (e)=>updateQuestionMetadata(result.fileName, {
                                                                                        categoryName: e.target.value
                                                                                    })
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                lineNumber: 1643,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1642,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            className: "flex flex-wrap gap-1",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("select", {
                                                                                    className: "flex-1 rounded border border-input bg-background p-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                                                                    value: fileMeta?.categoryId || "",
                                                                                    onChange: (e)=>{
                                                                                        const categoryId = e.target.value || "";
                                                                                        const selectedCat = categoryId ? categories.find((t)=>t.id === categoryId) : null;
                                                                                        updateQuestionMetadata(result.fileName, {
                                                                                            categoryId,
                                                                                            categoryName: selectedCat?.name ?? (categoryId ? fileMeta?.categoryName : undefined)
                                                                                        });
                                                                                    },
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                                                                            value: "",
                                                                                            children: "Select Category"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                            lineNumber: 1664,
                                                                                            columnNumber: 31
                                                                                        }, this),
                                                                                        categories.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                                                                                value: t.id,
                                                                                                children: t.name
                                                                                            }, t.id, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                                lineNumber: 1666,
                                                                                                columnNumber: 33
                                                                                            }, this))
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1652,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0",
                                                                                    onClick: ()=>setAddToDbContext({
                                                                                            type: "category",
                                                                                            fileName: result.fileName,
                                                                                            parsedName: (fileMeta?.categoryName || result.questionData.category || "New Category").trim()
                                                                                        }),
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                                        className: "h-4 w-4"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                        lineNumber: 1678,
                                                                                        columnNumber: 31
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1671,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0 text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950/45 dark:hover:text-red-300",
                                                                                    title: "Delete selected category from database",
                                                                                    disabled: !fileMeta?.categoryId,
                                                                                    onClick: ()=>handleDeleteCategory(result.fileName),
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                                                        className: "h-4 w-4"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                        lineNumber: 1689,
                                                                                        columnNumber: 31
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1680,
                                                                                    columnNumber: 29
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1651,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                    lineNumber: 1635,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                                                            className: "mb-1 block text-xs font-medium text-foreground dark:text-slate-200",
                                                                            children: "System"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1698,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        result.questionData.system && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                                            className: "mb-1 break-words text-[11px] text-muted-foreground dark:text-slate-400",
                                                                            children: [
                                                                                "Parsed: ",
                                                                                result.questionData.system
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1700,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            className: "mb-1",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                className: "w-full rounded border border-input bg-background p-1.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                                                                placeholder: result.questionData.system ? `Parsed: ${result.questionData.system}` : "Name (editable)",
                                                                                value: questionMetadata[result.fileName]?.systemName || result.questionData.system || "",
                                                                                onChange: (e)=>setQuestionMetadata((prev)=>({
                                                                                            ...prev,
                                                                                            [result.fileName]: {
                                                                                                ...prev[result.fileName] ?? {
                                                                                                    productId: "",
                                                                                                    systemId: "",
                                                                                                    topicId: "",
                                                                                                    subtopicId: ""
                                                                                                },
                                                                                                systemName: e.target.value || undefined
                                                                                            }
                                                                                        }))
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                lineNumber: 1705,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1704,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            className: "flex flex-wrap gap-1",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("select", {
                                                                                    className: "w-full max-w-md rounded border border-input bg-background p-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                                                                    value: questionMetadata[result.fileName]?.systemId || "",
                                                                                    onChange: (e)=>{
                                                                                        const systemId = e.target.value;
                                                                                        updateQuestionMetadata(result.fileName, {
                                                                                            systemId
                                                                                        });
                                                                                    },
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                                                                            value: "",
                                                                                            children: "Select System"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                            lineNumber: 1725,
                                                                                            columnNumber: 31
                                                                                        }, this),
                                                                                        systems.filter((c)=>{
                                                                                            const selectedCategoryId = questionMetadata[result.fileName]?.categoryId;
                                                                                            const selectedProductId = questionMetadata[result.fileName]?.productId;
                                                                                            const systemProductId = c.productId || c.product?.id;
                                                                                            const systemProduct = products.find((p)=>p.id === systemProductId);
                                                                                            const systemCategoryId = systemProduct?.categoryId;
                                                                                            if (selectedProductId && systemProductId !== selectedProductId) return false;
                                                                                            if (selectedCategoryId && !selectedProductId && systemCategoryId && systemCategoryId !== selectedCategoryId) return false;
                                                                                            return true;
                                                                                        }).map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                                                                                value: c.id,
                                                                                                children: c.name
                                                                                            }, c.id, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                                lineNumber: 1739,
                                                                                                columnNumber: 33
                                                                                            }, this))
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1717,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0",
                                                                                    onClick: ()=>setAddToDbContext({
                                                                                            type: "system",
                                                                                            fileName: result.fileName,
                                                                                            parsedName: (questionMetadata[result.fileName]?.systemName || result.questionData.system || "New System").trim()
                                                                                        }),
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                                        className: "h-4 w-4"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                        lineNumber: 1749,
                                                                                        columnNumber: 31
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1742,
                                                                                    columnNumber: 29
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1716,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                    lineNumber: 1697,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                                                            className: "mb-1 block text-xs font-medium text-foreground dark:text-slate-200",
                                                                            children: "Topic"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1756,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        result.questionData.topic && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                                            className: "mb-1 break-words text-[11px] text-muted-foreground dark:text-slate-400",
                                                                            children: [
                                                                                "Parsed: ",
                                                                                result.questionData.topic
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1758,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            className: "mb-1",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                className: "w-full rounded border border-input bg-background p-1.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                                                                placeholder: result.questionData.topic ? `Parsed: ${result.questionData.topic}` : "Name (editable)",
                                                                                value: questionMetadata[result.fileName]?.topicName || result.questionData.topic || "",
                                                                                onChange: (e)=>setQuestionMetadata((prev)=>({
                                                                                            ...prev,
                                                                                            [result.fileName]: {
                                                                                                ...prev[result.fileName] ?? {
                                                                                                    productId: "",
                                                                                                    systemId: "",
                                                                                                    topicId: "",
                                                                                                    subtopicId: ""
                                                                                                },
                                                                                                topicName: e.target.value || undefined
                                                                                            }
                                                                                        }))
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                lineNumber: 1763,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1762,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            className: "flex flex-wrap gap-1",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("select", {
                                                                                    className: "w-full max-w-md rounded border border-input bg-background p-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                                                                    value: questionMetadata[result.fileName]?.topicId || "",
                                                                                    onChange: (e)=>{
                                                                                        const topicId = e.target.value;
                                                                                        updateQuestionMetadata(result.fileName, {
                                                                                            topicId
                                                                                        });
                                                                                    },
                                                                                    disabled: !questionMetadata[result.fileName]?.systemId,
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                                                                            value: "",
                                                                                            children: "Select Topic"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                            lineNumber: 1784,
                                                                                            columnNumber: 31
                                                                                        }, this),
                                                                                        questionMetadata[result.fileName]?.systemId && topics[questionMetadata[result.fileName].systemId]?.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                                                                                value: t.id,
                                                                                                children: t.name
                                                                                            }, t.id, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                                lineNumber: 1787,
                                                                                                columnNumber: 35
                                                                                            }, this))
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1775,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0",
                                                                                    disabled: !questionMetadata[result.fileName]?.systemId,
                                                                                    title: !questionMetadata[result.fileName]?.systemId ? "Select system first" : "Add topic to database",
                                                                                    onClick: ()=>setAddToDbContext({
                                                                                            type: "topic",
                                                                                            fileName: result.fileName,
                                                                                            parsedName: (questionMetadata[result.fileName]?.topicName || result.questionData.topic || "New Topic").trim()
                                                                                        }),
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                                        className: "h-4 w-4"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                        lineNumber: 1799,
                                                                                        columnNumber: 31
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1790,
                                                                                    columnNumber: 29
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1774,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                    lineNumber: 1755,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                                                            className: "mb-1 block text-xs font-medium text-foreground dark:text-slate-200",
                                                                            children: "Subtopic (optional)"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1806,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        result.questionData.subtopic && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                                            className: "mb-1 break-words text-[11px] text-muted-foreground dark:text-slate-400",
                                                                            children: [
                                                                                "Parsed: ",
                                                                                result.questionData.subtopic
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1808,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            className: "mb-1",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                className: "w-full rounded border border-input bg-background p-1.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                                                                placeholder: result.questionData.subtopic ? `Parsed: ${result.questionData.subtopic}` : "Name (editable)",
                                                                                value: questionMetadata[result.fileName]?.subtopicName || result.questionData.subtopic || "",
                                                                                onChange: (e)=>setQuestionMetadata((prev)=>({
                                                                                            ...prev,
                                                                                            [result.fileName]: {
                                                                                                ...prev[result.fileName] ?? {
                                                                                                    productId: "",
                                                                                                    systemId: "",
                                                                                                    topicId: "",
                                                                                                    subtopicId: ""
                                                                                                },
                                                                                                subtopicName: e.target.value || undefined
                                                                                            }
                                                                                        }))
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                lineNumber: 1813,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1812,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            className: "flex flex-wrap gap-1",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("select", {
                                                                                    className: "w-full max-w-md rounded border border-input bg-background p-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                                                                    value: questionMetadata[result.fileName]?.subtopicId || "",
                                                                                    onChange: (e)=>{
                                                                                        const subtopicId = e.target.value;
                                                                                        updateQuestionMetadata(result.fileName, {
                                                                                            subtopicId
                                                                                        });
                                                                                    },
                                                                                    disabled: !questionMetadata[result.fileName]?.topicId,
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                                                                            value: "",
                                                                                            children: "Select Subtopic"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                            lineNumber: 1834,
                                                                                            columnNumber: 31
                                                                                        }, this),
                                                                                        questionMetadata[result.fileName]?.topicId && subtopics[questionMetadata[result.fileName].topicId]?.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                                                                                value: s.id,
                                                                                                children: s.name
                                                                                            }, s.id, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                                lineNumber: 1837,
                                                                                                columnNumber: 35
                                                                                            }, this))
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1825,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0",
                                                                                    disabled: !questionMetadata[result.fileName]?.topicId,
                                                                                    title: !questionMetadata[result.fileName]?.topicId ? "Select topic first" : "Add subtopic to database",
                                                                                    onClick: ()=>setAddToDbContext({
                                                                                            type: "subtopic",
                                                                                            fileName: result.fileName,
                                                                                            parsedName: (questionMetadata[result.fileName]?.subtopicName || result.questionData.subtopic || "New Subtopic").trim()
                                                                                        }),
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                                        className: "h-4 w-4"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                        lineNumber: 1849,
                                                                                        columnNumber: 31
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1840,
                                                                                    columnNumber: 29
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1824,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                    lineNumber: 1805,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                                                            className: "mb-1 block text-xs font-medium text-foreground dark:text-slate-200",
                                                                            children: "MCQ Title"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1856,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        result.questionData.title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                                            className: "mb-1 break-words text-[11px] text-muted-foreground dark:text-slate-400",
                                                                            children: [
                                                                                "Parsed: ",
                                                                                result.questionData.title
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1858,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                            className: "mb-1",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                className: "w-full rounded border border-input bg-background p-1.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                                                                placeholder: result.questionData.title ? `Parsed: ${result.questionData.title}` : "Name (editable)",
                                                                                value: fileMeta?.title || result.questionData.title || "",
                                                                                onChange: (e)=>updateQuestionMetadata(result.fileName, {
                                                                                        title: e.target.value
                                                                                    })
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                lineNumber: 1863,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1862,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                    lineNumber: 1855,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                            lineNumber: 1566,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                            className: "text-xs text-muted-foreground dark:text-slate-400",
                                                            children: "Questions follow Category → Product → System → Topic → MCQ Title mapping (Subtopic optional). Questions are saved under General Principles when no system is set."
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                            lineNumber: 1873,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                            className: "mt-4 rounded-md border border-border bg-background/60 p-3 dark:border-slate-500/35 dark:bg-slate-800/45 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h4", {
                                                                    className: "mb-2 text-sm font-semibold text-foreground dark:text-slate-100",
                                                                    children: "Question Preview:"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                    lineNumber: 1877,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                    className: "space-y-1 text-xs text-slate-700 dark:text-slate-300",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
                                                                                    children: "Category:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1880,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                " ",
                                                                                fileMeta?.categoryName || result.questionData.category || "N/A"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1879,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
                                                                                    children: "Product:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1883,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                " ",
                                                                                fileMeta?.productName || result.questionData.product || "N/A"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1882,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
                                                                                    children: "System:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1886,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                " ",
                                                                                fileMeta?.systemName || result.questionData.system || "N/A"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1885,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
                                                                                    children: "Topic:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1889,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                " ",
                                                                                fileMeta?.topicName || result.questionData.topic || "N/A"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1888,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
                                                                                    children: "Subtopic:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1892,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                " ",
                                                                                fileMeta?.subtopicName || result.questionData.subtopic || "N/A"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1891,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
                                                                                    children: "MCQ Title:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1895,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                " ",
                                                                                fileMeta?.title || result.questionData.title || "N/A"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1894,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
                                                                                    children: "Stem:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1898,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                " ",
                                                                                result.questionData.stem?.substring(0, 100) || "N/A",
                                                                                result.questionData.stem && result.questionData.stem.length > 100 && "..."
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1897,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
                                                                                    children: "Options:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1903,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                " ",
                                                                                result.questionData.options?.length || 0
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1902,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                    lineNumber: 1878,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                            lineNumber: 1876,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                    lineNumber: 1564,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, result.fileName, true, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                            lineNumber: 1506,
                                            columnNumber: 17
                                        }, this);
                                    })
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                lineNumber: 1497,
                                columnNumber: 13
                            }, this),
                            summary.successful > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "space-y-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$bulk$2d$metadata$2d$validation$2d$panel$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["BulkMetadataValidationPanel"], {
                                        report: metadataValidation
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                        lineNumber: 1917,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                        onClick: handleCreateQuestions,
                                        disabled: isCreating || !metadataValidation.isComplete,
                                        className: "w-full",
                                        size: "lg",
                                        children: isCreating ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                    className: "mr-2 h-4 w-4 animate-spin"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                    lineNumber: 1926,
                                                    columnNumber: 23
                                                }, this),
                                                "Creating Questions..."
                                            ]
                                        }, void 0, true) : `Create ${summary.successful} Question(s)`
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                        lineNumber: 1918,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                lineNumber: 1916,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                        lineNumber: 1476,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                lineNumber: 1363,
                columnNumber: 7
            }, this),
            addToDbContext && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "w-full max-w-md rounded-lg border border-gray-200 bg-white p-6 shadow-xl dark:border-slate-600/40 dark:bg-slate-800 dark:text-slate-100",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                            className: "mb-4 text-lg font-semibold text-gray-900 dark:text-slate-100",
                            children: [
                                "Add ",
                                addToDbContext?.type === "category" ? "Category" : addToDbContext?.type === "product" ? "Product" : addToDbContext?.type === "system" ? "System" : addToDbContext?.type === "topic" ? "Topic" : "Subtopic",
                                " to Database"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                            lineNumber: 1943,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                            className: "mb-1 block text-xs font-medium text-foreground dark:text-slate-200",
                                            children: "Name"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                            lineNumber: 1948,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            className: "w-full rounded border border-input bg-background p-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                            value: addToDbContext?.parsedName || "",
                                            onChange: (e)=>setAddToDbContext((prev)=>prev ? {
                                                        ...prev,
                                                        parsedName: e.target.value
                                                    } : null),
                                            placeholder: "Enter name"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                            lineNumber: 1949,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                    lineNumber: 1947,
                                    columnNumber: 15
                                }, this),
                                addToDbContext?.type === "system" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                            className: "mb-1 block text-xs font-medium text-foreground dark:text-slate-200",
                                            children: "Product"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                            lineNumber: 1959,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("select", {
                                            className: "w-full rounded border border-input bg-background p-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                            value: questionMetadata[addToDbContext.fileName]?.productId || "",
                                            onChange: (e)=>updateQuestionMetadata(addToDbContext.fileName, {
                                                    productId: e.target.value
                                                }, true),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                                    value: "",
                                                    children: "Select Product"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                    lineNumber: 1965,
                                                    columnNumber: 21
                                                }, this),
                                                products.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                                        value: p.id,
                                                        children: p.name
                                                    }, p.id, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                        lineNumber: 1967,
                                                        columnNumber: 23
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                            lineNumber: 1960,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                    lineNumber: 1958,
                                    columnNumber: 17
                                }, this),
                                addToDbContext?.type === "topic" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                            className: "mb-1 block text-xs font-medium text-foreground dark:text-slate-200",
                                            children: "System"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                            lineNumber: 1974,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("select", {
                                            className: "w-full rounded border border-input bg-background p-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                            value: questionMetadata[addToDbContext.fileName]?.systemId || "",
                                            onChange: (e)=>updateQuestionMetadata(addToDbContext.fileName, {
                                                    systemId: e.target.value
                                                }, true),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                                    value: "",
                                                    children: "Select System"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                    lineNumber: 1980,
                                                    columnNumber: 21
                                                }, this),
                                                systems.filter((c)=>{
                                                    const selectedProductId = questionMetadata[addToDbContext.fileName]?.productId;
                                                    if (!selectedProductId) return true;
                                                    return c.productId === selectedProductId || c.product?.id === selectedProductId;
                                                }).map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                                        value: c.id,
                                                        children: c.name
                                                    }, c.id, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                        lineNumber: 1988,
                                                        columnNumber: 23
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                            lineNumber: 1975,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                    lineNumber: 1973,
                                    columnNumber: 17
                                }, this),
                                addToDbContext?.type === "subtopic" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                                            className: "mb-1 block text-xs font-medium text-foreground dark:text-slate-200",
                                            children: "Topic"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                            lineNumber: 1995,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("select", {
                                            className: "w-full rounded border border-input bg-background p-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                            value: questionMetadata[addToDbContext.fileName]?.topicId || "",
                                            onChange: (e)=>updateQuestionMetadata(addToDbContext.fileName, {
                                                    topicId: e.target.value
                                                }, true),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                                    value: "",
                                                    children: "Select Topic"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                    lineNumber: 2001,
                                                    columnNumber: 21
                                                }, this),
                                                (questionMetadata[addToDbContext.fileName]?.systemId ? topics[questionMetadata[addToDbContext.fileName].systemId] || [] : []).map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("option", {
                                                        value: t.id,
                                                        children: t.name
                                                    }, t.id, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                        lineNumber: 2003,
                                                        columnNumber: 23
                                                    }, this))
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                            lineNumber: 1996,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                    lineNumber: 1994,
                                    columnNumber: 17
                                }, this),
                                addToDbError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-red-600",
                                    children: addToDbError
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                    lineNumber: 2008,
                                    columnNumber: 32
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                            lineNumber: 1946,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "flex gap-2 mt-4 justify-end",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "outline",
                                    size: "sm",
                                    onClick: ()=>{
                                        setAddToDbContext(null);
                                        setAddToDbError(null);
                                    },
                                    disabled: addToDbLoading,
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                    lineNumber: 2011,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    size: "sm",
                                    onClick: handleAddToDbSubmit,
                                    disabled: addToDbLoading,
                                    children: addToDbLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                        className: "h-4 w-4 animate-spin"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                        lineNumber: 2015,
                                        columnNumber: 35
                                    }, this) : "Create"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                    lineNumber: 2014,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                            lineNumber: 2010,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                    lineNumber: 1942,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                lineNumber: 1941,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialog"], {
                open: !!deleteConfirm,
                onOpenChange: (open)=>{
                    if (!open) setDeleteConfirm(null);
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogContent"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogHeader"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogTitle"], {
                                    children: "Delete from database?"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                    lineNumber: 2026,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogDescription"], {
                                    children: deleteConfirm && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
                                        children: [
                                            'Do you want to delete "',
                                            deleteConfirm.name,
                                            '"? This will mark it inactive in the database.'
                                        ]
                                    }, void 0, true)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                    lineNumber: 2027,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                            lineNumber: 2025,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogFooter"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogCancel"], {
                                    disabled: deleteLoading,
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                    lineNumber: 2036,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogAction"], {
                                    onClick: (e)=>{
                                        e.preventDefault();
                                        performDelete();
                                    },
                                    disabled: deleteLoading,
                                    className: "bg-red-600 hover:bg-red-700 focus:ring-red-500",
                                    children: deleteLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                        className: "h-4 w-4 animate-spin"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                        lineNumber: 2045,
                                        columnNumber: 32
                                    }, this) : "Delete"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                    lineNumber: 2037,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                            lineNumber: 2035,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                    lineNumber: 2024,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                lineNumber: 2023,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialog"], {
                open: !!alreadyExistsMessage,
                onOpenChange: (open)=>{
                    if (!open) setAlreadyExistsMessage(null);
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogContent"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogHeader"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogTitle"], {
                                    children: "Already exists"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                    lineNumber: 2055,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogDescription"], {
                                    children: alreadyExistsMessage
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                    lineNumber: 2056,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                            lineNumber: 2054,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogFooter"], {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogCancel"], {
                                onClick: ()=>setAlreadyExistsMessage(null),
                                children: "OK"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                lineNumber: 2061,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                            lineNumber: 2060,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                    lineNumber: 2053,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                lineNumber: 2052,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
        lineNumber: 1362,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=043f9_src_app_components_question-generator_bulk-docx-uploader_tsx_5e579441._.js.map