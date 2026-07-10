(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BulkDocxUploader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/use-toast.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/api-http-error.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/markdown-parser-utils.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$docx$2d$to$2d$markdown$2d$converter$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/docx-to-markdown-converter.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/questions/questions.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/systems/systems.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$topics$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/content/topics.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$subtopics$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/content/subtopics.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$categories$2f$categories$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/categories/categories.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$products$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/products/products.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$auto$2d$match$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/metadata-auto-match.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$metadata$2d$validation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/question-metadata-validation.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$bulk$2d$metadata$2d$validation$2d$panel$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/bulk-metadata-validation-panel.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$parse$2d$metadata$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/parse-metadata-utils.ts [client] (ecmascript)");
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
;
;
function BulkDocxUploader(param) {
    let { onQuestionsCreated, onCancel, defaultTopicId, onQuestionEdit } = param;
    var _questionMetadata_addToDbContext_fileName, _questionMetadata_addToDbContext_fileName1, _questionMetadata_addToDbContext_fileName2, _questionMetadata_addToDbContext_fileName3;
    _s();
    const { toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useToast"])();
    const [isProcessing, setIsProcessing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isCreating, setIsCreating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [uploadMode, setUploadMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("files");
    const [summary, setSummary] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [errors, setErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [warnings, setWarnings] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [questionMetadata, setQuestionMetadata] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [expandedQuestions, setExpandedQuestions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [addToDbContext, setAddToDbContext] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [addToDbLoading, setAddToDbLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [addToDbError, setAddToDbError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [deleteConfirm, setDeleteConfirm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [deleteLoading, setDeleteLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [alreadyExistsMessage, setAlreadyExistsMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const fileInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const directoryInputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const questionsService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["QuestionsService"]();
    // Services for dropdowns
    const systemsService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BulkDocxUploader.useMemo[systemsService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SystemsService"]()
    }["BulkDocxUploader.useMemo[systemsService]"], []);
    const topicsService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BulkDocxUploader.useMemo[topicsService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$topics$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["TopicsService"]()
    }["BulkDocxUploader.useMemo[topicsService]"], []);
    const categoriesService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BulkDocxUploader.useMemo[categoriesService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$categories$2f$categories$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["CategoriesService"]()
    }["BulkDocxUploader.useMemo[categoriesService]"], []);
    const productsService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BulkDocxUploader.useMemo[productsService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$products$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ProductsService"]()
    }["BulkDocxUploader.useMemo[productsService]"], []);
    // State for dropdowns
    const [systems, setSystems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [topics, setTopics] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [subtopics, setSubtopics] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [loadingSystems, setLoadingSystems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [loadingTopics, setLoadingTopics] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [loadingSubtopics, setLoadingSubtopics] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [categories, setCategories] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loadingCategories, setLoadingCategories] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [products, setProducts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loadingProducts, setLoadingProducts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const subtopicsService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BulkDocxUploader.useMemo[subtopicsService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$subtopics$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SubtopicsService"]()
    }["BulkDocxUploader.useMemo[subtopicsService]"], []);
    // Load products on mount (for Add System)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BulkDocxUploader.useEffect": ()=>{
            setLoadingProducts(true);
            productsService.getProducts({
                status: "ACTIVE"
            }).then({
                "BulkDocxUploader.useEffect": (response)=>{
                    var _this;
                    const data = Array.isArray(response) ? response : ((_this = response) === null || _this === void 0 ? void 0 : _this.data) || [];
                    setProducts(data);
                }
            }["BulkDocxUploader.useEffect"]).catch({
                "BulkDocxUploader.useEffect": ()=>setProducts([])
            }["BulkDocxUploader.useEffect"]).finally({
                "BulkDocxUploader.useEffect": ()=>setLoadingProducts(false)
            }["BulkDocxUploader.useEffect"]);
        }
    }["BulkDocxUploader.useEffect"], [
        productsService
    ]);
    // Load categories on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BulkDocxUploader.useEffect": ()=>{
            setLoadingCategories(true);
            categoriesService.getCategories({
                status: "ACTIVE"
            }).then({
                "BulkDocxUploader.useEffect": (response)=>{
                    var _this;
                    const data = Array.isArray(response) ? response : ((_this = response) === null || _this === void 0 ? void 0 : _this.data) || [];
                    setCategories(data);
                }
            }["BulkDocxUploader.useEffect"]).catch({
                "BulkDocxUploader.useEffect": ()=>setCategories([])
            }["BulkDocxUploader.useEffect"]).finally({
                "BulkDocxUploader.useEffect": ()=>setLoadingCategories(false)
            }["BulkDocxUploader.useEffect"]);
        }
    }["BulkDocxUploader.useEffect"], [
        categoriesService
    ]);
    // Load systems on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BulkDocxUploader.useEffect": ()=>{
            setLoadingSystems(true);
            systemsService.getSystems({
                status: "ACTIVE",
                listAll: true
            }).then({
                "BulkDocxUploader.useEffect": (response)=>{
                    var _this;
                    const data = Array.isArray(response) ? response : ((_this = response) === null || _this === void 0 ? void 0 : _this.data) || [];
                    setSystems(data);
                }
            }["BulkDocxUploader.useEffect"]).catch({
                "BulkDocxUploader.useEffect": ()=>setSystems([])
            }["BulkDocxUploader.useEffect"]).finally({
                "BulkDocxUploader.useEffect": ()=>setLoadingSystems(false)
            }["BulkDocxUploader.useEffect"]);
        }
    }["BulkDocxUploader.useEffect"], [
        systemsService
    ]);
    // Reconcile parsed/editable names -> IDs so dropdowns auto-populate
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "BulkDocxUploader.useEffect": ()=>{
            var _summary_results;
            if (!(summary === null || summary === void 0 ? void 0 : (_summary_results = summary.results) === null || _summary_results === void 0 ? void 0 : _summary_results.length)) return;
            let cancelled = false;
            const run = {
                "BulkDocxUploader.useEffect.run": async ()=>{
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
                                "BulkDocxUploader.useEffect.run.m": (item)=>{
                                    var _item_product;
                                    return (item === null || item === void 0 ? void 0 : item.productId) === nextProductId || (item === null || item === void 0 ? void 0 : (_item_product = item.product) === null || _item_product === void 0 ? void 0 : _item_product.id) === nextProductId;
                                }
                            })["BulkDocxUploader.useEffect.run.m"] : undefined);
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
                            setQuestionMetadata({
                                "BulkDocxUploader.useEffect.run": (prev)=>{
                                    var _prev_fileName;
                                    return {
                                        ...prev,
                                        [fileName]: {
                                            ...(_prev_fileName = prev[fileName]) !== null && _prev_fileName !== void 0 ? _prev_fileName : {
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
                                    };
                                }
                            }["BulkDocxUploader.useEffect.run"]);
                            if (nextSystemId && nextSystemId !== (current.systemId || "")) {
                                void loadTopics(nextSystemId);
                            }
                            if (nextTopicId && nextTopicId !== (current.topicId || "")) {
                                void loadSubtopics(nextTopicId);
                            }
                        }
                    }
                }
            }["BulkDocxUploader.useEffect.run"];
            run();
            return ({
                "BulkDocxUploader.useEffect": ()=>{
                    cancelled = true;
                }
            })["BulkDocxUploader.useEffect"];
        }
    }["BulkDocxUploader.useEffect"], [
        summary === null || summary === void 0 ? void 0 : summary.results,
        questionMetadata,
        categories,
        products,
        systems,
        topics,
        subtopics
    ]);
    // Load topics when system changes
    // Load topics when system changes
    const loadTopics = async function(systemId) {
        let skipStateUpdate = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
        if (!systemId) return [];
        if (!skipStateUpdate && loadingTopics[systemId]) return topics[systemId] || [];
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
    const loadSubtopics = async function(topicId) {
        let skipStateUpdate = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false, forceRefresh = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
        var _subtopics_topicId;
        if (!topicId) return [];
        // Only use cache when we have loaded items; empty arrays must be refetchable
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
    const updateQuestionMetadata = function(fileName, updates) {
        let skipClearing = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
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
                if (updates.productName === undefined && (selectedProduct === null || selectedProduct === void 0 ? void 0 : selectedProduct.name)) {
                    updated.productName = selectedProduct.name;
                }
            }
            if (updates.systemId !== undefined && updates.systemId !== current.systemId) {
                var _selectedSystem_product;
                updated.topicId = "";
                updated.subtopicId = "";
                updated.topicName = undefined;
                updated.subtopicName = undefined;
                if (updates.systemId) {
                    loadTopics(updates.systemId);
                }
                const selectedSystem = systems.find((c)=>c.id === updates.systemId);
                if ((selectedSystem === null || selectedSystem === void 0 ? void 0 : selectedSystem.productId) || (selectedSystem === null || selectedSystem === void 0 ? void 0 : (_selectedSystem_product = selectedSystem.product) === null || _selectedSystem_product === void 0 ? void 0 : _selectedSystem_product.id)) {
                    updated.productId = selectedSystem.productId || selectedSystem.product.id;
                }
                if (updates.systemName === undefined && (selectedSystem === null || selectedSystem === void 0 ? void 0 : selectedSystem.name)) {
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
                    if (updates.topicName === undefined && (selectedTopic === null || selectedTopic === void 0 ? void 0 : selectedTopic.name)) {
                        updated.topicName = selectedTopic.name;
                    }
                }
            }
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
    // Process a single DOCX file
    const processDocxFile = async (file)=>{
        const fileName = file.name;
        const warnings = [];
        try {
            var _parsed_options;
            console.log("[BulkDocxUploader] Processing DOCX file: ".concat(fileName));
            // Step 1: Extract HTML (with image placeholders) and images from DOCX
            const { html, images } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$docx$2d$to$2d$markdown$2d$converter$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["extractDocxText"])(file);
            const hierarchyFromHtml = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$parse$2d$metadata$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["extractDocxHierarchyMetadata"])(html);
            console.log("[BulkDocxUploader] Extracted content from ".concat(fileName, ":"), {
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
                        warnings.push("Failed to upload image ".concat(image.name, ": ").concat(uploadError.message));
                        imageMapping[image.name] = "[IMAGE_UPLOAD_FAILED:".concat(image.name, "]");
                    }
                }
            }
            // Step 3: Convert DOCX to Markdown using backend LLM service
            const { markdown } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$docx$2d$to$2d$markdown$2d$converter$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["convertDocxToMarkdown"])(file);
            // Step 4: Replace image placeholders with uploaded URLs
            let processedMarkdown = markdown;
            let replacementCount = 0;
            console.log("[BulkDocxUploader] Step 4: Replacing image placeholders for ".concat(fileName, "..."));
            console.log("[BulkDocxUploader] Image mapping:", Object.keys(imageMapping).length, "images");
            console.log("[BulkDocxUploader] Markdown length:", markdown.length);
            console.log("[BulkDocxUploader] Sample markdown (first 500 chars):", markdown.substring(0, 500));
            // Check if markdown contains any placeholders
            const allPlaceholders = markdown.match(/\[IMAGE_PLACEHOLDER:[^\]]+\]/g);
            console.log("[BulkDocxUploader] Found placeholders in markdown:", allPlaceholders);
            for (const [imageName, url] of Object.entries(imageMapping)){
                const escapedName = imageName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                let found = false;
                // Format 1: ![alt]([IMAGE_PLACEHOLDER:name])
                const format1Pattern = new RegExp("!\\[([^\\]]*)\\]\\(\\[IMAGE_PLACEHOLDER:".concat(escapedName, "\\]\\)"), "g");
                const format1Matches = processedMarkdown.match(format1Pattern);
                if (format1Matches && format1Matches.length > 0) {
                    processedMarkdown = processedMarkdown.replace(format1Pattern, (match, alt)=>{
                        found = true;
                        replacementCount++;
                        return "![".concat(alt || "Image", "](").concat(url, ")");
                    });
                    console.log("[BulkDocxUploader] ✅ Replaced Format 1 for ".concat(imageName));
                }
                // Format 2: [IMAGE_PLACEHOLDER:name] - Standalone placeholder
                const format2Pattern = new RegExp("\\[IMAGE_PLACEHOLDER:".concat(escapedName, "\\]"), "g");
                const format2Matches = processedMarkdown.match(format2Pattern);
                if (format2Matches && format2Matches.length > 0) {
                    processedMarkdown = processedMarkdown.replace(format2Pattern, ()=>{
                        if (!found) replacementCount++;
                        found = true;
                        return url;
                    });
                    console.log("[BulkDocxUploader] ✅ Replaced Format 2 for ".concat(imageName));
                }
                // Format 3: [IMAGE: description] [IMAGE_PLACEHOLDER:name]
                const format3Pattern = new RegExp("\\[IMAGE:[^\\]]+\\]\\s*\\[IMAGE_PLACEHOLDER:".concat(escapedName, "\\]"), "g");
                const format3Matches = processedMarkdown.match(format3Pattern);
                if (format3Matches && format3Matches.length > 0) {
                    processedMarkdown = processedMarkdown.replace(format3Pattern, (match)=>{
                        const descMatch = match.match(/\[IMAGE:\s*([^\]]+)\]/);
                        const description = descMatch ? descMatch[1] : "Image";
                        if (!found) replacementCount++;
                        found = true;
                        return "![".concat(description, "](").concat(url, ")");
                    });
                    console.log("[BulkDocxUploader] ✅ Replaced Format 3 for ".concat(imageName));
                }
                // Format 4: ![alt](name) - LLM might use just the filename
                const format4Pattern = new RegExp("!\\[([^\\]]*)\\]\\(".concat(escapedName, "\\)"), "g");
                const format4Matches = processedMarkdown.match(format4Pattern);
                if (format4Matches && format4Matches.length > 0) {
                    processedMarkdown = processedMarkdown.replace(format4Pattern, (match, alt)=>{
                        if (!found) replacementCount++;
                        found = true;
                        return "![".concat(alt || "Image", "](").concat(url, ")");
                    });
                    console.log("[BulkDocxUploader] ✅ Replaced Format 4 for ".concat(imageName));
                }
                if (!found) {
                    console.warn("[BulkDocxUploader] ⚠️ No placeholder found for image: ".concat(imageName));
                }
            }
            const finalImageUrlCount = (processedMarkdown.match(/https?:\/\/[^\s)]+\.(jpg|jpeg|png|gif|webp|svg)/gi) || []).length;
            console.log("[BulkDocxUploader] After replacement:", {
                replacements: replacementCount,
                imageURLsInMarkdown: finalImageUrlCount,
                expectedImages: images.length
            });
            if (images.length > 0 && replacementCount < images.length) {
                warnings.push("Only ".concat(replacementCount, " of ").concat(images.length, " image placeholders were replaced in Markdown"));
            }
            // Step 5: Parse markdown as produced (no structural rewriting)
            const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["parseMarkdown"])(processedMarkdown);
            const hierarchy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$parse$2d$metadata$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["mergeParsedHierarchy"])({
                category: parsed.category,
                product: parsed.product,
                system: parsed.system,
                topic: parsed.topic,
                subtopic: parsed.subtopic,
                mcqTitle: parsed.title
            }, hierarchyFromHtml);
            console.log("[BulkDocxUploader] Parsed data for ".concat(fileName, ":"), {
                hasStem: !!parsed.stem,
                optionsCount: ((_parsed_options = parsed.options) === null || _parsed_options === void 0 ? void 0 : _parsed_options.length) || 0,
                hasCorrectAnswer: !!parsed.correctAnswer,
                category: hierarchy.category,
                product: hierarchy.product,
                system: hierarchy.system
            });
            // Step 6: Replace image paths in parsed content
            const updatedStem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["replaceImagePaths"])(parsed.stem || "", imageMapping);
            const updatedMainExplanation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["replaceImagePathsInBlocks"])(parsed.mainExplanation || [], imageMapping);
            const updatedPerAnswerExplanations = {};
            for (const [key, blocks] of Object.entries(parsed.perAnswerExplanations || {})){
                updatedPerAnswerExplanations[key] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["replaceImagePathsInBlocks"])(blocks, imageMapping);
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
            console.log("[BulkDocxUploader] Final questionData for ".concat(fileName, ":"), {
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
            console.error("[BulkDocxUploader] Error processing ".concat(fileName, ":"), err);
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
            const existingCategory = categories.find((t)=>{
                var _t_name;
                return String((_t_name = t === null || t === void 0 ? void 0 : t.name) !== null && _t_name !== void 0 ? _t_name : "").trim().toLowerCase() === nameLower;
            });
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
            const existingProduct = products.find((p)=>{
                var _p_name;
                return String((_p_name = p === null || p === void 0 ? void 0 : p.name) !== null && _p_name !== void 0 ? _p_name : "").trim().toLowerCase() === nameLower;
            });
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
            var _questionMetadata_fileName, _products_;
            const productId = ((_questionMetadata_fileName = questionMetadata[fileName]) === null || _questionMetadata_fileName === void 0 ? void 0 : _questionMetadata_fileName.productId) || ((_products_ = products[0]) === null || _products_ === void 0 ? void 0 : _products_.id);
            if (productId) {
                const existingSystem = systems.find((c)=>{
                    var _c_product;
                    var _c_name;
                    return (c.productId === productId || ((_c_product = c.product) === null || _c_product === void 0 ? void 0 : _c_product.id) === productId) && String((_c_name = c === null || c === void 0 ? void 0 : c.name) !== null && _c_name !== void 0 ? _c_name : "").trim().toLowerCase() === nameLower;
                });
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
            var _questionMetadata_fileName1;
            const systemId = (_questionMetadata_fileName1 = questionMetadata[fileName]) === null || _questionMetadata_fileName1 === void 0 ? void 0 : _questionMetadata_fileName1.systemId;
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
            var _questionMetadata_fileName2;
            const topicId = (_questionMetadata_fileName2 = questionMetadata[fileName]) === null || _questionMetadata_fileName2 === void 0 ? void 0 : _questionMetadata_fileName2.topicId;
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
                    const list = await categoriesService.getCategories({
                        status: "ACTIVE"
                    });
                    const data = Array.isArray(list) ? list : ((_this2 = list) === null || _this2 === void 0 ? void 0 : _this2.data) || [];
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
                var _questionMetadata_fileName3, _this3;
                const categoryId = ((_questionMetadata_fileName3 = questionMetadata[fileName]) === null || _questionMetadata_fileName3 === void 0 ? void 0 : _questionMetadata_fileName3.categoryId) || undefined;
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
                var _questionMetadata_fileName4, _products_1, _this5;
                const productId = ((_questionMetadata_fileName4 = questionMetadata[fileName]) === null || _questionMetadata_fileName4 === void 0 ? void 0 : _questionMetadata_fileName4.productId) || ((_products_1 = products[0]) === null || _products_1 === void 0 ? void 0 : _products_1.id);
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
                var _questionMetadata_fileName5, _this7;
                const systemId = (_questionMetadata_fileName5 = questionMetadata[fileName]) === null || _questionMetadata_fileName5 === void 0 ? void 0 : _questionMetadata_fileName5.systemId;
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
                    var _this8;
                    const list = await topicsService.getTopics({
                        systemId,
                        status: "ACTIVE",
                        listAll: true
                    });
                    const data = Array.isArray(list) ? list : ((_this8 = list) === null || _this8 === void 0 ? void 0 : _this8.data) || [];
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
                var _questionMetadata_fileName6, _this9;
                const topicId = (_questionMetadata_fileName6 = questionMetadata[fileName]) === null || _questionMetadata_fileName6 === void 0 ? void 0 : _questionMetadata_fileName6.topicId;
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
                const id = (_res_id4 = res === null || res === void 0 ? void 0 : res.id) !== null && _res_id4 !== void 0 ? _res_id4 : (_this9 = res === null || res === void 0 ? void 0 : res.data) === null || _this9 === void 0 ? void 0 : _this9.id;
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
            var _e_response_data, _e_response, _e_response1, _e_response2;
            const rawMessage = (e === null || e === void 0 ? void 0 : e.message) || (e === null || e === void 0 ? void 0 : (_e_response = e.response) === null || _e_response === void 0 ? void 0 : (_e_response_data = _e_response.data) === null || _e_response_data === void 0 ? void 0 : _e_response_data.message) || String(e === null || e === void 0 ? void 0 : (_e_response1 = e.response) === null || _e_response1 === void 0 ? void 0 : _e_response1.data) || "";
            var _e_response_status;
            const status = (_e_response_status = e === null || e === void 0 ? void 0 : (_e_response2 = e.response) === null || _e_response2 === void 0 ? void 0 : _e_response2.status) !== null && _e_response_status !== void 0 ? _e_response_status : e === null || e === void 0 ? void 0 : e.status;
            const lower = String(rawMessage).toLowerCase();
            const isDuplicate = lower.includes("already exists") || lower.includes("unique constraint") || lower.includes("duplicate") || lower.includes("p2002") || status === 409 || status === 500 && (lower.includes("unique") || lower.includes("duplicate"));
            const label = type === "category" ? "Category" : type === "product" ? "Product" : type === "system" ? "System" : type === "topic" ? "Topic" : "Subtopic";
            if (isDuplicate) {
                if (type === "category") {
                    var _this10;
                    const list = await categoriesService.getCategories({
                        status: "ACTIVE"
                    });
                    const data = Array.isArray(list) ? list : ((_this10 = list) === null || _this10 === void 0 ? void 0 : _this10.data) || [];
                    setCategories(data);
                    const existing = data.find((t)=>String(t === null || t === void 0 ? void 0 : t.name).trim().toLowerCase() === name.toLowerCase());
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
                        setAlreadyExistsMessage("This ".concat(label, " already exists. We've selected it for you."));
                    } else {
                        setAddToDbError("".concat(label, " with this name already exists. Please select it from the dropdown."));
                    }
                } else if (type === "product") {
                    var _this11;
                    const list = await productsService.getProducts({
                        status: "ACTIVE"
                    });
                    const data = Array.isArray(list) ? list : ((_this11 = list) === null || _this11 === void 0 ? void 0 : _this11.data) || [];
                    setProducts(data);
                    const existing = data.find((p)=>String(p === null || p === void 0 ? void 0 : p.name).trim().toLowerCase() === name.toLowerCase());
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
                        setAlreadyExistsMessage("This ".concat(label, " already exists. We've selected it for you."));
                    } else {
                        setAddToDbError("".concat(label, " with this name already exists. Please select it from the dropdown."));
                    }
                } else if (type === "system") {
                    var _this12;
                    const list = await systemsService.getSystems({
                        status: "ACTIVE",
                        listAll: true
                    });
                    const data = Array.isArray(list) ? list : ((_this12 = list) === null || _this12 === void 0 ? void 0 : _this12.data) || [];
                    setSystems(data);
                    const existing = data.find((c)=>String(c === null || c === void 0 ? void 0 : c.name).trim().toLowerCase() === name.toLowerCase());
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
                        setAlreadyExistsMessage("This ".concat(label, " already exists. We've selected it for you."));
                    } else {
                        setAddToDbError("".concat(label, " with this name already exists. Please select it from the dropdown."));
                    }
                } else if (type === "topic") {
                    var _questionMetadata_fileName7;
                    const systemId = (_questionMetadata_fileName7 = questionMetadata[fileName]) === null || _questionMetadata_fileName7 === void 0 ? void 0 : _questionMetadata_fileName7.systemId;
                    if (systemId) {
                        var _this13;
                        const list = await topicsService.getTopics({
                            systemId,
                            status: "ACTIVE",
                            listAll: true
                        });
                        const data = Array.isArray(list) ? list : ((_this13 = list) === null || _this13 === void 0 ? void 0 : _this13.data) || [];
                        setTopics((prev)=>({
                                ...prev,
                                [systemId]: data
                            }));
                        const existing = data.find((t)=>String(t === null || t === void 0 ? void 0 : t.name).trim().toLowerCase() === name.toLowerCase());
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
                            setAlreadyExistsMessage("This ".concat(label, " already exists. We've selected it for you."));
                        } else {
                            setAddToDbError("".concat(label, " with this name already exists. Please select it from the dropdown."));
                        }
                    }
                } else if (type === "subtopic") {
                    var _questionMetadata_fileName8;
                    const topicId = (_questionMetadata_fileName8 = questionMetadata[fileName]) === null || _questionMetadata_fileName8 === void 0 ? void 0 : _questionMetadata_fileName8.topicId;
                    if (topicId) {
                        const list = await loadSubtopics(topicId, true, true);
                        setSubtopics((prev)=>({
                                ...prev,
                                [topicId]: list
                            }));
                        const existing = list.find((s)=>String(s === null || s === void 0 ? void 0 : s.name).trim().toLowerCase() === name.toLowerCase());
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
                            setAlreadyExistsMessage("This ".concat(label, " already exists. We've selected it for you."));
                        } else {
                            setAddToDbError("".concat(label, " with this name already exists. Please select it from the dropdown."));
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
        var _questionMetadata_fileName;
        const id = (_questionMetadata_fileName = questionMetadata[fileName]) === null || _questionMetadata_fileName === void 0 ? void 0 : _questionMetadata_fileName.categoryId;
        if (!id) return;
        const category = categories.find((t)=>t.id === id);
        var _category_name;
        setDeleteConfirm({
            type: "category",
            fileName,
            id,
            name: (_category_name = category === null || category === void 0 ? void 0 : category.name) !== null && _category_name !== void 0 ? _category_name : id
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
        var _questionMetadata_fileName, _questionMetadata_fileName1;
        const id = (_questionMetadata_fileName = questionMetadata[fileName]) === null || _questionMetadata_fileName === void 0 ? void 0 : _questionMetadata_fileName.topicId;
        const systemId = (_questionMetadata_fileName1 = questionMetadata[fileName]) === null || _questionMetadata_fileName1 === void 0 ? void 0 : _questionMetadata_fileName1.systemId;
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
                setQuestionMetadata((prev)=>({
                        ...prev,
                        [fileName]: {
                            ...prev[fileName],
                            categoryId: undefined,
                            categoryName: undefined
                        }
                    }));
            } else if (type === "product") {
                var _this1;
                await productsService.delete(id);
                const list = await productsService.getProducts({
                    status: "ACTIVE"
                });
                const data = Array.isArray(list) ? list : ((_this1 = list) === null || _this1 === void 0 ? void 0 : _this1.data) || [];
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
                var _this2;
                await systemsService.delete(id);
                const list = await systemsService.getSystems({
                    status: "ACTIVE",
                    listAll: true
                });
                const data = Array.isArray(list) ? list : ((_this2 = list) === null || _this2 === void 0 ? void 0 : _this2.data) || [];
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
                var _this3;
                await topicsService.delete(id);
                const list = await topicsService.getTopics({
                    systemId,
                    status: "ACTIVE",
                    listAll: true
                });
                const data = Array.isArray(list) ? list : ((_this3 = list) === null || _this3 === void 0 ? void 0 : _this3.data) || [];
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
                description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getApiErrorMessage"])(e, "Failed to delete"),
                variant: "destructive"
            });
        } finally{
            setDeleteLoading(false);
        }
    };
    // Metadata update logic is handled by updateQuestionMetadata
    const metadataValidation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BulkDocxUploader.useMemo[metadataValidation]": ()=>(summary === null || summary === void 0 ? void 0 : summary.results) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$metadata$2d$validation$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["buildBulkMetadataValidationReport"])(summary.results, questionMetadata) : {
                isComplete: true,
                issues: []
            }
    }["BulkDocxUploader.useMemo[metadataValidation]"], [
        summary === null || summary === void 0 ? void 0 : summary.results,
        questionMetadata
    ]);
    const metadataIssuesByFile = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BulkDocxUploader.useMemo[metadataIssuesByFile]": ()=>{
            const map = new Map();
            metadataValidation.issues.forEach({
                "BulkDocxUploader.useMemo[metadataIssuesByFile]": (issue)=>map.set(issue.fileName, issue)
            }["BulkDocxUploader.useMemo[metadataIssuesByFile]"]);
            return map;
        }
    }["BulkDocxUploader.useMemo[metadataIssuesByFile]"], [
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
                    var _systems_find, _products_find, _convertedBack_metadata;
                    const questionData = result.questionData;
                    const metadata = questionMetadata[result.fileName];
                    if (!(metadata === null || metadata === void 0 ? void 0 : metadata.topicId) || !metadata.topicId.trim()) {
                        continue; // Skip if no topic ID
                    }
                    const questionSubtopicId = metadata.subtopicId;
                    const questionTopicId = metadata.topicId;
                    const questionSystemId = metadata.systemId;
                    const questionCategoryId = metadata.categoryId;
                    var _metadata_systemName, _ref, _ref1;
                    const systemToUse = (_ref1 = (_ref = (_metadata_systemName = metadata.systemName) !== null && _metadata_systemName !== void 0 ? _metadata_systemName : (_systems_find = systems.find((c)=>c.id === questionSystemId)) === null || _systems_find === void 0 ? void 0 : _systems_find.name) !== null && _ref !== void 0 ? _ref : questionData.system) !== null && _ref1 !== void 0 ? _ref1 : "";
                    var _metadata_productName, _ref2, _ref3;
                    const productToUse = (_ref3 = (_ref2 = (_metadata_productName = metadata.productName) !== null && _metadata_productName !== void 0 ? _metadata_productName : (_products_find = products.find((p)=>p.id === metadata.productId)) === null || _products_find === void 0 ? void 0 : _products_find.name) !== null && _ref2 !== void 0 ? _ref2 : questionData.product) !== null && _ref3 !== void 0 ? _ref3 : "";
                    var _metadata_title, _ref4;
                    const titleToUse = (_ref4 = (_metadata_title = metadata.title) !== null && _metadata_title !== void 0 ? _metadata_title : questionData.title) !== null && _ref4 !== void 0 ? _ref4 : "";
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
                    const newFormatData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$migration$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["convertOldQuestionToNew"])(oldFormatData);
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
                    let questionText = questionData.stem || "";
                    if (!questionText && Array.isArray(convertedBack.questionStemBlocks) && convertedBack.questionStemBlocks.length > 0) {
                        var _firstTextBlock_data, _firstTextBlock_data1;
                        const firstTextBlock = convertedBack.questionStemBlocks.find((block)=>block.type === "TEXT" || block.type === "text");
                        if (firstTextBlock === null || firstTextBlock === void 0 ? void 0 : (_firstTextBlock_data = firstTextBlock.data) === null || _firstTextBlock_data === void 0 ? void 0 : _firstTextBlock_data.markdown) {
                            questionText = firstTextBlock.data.markdown;
                        } else if (firstTextBlock === null || firstTextBlock === void 0 ? void 0 : (_firstTextBlock_data1 = firstTextBlock.data) === null || _firstTextBlock_data1 === void 0 ? void 0 : _firstTextBlock_data1.html) {
                            questionText = firstTextBlock.data.html.replace(/<[^>]*>/g, "").trim();
                        }
                    }
                    if (!questionText.trim()) {
                        questionText = "Question from DOCX";
                        console.warn("[BulkDocxUploader] No question text found for ".concat(result.fileName, ", using default"));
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
                    // Tags (including questionId marker)
                    const tagsArray = [];
                    if (convertedBack.tags && Array.isArray(convertedBack.tags)) {
                        for (const tag of convertedBack.tags){
                            if (tag && String(tag).trim() && !String(tag).startsWith("__questionId:")) {
                                tagsArray.push(String(tag).trim());
                            }
                        }
                    }
                    const parsedQuestionId = ((_convertedBack_metadata = convertedBack.metadata) === null || _convertedBack_metadata === void 0 ? void 0 : _convertedBack_metadata.questionId) || questionData.questionId;
                    if (parsedQuestionId && String(parsedQuestionId).trim()) {
                        tagsArray.push("__questionId:".concat(String(parsedQuestionId).trim()));
                    }
                    if (titleToUse && String(titleToUse).trim()) {
                        tagsArray.push("__mcqTitle:".concat(String(titleToUse).trim()));
                    }
                    if (productToUse && String(productToUse).trim()) {
                        tagsArray.push("__product:".concat(String(productToUse).trim()));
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
                            console.error("[BulkDocxUploader] Failed to create choice ".concat(choice.label, ":"), choiceError);
                        }
                    }
                    createdQuestionIds.push(questionId);
                    updatedResults.push({
                        ...result,
                        questionId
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
                                        children: "DOCX Upload (AI Conversion)"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                        lineNumber: 1367,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                            onCancel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-shrink-0",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                variant: uploadMode === "files" ? "default" : "outline",
                                onClick: ()=>setUploadMode("files"),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                variant: uploadMode === "directory" ? "default" : "outline",
                                onClick: ()=>setUploadMode("directory"),
                                disabled: true,
                                title: "Directory upload not fully supported in browsers",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$folder$2d$open$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FolderOpen$3e$__["FolderOpen"], {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                onClick: ()=>{
                                    var _fileInputRef_current;
                                    return (_fileInputRef_current = fileInputRef.current) === null || _fileInputRef_current === void 0 ? void 0 : _fileInputRef_current.click();
                                },
                                disabled: isProcessing,
                                className: "w-full",
                                children: isProcessing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                            className: "mr-2 h-4 w-4 animate-spin"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                            lineNumber: 1428,
                                            columnNumber: 17
                                        }, this),
                                        "Processing..."
                                    ]
                                }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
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
                    isProcessing && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "rounded-lg border border-blue-500/30 bg-blue-500/10 p-4 dark:border-blue-400/20 dark:bg-blue-500/10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                    className: "h-5 w-5 animate-spin text-blue-600 dark:text-blue-400"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                    lineNumber: 1444,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                    errors.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-4 bg-destructive/10 border border-destructive/30 rounded-lg",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "font-semibold text-destructive mb-2",
                                children: "Errors:"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                lineNumber: 1453,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "list-disc list-inside space-y-1 text-sm text-destructive",
                                children: errors.map((error, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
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
                    warnings.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "font-semibold text-yellow-600 mb-2",
                                children: "Warnings:"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                lineNumber: 1465,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "list-disc list-inside space-y-1 text-sm text-yellow-600",
                                children: warnings.map((warning, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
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
                    summary && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-0 max-w-full space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid min-w-0 max-w-full grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                                        className: "min-w-0 border p-4 dark:border-slate-600/40 dark:bg-slate-800/45 dark:text-slate-50",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-2xl font-bold tabular-nums",
                                                children: summary.total
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                lineNumber: 1479,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                                        className: "min-w-0 border border-green-500/30 bg-green-500/10 p-4 dark:border-emerald-500/35 dark:bg-emerald-500/[0.12]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-2xl font-bold text-green-600 tabular-nums dark:text-emerald-300",
                                                children: summary.successful
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                lineNumber: 1483,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                                        className: "min-w-0 border border-red-500/30 bg-red-500/10 p-4 dark:border-red-500/35 dark:bg-red-500/[0.12]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-2xl font-bold text-red-600 tabular-nums dark:text-red-300",
                                                children: summary.failed
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                lineNumber: 1487,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                                        className: "min-w-0 border border-yellow-500/30 bg-yellow-500/10 p-4 dark:border-amber-500/35 dark:bg-amber-500/[0.12]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-2xl font-bold text-yellow-600 tabular-nums dark:text-amber-300",
                                                children: summary.skipped
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                lineNumber: 1491,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "min-w-0 space-y-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "font-semibold text-foreground dark:text-slate-100",
                                        children: "Processed Files:"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                        lineNumber: 1498,
                                        columnNumber: 15
                                    }, this),
                                    summary.results.map((result)=>{
                                        var _find, _questionMetadata_result_fileName, _questionMetadata_result_fileName1, _questionMetadata_result_fileName2, _questionMetadata_result_fileName3, _questionMetadata_result_fileName4, _questionMetadata_result_fileName5, _topics_questionMetadata_result_fileName_systemId, _questionMetadata_result_fileName6, _questionMetadata_result_fileName7, _questionMetadata_result_fileName8, _questionMetadata_result_fileName9, _questionMetadata_result_fileName10, _questionMetadata_result_fileName11, _subtopics_questionMetadata_result_fileName_topicId, _questionMetadata_result_fileName12, _questionMetadata_result_fileName13, _result_questionData_stem, _result_questionData_options;
                                        const fileMeta = questionMetadata[result.fileName];
                                        var _fileMeta_systemId, _topics_, _fileMeta_topicName, _ref;
                                        const topicDisplay = (fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.topicId) ? (_ref = (_fileMeta_topicName = fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.topicName) !== null && _fileMeta_topicName !== void 0 ? _fileMeta_topicName : (_find = ((_topics_ = topics[(_fileMeta_systemId = fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.systemId) !== null && _fileMeta_systemId !== void 0 ? _fileMeta_systemId : ""]) !== null && _topics_ !== void 0 ? _topics_ : []).find((t)=>t.id === (fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.topicId))) === null || _find === void 0 ? void 0 : _find.name) !== null && _ref !== void 0 ? _ref : "" : "";
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                                            className: "min-w-0 border p-4 dark:border-slate-500/45 dark:bg-slate-800/25",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-wrap items-start justify-between gap-2 md:gap-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-start gap-2 md:gap-3 min-w-0 flex-1",
                                                            children: [
                                                                result.status === "success" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                                    className: "h-5 w-5 text-green-600"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                    lineNumber: 1510,
                                                                    columnNumber: 25
                                                                }, this) : result.status === "error" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                                                                    className: "h-5 w-5 text-red-600"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                    lineNumber: 1512,
                                                                    columnNumber: 25
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                                                    className: "h-5 w-5 text-yellow-600"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                    lineNumber: 1514,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "min-w-0",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "font-medium break-words",
                                                                            children: result.fileName
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1517,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        result.questionData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                                                                        result.status === "success" && metadataIssuesByFile.get(result.fileName) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center gap-2 flex-shrink-0",
                                                            children: [
                                                                result.questionData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                    variant: "ghost",
                                                                    size: "sm",
                                                                    onClick: ()=>toggleQuestion(result.fileName),
                                                                    children: expandedQuestions.has(result.fileName) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronUp$3e$__["ChevronUp"], {
                                                                        className: "h-4 w-4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                        lineNumber: 1541,
                                                                        columnNumber: 29
                                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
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
                                                                result.questionId && onQuestionEdit && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                    variant: "ghost",
                                                                    size: "sm",
                                                                    onClick: ()=>onQuestionEdit(result.questionId),
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$square$2d$pen$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Edit$3e$__["Edit"], {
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
                                                result.error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-2 text-sm text-red-600",
                                                    children: result.error
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                    lineNumber: 1560,
                                                    columnNumber: 21
                                                }, this),
                                                expandedQuestions.has(result.fileName) && result.questionData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-4 space-y-4 rounded-lg border border-border bg-muted/50 p-4 dark:border-slate-600/30 dark:bg-slate-800/30",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "order-[-1]",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "mb-1 block text-xs font-medium text-foreground dark:text-slate-200",
                                                                            children: "Product"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1569,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        result.questionData.product && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "mb-1",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                className: "w-full rounded border border-input bg-background p-1.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                                                                placeholder: result.questionData.product ? "Parsed: ".concat(result.questionData.product) : "Name (editable)",
                                                                                value: (fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.productName) || result.questionData.product || "",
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
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex flex-wrap gap-1",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                                    className: "flex-1 rounded border border-input bg-background p-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                                                                    value: (fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.productId) || "",
                                                                                    onChange: (e)=>{
                                                                                        const productId = e.target.value || "";
                                                                                        const selected = products.find((p)=>p.id === productId);
                                                                                        var _selected_name;
                                                                                        updateQuestionMetadata(result.fileName, {
                                                                                            productId,
                                                                                            categoryId: productId ? (selected === null || selected === void 0 ? void 0 : selected.categoryId) || (fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.categoryId) || "" : (fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.categoryId) || "",
                                                                                            productName: (_selected_name = selected === null || selected === void 0 ? void 0 : selected.name) !== null && _selected_name !== void 0 ? _selected_name : productId ? fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.productName : undefined
                                                                                        });
                                                                                    },
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                            value: "",
                                                                                            children: "Select Product"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                            lineNumber: 1600,
                                                                                            columnNumber: 31
                                                                                        }, this),
                                                                                        products.filter((p)=>{
                                                                                            const selectedCategoryId = fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.categoryId;
                                                                                            if (!selectedCategoryId) return true;
                                                                                            return p.categoryId === selectedCategoryId;
                                                                                        }).map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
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
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0",
                                                                                    onClick: ()=>setAddToDbContext({
                                                                                            type: "product",
                                                                                            fileName: result.fileName,
                                                                                            parsedName: ((fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.productName) || result.questionData.product || "New Product").trim()
                                                                                        }),
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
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
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0 text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950/45 dark:hover:text-red-300",
                                                                                    title: "Delete selected product from database",
                                                                                    disabled: !(fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.productId),
                                                                                    onClick: ()=>handleDeleteProduct(result.fileName),
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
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
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "order-[-2]",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "mb-1 block text-xs font-medium text-foreground dark:text-slate-200",
                                                                            children: "Category"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1636,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        result.questionData.category && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "mb-1",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                className: "w-full rounded border border-input bg-background p-1.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                                                                placeholder: result.questionData.category ? "Parsed: ".concat(result.questionData.category) : "Name (editable)",
                                                                                value: (fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.categoryName) || "",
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
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex flex-wrap gap-1",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                                    className: "flex-1 rounded border border-input bg-background p-1.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                                                                    value: (fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.categoryId) || "",
                                                                                    onChange: (e)=>{
                                                                                        const categoryId = e.target.value || "";
                                                                                        const selectedCat = categoryId ? categories.find((t)=>t.id === categoryId) : null;
                                                                                        var _selectedCat_name;
                                                                                        updateQuestionMetadata(result.fileName, {
                                                                                            categoryId,
                                                                                            categoryName: (_selectedCat_name = selectedCat === null || selectedCat === void 0 ? void 0 : selectedCat.name) !== null && _selectedCat_name !== void 0 ? _selectedCat_name : categoryId ? fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.categoryName : undefined
                                                                                        });
                                                                                    },
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                            value: "",
                                                                                            children: "Select Category"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                            lineNumber: 1664,
                                                                                            columnNumber: 31
                                                                                        }, this),
                                                                                        categories.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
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
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0",
                                                                                    onClick: ()=>setAddToDbContext({
                                                                                            type: "category",
                                                                                            fileName: result.fileName,
                                                                                            parsedName: ((fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.categoryName) || result.questionData.category || "New Category").trim()
                                                                                        }),
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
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
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0 text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950/45 dark:hover:text-red-300",
                                                                                    title: "Delete selected category from database",
                                                                                    disabled: !(fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.categoryId),
                                                                                    onClick: ()=>handleDeleteCategory(result.fileName),
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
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
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "mb-1 block text-xs font-medium text-foreground dark:text-slate-200",
                                                                            children: "System"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1698,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        result.questionData.system && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "mb-1",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                className: "w-full rounded border border-input bg-background p-1.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                                                                placeholder: result.questionData.system ? "Parsed: ".concat(result.questionData.system) : "Name (editable)",
                                                                                value: ((_questionMetadata_result_fileName = questionMetadata[result.fileName]) === null || _questionMetadata_result_fileName === void 0 ? void 0 : _questionMetadata_result_fileName.systemName) || result.questionData.system || "",
                                                                                onChange: (e)=>setQuestionMetadata((prev)=>{
                                                                                        var _prev_result_fileName;
                                                                                        return {
                                                                                            ...prev,
                                                                                            [result.fileName]: {
                                                                                                ...(_prev_result_fileName = prev[result.fileName]) !== null && _prev_result_fileName !== void 0 ? _prev_result_fileName : {
                                                                                                    productId: "",
                                                                                                    systemId: "",
                                                                                                    topicId: "",
                                                                                                    subtopicId: ""
                                                                                                },
                                                                                                systemName: e.target.value || undefined
                                                                                            }
                                                                                        };
                                                                                    })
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
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex flex-wrap gap-1",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                                    className: "w-full max-w-md rounded border border-input bg-background p-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                                                                    value: ((_questionMetadata_result_fileName1 = questionMetadata[result.fileName]) === null || _questionMetadata_result_fileName1 === void 0 ? void 0 : _questionMetadata_result_fileName1.systemId) || "",
                                                                                    onChange: (e)=>{
                                                                                        const systemId = e.target.value;
                                                                                        updateQuestionMetadata(result.fileName, {
                                                                                            systemId
                                                                                        });
                                                                                    },
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                            value: "",
                                                                                            children: "Select System"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                            lineNumber: 1725,
                                                                                            columnNumber: 31
                                                                                        }, this),
                                                                                        systems.filter((c)=>{
                                                                                            var _questionMetadata_result_fileName, _questionMetadata_result_fileName1, _c_product;
                                                                                            const selectedCategoryId = (_questionMetadata_result_fileName = questionMetadata[result.fileName]) === null || _questionMetadata_result_fileName === void 0 ? void 0 : _questionMetadata_result_fileName.categoryId;
                                                                                            const selectedProductId = (_questionMetadata_result_fileName1 = questionMetadata[result.fileName]) === null || _questionMetadata_result_fileName1 === void 0 ? void 0 : _questionMetadata_result_fileName1.productId;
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
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0",
                                                                                    onClick: ()=>{
                                                                                        var _questionMetadata_result_fileName;
                                                                                        return setAddToDbContext({
                                                                                            type: "system",
                                                                                            fileName: result.fileName,
                                                                                            parsedName: (((_questionMetadata_result_fileName = questionMetadata[result.fileName]) === null || _questionMetadata_result_fileName === void 0 ? void 0 : _questionMetadata_result_fileName.systemName) || result.questionData.system || "New System").trim()
                                                                                        });
                                                                                    },
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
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
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "mb-1 block text-xs font-medium text-foreground dark:text-slate-200",
                                                                            children: "Topic"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1756,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        result.questionData.topic && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "mb-1",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                className: "w-full rounded border border-input bg-background p-1.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                                                                placeholder: result.questionData.topic ? "Parsed: ".concat(result.questionData.topic) : "Name (editable)",
                                                                                value: ((_questionMetadata_result_fileName2 = questionMetadata[result.fileName]) === null || _questionMetadata_result_fileName2 === void 0 ? void 0 : _questionMetadata_result_fileName2.topicName) || result.questionData.topic || "",
                                                                                onChange: (e)=>setQuestionMetadata((prev)=>{
                                                                                        var _prev_result_fileName;
                                                                                        return {
                                                                                            ...prev,
                                                                                            [result.fileName]: {
                                                                                                ...(_prev_result_fileName = prev[result.fileName]) !== null && _prev_result_fileName !== void 0 ? _prev_result_fileName : {
                                                                                                    productId: "",
                                                                                                    systemId: "",
                                                                                                    topicId: "",
                                                                                                    subtopicId: ""
                                                                                                },
                                                                                                topicName: e.target.value || undefined
                                                                                            }
                                                                                        };
                                                                                    })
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
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex flex-wrap gap-1",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                                    className: "w-full max-w-md rounded border border-input bg-background p-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                                                                    value: ((_questionMetadata_result_fileName3 = questionMetadata[result.fileName]) === null || _questionMetadata_result_fileName3 === void 0 ? void 0 : _questionMetadata_result_fileName3.topicId) || "",
                                                                                    onChange: (e)=>{
                                                                                        const topicId = e.target.value;
                                                                                        updateQuestionMetadata(result.fileName, {
                                                                                            topicId
                                                                                        });
                                                                                    },
                                                                                    disabled: !((_questionMetadata_result_fileName4 = questionMetadata[result.fileName]) === null || _questionMetadata_result_fileName4 === void 0 ? void 0 : _questionMetadata_result_fileName4.systemId),
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                            value: "",
                                                                                            children: "Select Topic"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                            lineNumber: 1784,
                                                                                            columnNumber: 31
                                                                                        }, this),
                                                                                        ((_questionMetadata_result_fileName5 = questionMetadata[result.fileName]) === null || _questionMetadata_result_fileName5 === void 0 ? void 0 : _questionMetadata_result_fileName5.systemId) && ((_topics_questionMetadata_result_fileName_systemId = topics[questionMetadata[result.fileName].systemId]) === null || _topics_questionMetadata_result_fileName_systemId === void 0 ? void 0 : _topics_questionMetadata_result_fileName_systemId.map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                                value: t.id,
                                                                                                children: t.name
                                                                                            }, t.id, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                                lineNumber: 1787,
                                                                                                columnNumber: 35
                                                                                            }, this)))
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1775,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0",
                                                                                    disabled: !((_questionMetadata_result_fileName6 = questionMetadata[result.fileName]) === null || _questionMetadata_result_fileName6 === void 0 ? void 0 : _questionMetadata_result_fileName6.systemId),
                                                                                    title: !((_questionMetadata_result_fileName7 = questionMetadata[result.fileName]) === null || _questionMetadata_result_fileName7 === void 0 ? void 0 : _questionMetadata_result_fileName7.systemId) ? "Select system first" : "Add topic to database",
                                                                                    onClick: ()=>{
                                                                                        var _questionMetadata_result_fileName;
                                                                                        return setAddToDbContext({
                                                                                            type: "topic",
                                                                                            fileName: result.fileName,
                                                                                            parsedName: (((_questionMetadata_result_fileName = questionMetadata[result.fileName]) === null || _questionMetadata_result_fileName === void 0 ? void 0 : _questionMetadata_result_fileName.topicName) || result.questionData.topic || "New Topic").trim()
                                                                                        });
                                                                                    },
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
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
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "mb-1 block text-xs font-medium text-foreground dark:text-slate-200",
                                                                            children: "Subtopic (optional)"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1806,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        result.questionData.subtopic && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "mb-1",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                className: "w-full rounded border border-input bg-background p-1.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                                                                placeholder: result.questionData.subtopic ? "Parsed: ".concat(result.questionData.subtopic) : "Name (editable)",
                                                                                value: ((_questionMetadata_result_fileName8 = questionMetadata[result.fileName]) === null || _questionMetadata_result_fileName8 === void 0 ? void 0 : _questionMetadata_result_fileName8.subtopicName) || result.questionData.subtopic || "",
                                                                                onChange: (e)=>setQuestionMetadata((prev)=>{
                                                                                        var _prev_result_fileName;
                                                                                        return {
                                                                                            ...prev,
                                                                                            [result.fileName]: {
                                                                                                ...(_prev_result_fileName = prev[result.fileName]) !== null && _prev_result_fileName !== void 0 ? _prev_result_fileName : {
                                                                                                    productId: "",
                                                                                                    systemId: "",
                                                                                                    topicId: "",
                                                                                                    subtopicId: ""
                                                                                                },
                                                                                                subtopicName: e.target.value || undefined
                                                                                            }
                                                                                        };
                                                                                    })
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
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "flex flex-wrap gap-1",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                                    className: "w-full max-w-md rounded border border-input bg-background p-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                                                                    value: ((_questionMetadata_result_fileName9 = questionMetadata[result.fileName]) === null || _questionMetadata_result_fileName9 === void 0 ? void 0 : _questionMetadata_result_fileName9.subtopicId) || "",
                                                                                    onChange: (e)=>{
                                                                                        const subtopicId = e.target.value;
                                                                                        updateQuestionMetadata(result.fileName, {
                                                                                            subtopicId
                                                                                        });
                                                                                    },
                                                                                    disabled: !((_questionMetadata_result_fileName10 = questionMetadata[result.fileName]) === null || _questionMetadata_result_fileName10 === void 0 ? void 0 : _questionMetadata_result_fileName10.topicId),
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                            value: "",
                                                                                            children: "Select Subtopic"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                            lineNumber: 1834,
                                                                                            columnNumber: 31
                                                                                        }, this),
                                                                                        ((_questionMetadata_result_fileName11 = questionMetadata[result.fileName]) === null || _questionMetadata_result_fileName11 === void 0 ? void 0 : _questionMetadata_result_fileName11.topicId) && ((_subtopics_questionMetadata_result_fileName_topicId = subtopics[questionMetadata[result.fileName].topicId]) === null || _subtopics_questionMetadata_result_fileName_topicId === void 0 ? void 0 : _subtopics_questionMetadata_result_fileName_topicId.map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                                value: s.id,
                                                                                                children: s.name
                                                                                            }, s.id, false, {
                                                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                                lineNumber: 1837,
                                                                                                columnNumber: 35
                                                                                            }, this)))
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1825,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                                                    type: "button",
                                                                                    variant: "outline",
                                                                                    size: "sm",
                                                                                    className: "shrink-0",
                                                                                    disabled: !((_questionMetadata_result_fileName12 = questionMetadata[result.fileName]) === null || _questionMetadata_result_fileName12 === void 0 ? void 0 : _questionMetadata_result_fileName12.topicId),
                                                                                    title: !((_questionMetadata_result_fileName13 = questionMetadata[result.fileName]) === null || _questionMetadata_result_fileName13 === void 0 ? void 0 : _questionMetadata_result_fileName13.topicId) ? "Select topic first" : "Add subtopic to database",
                                                                                    onClick: ()=>{
                                                                                        var _questionMetadata_result_fileName;
                                                                                        return setAddToDbContext({
                                                                                            type: "subtopic",
                                                                                            fileName: result.fileName,
                                                                                            parsedName: (((_questionMetadata_result_fileName = questionMetadata[result.fileName]) === null || _questionMetadata_result_fileName === void 0 ? void 0 : _questionMetadata_result_fileName.subtopicName) || result.questionData.subtopic || "New Subtopic").trim()
                                                                                        });
                                                                                    },
                                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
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
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                            className: "mb-1 block text-xs font-medium text-foreground dark:text-slate-200",
                                                                            children: "MCQ Title"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1856,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        result.questionData.title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "mb-1",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                className: "w-full rounded border border-input bg-background p-1.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                                                                placeholder: result.questionData.title ? "Parsed: ".concat(result.questionData.title) : "Name (editable)",
                                                                                value: (fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.title) || result.questionData.title || "",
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
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs text-muted-foreground dark:text-slate-400",
                                                            children: "Questions follow Category → Product → System → Topic → MCQ Title mapping (Subtopic optional). Questions are saved under General Principles when no system is set."
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                            lineNumber: 1873,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "mt-4 rounded-md border border-border bg-background/60 p-3 dark:border-slate-500/35 dark:bg-slate-800/45 dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)]",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "mb-2 text-sm font-semibold text-foreground dark:text-slate-100",
                                                                    children: "Question Preview:"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                    lineNumber: 1877,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "space-y-1 text-xs text-slate-700 dark:text-slate-300",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                    children: "Category:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1880,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                " ",
                                                                                (fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.categoryName) || result.questionData.category || "N/A"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1879,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                    children: "Product:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1883,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                " ",
                                                                                (fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.productName) || result.questionData.product || "N/A"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1882,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                    children: "System:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1886,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                " ",
                                                                                (fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.systemName) || result.questionData.system || "N/A"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1885,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                    children: "Topic:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1889,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                " ",
                                                                                (fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.topicName) || result.questionData.topic || "N/A"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1888,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                    children: "Subtopic:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1892,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                " ",
                                                                                (fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.subtopicName) || result.questionData.subtopic || "N/A"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1891,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                    children: "MCQ Title:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1895,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                " ",
                                                                                (fileMeta === null || fileMeta === void 0 ? void 0 : fileMeta.title) || result.questionData.title || "N/A"
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1894,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                    children: "Stem:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1898,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                " ",
                                                                                ((_result_questionData_stem = result.questionData.stem) === null || _result_questionData_stem === void 0 ? void 0 : _result_questionData_stem.substring(0, 100)) || "N/A",
                                                                                result.questionData.stem && result.questionData.stem.length > 100 && "..."
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                            lineNumber: 1897,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                                                    children: "Options:"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                                                    lineNumber: 1903,
                                                                                    columnNumber: 29
                                                                                }, this),
                                                                                " ",
                                                                                ((_result_questionData_options = result.questionData.options) === null || _result_questionData_options === void 0 ? void 0 : _result_questionData_options.length) || 0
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
                            summary.successful > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$bulk$2d$metadata$2d$validation$2d$panel$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["BulkMetadataValidationPanel"], {
                                        report: metadataValidation
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                        lineNumber: 1917,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                        onClick: handleCreateQuestions,
                                        disabled: isCreating || !metadataValidation.isComplete,
                                        className: "w-full",
                                        size: "lg",
                                        children: isCreating ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                    className: "mr-2 h-4 w-4 animate-spin"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                    lineNumber: 1926,
                                                    columnNumber: 23
                                                }, this),
                                                "Creating Questions..."
                                            ]
                                        }, void 0, true) : "Create ".concat(summary.successful, " Question(s)")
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
            addToDbContext && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full max-w-md rounded-lg border border-gray-200 bg-white p-6 shadow-xl dark:border-slate-600/40 dark:bg-slate-800 dark:text-slate-100",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                            className: "mb-4 text-lg font-semibold text-gray-900 dark:text-slate-100",
                            children: [
                                "Add ",
                                (addToDbContext === null || addToDbContext === void 0 ? void 0 : addToDbContext.type) === "category" ? "Category" : (addToDbContext === null || addToDbContext === void 0 ? void 0 : addToDbContext.type) === "product" ? "Product" : (addToDbContext === null || addToDbContext === void 0 ? void 0 : addToDbContext.type) === "system" ? "System" : (addToDbContext === null || addToDbContext === void 0 ? void 0 : addToDbContext.type) === "topic" ? "Topic" : "Subtopic",
                                " to Database"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                            lineNumber: 1943,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "mb-1 block text-xs font-medium text-foreground dark:text-slate-200",
                                            children: "Name"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                            lineNumber: 1948,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "text",
                                            className: "w-full rounded border border-input bg-background p-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                            value: (addToDbContext === null || addToDbContext === void 0 ? void 0 : addToDbContext.parsedName) || "",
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
                                (addToDbContext === null || addToDbContext === void 0 ? void 0 : addToDbContext.type) === "system" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "mb-1 block text-xs font-medium text-foreground dark:text-slate-200",
                                            children: "Product"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                            lineNumber: 1959,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            className: "w-full rounded border border-input bg-background p-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                            value: ((_questionMetadata_addToDbContext_fileName = questionMetadata[addToDbContext.fileName]) === null || _questionMetadata_addToDbContext_fileName === void 0 ? void 0 : _questionMetadata_addToDbContext_fileName.productId) || "",
                                            onChange: (e)=>updateQuestionMetadata(addToDbContext.fileName, {
                                                    productId: e.target.value
                                                }, true),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "",
                                                    children: "Select Product"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                    lineNumber: 1965,
                                                    columnNumber: 21
                                                }, this),
                                                products.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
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
                                (addToDbContext === null || addToDbContext === void 0 ? void 0 : addToDbContext.type) === "topic" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "mb-1 block text-xs font-medium text-foreground dark:text-slate-200",
                                            children: "System"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                            lineNumber: 1974,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            className: "w-full rounded border border-input bg-background p-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                            value: ((_questionMetadata_addToDbContext_fileName1 = questionMetadata[addToDbContext.fileName]) === null || _questionMetadata_addToDbContext_fileName1 === void 0 ? void 0 : _questionMetadata_addToDbContext_fileName1.systemId) || "",
                                            onChange: (e)=>updateQuestionMetadata(addToDbContext.fileName, {
                                                    systemId: e.target.value
                                                }, true),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "",
                                                    children: "Select System"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                    lineNumber: 1980,
                                                    columnNumber: 21
                                                }, this),
                                                systems.filter((c)=>{
                                                    var _questionMetadata_addToDbContext_fileName, _c_product;
                                                    const selectedProductId = (_questionMetadata_addToDbContext_fileName = questionMetadata[addToDbContext.fileName]) === null || _questionMetadata_addToDbContext_fileName === void 0 ? void 0 : _questionMetadata_addToDbContext_fileName.productId;
                                                    if (!selectedProductId) return true;
                                                    return c.productId === selectedProductId || ((_c_product = c.product) === null || _c_product === void 0 ? void 0 : _c_product.id) === selectedProductId;
                                                }).map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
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
                                (addToDbContext === null || addToDbContext === void 0 ? void 0 : addToDbContext.type) === "subtopic" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "mb-1 block text-xs font-medium text-foreground dark:text-slate-200",
                                            children: "Topic"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                            lineNumber: 1995,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            className: "w-full rounded border border-input bg-background p-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-600/35 dark:bg-slate-800/55 dark:text-slate-100",
                                            value: ((_questionMetadata_addToDbContext_fileName2 = questionMetadata[addToDbContext.fileName]) === null || _questionMetadata_addToDbContext_fileName2 === void 0 ? void 0 : _questionMetadata_addToDbContext_fileName2.topicId) || "",
                                            onChange: (e)=>updateQuestionMetadata(addToDbContext.fileName, {
                                                    topicId: e.target.value
                                                }, true),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "",
                                                    children: "Select Topic"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                                    lineNumber: 2001,
                                                    columnNumber: 21
                                                }, this),
                                                (((_questionMetadata_addToDbContext_fileName3 = questionMetadata[addToDbContext.fileName]) === null || _questionMetadata_addToDbContext_fileName3 === void 0 ? void 0 : _questionMetadata_addToDbContext_fileName3.systemId) ? topics[questionMetadata[addToDbContext.fileName].systemId] || [] : []).map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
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
                                addToDbError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                    lineNumber: 2011,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    size: "sm",
                                    onClick: handleAddToDbSubmit,
                                    disabled: addToDbLoading,
                                    children: addToDbLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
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
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                    lineNumber: 2026,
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
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogFooter"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogCancel"], {
                                    disabled: deleteLoading,
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                    lineNumber: 2036,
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
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx",
                                    lineNumber: 2055,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogDescription"], {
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
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogFooter"], {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogCancel"], {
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
_s(BulkDocxUploader, "15vpWa2f22zv62C72z55nx7PyV4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useToast"]
    ];
});
_c = BulkDocxUploader;
var _c;
__turbopack_context__.k.register(_c, "BulkDocxUploader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=043f9_src_app_components_question-generator_bulk-docx-uploader_tsx_fdbaf1de._.js.map