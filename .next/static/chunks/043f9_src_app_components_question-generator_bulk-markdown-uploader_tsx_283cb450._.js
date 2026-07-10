(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BulkMarkdownUploader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/use-toast.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/api-http-error.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/markdown-parser-utils.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/questions/questions.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/systems/systems.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$topics$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/content/topics.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$subtopics$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/content/subtopics.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$categories$2f$categories$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/categories/categories.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$products$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/products/products.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$auto$2d$match$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/metadata-auto-match.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$metadata$2d$validation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/question-metadata-validation.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$bulk$2d$metadata$2d$validation$2d$panel$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/bulk-metadata-validation-panel.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-check.js [client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-x.js [client] (ecmascript) <export default as XCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-alert.js [client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/loader-circle.js [client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/file-text.js [client] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$folder$2d$open$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FolderOpen$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/folder-open.js [client] (ecmascript) <export default as FolderOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$pen$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Edit$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/square-pen.js [client] (ecmascript) <export default as Edit>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/chevron-down.js [client] (ecmascript) <export default as ChevronDown>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/chevron-up.js [client] (ecmascript) <export default as ChevronUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/plus.js [client] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/x.js [client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/alert-dialog.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$migration$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/migration-utils.ts [client] (ecmascript)");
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
function BulkMarkdownUploader(param) {
    let { onQuestionsCreated, onCancel, defaultTopicId, onQuestionEdit } = param;
    _s();
    const { toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useToast"])();
    const [isProcessing, setIsProcessing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isCreating, setIsCreating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [uploadMode, setUploadMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("files");
    const [summary, setSummary] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [errors, setErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [warnings, setWarnings] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    // Store metadata for each parsed question (frontend-only mapping; backend schema unchanged)
    const [questionMetadata, setQuestionMetadata] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [expandedQuestions, setExpandedQuestions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(new Set()) // Track expanded questions
    ;
    const [addToDbContext, setAddToDbContext] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [addToDbLoading, setAddToDbLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [addToDbError, setAddToDbError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [addToDbName, setAddToDbName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [addToDbProductId, setAddToDbProductId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [deleteConfirm, setDeleteConfirm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [deleteLoading, setDeleteLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [alreadyExistsMessage, setAlreadyExistsMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const fileInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const directoryInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const questionsService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["QuestionsService"]();
    // Services for dropdowns
    const systemsService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BulkMarkdownUploader.useMemo[systemsService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SystemsService"]()
    }["BulkMarkdownUploader.useMemo[systemsService]"], []);
    const topicsService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BulkMarkdownUploader.useMemo[topicsService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$topics$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["TopicsService"]()
    }["BulkMarkdownUploader.useMemo[topicsService]"], []);
    const categoriesService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BulkMarkdownUploader.useMemo[categoriesService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$categories$2f$categories$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["CategoriesService"]()
    }["BulkMarkdownUploader.useMemo[categoriesService]"], []);
    const productsService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BulkMarkdownUploader.useMemo[productsService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$products$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ProductsService"]()
    }["BulkMarkdownUploader.useMemo[productsService]"], []);
    // State for dropdowns (shared across all questions)
    const [systems, setSystems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [topics, setTopics] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({}) // topics by systemId
    ;
    const [subtopics, setSubtopics] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({}) // subtopics by topicId
    ;
    const [loadingSystems, setLoadingSystems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [loadingTopics, setLoadingTopics] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [loadingSubtopics, setLoadingSubtopics] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [categories, setCategories] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loadingCategories, setLoadingCategories] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [products, setProducts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loadingProducts, setLoadingProducts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const subtopicsService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BulkMarkdownUploader.useMemo[subtopicsService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$subtopics$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SubtopicsService"]()
    }["BulkMarkdownUploader.useMemo[subtopicsService]"], []);
    // Load products on mount (for Add System)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BulkMarkdownUploader.useEffect": ()=>{
            setLoadingProducts(true);
            productsService.getProducts({
                status: "ACTIVE"
            }).then({
                "BulkMarkdownUploader.useEffect": (response)=>{
                    var _this;
                    const data = Array.isArray(response) ? response : ((_this = response) === null || _this === void 0 ? void 0 : _this.data) || [];
                    setProducts(data);
                }
            }["BulkMarkdownUploader.useEffect"]).catch({
                "BulkMarkdownUploader.useEffect": ()=>setProducts([])
            }["BulkMarkdownUploader.useEffect"]).finally({
                "BulkMarkdownUploader.useEffect": ()=>setLoadingProducts(false)
            }["BulkMarkdownUploader.useEffect"]);
        }
    }["BulkMarkdownUploader.useEffect"], [
        productsService
    ]);
    // Load systems on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BulkMarkdownUploader.useEffect": ()=>{
            setLoadingSystems(true);
            systemsService.getSystems({
                status: "ACTIVE",
                listAll: true
            }).then({
                "BulkMarkdownUploader.useEffect": (response)=>{
                    var _this;
                    const data = Array.isArray(response) ? response : ((_this = response) === null || _this === void 0 ? void 0 : _this.data) || [];
                    setSystems(data);
                }
            }["BulkMarkdownUploader.useEffect"]).catch({
                "BulkMarkdownUploader.useEffect": ()=>setSystems([])
            }["BulkMarkdownUploader.useEffect"]).finally({
                "BulkMarkdownUploader.useEffect": ()=>setLoadingSystems(false)
            }["BulkMarkdownUploader.useEffect"]);
        }
    }["BulkMarkdownUploader.useEffect"], [
        systemsService
    ]);
    // Load categories on mount (Subjects)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BulkMarkdownUploader.useEffect": ()=>{
            setLoadingCategories(true);
            categoriesService.getCategories({
                status: "ACTIVE"
            }).then({
                "BulkMarkdownUploader.useEffect": (response)=>{
                    var _this;
                    const data = Array.isArray(response) ? response : ((_this = response) === null || _this === void 0 ? void 0 : _this.data) || [];
                    setCategories(data);
                }
            }["BulkMarkdownUploader.useEffect"]).catch({
                "BulkMarkdownUploader.useEffect": ()=>setCategories([])
            }["BulkMarkdownUploader.useEffect"]).finally({
                "BulkMarkdownUploader.useEffect": ()=>setLoadingCategories(false)
            }["BulkMarkdownUploader.useEffect"]);
        }
    }["BulkMarkdownUploader.useEffect"], [
        categoriesService
    ]);
    // Load systems when needed for any question
    const loadSystems = async function(productId) {
        let skipStateUpdate = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
        if (!productId) return systems;
        return systems.filter((c)=>{
            var _c_product;
            return c.productId === productId || ((_c_product = c.product) === null || _c_product === void 0 ? void 0 : _c_product.id) === productId;
        });
    };
    // Load topics when system is selected for any question
    const loadTopics = async function(systemId) {
        let skipStateUpdate = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
        if (!systemId) return [];
        // Return cached data if available
        if (topics[systemId]) {
            return topics[systemId];
        }
        if (!skipStateUpdate) {
            setLoadingTopics((prev)=>({
                    ...prev,
                    [systemId]: true
                }));
        }
        try {
            var _this;
            const response = await topicsService.getTopics({
                systemId,
                status: "ACTIVE",
                listAll: true
            });
            const data = Array.isArray(response) ? response : ((_this = response) === null || _this === void 0 ? void 0 : _this.data) || [];
            if (!skipStateUpdate) {
                setTopics((prev)=>({
                        ...prev,
                        [systemId]: data
                    }));
            }
            return data;
        } catch (e) {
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
    const loadSubtopics = async function(topicId) {
        let skipStateUpdate = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false, forceRefresh = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
        var _subtopics_topicId;
        if (!topicId) return [];
        if (!forceRefresh && ((_subtopics_topicId = subtopics[topicId]) === null || _subtopics_topicId === void 0 ? void 0 : _subtopics_topicId.length) > 0) {
            return subtopics[topicId];
        }
        if (!skipStateUpdate) {
            setLoadingSubtopics((prev)=>({
                    ...prev,
                    [topicId]: true
                }));
        }
        try {
            var _this;
            const response = await subtopicsService.getSubtopics({
                topicId,
                status: "ACTIVE",
                listAll: true
            });
            const data = Array.isArray(response) ? response : ((_this = response) === null || _this === void 0 ? void 0 : _this.data) || [];
            if (!skipStateUpdate) {
                setSubtopics((prev)=>({
                        ...prev,
                        [topicId]: data
                    }));
            }
            return data;
        } catch (e) {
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
    // Auto-match parsed category/system/topic to DB entities (shared logic with bulk-docx)
    const getTopicsForSystem = (systemId)=>topicsService.getTopics({
            systemId,
            status: "ACTIVE",
            listAll: true
        }).then((r)=>{
            var _this;
            return Array.isArray(r) ? r : ((_this = r) === null || _this === void 0 ? void 0 : _this.data) || [];
        });
    const autoMatchMetadata = async (fileName, parsedSystem, parsedCategory, parsedTopic, parsedSubtopic)=>{
        var _summary_results_find_questionData, _summary_results_find, _summary_results;
        if (!parsedSystem && !parsedCategory) return;
        let productsToUse = products;
        if (productsToUse.length === 0) {
            try {
                var _this;
                const response = await productsService.getProducts({
                    status: "ACTIVE"
                });
                const data = Array.isArray(response) ? response : ((_this = response) === null || _this === void 0 ? void 0 : _this.data) || [];
                if (data.length > 0) {
                    setProducts(data);
                    productsToUse = data;
                }
            } catch (_) {}
        }
        const matched = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$auto$2d$match$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["runAutoMatch"])({
            parsedCategory,
            parsedProduct: summary === null || summary === void 0 ? void 0 : (_summary_results = summary.results) === null || _summary_results === void 0 ? void 0 : (_summary_results_find = _summary_results.find((r)=>r.fileName === fileName)) === null || _summary_results_find === void 0 ? void 0 : (_summary_results_find_questionData = _summary_results_find.questionData) === null || _summary_results_find_questionData === void 0 ? void 0 : _summary_results_find_questionData.product,
            parsedSystem,
            parsedTopic,
            parsedSubtopic
        }, systems, {
            products: products.length > 0 ? products : [],
            categories,
            getTopicsForSystem,
            getSubtopicsForTopic: async (topicId)=>{
                try {
                    const r = await fetch("/api/content/subtopics?topicId=".concat(topicId, "&status=ACTIVE&limit=100"));
                    const json = await r.json();
                    return (Array.isArray(json) ? json : json.data) || [];
                } catch (e) {
                    return [];
                }
            }
        });
        if (matched.productId || matched.systemId || matched.topicId || matched.categoryId || matched.subtopicId) {
            var _summary_results1, _result_questionData;
            const result = summary === null || summary === void 0 ? void 0 : (_summary_results1 = summary.results) === null || _summary_results1 === void 0 ? void 0 : _summary_results1.find((r)=>r.fileName === fileName);
            const currentMetadata = questionMetadata[fileName];
            const system = systems.find((c)=>c.id === matched.systemId);
            var _system_name;
            const systemName = (_system_name = system === null || system === void 0 ? void 0 : system.name) !== null && _system_name !== void 0 ? _system_name : "";
            const product = matched.productId ? products.find((p)=>p.id === matched.productId) : null;
            var _result_questionData_product, _currentMetadata_productName, _product_name;
            const productName = (_product_name = product === null || product === void 0 ? void 0 : product.name) !== null && _product_name !== void 0 ? _product_name : matched.productId ? (_result_questionData_product = result === null || result === void 0 ? void 0 : (_result_questionData = result.questionData) === null || _result_questionData === void 0 ? void 0 : _result_questionData.product) !== null && _result_questionData_product !== void 0 ? _result_questionData_product : "" : (_currentMetadata_productName = currentMetadata === null || currentMetadata === void 0 ? void 0 : currentMetadata.productName) !== null && _currentMetadata_productName !== void 0 ? _currentMetadata_productName : "";
            const category = matched.categoryId ? categories.find((t)=>t.id === matched.categoryId) : null;
            var _currentMetadata_categoryName, _category_name;
            const categoryName = (_category_name = category === null || category === void 0 ? void 0 : category.name) !== null && _category_name !== void 0 ? _category_name : matched.categoryId ? parsedCategory !== null && parsedCategory !== void 0 ? parsedCategory : "" : (_currentMetadata_categoryName = currentMetadata === null || currentMetadata === void 0 ? void 0 : currentMetadata.categoryName) !== null && _currentMetadata_categoryName !== void 0 ? _currentMetadata_categoryName : "";
            var _currentMetadata_topicName, _currentMetadata_subtopicName;
            updateQuestionMetadata(fileName, {
                ...matched.productId ? {
                    productId: matched.productId
                } : {},
                ...matched.productId ? {
                    productName
                } : {},
                systemId: matched.systemId || "",
                topicId: matched.topicId || "",
                subtopicId: matched.subtopicId || "",
                ...matched.categoryId ? {
                    categoryId: matched.categoryId
                } : {},
                categoryName: categoryName || (currentMetadata === null || currentMetadata === void 0 ? void 0 : currentMetadata.categoryName) || "",
                systemName: systemName || (currentMetadata === null || currentMetadata === void 0 ? void 0 : currentMetadata.systemName) || "",
                topicName: (_currentMetadata_topicName = currentMetadata === null || currentMetadata === void 0 ? void 0 : currentMetadata.topicName) !== null && _currentMetadata_topicName !== void 0 ? _currentMetadata_topicName : "",
                subtopicName: (_currentMetadata_subtopicName = currentMetadata === null || currentMetadata === void 0 ? void 0 : currentMetadata.subtopicName) !== null && _currentMetadata_subtopicName !== void 0 ? _currentMetadata_subtopicName : ""
            }, true);
            setExpandedQuestions((prev)=>new Set(prev).add(fileName));
            if (matched.topicId && matched.systemId) {
                getTopicsForSystem(matched.systemId).then((topicsList)=>{
                    const topic = topicsList.find((t)=>t.id === matched.topicId);
                    var _topic_name, _ref;
                    const topicName = (_ref = (_topic_name = topic === null || topic === void 0 ? void 0 : topic.name) !== null && _topic_name !== void 0 ? _topic_name : parsedTopic) !== null && _ref !== void 0 ? _ref : "";
                    updateQuestionMetadata(fileName, {
                        topicName
                    }, true);
                // Note: If you want to update subtopicName here, you'd fetch the subtopic similarly
                });
            }
        }
        if (matched.systemId) loadTopics(matched.systemId);
    };
    // Reconcile parsed/editable names -> IDs so dropdowns auto-populate
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BulkMarkdownUploader.useEffect": ()=>{
            var _summary_results;
            if (!(summary === null || summary === void 0 ? void 0 : (_summary_results = summary.results) === null || _summary_results === void 0 ? void 0 : _summary_results.length)) return;
            let cancelled = false;
            const run = {
                "BulkMarkdownUploader.useEffect.run": async ()=>{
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
                            const m = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$auto$2d$match$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["pickByName"])(categories, current.categoryName || parsed.category);
                            if (m === null || m === void 0 ? void 0 : m.id) nextCategoryId = m.id;
                        }
                        if (!nextProductId) {
                            const m = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$auto$2d$match$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["pickByName"])(products, current.productName || parsed.product);
                            if (m === null || m === void 0 ? void 0 : m.id) nextProductId = m.id;
                        }
                        if (!nextSystemId) {
                            const m = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$auto$2d$match$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["pickByName"])(systems, current.systemName || parsed.system, nextProductId ? ({
                                "BulkMarkdownUploader.useEffect.run.m": (item)=>{
                                    var _item_product;
                                    return (item === null || item === void 0 ? void 0 : item.productId) === nextProductId || (item === null || item === void 0 ? void 0 : (_item_product = item.product) === null || _item_product === void 0 ? void 0 : _item_product.id) === nextProductId;
                                }
                            })["BulkMarkdownUploader.useEffect.run.m"] : undefined);
                            if (m === null || m === void 0 ? void 0 : m.id) {
                                var _m_product;
                                nextSystemId = m.id;
                                nextProductId = nextProductId || m.productId || ((_m_product = m.product) === null || _m_product === void 0 ? void 0 : _m_product.id) || "";
                            }
                        }
                        if (!nextTopicId && nextSystemId) {
                            let topicList = topics[nextSystemId] || [];
                            if (!topicList.length) topicList = await loadTopics(nextSystemId, false);
                            const m = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$auto$2d$match$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["pickByName"])(topicList, current.topicName || parsed.topic);
                            if (m === null || m === void 0 ? void 0 : m.id) nextTopicId = m.id;
                        }
                        if (!nextSubtopicId && nextTopicId) {
                            let subtopicList = subtopics[nextTopicId] || [];
                            if (!subtopicList.length) subtopicList = await loadSubtopics(nextTopicId, false);
                            const m = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$auto$2d$match$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["pickByName"])(subtopicList, current.subtopicName || parsed.subtopic);
                            if (m === null || m === void 0 ? void 0 : m.id) nextSubtopicId = m.id;
                        }
                        if (nextCategoryId !== (current.categoryId || "") || nextProductId !== (current.productId || "") || nextSystemId !== (current.systemId || "") || nextTopicId !== (current.topicId || "") || nextSubtopicId !== (current.subtopicId || "")) {
                            updateQuestionMetadata(fileName, {
                                categoryId: nextCategoryId,
                                productId: nextProductId,
                                systemId: nextSystemId,
                                topicId: nextTopicId,
                                subtopicId: nextSubtopicId
                            }, true);
                        }
                    }
                }
            }["BulkMarkdownUploader.useEffect.run"];
            run();
            return ({
                "BulkMarkdownUploader.useEffect": ()=>{
                    cancelled = true;
                }
            })["BulkMarkdownUploader.useEffect"];
        }
    }["BulkMarkdownUploader.useEffect"], [
        summary === null || summary === void 0 ? void 0 : summary.results,
        questionMetadata,
        categories,
        products,
        systems,
        topics,
        subtopics
    ]);
    // Ensure system is selected when parsed/edited name exists in options
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BulkMarkdownUploader.useEffect": ()=>{
            var _summary_results;
            if (!(summary === null || summary === void 0 ? void 0 : (_summary_results = summary.results) === null || _summary_results === void 0 ? void 0 : _summary_results.length) || systems.length === 0) return;
            let changed = false;
            const nextUpdates = {};
            for (const result of summary.results){
                if (result.status !== "success" || !result.questionData) continue;
                const fileName = result.fileName;
                const meta = questionMetadata[fileName] || {};
                if (meta.systemId) continue;
                const desiredSystemName = String(meta.systemName || result.questionData.system || "").trim();
                if (!desiredSystemName) continue;
                const candidates = systems.filter({
                    "BulkMarkdownUploader.useEffect.candidates": (s)=>{
                        var _s_product;
                        const selectedProductId = meta.productId;
                        const selectedCategoryId = meta.categoryId;
                        const systemProductId = s.productId || ((_s_product = s.product) === null || _s_product === void 0 ? void 0 : _s_product.id);
                        const systemProduct = products.find({
                            "BulkMarkdownUploader.useEffect.candidates.systemProduct": (p)=>p.id === systemProductId
                        }["BulkMarkdownUploader.useEffect.candidates.systemProduct"]);
                        const systemCategoryId = systemProduct === null || systemProduct === void 0 ? void 0 : systemProduct.categoryId;
                        if (selectedProductId && systemProductId !== selectedProductId) return false;
                        if (selectedCategoryId && !selectedProductId && systemCategoryId && systemCategoryId !== selectedCategoryId) return false;
                        return true;
                    }
                }["BulkMarkdownUploader.useEffect.candidates"]);
                const exact = candidates.find({
                    "BulkMarkdownUploader.useEffect.exact": (s)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$auto$2d$match$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["normalizeName"])(String((s === null || s === void 0 ? void 0 : s.name) || "")) === (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$auto$2d$match$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["normalizeName"])(desiredSystemName)
                }["BulkMarkdownUploader.useEffect.exact"]);
                if (exact === null || exact === void 0 ? void 0 : exact.id) {
                    nextUpdates[fileName] = {
                        systemId: exact.id,
                        systemName: exact.name
                    };
                    changed = true;
                }
            }
            if (changed) {
                setQuestionMetadata({
                    "BulkMarkdownUploader.useEffect": (prev)=>{
                        const updated = {
                            ...prev
                        };
                        for (const [fileName, patch] of Object.entries(nextUpdates)){
                            var _updated_fileName;
                            updated[fileName] = {
                                ...(_updated_fileName = updated[fileName]) !== null && _updated_fileName !== void 0 ? _updated_fileName : {
                                    productId: "",
                                    systemId: "",
                                    topicId: "",
                                    subtopicId: "",
                                    categoryId: ""
                                },
                                ...patch
                            };
                        }
                        return updated;
                    }
                }["BulkMarkdownUploader.useEffect"]);
            }
        }
    }["BulkMarkdownUploader.useEffect"], [
        summary === null || summary === void 0 ? void 0 : summary.results,
        systems,
        products,
        questionMetadata
    ]);
    // Helper to get filename from path
    const getFileName = (path)=>{
        return path.split(/[/\\]/).pop() || path;
    };
    // Helper to get directory name from path
    const getDirectoryName = (path)=>{
        const parts = path.split(/[/\\]/);
        return parts[parts.length - 2] || "root";
    };
    // Process a single markdown file
    const processMarkdownFile = async (file, imageFiles, imagePathMapping)=>{
        const fileName = file.name;
        const warnings = [];
        try {
            var _parsed_options;
            // Read markdown content
            const content = await file.text();
            // Extract image references from markdown
            const imageRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["extractImageReferences"])(content);
            // Upload images that are referenced
            const uploadedImageMapping = {};
            for (const imagePath of Array.from(imageRefs)){
                // Normalize path (handle both images/path.png and ./images/path.png)
                const normalizedPath = imagePath.startsWith("./") ? imagePath.slice(2) : imagePath;
                const imageFileName = getFileName(normalizedPath);
                // Try to find the image file
                let imageFile = imageFiles.get(imageFileName);
                // Also try with the full path
                if (!imageFile) {
                    imageFile = imageFiles.get(normalizedPath);
                }
                // Try with just the filename in different directories
                if (!imageFile) {
                    for (const [key, value] of Array.from(imageFiles.entries())){
                        if (getFileName(key) === imageFileName || getFileName(value.name) === imageFileName) {
                            imageFile = value;
                            break;
                        }
                    }
                }
                if (imageFile) {
                    try {
                        const uploadResult = await questionsService.uploadImage(imageFile);
                        uploadedImageMapping[imagePath] = uploadResult.url;
                        uploadedImageMapping[normalizedPath] = uploadResult.url;
                    } catch (uploadError) {
                        warnings.push("Failed to upload image ".concat(imagePath, ": ").concat(uploadError.message));
                    }
                } else {
                    warnings.push("Image not found: ".concat(imagePath));
                }
            }
            // Parse markdown
            console.log("[ProcessFile] Parsing markdown for ".concat(fileName));
            const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["parseMarkdown"])(content);
            console.log("[ProcessFile] Parsed result:", {
                system: parsed.system,
                productId: parsed.productId,
                topic: parsed.topic,
                hasStem: !!parsed.stem,
                optionsCount: ((_parsed_options = parsed.options) === null || _parsed_options === void 0 ? void 0 : _parsed_options.length) || 0
            });
            // Replace image paths in stem (string)
            const updatedStem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["replaceImagePaths"])(parsed.stem || "", uploadedImageMapping);
            // Replace image paths in explanation blocks
            const updatedMainExplanation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["replaceImagePathsInBlocks"])(parsed.mainExplanation || [], uploadedImageMapping);
            const updatedPerAnswerExplanations = {};
            for (const [key, blocks] of Object.entries(parsed.perAnswerExplanations || {})){
                updatedPerAnswerExplanations[key] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["replaceImagePathsInBlocks"])(blocks, uploadedImageMapping);
            }
            // Convert to question data format
            const questionData = {
                stem: updatedStem,
                productId: parsed.productId,
                product: parsed.product,
                category: parsed.category,
                title: parsed.title,
                system: parsed.system,
                topic: parsed.topic,
                subtopic: parsed.subtopic,
                options: parsed.options,
                explanation: updatedMainExplanation,
                perAnswerExplanations: updatedPerAnswerExplanations,
                tags: parsed.tags,
                questionId: parsed.questionId
            };
            console.log("[ProcessFile] Final questionData for ".concat(fileName, ":"), {
                system: questionData.system,
                productId: questionData.productId,
                topic: questionData.topic
            });
            // Auto-match will be called after all files are processed
            // Note: We don't create the question here - we return the data
            // The parent component will handle creation with proper topicId
            return {
                fileName,
                status: "success",
                warnings: warnings.length > 0 ? warnings : undefined,
                questionData
            };
        } catch (err) {
            return {
                fileName,
                status: "error",
                error: err.message || "Failed to parse markdown file"
            };
        }
    };
    // Handle multiple file upload
    const handleMultipleFilesUpload = async (files)=>{
        console.log("[BulkUpload] handleMultipleFilesUpload called with", files.length, "files");
        setIsProcessing(true);
        setErrors([]);
        setWarnings([]);
        setSummary(null);
        const mdFiles = [];
        const imageFiles = new Map();
        // Separate MD files from image files
        Array.from(files).forEach((file)=>{
            const fileName = file.name.toLowerCase();
            if (fileName.endsWith(".md")) {
                mdFiles.push(file);
            } else if (/\.(jpg|jpeg|png|gif|webp|svg)$/i.test(fileName)) {
                imageFiles.set(file.name, file);
                // Also index by filename without path for easier lookup
                imageFiles.set(getFileName(file.name), file);
            }
        });
        if (mdFiles.length === 0) {
            setErrors([
                "No markdown (.md) files found in selection"
            ]);
            setIsProcessing(false);
            return;
        }
        const results = [];
        const imagePathMapping = {};
        // Process each MD file
        console.log("[BulkUpload] Processing", mdFiles.length, "MD files");
        for (const mdFile of mdFiles){
            console.log("[BulkUpload] Processing file:", mdFile.name);
            const result = await processMarkdownFile(mdFile, imageFiles, imagePathMapping);
            console.log("[BulkUpload] Result for", mdFile.name, ":", result.status, result.questionData ? "has data" : "no data");
            if (result.questionData) {
                console.log("[BulkUpload] Parsed values:", {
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
            successful: results.filter((r)=>r.status === "success").length,
            failed: results.filter((r)=>r.status === "error").length,
            skipped: results.filter((r)=>r.status === "skipped").length,
            results
        };
        setSummary(summary);
        setIsProcessing(false);
        // Collect all warnings
        const allWarnings = results.flatMap((r)=>r.warnings || []);
        if (allWarnings.length > 0) {
            setWarnings(allWarnings);
        }
        // Ensure products are loaded before auto-matching
        let productsLoaded = products.length > 0;
        if (!productsLoaded) {
            // Wait for products to load (with timeout)
            let attempts = 0;
            while(!productsLoaded && attempts < 10){
                await new Promise((resolve)=>setTimeout(resolve, 200));
                productsLoaded = products.length > 0;
                attempts++;
            }
            // If still not loaded, fetch products directly
            if (!productsLoaded) {
                try {
                    var _this;
                    const response = await productsService.getProducts({
                        status: "ACTIVE"
                    });
                    const data = Array.isArray(response) ? response : ((_this = response) === null || _this === void 0 ? void 0 : _this.data) || [];
                    setProducts(data);
                    productsLoaded = data.length > 0;
                } catch (error) {
                    console.error("Failed to load products for auto-matching:", error);
                }
            }
        }
        // Auto-match metadata for all successfully parsed questions
        console.log("[BulkUpload] Starting auto-matching for", results.length, "results");
        console.log("[BulkUpload] Products available:", products.length);
        for (const result of results){
            if (result.status === "success" && result.questionData) {
                console.log("[BulkUpload] Processing ".concat(result.fileName, ":"), {
                    system: result.questionData.system,
                    category: result.questionData.category,
                    topic: result.questionData.topic
                });
                await autoMatchMetadata(result.fileName, result.questionData.system, result.questionData.category, result.questionData.topic);
            } else {
                console.log("[BulkUpload] Skipping ".concat(result.fileName, ": status=").concat(result.status));
            }
        }
        console.log("[BulkUpload] Auto-matching completed");
    };
    // Handle directory upload
    const handleDirectoryUpload = async (event)=>{
        const files = event.target.files;
        if (!files || files.length === 0) return;
        setIsProcessing(true);
        setErrors([]);
        setWarnings([]);
        setSummary(null);
        const mdFiles = [];
        const imageFiles = new Map();
        // Process all files from directory
        Array.from(files).forEach((file)=>{
            const fileName = file.name.toLowerCase();
            const relativePath = file.webkitRelativePath || file.name;
            if (fileName.endsWith(".md")) {
                mdFiles.push(file);
            } else if (/\.(jpg|jpeg|png|gif|webp|svg)$/i.test(fileName)) {
                // Store with relative path for better matching
                imageFiles.set(relativePath, file);
                imageFiles.set(getFileName(relativePath), file);
                imageFiles.set(file.name, file);
            }
        });
        if (mdFiles.length === 0) {
            setErrors([
                "No markdown (.md) files found in the directory"
            ]);
            setIsProcessing(false);
            return;
        }
        const results = [];
        const imagePathMapping = {};
        // Process each MD file
        console.log("[BulkUpload] Processing", mdFiles.length, "MD files");
        for (const mdFile of mdFiles){
            console.log("[BulkUpload] Processing file:", mdFile.name);
            const result = await processMarkdownFile(mdFile, imageFiles, imagePathMapping);
            console.log("[BulkUpload] Result for", mdFile.name, ":", result.status, result.questionData ? "has data" : "no data");
            if (result.questionData) {
                console.log("[BulkUpload] Parsed values:", {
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
            successful: results.filter((r)=>r.status === "success").length,
            failed: results.filter((r)=>r.status === "error").length,
            skipped: results.filter((r)=>r.status === "skipped").length,
            results
        };
        setSummary(summary);
        setIsProcessing(false);
        // Collect all warnings
        const allWarnings = results.flatMap((r)=>r.warnings || []);
        if (allWarnings.length > 0) {
            setWarnings(allWarnings);
        }
        // Ensure products are loaded before auto-matching
        let productsLoaded = products.length > 0;
        if (!productsLoaded) {
            // Wait for products to load (with timeout)
            let attempts = 0;
            while(!productsLoaded && attempts < 10){
                await new Promise((resolve)=>setTimeout(resolve, 200));
                productsLoaded = products.length > 0;
                attempts++;
            }
            // If still not loaded, fetch products directly
            if (!productsLoaded) {
                try {
                    var _this;
                    const response = await productsService.getProducts({
                        status: "ACTIVE"
                    });
                    const data = Array.isArray(response) ? response : ((_this = response) === null || _this === void 0 ? void 0 : _this.data) || [];
                    setProducts(data);
                    productsLoaded = data.length > 0;
                } catch (error) {
                    console.error("Failed to load products for auto-matching:", error);
                }
            }
        }
        // Auto-match metadata for all successfully parsed questions
        console.log("[BulkUpload] Starting auto-matching for", results.length, "results");
        console.log("[BulkUpload] Products available:", products.length);
        for (const result of results){
            if (result.status === "success" && result.questionData) {
                console.log("[BulkUpload] Processing ".concat(result.fileName, ":"), {
                    system: result.questionData.system,
                    category: result.questionData.category,
                    topic: result.questionData.topic
                });
                await autoMatchMetadata(result.fileName, result.questionData.system, result.questionData.category, result.questionData.topic);
            } else {
                console.log("[BulkUpload] Skipping ".concat(result.fileName, ": status=").concat(result.status));
            }
        }
        console.log("[BulkUpload] Auto-matching completed");
    };
    // Handle file selection (multiple files)
    const handleFileSelection = async (event)=>{
        const files = event.target.files;
        if (!files || files.length === 0) return;
        await handleMultipleFilesUpload(files);
    };
    // Toggle question expansion
    const toggleQuestionExpansion = (fileName)=>{
        const newExpanded = new Set(expandedQuestions);
        if (newExpanded.has(fileName)) {
            newExpanded.delete(fileName);
        } else {
            newExpanded.add(fileName);
        }
        setExpandedQuestions(newExpanded);
    };
    // Update metadata for a specific question
    const updateQuestionMetadata = function(fileName, updates) {
        let skipClearing = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false // If true, don't clear dependent fields (used for auto-matching)
        ;
        setQuestionMetadata((prev)=>{
            const current = prev[fileName] || {
                productId: "",
                systemId: "",
                topicId: "",
                subtopicId: "",
                categoryId: ""
            };
            const updated = {
                ...current,
                ...updates
            };
            // If skipClearing is true (auto-matching), just apply all updates and load data
            if (skipClearing) {
                // Load chapters if product is set
                if (updates.productId && updates.productId !== current.productId) {
                    loadSystems(updates.productId);
                }
                // Load topics if system is set
                if (updates.systemId && updates.systemId !== current.systemId) {
                    loadTopics(updates.systemId);
                }
                // Load subtopics if topic is set
                if (updates.topicId && updates.topicId !== current.topicId) {
                    loadSubtopics(updates.topicId);
                }
                return {
                    ...prev,
                    [fileName]: updated
                };
            }
            // Normal behavior: clear dependent fields when parent changes
            // If product changed, clear system and topic
            if (updates.productId !== undefined && updates.productId !== current.productId) {
                updated.systemId = "";
                updated.topicId = "";
                updated.subtopicId = "";
                updated.systemName = undefined;
                updated.topicName = undefined;
                updated.subtopicName = undefined;
                // Load chapters for new product
                if (updates.productId) {
                    loadSystems(updates.productId);
                }
            }
            // If System changed, clear Topic and Subtopic
            if (updates.systemId !== undefined && updates.systemId !== current.systemId) {
                var _selectedSystem_product;
                updated.topicId = "";
                updated.subtopicId = "";
                updated.topicName = undefined;
                updated.subtopicName = undefined;
                // Load topics for new system
                if (updates.systemId) {
                    loadTopics(updates.systemId);
                }
                // Auto-map product from system (frontend-only) and set chapterName for text box (using chapterName as System label for now)
                const selectedSystem = systems.find((c)=>c.id === updates.systemId);
                const derivedProductId = (selectedSystem === null || selectedSystem === void 0 ? void 0 : selectedSystem.productId) || (selectedSystem === null || selectedSystem === void 0 ? void 0 : (_selectedSystem_product = selectedSystem.product) === null || _selectedSystem_product === void 0 ? void 0 : _selectedSystem_product.id);
                if (derivedProductId) {
                    updated.productId = derivedProductId;
                }
                if (updates.systemName === undefined && (selectedSystem === null || selectedSystem === void 0 ? void 0 : selectedSystem.name)) {
                    updated.systemName = selectedSystem.name;
                }
            }
            // If Topic changed, clear Subtopic
            if (updates.topicId !== undefined && updates.topicId !== current.topicId) {
                updated.subtopicId = "";
                updated.subtopicName = undefined;
                // We might need to load subtopics here if we had a loadSubtopics function
                // For now, subtopics are likely handled similarly to topics
                const systemId = updates.systemId || current.systemId;
                if (systemId && updates.topicId) {
                    // If we have a local cache of topics for this system, we can find the name
                    const systemTopics = topics[systemId] || [];
                    const selectedTopic = systemTopics.find((t)=>t.id === updates.topicId);
                    if (updates.topicName === undefined && (selectedTopic === null || selectedTopic === void 0 ? void 0 : selectedTopic.name)) {
                        updated.topicName = selectedTopic.name;
                    }
                    // Load subtopics for new topic
                    loadSubtopics(updates.topicId);
                }
            }
            // If Subtopic changed, set subtopicName from selection
            if (updates.subtopicId !== undefined && updates.subtopicId !== current.subtopicId) {
                const topicId = updates.topicId || current.topicId;
                if (topicId && updates.subtopicId) {
                    const topicSubtopics = subtopics[topicId] || [];
                    const selectedSubtopic = topicSubtopics.find((s)=>s.id === updates.subtopicId);
                    if (updates.subtopicName === undefined && (selectedSubtopic === null || selectedSubtopic === void 0 ? void 0 : selectedSubtopic.name)) {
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
    const handleAddToDbSubmit = async ()=>{
        if (!addToDbContext) return;
        const name = (addToDbName || addToDbContext.parsedName || "").trim();
        if (!name) {
            setAddToDbError("Name is required");
            return;
        }
        setAddToDbError(null);
        const { type, fileName } = addToDbContext;
        const nameLower = name.toLowerCase();
        // Pre-check: if same name already exists in DB, show "already exists" modal and select it (don't call create)
        if (type === "category") {
            const existingCategory = categories.find((t)=>{
                var _t_name;
                return String((_t_name = t === null || t === void 0 ? void 0 : t.name) !== null && _t_name !== void 0 ? _t_name : "").trim().toLowerCase() === nameLower;
            });
            if (existingCategory) {
                updateQuestionMetadata(fileName, {
                    categoryId: existingCategory.id,
                    categoryName: existingCategory.name
                });
                setAddToDbContext(null);
                setAlreadyExistsMessage("This Category already exists. We've selected it for you.");
                return;
            }
        } else if (type === "product") {
            const existingProduct = products.find((p)=>{
                var _p_name;
                return String((_p_name = p === null || p === void 0 ? void 0 : p.name) !== null && _p_name !== void 0 ? _p_name : "").trim().toLowerCase() === nameLower;
            });
            if (existingProduct) {
                updateQuestionMetadata(fileName, {
                    productId: existingProduct.id,
                    productName: existingProduct.name
                });
                setAddToDbContext(null);
                setAlreadyExistsMessage("This Product already exists. We've selected it for you.");
                return;
            }
        } else if (type === "system") {
            var _products_;
            const productId = addToDbProductId || ((_products_ = products[0]) === null || _products_ === void 0 ? void 0 : _products_.id);
            if (productId) {
                const existingSystem = systems.find((c)=>{
                    var _c_product;
                    var _c_name;
                    return (c.productId === productId || ((_c_product = c.product) === null || _c_product === void 0 ? void 0 : _c_product.id) === productId) && String((_c_name = c === null || c === void 0 ? void 0 : c.name) !== null && _c_name !== void 0 ? _c_name : "").trim().toLowerCase() === nameLower;
                });
                if (existingSystem) {
                    updateQuestionMetadata(fileName, {
                        systemId: existingSystem.id,
                        topicId: "",
                        systemName: existingSystem.name,
                        topicName: undefined
                    });
                    loadTopics(existingSystem.id);
                    setAddToDbContext(null);
                    setAlreadyExistsMessage("This System already exists. We've selected it for you.");
                    return;
                }
            }
        } else if (type === "topic") {
            var _questionMetadata_fileName;
            const systemId = (_questionMetadata_fileName = questionMetadata[fileName]) === null || _questionMetadata_fileName === void 0 ? void 0 : _questionMetadata_fileName.systemId;
            if (systemId) {
                var _topics_systemId;
                let topicList = (_topics_systemId = topics[systemId]) !== null && _topics_systemId !== void 0 ? _topics_systemId : [];
                if (topicList.length === 0) {
                    var _this;
                    const list = await topicsService.getTopics({
                        systemId,
                        status: "ACTIVE",
                        listAll: true
                    });
                    var _data;
                    topicList = Array.isArray(list) ? list : (_data = (_this = list) === null || _this === void 0 ? void 0 : _this.data) !== null && _data !== void 0 ? _data : [];
                    setTopics((prev)=>({
                            ...prev,
                            [systemId]: topicList
                        }));
                }
                const existingTopic = topicList.find((t)=>{
                    var _t_name;
                    return String((_t_name = t === null || t === void 0 ? void 0 : t.name) !== null && _t_name !== void 0 ? _t_name : "").trim().toLowerCase() === nameLower;
                });
                if (existingTopic) {
                    updateQuestionMetadata(fileName, {
                        topicId: existingTopic.id,
                        topicName: existingTopic.name
                    });
                    setAddToDbContext(null);
                    setAlreadyExistsMessage("This Topic already exists. We've selected it for you.");
                    return;
                }
            }
        } else if (type === "subtopic") {
            var _questionMetadata_fileName1;
            const topicId = (_questionMetadata_fileName1 = questionMetadata[fileName]) === null || _questionMetadata_fileName1 === void 0 ? void 0 : _questionMetadata_fileName1.topicId;
            if (topicId) {
                var _subtopics_topicId;
                let subtopicList = (_subtopics_topicId = subtopics[topicId]) !== null && _subtopics_topicId !== void 0 ? _subtopics_topicId : [];
                if (subtopicList.length === 0) {
                    subtopicList = await loadSubtopics(topicId, true, true);
                    setSubtopics((prev)=>({
                            ...prev,
                            [topicId]: subtopicList
                        }));
                }
                const existingSubtopic = subtopicList.find((s)=>{
                    var _s_name;
                    return String((_s_name = s === null || s === void 0 ? void 0 : s.name) !== null && _s_name !== void 0 ? _s_name : "").trim().toLowerCase() === nameLower;
                });
                if (existingSubtopic) {
                    updateQuestionMetadata(fileName, {
                        subtopicId: existingSubtopic.id,
                        subtopicName: existingSubtopic.name
                    });
                    setAddToDbContext(null);
                    setAlreadyExistsMessage("This Subtopic already exists. We've selected it for you.");
                    return;
                }
            }
        }
        setAddToDbLoading(true);
        try {
            if (type === "category") {
                var _this1;
                const slug = name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
                const res = await categoriesService.createCategory({
                    name,
                    slug,
                    isActive: true
                });
                var _res_id;
                const id = (_res_id = res === null || res === void 0 ? void 0 : res.id) !== null && _res_id !== void 0 ? _res_id : (_this1 = res === null || res === void 0 ? void 0 : res.data) === null || _this1 === void 0 ? void 0 : _this1.id;
                if (id) {
                    var _this2;
                    const categoriesList = await categoriesService.getCategories({
                        status: "ACTIVE"
                    });
                    const data = Array.isArray(categoriesList) ? categoriesList : ((_this2 = categoriesList) === null || _this2 === void 0 ? void 0 : _this2.data) || [];
                    setCategories(data);
                    updateQuestionMetadata(fileName, {
                        categoryId: id,
                        categoryName: name
                    });
                    setAddToDbContext(null);
                }
            } else if (type === "product") {
                var _questionMetadata_fileName2, _this3;
                const categoryId = ((_questionMetadata_fileName2 = questionMetadata[fileName]) === null || _questionMetadata_fileName2 === void 0 ? void 0 : _questionMetadata_fileName2.categoryId) || undefined;
                const res = await productsService.createProduct({
                    name,
                    isActive: true,
                    categoryId
                });
                var _res_id1;
                const id = (_res_id1 = res === null || res === void 0 ? void 0 : res.id) !== null && _res_id1 !== void 0 ? _res_id1 : (_this3 = res === null || res === void 0 ? void 0 : res.data) === null || _this3 === void 0 ? void 0 : _this3.id;
                if (id) {
                    var _this4;
                    const list = await productsService.getProducts({
                        status: "ACTIVE"
                    });
                    const data = Array.isArray(list) ? list : ((_this4 = list) === null || _this4 === void 0 ? void 0 : _this4.data) || [];
                    setProducts(data);
                    updateQuestionMetadata(fileName, {
                        productId: id,
                        productName: name
                    });
                    setAddToDbContext(null);
                }
            } else if (type === "system") {
                var _products_1, _this5;
                const productId = addToDbProductId || ((_products_1 = products[0]) === null || _products_1 === void 0 ? void 0 : _products_1.id);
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
                var _res_id2;
                const id = (_res_id2 = res === null || res === void 0 ? void 0 : res.id) !== null && _res_id2 !== void 0 ? _res_id2 : (_this5 = res === null || res === void 0 ? void 0 : res.data) === null || _this5 === void 0 ? void 0 : _this5.id;
                if (id) {
                    var _this6;
                    const list = await systemsService.getSystems({
                        status: "ACTIVE",
                        listAll: true
                    });
                    const data = Array.isArray(list) ? list : ((_this6 = list) === null || _this6 === void 0 ? void 0 : _this6.data) || [];
                    setSystems(data);
                    updateQuestionMetadata(fileName, {
                        systemId: id,
                        topicId: "",
                        systemName: name,
                        topicName: undefined
                    });
                    loadTopics(id);
                    setAddToDbContext(null);
                }
            } else if (type === "topic") {
                var _questionMetadata_fileName3, _this7;
                const systemId = (_questionMetadata_fileName3 = questionMetadata[fileName]) === null || _questionMetadata_fileName3 === void 0 ? void 0 : _questionMetadata_fileName3.systemId;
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
                var _res_id3;
                const id = (_res_id3 = res === null || res === void 0 ? void 0 : res.id) !== null && _res_id3 !== void 0 ? _res_id3 : (_this7 = res === null || res === void 0 ? void 0 : res.data) === null || _this7 === void 0 ? void 0 : _this7.id;
                if (id) {
                    await loadTopics(systemId);
                    updateQuestionMetadata(fileName, {
                        topicId: id,
                        topicName: name
                    });
                    setAddToDbContext(null);
                }
            } else if (type === "subtopic") {
                var _questionMetadata_fileName4, _this8;
                const topicId = (_questionMetadata_fileName4 = questionMetadata[fileName]) === null || _questionMetadata_fileName4 === void 0 ? void 0 : _questionMetadata_fileName4.topicId;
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
                var _res_id4;
                const id = (_res_id4 = res === null || res === void 0 ? void 0 : res.id) !== null && _res_id4 !== void 0 ? _res_id4 : (_this8 = res === null || res === void 0 ? void 0 : res.data) === null || _this8 === void 0 ? void 0 : _this8.id;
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
                    updateQuestionMetadata(fileName, {
                        subtopicId: id,
                        subtopicName: name
                    });
                    setAddToDbContext(null);
                } else {
                    setAddToDbError("Subtopic was created but no ID was returned. Please refresh and try again.");
                }
            }
        } catch (e) {
            var _e_response_data, _e_response, _e_response1, _e_response2;
            const rawMessage = (e === null || e === void 0 ? void 0 : e.message) || (e === null || e === void 0 ? void 0 : (_e_response = e.response) === null || _e_response === void 0 ? void 0 : (_e_response_data = _e_response.data) === null || _e_response_data === void 0 ? void 0 : _e_response_data.message) || String(e === null || e === void 0 ? void 0 : (_e_response1 = e.response) === null || _e_response1 === void 0 ? void 0 : _e_response1.data) || "";
            var _e_response_status;
            const status = (_e_response_status = e === null || e === void 0 ? void 0 : (_e_response2 = e.response) === null || _e_response2 === void 0 ? void 0 : _e_response2.status) !== null && _e_response_status !== void 0 ? _e_response_status : e === null || e === void 0 ? void 0 : e.status;
            const lower = String(rawMessage).toLowerCase();
            const isDuplicate = lower.includes("already exists") || lower.includes("unique constraint") || lower.includes("duplicate") || lower.includes("p2002") || status === 409 || status === 500 && (lower.includes("unique") || lower.includes("duplicate"));
            const label = (addToDbContext === null || addToDbContext === void 0 ? void 0 : addToDbContext.type) === "category" ? "Category" : (addToDbContext === null || addToDbContext === void 0 ? void 0 : addToDbContext.type) === "product" ? "Product" : (addToDbContext === null || addToDbContext === void 0 ? void 0 : addToDbContext.type) === "system" ? "System" : (addToDbContext === null || addToDbContext === void 0 ? void 0 : addToDbContext.type) === "topic" ? "Topic" : "Subtopic";
            if (isDuplicate) {
                const nameVal = (addToDbName || (addToDbContext === null || addToDbContext === void 0 ? void 0 : addToDbContext.parsedName) || "").trim();
                const { type, fileName } = addToDbContext;
                if (type === "category") {
                    var _this9;
                    const list = await categoriesService.getCategories({
                        status: "ACTIVE"
                    });
                    const data = Array.isArray(list) ? list : ((_this9 = list) === null || _this9 === void 0 ? void 0 : _this9.data) || [];
                    setCategories(data);
                    const existing = data.find((t)=>String(t === null || t === void 0 ? void 0 : t.name).trim().toLowerCase() === nameVal.toLowerCase());
                    if (existing) {
                        updateQuestionMetadata(fileName, {
                            categoryId: existing.id,
                            categoryName: existing.name
                        });
                        setAddToDbContext(null);
                        setAddToDbError(null);
                        setAlreadyExistsMessage("This Category already exists. We've selected it for you.");
                    } else {
                        setAddToDbError("".concat(label, " with this name already exists. Please select it from the dropdown."));
                    }
                } else if (type === "product") {
                    var _this10;
                    const list = await productsService.getProducts({
                        status: "ACTIVE"
                    });
                    const data = Array.isArray(list) ? list : ((_this10 = list) === null || _this10 === void 0 ? void 0 : _this10.data) || [];
                    setProducts(data);
                    const existing = data.find((p)=>String(p === null || p === void 0 ? void 0 : p.name).trim().toLowerCase() === nameVal.toLowerCase());
                    if (existing) {
                        updateQuestionMetadata(fileName, {
                            productId: existing.id,
                            productName: existing.name
                        });
                        setAddToDbContext(null);
                        setAddToDbError(null);
                        setAlreadyExistsMessage("This Product already exists. We've selected it for you.");
                    } else {
                        setAddToDbError("".concat(label, " with this name already exists. Please select it from the dropdown."));
                    }
                } else if (type === "system") {
                    var _this11;
                    const list = await systemsService.getSystems({
                        status: "ACTIVE",
                        listAll: true
                    });
                    const data = Array.isArray(list) ? list : ((_this11 = list) === null || _this11 === void 0 ? void 0 : _this11.data) || [];
                    setSystems(data);
                    const existing = data.find((c)=>String(c === null || c === void 0 ? void 0 : c.name).trim().toLowerCase() === nameVal.toLowerCase());
                    if (existing) {
                        updateQuestionMetadata(fileName, {
                            systemId: existing.id,
                            topicId: "",
                            systemName: existing.name,
                            topicName: undefined
                        });
                        loadTopics(existing.id);
                        setAddToDbContext(null);
                        setAddToDbError(null);
                        setAlreadyExistsMessage("This System already exists. We've selected it for you.");
                    } else {
                        setAddToDbError("".concat(label, " with this name already exists. Please select it from the dropdown."));
                    }
                } else if (type === "topic") {
                    var _questionMetadata_fileName5;
                    const systemId = (_questionMetadata_fileName5 = questionMetadata[fileName]) === null || _questionMetadata_fileName5 === void 0 ? void 0 : _questionMetadata_fileName5.systemId;
                    if (systemId) {
                        var _this12;
                        const list = await topicsService.getTopics({
                            systemId,
                            status: "ACTIVE",
                            listAll: true
                        });
                        const data = Array.isArray(list) ? list : ((_this12 = list) === null || _this12 === void 0 ? void 0 : _this12.data) || [];
                        setTopics((prev)=>({
                                ...prev,
                                [systemId]: data
                            }));
                        const existing = data.find((t)=>String(t === null || t === void 0 ? void 0 : t.name).trim().toLowerCase() === nameVal.toLowerCase());
                        if (existing) {
                            updateQuestionMetadata(fileName, {
                                topicId: existing.id,
                                topicName: existing.name
                            });
                            setAddToDbContext(null);
                            setAddToDbError(null);
                            setAlreadyExistsMessage("This Topic already exists. We've selected it for you.");
                        } else {
                            setAddToDbError("".concat(label, " with this name already exists. Please select it from the dropdown."));
                        }
                    } else {
                        setAddToDbError("".concat(label, " with this name already exists. Please select it from the dropdown."));
                    }
                } else if (type === "subtopic") {
                    var _questionMetadata_fileName6;
                    const topicId = (_questionMetadata_fileName6 = questionMetadata[fileName]) === null || _questionMetadata_fileName6 === void 0 ? void 0 : _questionMetadata_fileName6.topicId;
                    if (topicId) {
                        const list = await loadSubtopics(topicId, true, true);
                        setSubtopics((prev)=>({
                                ...prev,
                                [topicId]: list
                            }));
                        const existing = list.find((s)=>String(s === null || s === void 0 ? void 0 : s.name).trim().toLowerCase() === nameVal.toLowerCase());
                        if (existing) {
                            updateQuestionMetadata(fileName, {
                                subtopicId: existing.id,
                                subtopicName: existing.name
                            });
                            setAddToDbContext(null);
                            setAddToDbError(null);
                            setAlreadyExistsMessage("This Subtopic already exists. We've selected it for you.");
                        } else {
                            setAddToDbError("".concat(label, " with this name already exists. Please select it from the dropdown."));
                        }
                    } else {
                        setAddToDbError("".concat(label, " with this name already exists. Please select it from the dropdown."));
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
        var _this;
        const id = (_this = questionMetadata[fileName]) === null || _this === void 0 ? void 0 : _this.categoryId;
        if (!id) return;
        const cat = categories.find((t)=>t.id === id);
        var _cat_name;
        setDeleteConfirm({
            type: "category",
            fileName,
            id,
            name: (_cat_name = cat === null || cat === void 0 ? void 0 : cat.name) !== null && _cat_name !== void 0 ? _cat_name : id
        });
    };
    const handleDeleteProduct = (fileName)=>{
        var _questionMetadata_fileName;
        const id = (_questionMetadata_fileName = questionMetadata[fileName]) === null || _questionMetadata_fileName === void 0 ? void 0 : _questionMetadata_fileName.productId;
        if (!id) return;
        const product = products.find((p)=>p.id === id);
        var _product_name;
        setDeleteConfirm({
            type: "product",
            fileName,
            id,
            name: (_product_name = product === null || product === void 0 ? void 0 : product.name) !== null && _product_name !== void 0 ? _product_name : id
        });
    };
    const handleDeleteSystem = (fileName)=>{
        var _questionMetadata_fileName;
        const id = (_questionMetadata_fileName = questionMetadata[fileName]) === null || _questionMetadata_fileName === void 0 ? void 0 : _questionMetadata_fileName.systemId;
        if (!id) return;
        const system = systems.find((c)=>c.id === id);
        var _system_name;
        setDeleteConfirm({
            type: "system",
            fileName,
            id,
            name: (_system_name = system === null || system === void 0 ? void 0 : system.name) !== null && _system_name !== void 0 ? _system_name : id
        });
    };
    const handleDeleteTopic = (fileName)=>{
        const metadata = questionMetadata[fileName];
        const id = metadata === null || metadata === void 0 ? void 0 : metadata.topicId;
        const systemId = metadata === null || metadata === void 0 ? void 0 : metadata.systemId;
        if (!id || !systemId) return;
        const topicList = topics[systemId] || [];
        const topic = topicList.find((t)=>t.id === id);
        var _topic_name;
        setDeleteConfirm({
            type: "topic",
            fileName,
            id,
            name: (_topic_name = topic === null || topic === void 0 ? void 0 : topic.name) !== null && _topic_name !== void 0 ? _topic_name : id,
            systemId
        });
    };
    const performDelete = async ()=>{
        if (!deleteConfirm) return;
        setDeleteLoading(true);
        try {
            const { type, fileName, id, systemId } = deleteConfirm;
            if (type === "category") {
                var _this;
                await categoriesService.delete(id);
                const list = await categoriesService.getCategories({
                    status: "ACTIVE"
                });
                const data = Array.isArray(list) ? list : ((_this = list) === null || _this === void 0 ? void 0 : _this.data) || [];
                setCategories(data);
                updateQuestionMetadata(fileName, {
                    categoryId: "",
                    categoryName: ""
                });
            } else if (type === "product") {
                var _this1;
                await productsService.delete(id);
                const list = await productsService.getProducts({
                    status: "ACTIVE"
                });
                const data = Array.isArray(list) ? list : ((_this1 = list) === null || _this1 === void 0 ? void 0 : _this1.data) || [];
                setProducts(data);
                updateQuestionMetadata(fileName, {
                    productId: "",
                    productName: ""
                });
            } else if (type === "system") {
                var _this2;
                await systemsService.delete(id);
                const list = await systemsService.getSystems({
                    status: "ACTIVE",
                    listAll: true
                });
                const data = Array.isArray(list) ? list : ((_this2 = list) === null || _this2 === void 0 ? void 0 : _this2.data) || [];
                setSystems(data);
                updateQuestionMetadata(fileName, {
                    systemId: "",
                    topicId: "",
                    systemName: "",
                    topicName: undefined
                });
            } else if (type === "topic") {
                await topicsService.delete(id);
                if (systemId) {
                    await loadTopics(systemId);
                }
                updateQuestionMetadata(fileName, {
                    topicId: "",
                    topicName: ""
                });
            }
            setDeleteConfirm(null);
        } catch (e) {
            toast({
                title: "Error",
                description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getApiErrorMessage"])(e, "Failed to delete"),
                variant: "destructive"
            });
        } finally{
            setDeleteLoading(false);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BulkMarkdownUploader.useEffect": ()=>{
            if (addToDbContext) {
                var _products_;
                setAddToDbName(addToDbContext.parsedName || "");
                setAddToDbProductId(((_products_ = products[0]) === null || _products_ === void 0 ? void 0 : _products_.id) || "");
                setAddToDbError(null);
            }
        }
    }["BulkMarkdownUploader.useEffect"], [
        addToDbContext,
        products
    ]);
    const metadataValidation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BulkMarkdownUploader.useMemo[metadataValidation]": ()=>(summary === null || summary === void 0 ? void 0 : summary.results) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$metadata$2d$validation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["buildBulkMetadataValidationReport"])(summary.results, questionMetadata) : {
                isComplete: true,
                issues: []
            }
    }["BulkMarkdownUploader.useMemo[metadataValidation]"], [
        summary === null || summary === void 0 ? void 0 : summary.results,
        questionMetadata
    ]);
    const metadataIssuesByFile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BulkMarkdownUploader.useMemo[metadataIssuesByFile]": ()=>{
            const map = new Map();
            metadataValidation.issues.forEach({
                "BulkMarkdownUploader.useMemo[metadataIssuesByFile]": (issue)=>map.set(issue.fileName, issue)
            }["BulkMarkdownUploader.useMemo[metadataIssuesByFile]"]);
            return map;
        }
    }["BulkMarkdownUploader.useMemo[metadataIssuesByFile]"], [
        metadataValidation.issues
    ]);
    // Create questions from parsed data
    const createQuestions = async ()=>{
        if (!summary) return;
        const successfulResults = summary.results.filter((r)=>r.status === "success" && r.questionData);
        if (successfulResults.length === 0) {
            setErrors([
                "No successfully parsed questions to create"
            ]);
            return;
        }
        const validation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$metadata$2d$validation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["buildBulkMetadataValidationReport"])(successfulResults, questionMetadata);
        if (!validation.isComplete) {
            setErrors((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$metadata$2d$validation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatBulkMetadataValidationErrors"])(validation));
            return;
        }
        setIsCreating(true);
        setErrors([]);
        const createdQuestionIds = [];
        const updatedResults = [];
        try {
            // Import QuestionChoicesService dynamically
            const { QuestionChoicesService } = await __turbopack_context__.A("[project]/frontent-next/src/app/services/questions/question-choices.service.ts [client] (ecmascript, async loader)");
            const choicesService = new QuestionChoicesService();
            for (const result of successfulResults){
                try {
                    var _systems_find, _convertedBack_metadata;
                    const metadata = questionMetadata[result.fileName];
                    if (!(metadata === null || metadata === void 0 ? void 0 : metadata.topicId) || !metadata.topicId.trim()) {
                        continue; // Skip if no topic ID
                    }
                    const questionSubtopicId = metadata.subtopicId;
                    const questionTopicId = metadata.topicId;
                    const questionSystemId = metadata.systemId;
                    const questionCategoryId = metadata.categoryId;
                    var _metadata_systemName, _ref, _ref1;
                    // Convert parsed question to the format needed for creation
                    // Use edited names (categoryName, systemName) so edits apply everywhere
                    const systemToUse = (_ref1 = (_ref = (_metadata_systemName = metadata.systemName) !== null && _metadata_systemName !== void 0 ? _metadata_systemName : (_systems_find = systems.find((c)=>c.id === questionSystemId)) === null || _systems_find === void 0 ? void 0 : _systems_find.name) !== null && _ref !== void 0 ? _ref : result.questionData.system) !== null && _ref1 !== void 0 ? _ref1 : "";
                    const oldFormatData = {
                        stem: result.questionData.stem,
                        options: result.questionData.options,
                        system: systemToUse,
                        explanation: result.questionData.explanation,
                        perAnswerExplanations: result.questionData.perAnswerExplanations,
                        tags: result.questionData.tags || [],
                        subtopicId: questionSubtopicId,
                        topicId: questionTopicId,
                        systemId: questionSystemId,
                        questionId: result.questionData.questionId
                    };
                    // Convert to new format - this will convert string stem to blocks
                    const newFormatData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$migration$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["convertOldQuestionToNew"])(oldFormatData);
                    // Ensure we have required fields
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
                    const convertedBack = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$migration$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["convertNewQuestionToOld"])(fullFormatData);
                    // Extract question text from the original parsed stem (it's a string from the parser)
                    // Or extract from blocks if stem was converted to blocks
                    let questionText = result.questionData.stem || "";
                    // If stem is empty but we have questionStemBlocks, extract text from first text block
                    if (!questionText && Array.isArray(convertedBack.questionStemBlocks) && convertedBack.questionStemBlocks.length > 0) {
                        var _firstTextBlock_data, _firstTextBlock_data1;
                        const firstTextBlock = convertedBack.questionStemBlocks.find((block)=>block.type === "TEXT" || block.type === "text");
                        if (firstTextBlock === null || firstTextBlock === void 0 ? void 0 : (_firstTextBlock_data = firstTextBlock.data) === null || _firstTextBlock_data === void 0 ? void 0 : _firstTextBlock_data.markdown) {
                            questionText = firstTextBlock.data.markdown;
                        } else if (firstTextBlock === null || firstTextBlock === void 0 ? void 0 : (_firstTextBlock_data1 = firstTextBlock.data) === null || _firstTextBlock_data1 === void 0 ? void 0 : _firstTextBlock_data1.html) {
                            // Strip HTML tags if only HTML is available
                            questionText = firstTextBlock.data.html.replace(/<[^>]*>/g, "").trim();
                        }
                    }
                    // Fallback: if still empty, use a default
                    if (!questionText.trim()) {
                        questionText = "Question from markdown";
                        console.warn("[CreateQuestion] No question text found for ".concat(result.fileName, ", using default"));
                    }
                    const questionPayload = {
                        topicId: questionTopicId,
                        question: questionText.trim(),
                        difficulty: "medium",
                        points: 1,
                        isActive: true
                    };
                    if (questionSubtopicId === null || questionSubtopicId === void 0 ? void 0 : questionSubtopicId.trim()) {
                        questionPayload.subtopicId = questionSubtopicId.trim();
                    }
                    if (convertedBack.system) questionPayload.system = convertedBack.system;
                    // Handle tags - store questionId in tags if it exists
                    const tagsArray = [];
                    if (convertedBack.tags && Array.isArray(convertedBack.tags)) {
                        // Filter out any existing questionId markers and add regular tags
                        for (const tag of convertedBack.tags){
                            if (tag && String(tag).trim() && !String(tag).startsWith("__questionId:")) {
                                tagsArray.push(String(tag).trim());
                            }
                        }
                    }
                    // Store questionId in tags if it exists in metadata (from parsed markdown)
                    const parsedQuestionId = ((_convertedBack_metadata = convertedBack.metadata) === null || _convertedBack_metadata === void 0 ? void 0 : _convertedBack_metadata.questionId) || result.questionData.questionId;
                    if (parsedQuestionId && String(parsedQuestionId).trim()) {
                        tagsArray.push("__questionId:".concat(String(parsedQuestionId).trim()));
                    }
                    if (tagsArray.length > 0) {
                        questionPayload.tags = tagsArray;
                    }
                    // Add question stem blocks if available
                    if (Array.isArray(convertedBack.questionStemBlocks) && convertedBack.questionStemBlocks.length > 0) {
                        questionPayload.questionStemBlocks = convertedBack.questionStemBlocks.map((block, idx)=>({
                                type: block.type || "TEXT",
                                order: typeof block.order === "number" ? block.order : idx,
                                data: block.data || {}
                            }));
                    }
                    // Add explanation blocks if available
                    if (Array.isArray(convertedBack.explanation) && convertedBack.explanation.length > 0) {
                        questionPayload.explanationBlocks = convertedBack.explanation.map((block, idx)=>{
                            return {
                                type: block.type || "TEXT",
                                order: typeof block.order === "number" ? block.order : idx,
                                data: block.data || {}
                            };
                        });
                    }
                    // Add per-answer explanations if available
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
                    // Create the question
                    const createdQuestion = await questionsService.createQuestion(questionPayload);
                    const questionId = typeof createdQuestion === "object" && "id" in createdQuestion ? createdQuestion.id : createdQuestion.id;
                    if (!questionId) {
                        throw new Error("Failed to get question ID after creation");
                    }
                    // Create choices
                    const choices = convertedBack.options || [];
                    for (const choice of choices){
                        try {
                            await choicesService.createQuestionChoice({
                                questionId: questionId,
                                text: choice.text || "",
                                isCorrect: choice.correct || false,
                                order: choice.label === "A" ? 0 : choice.label === "B" ? 1 : choice.label === "C" ? 2 : choice.label === "D" ? 3 : 4
                            });
                        } catch (choiceError) {
                            console.error("Failed to create choice ".concat(choice.label, ":"), choiceError);
                        }
                    }
                    createdQuestionIds.push(questionId);
                    updatedResults.push({
                        ...result,
                        questionId: questionId
                    });
                } catch (err) {
                    console.error("Failed to create question for ".concat(result.fileName, ":"), err);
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
            if (createdQuestionIds.length > 0 && onQuestionsCreated) {
                onQuestionsCreated(createdQuestionIds);
            }
        } catch (err) {
            console.error("Failed to create questions:", err);
            setErrors([
                err.message || "Failed to create questions"
            ]);
        } finally{
            setIsCreating(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
        className: "border p-6 dark:border-slate-600/35 dark:bg-slate-900/20",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0 space-y-6 overflow-x-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-start justify-between gap-3 md:gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "min-w-0 flex-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-2xl font-bold break-words",
                                        children: "Bulk Upload Markdown Questions"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                        lineNumber: 1548,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-1 break-words text-sm text-muted-foreground",
                                        children: "Upload multiple .md files or a directory containing .md files and images"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                        lineNumber: 1549,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                lineNumber: 1547,
                                columnNumber: 11
                            }, this),
                            onCancel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-shrink-0",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "outline",
                                    onClick: onCancel,
                                    className: "dark:border-slate-600 dark:bg-slate-800/90 dark:text-slate-100 dark:hover:bg-slate-700",
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 1555,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                lineNumber: 1554,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                        lineNumber: 1546,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                variant: uploadMode === "files" ? "default" : "outline",
                                onClick: ()=>setUploadMode("files"),
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                        lineNumber: 1573,
                                        columnNumber: 13
                                    }, this),
                                    "Multiple Files"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                lineNumber: 1568,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                variant: uploadMode === "directory" ? "default" : "outline",
                                onClick: ()=>setUploadMode("directory"),
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$folder$2d$open$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FolderOpen$3e$__["FolderOpen"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                        lineNumber: 1581,
                                        columnNumber: 13
                                    }, this),
                                    "Directory"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                lineNumber: 1576,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                        lineNumber: 1567,
                        columnNumber: 9
                    }, this),
                    (!summary || isProcessing) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: uploadMode === "files" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative cursor-pointer rounded-lg border border-dashed border-border p-8 transition-colors hover:bg-muted/30 dark:border-slate-600/40 dark:bg-slate-800/45 dark:hover:bg-slate-800/70",
                            onClick: ()=>{
                                var _fileInputRef_current;
                                return !isProcessing && ((_fileInputRef_current = fileInputRef.current) === null || _fileInputRef_current === void 0 ? void 0 : _fileInputRef_current.click());
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    ref: fileInputRef,
                                    type: "file",
                                    accept: ".md,image/*",
                                    multiple: true,
                                    onChange: handleFileSelection,
                                    disabled: isProcessing,
                                    className: "hidden"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 1594,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mb-3 text-4xl",
                                            children: "📄"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                            lineNumber: 1605,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mb-1 font-semibold text-foreground",
                                            children: "Drop multiple markdown files here"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                            lineNumber: 1606,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-muted-foreground",
                                            children: "or click to browse"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                            lineNumber: 1607,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-2 text-xs text-muted-foreground",
                                            children: "Supported: .md files and image files (.jpg, .png, .gif, .webp, .svg)"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                            lineNumber: 1608,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 1604,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                            lineNumber: 1590,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative cursor-pointer rounded-lg border border-dashed border-border p-8 transition-colors hover:bg-muted/30 dark:border-slate-600/40 dark:bg-slate-800/45 dark:hover:bg-slate-800/70",
                            onClick: ()=>{
                                var _directoryInputRef_current;
                                return !isProcessing && ((_directoryInputRef_current = directoryInputRef.current) === null || _directoryInputRef_current === void 0 ? void 0 : _directoryInputRef_current.click());
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    ref: directoryInputRef,
                                    type: "file",
                                    ...{
                                        webkitdirectory: ""
                                    },
                                    multiple: true,
                                    onChange: handleDirectoryUpload,
                                    disabled: isProcessing,
                                    className: "hidden"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 1618,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mb-3 text-4xl",
                                            children: "📁"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                            lineNumber: 1629,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mb-1 font-semibold text-foreground",
                                            children: "Drop a directory here"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                            lineNumber: 1630,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-muted-foreground",
                                            children: "or click to browse"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                            lineNumber: 1631,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-2 text-xs text-muted-foreground",
                                            children: "Directory should contain .md files and an images/ folder with referenced images"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                            lineNumber: 1632,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 1628,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                            lineNumber: 1614,
                            columnNumber: 15
                        }, this)
                    }, void 0, false),
                    summary && !isProcessing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between rounded-lg border border-border bg-muted/30 p-4 dark:border-slate-600/40 dark:bg-slate-800/35",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm font-medium text-foreground",
                                        children: "Want to upload more files?"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                        lineNumber: 1645,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-muted-foreground",
                                        children: "Click the button below to add more questions"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                        lineNumber: 1646,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                lineNumber: 1644,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                onClick: ()=>{
                                    setSummary(null);
                                    setQuestionMetadata({});
                                    setExpandedQuestions(new Set());
                                    setErrors([]);
                                    setWarnings([]);
                                    if (fileInputRef.current) fileInputRef.current.value = "";
                                    if (directoryInputRef.current) directoryInputRef.current.value = "";
                                },
                                variant: "outline",
                                size: "sm",
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                        lineNumber: 1662,
                                        columnNumber: 15
                                    }, this),
                                    "Upload More Files"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                lineNumber: 1648,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                        lineNumber: 1643,
                        columnNumber: 11
                    }, this),
                    isProcessing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-lg border border-blue-500/30 bg-blue-500/10 p-4 dark:border-blue-400/20 dark:bg-blue-500/10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                    className: "h-5 w-5 animate-spin text-blue-600 dark:text-blue-400"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 1672,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-blue-700 dark:text-blue-200",
                                    children: "Processing files..."
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 1673,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                            lineNumber: 1671,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                        lineNumber: 1670,
                        columnNumber: 11
                    }, this),
                    summary && !isProcessing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-4",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-lg border border-border bg-card/80 p-4 dark:border-slate-600/40 dark:bg-slate-800/40",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                    className: "mb-3 font-semibold text-foreground dark:text-slate-100",
                                    children: "Processing Summary"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 1683,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-4 grid min-w-0 max-w-full grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "min-w-0 rounded-md border border-border bg-muted/40 px-2 py-3 text-center dark:border-slate-600/35 dark:bg-slate-800/50",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-2xl font-bold tabular-nums text-foreground dark:text-slate-50",
                                                    children: summary.total
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                    lineNumber: 1686,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-xs text-muted-foreground dark:text-slate-400",
                                                    children: "Total"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                    lineNumber: 1687,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                            lineNumber: 1685,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "min-w-0 rounded-md border border-green-500/25 bg-green-500/10 px-2 py-3 text-center dark:border-emerald-500/30 dark:bg-emerald-500/[0.1]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-2xl font-bold tabular-nums text-green-600 dark:text-emerald-300",
                                                    children: summary.successful
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                    lineNumber: 1690,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-xs text-muted-foreground dark:text-slate-400",
                                                    children: "Successful"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                    lineNumber: 1691,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                            lineNumber: 1689,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "min-w-0 rounded-md border border-red-500/25 bg-red-500/10 px-2 py-3 text-center dark:border-red-500/30 dark:bg-red-500/[0.1]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-2xl font-bold tabular-nums text-red-600 dark:text-red-300",
                                                    children: summary.failed
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                    lineNumber: 1694,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-xs text-muted-foreground dark:text-slate-400",
                                                    children: "Failed"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                    lineNumber: 1695,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                            lineNumber: 1693,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "min-w-0 rounded-md border border-yellow-500/25 bg-yellow-500/10 px-2 py-3 text-center dark:border-amber-500/30 dark:bg-amber-500/[0.1]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-2xl font-bold tabular-nums text-yellow-600 dark:text-amber-300",
                                                    children: summary.skipped
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                    lineNumber: 1698,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-xs text-muted-foreground dark:text-slate-400",
                                                    children: "Skipped"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                    lineNumber: 1699,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                            lineNumber: 1697,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 1684,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-3 max-h-[70vh] overflow-y-auto",
                                    children: summary.results.map((result, idx)=>{
                                        var _categories_find;
                                        const isExpanded = expandedQuestions.has(result.fileName);
                                        const metadata = questionMetadata[result.fileName] || {
                                            productId: "",
                                            systemId: "",
                                            topicId: ""
                                        };
                                        const questionTopics = metadata.systemId ? topics[metadata.systemId] || [] : [];
                                        const isLoadingTopics = metadata.systemId ? loadingTopics[metadata.systemId] || false : false;
                                        const questionSubtopics = metadata.topicId ? subtopics[metadata.topicId] || [] : [];
                                        const isLoadingSubtopics = metadata.topicId ? loadingSubtopics[metadata.topicId] || false : false;
                                        var _metadata_categoryName, _ref;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border border-border dark:border-slate-600/40 rounded-lg p-3 bg-card dark:bg-slate-800/35",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-start gap-2",
                                                    children: [
                                                        result.status === "success" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                            className: "w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                            lineNumber: 1721,
                                                            columnNumber: 27
                                                        }, this) : result.status === "error" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                                                            className: "w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                            lineNumber: 1723,
                                                            columnNumber: 27
                                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                                            className: "w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                            lineNumber: 1725,
                                                            columnNumber: 27
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex-1 min-w-0",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center justify-between",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "font-medium text-foreground dark:text-gray-100",
                                                                            children: result.fileName
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 1729,
                                                                            columnNumber: 29
                                                                        }, this),
                                                                        result.status === "success" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                            size: "sm",
                                                                            variant: "ghost",
                                                                            onClick: ()=>toggleQuestionExpansion(result.fileName),
                                                                            className: "h-7 px-2 text-xs",
                                                                            children: isExpanded ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                                                                        className: "w-3 h-3 mr-1"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                        lineNumber: 1739,
                                                                                        columnNumber: 37
                                                                                    }, this),
                                                                                    "Hide"
                                                                                ]
                                                                            }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                                                        className: "w-3 h-3 mr-1"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                        lineNumber: 1744,
                                                                                        columnNumber: 37
                                                                                    }, this),
                                                                                    "Show Content"
                                                                                ]
                                                                            }, void 0, true)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 1731,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                    lineNumber: 1728,
                                                                    columnNumber: 27
                                                                }, this),
                                                                result.questionId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center gap-2 mt-1",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-xs text-muted-foreground dark:text-slate-200",
                                                                            children: [
                                                                                "Question ID: ",
                                                                                result.questionId
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 1754,
                                                                            columnNumber: 31
                                                                        }, this),
                                                                        onQuestionEdit && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                            size: "sm",
                                                                            variant: "ghost",
                                                                            onClick: ()=>onQuestionEdit(result.questionId),
                                                                            className: "h-5 px-2 text-xs",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$pen$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Edit$3e$__["Edit"], {
                                                                                    className: "w-3 h-3 mr-1"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                    lineNumber: 1762,
                                                                                    columnNumber: 35
                                                                                }, this),
                                                                                "Edit"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 1756,
                                                                            columnNumber: 33
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                    lineNumber: 1753,
                                                                    columnNumber: 29
                                                                }, this),
                                                                result.error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-xs text-red-600 dark:text-red-400 mt-1",
                                                                    children: result.error
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                    lineNumber: 1770,
                                                                    columnNumber: 29
                                                                }, this),
                                                                result.status === "success" && metadataIssuesByFile.get(result.fileName) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "mt-1 text-xs text-amber-600 dark:text-amber-400 break-words",
                                                                    children: [
                                                                        "Missing:",
                                                                        " ",
                                                                        metadataIssuesByFile.get(result.fileName).missingLabels.join(", ")
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                    lineNumber: 1773,
                                                                    columnNumber: 29
                                                                }, this),
                                                                result.warnings && result.warnings.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-xs text-yellow-600 dark:text-yellow-400 mt-1",
                                                                    children: result.warnings.join("; ")
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                    lineNumber: 1779,
                                                                    columnNumber: 29
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                            lineNumber: 1727,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                    lineNumber: 1719,
                                                    columnNumber: 23
                                                }, this),
                                                result.status === "success" && result.questionData && isExpanded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-4 space-y-4 pt-4 border-t border-border dark:border-gray-600",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "order-[-1]",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "block text-sm font-medium text-foreground dark:text-gray-100 mb-2",
                                                                            children: "Product"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 1793,
                                                                            columnNumber: 31
                                                                        }, this),
                                                                        result.questionData.product && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-[11px] text-muted-foreground mb-1 break-words dark:text-slate-400",
                                                                            children: [
                                                                                "Parsed: ",
                                                                                result.questionData.product
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 1797,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "mb-1",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                className: "w-full px-2 py-1.5 rounded-lg border border-border dark:border-slate-600/35 bg-background dark:bg-slate-800/55 text-foreground dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-primary/50",
                                                                                placeholder: result.questionData.product ? "Parsed: ".concat(result.questionData.product) : "Name (editable)",
                                                                                value: metadata.productName || result.questionData.product || "",
                                                                                onChange: (e)=>updateQuestionMetadata(result.fileName, {
                                                                                        productName: e.target.value
                                                                                    })
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                lineNumber: 1802,
                                                                                columnNumber: 33
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 1801,
                                                                            columnNumber: 31
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                            value: metadata.productId || "",
                                                                            onChange: (e)=>{
                                                                                const productId = e.target.value;
                                                                                const selected = products.find((p)=>p.id === productId);
                                                                                updateQuestionMetadata(result.fileName, {
                                                                                    productId,
                                                                                    categoryId: productId ? (selected === null || selected === void 0 ? void 0 : selected.categoryId) || metadata.categoryId || "" : metadata.categoryId || "",
                                                                                    productName: (selected === null || selected === void 0 ? void 0 : selected.name) || undefined
                                                                                });
                                                                            },
                                                                            className: "w-full px-3 py-2 rounded-lg border border-border dark:border-slate-600/35 bg-background dark:bg-slate-800/55 text-foreground dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm",
                                                                            disabled: isCreating || loadingProducts,
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                    value: "",
                                                                                    children: "Select Product..."
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                    lineNumber: 1826,
                                                                                    columnNumber: 33
                                                                                }, this),
                                                                                products.filter((p)=>{
                                                                                    const selectedCategoryId = metadata.categoryId;
                                                                                    if (!selectedCategoryId) return true;
                                                                                    return p.categoryId === selectedCategoryId;
                                                                                }).map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                        value: p.id,
                                                                                        children: p.name
                                                                                    }, p.id, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                        lineNumber: 1834,
                                                                                        columnNumber: 35
                                                                                    }, this))
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 1810,
                                                                            columnNumber: 31
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex gap-1 mt-1",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0",
                                                                                    onClick: ()=>setAddToDbContext({
                                                                                            type: "product",
                                                                                            fileName: result.fileName,
                                                                                            parsedName: (metadata.productName || result.questionData.product || "New Product").trim()
                                                                                        }),
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                                        className: "h-4 w-4"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                        lineNumber: 1845,
                                                                                        columnNumber: 35
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                    lineNumber: 1838,
                                                                                    columnNumber: 33
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0 text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950/45 dark:hover:text-red-300",
                                                                                    title: "Delete selected product from database",
                                                                                    disabled: !metadata.productId,
                                                                                    onClick: ()=>handleDeleteProduct(result.fileName),
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                                                        className: "h-4 w-4"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                        lineNumber: 1856,
                                                                                        columnNumber: 35
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                    lineNumber: 1847,
                                                                                    columnNumber: 33
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 1837,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                    lineNumber: 1792,
                                                                    columnNumber: 29
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "order-[-2]",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "block text-sm font-medium text-foreground dark:text-gray-100 mb-2",
                                                                            children: "Category"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 1863,
                                                                            columnNumber: 31
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "mb-1",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                className: "w-full px-2 py-1.5 rounded-lg border border-border dark:border-slate-600/35 bg-background dark:bg-slate-800/55 text-foreground dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-primary/50",
                                                                                placeholder: result.questionData.category ? "Parsed: ".concat(result.questionData.category) : "Name (editable)",
                                                                                value: metadata.categoryId ? (_ref = (_metadata_categoryName = metadata.categoryName) !== null && _metadata_categoryName !== void 0 ? _metadata_categoryName : (_categories_find = categories.find((t)=>t.id === metadata.categoryId)) === null || _categories_find === void 0 ? void 0 : _categories_find.name) !== null && _ref !== void 0 ? _ref : "" : "",
                                                                                onChange: (e)=>{
                                                                                    const v = e.target.value || undefined;
                                                                                    setQuestionMetadata((prev)=>{
                                                                                        const cur = prev[result.fileName] || {
                                                                                            productId: "",
                                                                                            systemId: "",
                                                                                            topicId: ""
                                                                                        };
                                                                                        return {
                                                                                            ...prev,
                                                                                            [result.fileName]: {
                                                                                                ...cur,
                                                                                                categoryName: v
                                                                                            }
                                                                                        };
                                                                                    });
                                                                                }
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                lineNumber: 1867,
                                                                                columnNumber: 33
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 1866,
                                                                            columnNumber: 31
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex gap-1",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                                    value: metadata.categoryId || "",
                                                                                    onChange: (e)=>{
                                                                                        const categoryId = e.target.value || undefined;
                                                                                        const selectedCat = categoryId ? categories.find((t)=>t.id === categoryId) : null;
                                                                                        var _selectedCat_name;
                                                                                        updateQuestionMetadata(result.fileName, {
                                                                                            categoryId: categoryId !== null && categoryId !== void 0 ? categoryId : "",
                                                                                            categoryName: (_selectedCat_name = selectedCat === null || selectedCat === void 0 ? void 0 : selectedCat.name) !== null && _selectedCat_name !== void 0 ? _selectedCat_name : categoryId ? metadata.categoryName : undefined
                                                                                        });
                                                                                    },
                                                                                    className: "flex-1 px-3 py-2 rounded-lg border border-border dark:border-slate-600/35 bg-background dark:bg-slate-800/55 text-foreground dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm",
                                                                                    disabled: isCreating || loadingCategories,
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                            value: "",
                                                                                            children: "Select Category..."
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                            lineNumber: 1899,
                                                                                            columnNumber: 35
                                                                                        }, this),
                                                                                        categories.map((tag)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                                value: tag.id,
                                                                                                children: tag.name
                                                                                            }, tag.id, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                                lineNumber: 1901,
                                                                                                columnNumber: 37
                                                                                            }, this))
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                    lineNumber: 1886,
                                                                                    columnNumber: 33
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0",
                                                                                    onClick: ()=>{
                                                                                        const cat = categories.find((t)=>t.id === metadata.categoryId);
                                                                                        if (cat) {
                                                                                            setAddToDbContext({
                                                                                                type: "category",
                                                                                                fileName: result.fileName,
                                                                                                parsedName: cat.name
                                                                                            });
                                                                                        } else {
                                                                                            setAddToDbContext({
                                                                                                type: "category",
                                                                                                fileName: result.fileName,
                                                                                                parsedName: (metadata.categoryName || result.questionData.category || "New Category").trim()
                                                                                            });
                                                                                        }
                                                                                    },
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                                        className: "h-4 w-4"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                        lineNumber: 1912,
                                                                                        columnNumber: 35
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                    lineNumber: 1904,
                                                                                    columnNumber: 33
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0 text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950/45 dark:hover:text-red-300",
                                                                                    title: "Delete selected category from database",
                                                                                    disabled: !metadata.categoryId,
                                                                                    onClick: ()=>handleDeleteCategory(result.fileName),
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                                                        className: "h-4 w-4"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                        lineNumber: 1915,
                                                                                        columnNumber: 35
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                    lineNumber: 1914,
                                                                                    columnNumber: 33
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 1885,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                    lineNumber: 1862,
                                                                    columnNumber: 29
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "block text-sm font-medium text-foreground dark:text-gray-100 mb-2",
                                                                            children: "MCQ Title"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 1922,
                                                                            columnNumber: 31
                                                                        }, this),
                                                                        result.questionData.title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            className: "text-[11px] text-muted-foreground mb-1 break-words dark:text-slate-400",
                                                                            children: [
                                                                                "Parsed: ",
                                                                                result.questionData.title
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 1926,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "mb-1",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                className: "w-full px-2 py-1.5 rounded-lg border border-border dark:border-slate-600/35 bg-background dark:bg-slate-800/55 text-foreground dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-primary/50",
                                                                                placeholder: result.questionData.title ? "Parsed: ".concat(result.questionData.title) : "Name (editable)",
                                                                                value: metadata.title || result.questionData.title || "",
                                                                                onChange: (e)=>updateQuestionMetadata(result.fileName, {
                                                                                        title: e.target.value
                                                                                    })
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                lineNumber: 1931,
                                                                                columnNumber: 33
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 1930,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                    lineNumber: 1921,
                                                                    columnNumber: 29
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "block text-sm font-medium text-foreground dark:text-gray-100 mb-2",
                                                                            children: [
                                                                                "System ",
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "text-red-500 dark:text-red-400",
                                                                                    children: "*"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                    lineNumber: 1944,
                                                                                    columnNumber: 40
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 1943,
                                                                            columnNumber: 31
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "mb-1",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                className: "w-full px-2 py-1.5 rounded-lg border border-border dark:border-slate-600/35 bg-background dark:bg-slate-800/55 text-foreground dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-primary/50",
                                                                                placeholder: result.questionData.system ? "Parsed: ".concat(result.questionData.system) : "Name (editable)",
                                                                                value: metadata.systemName || result.questionData.system || "",
                                                                                onChange: (e)=>{
                                                                                    const v = e.target.value || undefined;
                                                                                    setQuestionMetadata((prev)=>{
                                                                                        const cur = prev[result.fileName] || {
                                                                                            productId: "",
                                                                                            systemId: "",
                                                                                            topicId: ""
                                                                                        };
                                                                                        return {
                                                                                            ...prev,
                                                                                            [result.fileName]: {
                                                                                                ...cur,
                                                                                                systemName: v
                                                                                            }
                                                                                        };
                                                                                    });
                                                                                }
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                lineNumber: 1947,
                                                                                columnNumber: 33
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 1946,
                                                                            columnNumber: 31
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex gap-1",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                                    value: metadata.systemId,
                                                                                    onChange: (e)=>{
                                                                                        const systemId = e.target.value;
                                                                                        const selectedSystem = systems.find((c)=>c.id === systemId);
                                                                                        var _selectedSystem_name;
                                                                                        updateQuestionMetadata(result.fileName, {
                                                                                            systemId,
                                                                                            topicId: "",
                                                                                            systemName: (_selectedSystem_name = selectedSystem === null || selectedSystem === void 0 ? void 0 : selectedSystem.name) !== null && _selectedSystem_name !== void 0 ? _selectedSystem_name : systemId ? "" : undefined
                                                                                        });
                                                                                    },
                                                                                    className: "flex-1 px-3 py-2 rounded-lg border border-border dark:border-slate-600/35 bg-background dark:bg-slate-800/55 text-foreground dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm",
                                                                                    disabled: isCreating || loadingSystems,
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                            value: "",
                                                                                            children: "Select System..."
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                            lineNumber: 1976,
                                                                                            columnNumber: 35
                                                                                        }, this),
                                                                                        systems.filter((c)=>{
                                                                                            var _c_product;
                                                                                            const selectedCategoryId = metadata.categoryId;
                                                                                            const selectedProductId = metadata.productId;
                                                                                            const systemProductId = c.productId || ((_c_product = c.product) === null || _c_product === void 0 ? void 0 : _c_product.id);
                                                                                            const systemProduct = products.find((p)=>p.id === systemProductId);
                                                                                            const systemCategoryId = systemProduct === null || systemProduct === void 0 ? void 0 : systemProduct.categoryId;
                                                                                            if (selectedProductId && systemProductId !== selectedProductId) return false;
                                                                                            if (selectedCategoryId && !selectedProductId && systemCategoryId && systemCategoryId !== selectedCategoryId) return false;
                                                                                            return true;
                                                                                        }).map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                                value: c.id,
                                                                                                children: c.name
                                                                                            }, c.id, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                                lineNumber: 1990,
                                                                                                columnNumber: 37
                                                                                            }, this))
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                    lineNumber: 1962,
                                                                                    columnNumber: 33
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0",
                                                                                    onClick: ()=>setAddToDbContext({
                                                                                            type: "system",
                                                                                            fileName: result.fileName,
                                                                                            parsedName: (metadata.systemName || result.questionData.system || "New System").trim()
                                                                                        }),
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                                        className: "h-4 w-4"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                        lineNumber: 1994,
                                                                                        columnNumber: 35
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                    lineNumber: 1993,
                                                                                    columnNumber: 33
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0 text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950/45 dark:hover:text-red-300",
                                                                                    title: "Delete selected system from database",
                                                                                    disabled: !metadata.systemId,
                                                                                    onClick: ()=>handleDeleteSystem(result.fileName),
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                                                        className: "h-4 w-4"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                        lineNumber: 1997,
                                                                                        columnNumber: 35
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                    lineNumber: 1996,
                                                                                    columnNumber: 33
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 1961,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                    lineNumber: 1942,
                                                                    columnNumber: 29
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "block text-sm font-medium text-foreground dark:text-gray-100 mb-2",
                                                                            children: [
                                                                                "Topic ",
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "text-red-500 dark:text-red-400",
                                                                                    children: "*"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                    lineNumber: 2005,
                                                                                    columnNumber: 39
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2004,
                                                                            columnNumber: 31
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "mb-1",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                className: "w-full px-2 py-1.5 rounded-lg border border-border dark:border-slate-600/35 bg-background dark:bg-slate-800/55 text-foreground dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-primary/50",
                                                                                placeholder: result.questionData.topic ? "Parsed: ".concat(result.questionData.topic) : "Name (editable)",
                                                                                value: metadata.topicName || result.questionData.topic || "",
                                                                                onChange: (e)=>{
                                                                                    const v = e.target.value || undefined;
                                                                                    setQuestionMetadata((prev)=>{
                                                                                        const cur = prev[result.fileName] || {
                                                                                            productId: "",
                                                                                            systemId: "",
                                                                                            topicId: ""
                                                                                        };
                                                                                        return {
                                                                                            ...prev,
                                                                                            [result.fileName]: {
                                                                                                ...cur,
                                                                                                topicName: v
                                                                                            }
                                                                                        };
                                                                                    });
                                                                                }
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                lineNumber: 2008,
                                                                                columnNumber: 33
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2007,
                                                                            columnNumber: 31
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex gap-1",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                                    value: metadata.topicId,
                                                                                    onChange: (e)=>{
                                                                                        const topicId = e.target.value;
                                                                                        const selectedTopic = questionTopics.find((t)=>t.id === topicId);
                                                                                        var _selectedTopic_name, _ref;
                                                                                        updateQuestionMetadata(result.fileName, {
                                                                                            topicId,
                                                                                            topicName: topicId ? (_ref = (_selectedTopic_name = selectedTopic === null || selectedTopic === void 0 ? void 0 : selectedTopic.name) !== null && _selectedTopic_name !== void 0 ? _selectedTopic_name : metadata.topicName) !== null && _ref !== void 0 ? _ref : "" : undefined
                                                                                        });
                                                                                    },
                                                                                    className: "flex-1 px-3 py-2 rounded-lg border border-border dark:border-slate-600/35 bg-background dark:bg-slate-800/55 text-foreground dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm",
                                                                                    disabled: isCreating || isLoadingTopics || !metadata.systemId,
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                            value: "",
                                                                                            children: "Select Topic..."
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                            lineNumber: 2036,
                                                                                            columnNumber: 35
                                                                                        }, this),
                                                                                        questionTopics.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                                value: t.id,
                                                                                                children: t.name
                                                                                            }, t.id, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                                lineNumber: 2038,
                                                                                                columnNumber: 37
                                                                                            }, this))
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                    lineNumber: 2023,
                                                                                    columnNumber: 33
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0",
                                                                                    disabled: !metadata.systemId,
                                                                                    title: !metadata.systemId ? "Select system first" : "Add topic to database",
                                                                                    onClick: ()=>setAddToDbContext({
                                                                                            type: "topic",
                                                                                            fileName: result.fileName,
                                                                                            parsedName: (metadata.topicName || result.questionData.topic || "New Topic").trim()
                                                                                        }),
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                                        className: "h-4 w-4"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                        lineNumber: 2042,
                                                                                        columnNumber: 35
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                    lineNumber: 2041,
                                                                                    columnNumber: 33
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0 text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950/45 dark:hover:text-red-300",
                                                                                    title: "Delete selected topic from database",
                                                                                    disabled: !metadata.topicId,
                                                                                    onClick: ()=>handleDeleteTopic(result.fileName),
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                                                        className: "h-4 w-4"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                        lineNumber: 2045,
                                                                                        columnNumber: 35
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                    lineNumber: 2044,
                                                                                    columnNumber: 33
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2022,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                    lineNumber: 2003,
                                                                    columnNumber: 29
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "block text-sm font-medium text-foreground dark:text-gray-100 mb-2",
                                                                            children: "Subtopic"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2051,
                                                                            columnNumber: 31
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "mb-1",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                className: "w-full px-2 py-1.5 rounded-lg border border-border dark:border-slate-600/35 bg-background dark:bg-slate-800/55 text-foreground dark:text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-primary/50",
                                                                                placeholder: result.questionData.subtopic ? "Parsed: ".concat(result.questionData.subtopic) : "Name (editable)",
                                                                                value: metadata.subtopicName || result.questionData.subtopic || "",
                                                                                onChange: (e)=>{
                                                                                    const v = e.target.value || undefined;
                                                                                    setQuestionMetadata((prev)=>{
                                                                                        const cur = prev[result.fileName] || {
                                                                                            productId: "",
                                                                                            systemId: "",
                                                                                            topicId: "",
                                                                                            subtopicId: ""
                                                                                        };
                                                                                        return {
                                                                                            ...prev,
                                                                                            [result.fileName]: {
                                                                                                ...cur,
                                                                                                subtopicName: v
                                                                                            }
                                                                                        };
                                                                                    });
                                                                                }
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                lineNumber: 2055,
                                                                                columnNumber: 33
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2054,
                                                                            columnNumber: 31
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex gap-1",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                                    value: metadata.subtopicId,
                                                                                    onChange: (e)=>{
                                                                                        const subtopicId = e.target.value;
                                                                                        const selectedSubtopic = questionSubtopics.find((s)=>s.id === subtopicId);
                                                                                        var _selectedSubtopic_name, _ref;
                                                                                        updateQuestionMetadata(result.fileName, {
                                                                                            subtopicId,
                                                                                            subtopicName: subtopicId ? (_ref = (_selectedSubtopic_name = selectedSubtopic === null || selectedSubtopic === void 0 ? void 0 : selectedSubtopic.name) !== null && _selectedSubtopic_name !== void 0 ? _selectedSubtopic_name : metadata.subtopicName) !== null && _ref !== void 0 ? _ref : "" : undefined
                                                                                        });
                                                                                    },
                                                                                    className: "flex-1 px-3 py-2 rounded-lg border border-border dark:border-slate-600/35 bg-background dark:bg-slate-800/55 text-foreground dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm",
                                                                                    disabled: isCreating || isLoadingSubtopics || !metadata.topicId,
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                            value: "",
                                                                                            children: "Select Subtopic..."
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                            lineNumber: 2083,
                                                                                            columnNumber: 35
                                                                                        }, this),
                                                                                        questionSubtopics.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                                value: s.id,
                                                                                                children: s.name
                                                                                            }, s.id, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                                lineNumber: 2085,
                                                                                                columnNumber: 37
                                                                                            }, this))
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                    lineNumber: 2070,
                                                                                    columnNumber: 33
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0",
                                                                                    disabled: !metadata.topicId,
                                                                                    title: !metadata.topicId ? "Select topic first" : "Add subtopic to database",
                                                                                    onClick: ()=>setAddToDbContext({
                                                                                            type: "subtopic",
                                                                                            fileName: result.fileName,
                                                                                            parsedName: (metadata.subtopicName || result.questionData.subtopic || "New Subtopic").trim()
                                                                                        }),
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                                        className: "h-4 w-4"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                        lineNumber: 2089,
                                                                                        columnNumber: 35
                                                                                    }, this)
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                    lineNumber: 2088,
                                                                                    columnNumber: 33
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2069,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                    lineNumber: 2050,
                                                                    columnNumber: 29
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                            lineNumber: 1790,
                                                            columnNumber: 27
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mt-2 text-xs text-muted-foreground dark:text-slate-400",
                                                            children: "Questions follow Category → Product → System → Topic → MCQ Title mapping (Subtopic optional)."
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                            lineNumber: 2094,
                                                            columnNumber: 27
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "space-y-3 rounded-md border border-border bg-background/50 p-3 dark:border-slate-600/30 dark:bg-slate-800/40",
                                                            children: [
                                                                (result.questionData.category || metadata.categoryName) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-sm",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "font-medium text-foreground dark:text-gray-100",
                                                                            children: "Category:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2101,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        " ",
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-muted-foreground dark:text-slate-200",
                                                                            children: metadata.categoryName || result.questionData.category
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2102,
                                                                            columnNumber: 33
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                    lineNumber: 2100,
                                                                    columnNumber: 31
                                                                }, this),
                                                                (result.questionData.product || metadata.productName) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-sm",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "font-medium text-foreground dark:text-gray-100",
                                                                            children: "Product:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2107,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        " ",
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-muted-foreground dark:text-slate-200",
                                                                            children: metadata.productName || result.questionData.product
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2108,
                                                                            columnNumber: 33
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                    lineNumber: 2106,
                                                                    columnNumber: 31
                                                                }, this),
                                                                (result.questionData.system || metadata.systemName) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-sm",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "font-medium text-foreground dark:text-gray-100",
                                                                            children: "System:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2113,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        " ",
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-muted-foreground dark:text-slate-200",
                                                                            children: metadata.systemName || result.questionData.system
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2114,
                                                                            columnNumber: 33
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                    lineNumber: 2112,
                                                                    columnNumber: 31
                                                                }, this),
                                                                (result.questionData.topic || metadata.topicName) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-sm",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "font-medium text-foreground dark:text-gray-100",
                                                                            children: "Topic:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2119,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        " ",
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-muted-foreground dark:text-slate-200",
                                                                            children: metadata.topicName || result.questionData.topic
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2120,
                                                                            columnNumber: 33
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                    lineNumber: 2118,
                                                                    columnNumber: 31
                                                                }, this),
                                                                (result.questionData.subtopic || metadata.subtopicName) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-sm",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "font-medium text-foreground dark:text-gray-100",
                                                                            children: "Subtopic:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2125,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        " ",
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-muted-foreground dark:text-slate-200",
                                                                            children: metadata.subtopicName || result.questionData.subtopic
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2126,
                                                                            columnNumber: 33
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                    lineNumber: 2124,
                                                                    columnNumber: 31
                                                                }, this),
                                                                (result.questionData.title || metadata.title) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-sm",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "font-medium text-foreground dark:text-gray-100",
                                                                            children: "MCQ Title:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2131,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        " ",
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-muted-foreground dark:text-slate-200",
                                                                            children: metadata.title || result.questionData.title
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2132,
                                                                            columnNumber: 33
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                    lineNumber: 2130,
                                                                    columnNumber: 31
                                                                }, this),
                                                                result.questionData.tags && result.questionData.tags.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-sm",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "font-medium text-foreground dark:text-gray-100",
                                                                            children: "Tags:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2139,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        " ",
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-muted-foreground dark:text-slate-200",
                                                                            children: result.questionData.tags.join(", ")
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2140,
                                                                            columnNumber: 33
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                    lineNumber: 2138,
                                                                    columnNumber: 31
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "text-sm font-medium text-foreground dark:text-gray-100 mb-2",
                                                                            children: "Question Stem:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2148,
                                                                            columnNumber: 31
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "p-3 rounded border border-border bg-muted/50 text-sm text-foreground/80 max-h-32 overflow-y-auto dark:border-slate-600/35 dark:bg-slate-800/45 dark:text-slate-200",
                                                                            children: result.questionData.stem ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "whitespace-pre-wrap",
                                                                                children: result.questionData.stem.length > 200 ? result.questionData.stem.substring(0, 200) + "..." : result.questionData.stem
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                lineNumber: 2151,
                                                                                columnNumber: 35
                                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-muted-foreground dark:text-slate-400",
                                                                                children: "No stem content"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                lineNumber: 2157,
                                                                                columnNumber: 35
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2149,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                    lineNumber: 2147,
                                                                    columnNumber: 29
                                                                }, this),
                                                                result.questionData.options && result.questionData.options.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "text-sm font-medium text-foreground dark:text-gray-100 mb-2",
                                                                            children: "Options:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2165,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "space-y-1",
                                                                            children: result.questionData.options.map((opt, optIdx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                    className: "p-2 rounded text-sm ".concat(opt.correct ? "bg-green-500/10 dark:bg-green-500/20 border border-green-500/30 dark:border-green-500/40" : "bg-muted/50 dark:bg-slate-900/70"),
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                            className: "font-medium dark:text-gray-100",
                                                                                            children: [
                                                                                                opt.label,
                                                                                                ". ",
                                                                                                opt.correct && "✅ "
                                                                                            ]
                                                                                        }, void 0, true, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                            lineNumber: 2176,
                                                                                            columnNumber: 39
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                            className: opt.correct ? "text-green-600 dark:text-green-400" : "text-foreground/80 dark:text-gray-200",
                                                                                            children: opt.text
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                            lineNumber: 2179,
                                                                                            columnNumber: 39
                                                                                        }, this)
                                                                                    ]
                                                                                }, optIdx, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                                    lineNumber: 2168,
                                                                                    columnNumber: 37
                                                                                }, this))
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2166,
                                                                            columnNumber: 33
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                    lineNumber: 2164,
                                                                    columnNumber: 31
                                                                }, this),
                                                                result.questionData.explanation && result.questionData.explanation.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "text-sm font-medium text-foreground dark:text-gray-100 mb-2",
                                                                            children: [
                                                                                "Main Explanation (",
                                                                                result.questionData.explanation.length,
                                                                                " block",
                                                                                result.questionData.explanation.length > 1 ? "s" : "",
                                                                                "):"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2191,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "p-2 rounded bg-muted/30 text-xs text-muted-foreground dark:bg-slate-900/55 dark:text-slate-400",
                                                                            children: "Explanation content parsed successfully"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2195,
                                                                            columnNumber: 33
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                    lineNumber: 2190,
                                                                    columnNumber: 31
                                                                }, this),
                                                                result.questionData.perAnswerExplanations && Object.keys(result.questionData.perAnswerExplanations).length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "text-sm font-medium text-foreground dark:text-gray-100 mb-2",
                                                                            children: "Per-Answer Explanations:"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2205,
                                                                            columnNumber: 35
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "text-xs text-muted-foreground dark:text-slate-200",
                                                                            children: [
                                                                                Object.keys(result.questionData.perAnswerExplanations).length,
                                                                                " explanation",
                                                                                Object.keys(result.questionData.perAnswerExplanations).length > 1 ? "s" : "",
                                                                                " ",
                                                                                "available"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                            lineNumber: 2208,
                                                                            columnNumber: 35
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                                    lineNumber: 2204,
                                                                    columnNumber: 33
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                            lineNumber: 2097,
                                                            columnNumber: 27
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                    lineNumber: 1788,
                                                    columnNumber: 25
                                                }, this)
                                            ]
                                        }, idx, true, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                            lineNumber: 1714,
                                            columnNumber: 21
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 1704,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                            lineNumber: 1682,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                        lineNumber: 1681,
                        columnNumber: 11
                    }, this),
                    isCreating && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-4 rounded-lg bg-blue-500/10 dark:bg-blue-500/20 border border-blue-500/30 dark:border-blue-500/40",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2 text-blue-600 dark:text-blue-400",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                    className: "w-4 h-4 animate-spin"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 2230,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-sm font-medium",
                                    children: "Creating questions..."
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 2231,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                            lineNumber: 2229,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                        lineNumber: 2228,
                        columnNumber: 11
                    }, this),
                    warnings.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-3 rounded-lg bg-yellow-500/10 dark:bg-yellow-500/20 border border-yellow-500/30 dark:border-yellow-500/40",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-start gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                    className: "w-4 h-4 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 2240,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-sm font-medium text-yellow-600 dark:text-yellow-400 mb-1",
                                            children: "Warnings"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                            lineNumber: 2242,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "text-xs text-yellow-700 dark:text-yellow-300 space-y-1 max-h-32 overflow-y-auto",
                                            children: warnings.map((warning, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    children: [
                                                        "• ",
                                                        warning
                                                    ]
                                                }, idx, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                    lineNumber: 2245,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                            lineNumber: 2243,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 2241,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                            lineNumber: 2239,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                        lineNumber: 2238,
                        columnNumber: 11
                    }, this),
                    errors.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-3 rounded-lg bg-destructive/10 dark:bg-destructive/20 border border-destructive/30 dark:border-destructive/40",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-start gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                                    className: "w-4 h-4 text-destructive dark:text-red-400 flex-shrink-0 mt-0.5"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 2257,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-sm font-medium text-destructive dark:text-red-400 mb-1",
                                            children: "Errors"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                            lineNumber: 2259,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "text-xs text-destructive dark:text-red-300 space-y-1",
                                            children: errors.map((error, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    children: [
                                                        "• ",
                                                        error
                                                    ]
                                                }, idx, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                    lineNumber: 2262,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                            lineNumber: 2260,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 2258,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                            lineNumber: 2256,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                        lineNumber: 2255,
                        columnNumber: 11
                    }, this),
                    summary && !isProcessing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-3",
                        children: summary.successful > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$bulk$2d$metadata$2d$validation$2d$panel$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["BulkMetadataValidationPanel"], {
                                    report: metadataValidation
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 2275,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: createQuestions,
                                    disabled: isCreating || !metadataValidation.isComplete,
                                    className: "w-full bg-primary hover:bg-primary/90 sm:flex-1",
                                    children: isCreating ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                className: "w-4 h-4 mr-2 animate-spin"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                lineNumber: 2283,
                                                columnNumber: 23
                                            }, this),
                                            "Creating..."
                                        ]
                                    }, void 0, true) : "Create ".concat(summary.successful, " Question").concat(summary.successful > 1 ? "s" : "")
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 2276,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                        lineNumber: 2272,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                lineNumber: 1545,
                columnNumber: 7
            }, this),
            addToDbContext && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full max-w-md rounded-lg border border-gray-200 bg-white p-6 shadow-xl dark:border-slate-600/40 dark:bg-slate-800 dark:text-slate-100",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "mb-4 text-lg font-semibold text-gray-900 dark:text-slate-100",
                            children: [
                                addToDbContext.type === "category" && "Add Category to database",
                                addToDbContext.type === "product" && "Add Product to database",
                                addToDbContext.type === "system" && "Add System to database",
                                addToDbContext.type === "topic" && "Add Topic to database",
                                addToDbContext.type === "subtopic" && "Add Subtopic to database"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                            lineNumber: 2300,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-3",
                            children: [
                                addToDbContext.type === "system" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "mb-1 block text-xs font-medium text-foreground dark:text-slate-200",
                                            children: "Product"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                            lineNumber: 2310,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            className: "w-full rounded border border-input bg-background p-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                            value: addToDbProductId,
                                            onChange: (e)=>setAddToDbProductId(e.target.value),
                                            children: products.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: p.id,
                                                    children: p.name
                                                }, p.id, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                                    lineNumber: 2316,
                                                    columnNumber: 42
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                            lineNumber: 2311,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 2309,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "mb-1 block text-xs font-medium text-foreground dark:text-slate-200",
                                            children: "Name"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                            lineNumber: 2321,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            className: "w-full rounded border border-input bg-background p-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                            value: addToDbName,
                                            onChange: (e)=>setAddToDbName(e.target.value),
                                            placeholder: addToDbContext.parsedName
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                            lineNumber: 2322,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 2320,
                                    columnNumber: 15
                                }, this),
                                addToDbError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-red-600 dark:text-red-400",
                                    children: addToDbError
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 2330,
                                    columnNumber: 32
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                            lineNumber: 2307,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2 mt-4 justify-end",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "outline",
                                    size: "sm",
                                    onClick: ()=>{
                                        setAddToDbContext(null);
                                        setAddToDbError(null);
                                    },
                                    disabled: addToDbLoading,
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 2333,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    size: "sm",
                                    onClick: handleAddToDbSubmit,
                                    disabled: addToDbLoading,
                                    children: addToDbLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                        className: "h-4 w-4 animate-spin"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                        lineNumber: 2335,
                                        columnNumber: 35
                                    }, this) : "Create"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 2334,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                            lineNumber: 2332,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                    lineNumber: 2299,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                lineNumber: 2298,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialog"], {
                open: !!deleteConfirm,
                onOpenChange: (open)=>{
                    if (!open) setDeleteConfirm(null);
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogContent"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogHeader"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogTitle"], {
                                    children: "Delete from database?"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 2346,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogDescription"], {
                                    children: deleteConfirm && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                        children: [
                                            'Do you want to delete "',
                                            deleteConfirm.name,
                                            '"? This will mark it inactive in the database.'
                                        ]
                                    }, void 0, true)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 2347,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                            lineNumber: 2345,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogFooter"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogCancel"], {
                                    disabled: deleteLoading,
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 2356,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogAction"], {
                                    onClick: (e)=>{
                                        e.preventDefault();
                                        performDelete();
                                    },
                                    disabled: deleteLoading,
                                    className: "bg-red-600 hover:bg-red-700 focus:ring-red-500",
                                    children: deleteLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                        className: "h-4 w-4 animate-spin"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                        lineNumber: 2365,
                                        columnNumber: 32
                                    }, this) : "Delete"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 2357,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                            lineNumber: 2355,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                    lineNumber: 2344,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                lineNumber: 2343,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialog"], {
                open: !!alreadyExistsMessage,
                onOpenChange: (open)=>{
                    if (!open) setAlreadyExistsMessage(null);
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogContent"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogHeader"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogTitle"], {
                                    children: "Already exists"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 2375,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogDescription"], {
                                    children: alreadyExistsMessage
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                    lineNumber: 2376,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                            lineNumber: 2374,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogFooter"], {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogCancel"], {
                                onClick: ()=>setAlreadyExistsMessage(null),
                                children: "OK"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                                lineNumber: 2381,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                            lineNumber: 2380,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                    lineNumber: 2373,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
                lineNumber: 2372,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx",
        lineNumber: 1544,
        columnNumber: 5
    }, this);
}
_s(BulkMarkdownUploader, "HciJGl6gcZ9lU56b/GaiLUv4T/8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useToast"]
    ];
});
_c = BulkMarkdownUploader;
var _c;
__turbopack_context__.k.register(_c, "BulkMarkdownUploader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=043f9_src_app_components_question-generator_bulk-markdown-uploader_tsx_283cb450._.js.map