(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AdminDashboard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/search.js [client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LayoutHeaderLeadingContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/contexts/LayoutHeaderLeadingContext.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$list$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/question-list.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useConfirm$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/hooks/useConfirm.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/use-toast.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$uploader$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/markdown-uploader.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$bulk$2d$markdown$2d$uploader$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/bulk-markdown-uploader.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$docx$2d$uploader$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$bulk$2d$docx$2d$uploader$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/bulk-docx-uploader.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2d$uploader$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$admin$2d$question$2d$view$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/admin-question-view.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$creator$2f$QuestionCreator$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/question-creator/QuestionCreator.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$migration$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/migration-utils.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/content-utils.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/questions/questions.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LanguageContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/contexts/LanguageContext.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$QuestionBankListHeader$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/QuestionBankListHeader.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/api-http-error.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$resolve$2d$creator$2d$metadata$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/resolve-creator-metadata.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/systems/systems.service.ts [client] (ecmascript)");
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
const PAGE_SIZE = 50;
const SEARCH_DEBOUNCE_MS = 350;
function parseQuestionTags(tags) {
    let storedQuestionId = null;
    let storedProductName = null;
    let storedMcqTitle = null;
    const filteredTags = [];
    const tagList = Array.isArray(tags) ? tags : [];
    for (const tag of tagList){
        if (typeof tag !== "string") continue;
        if (tag.startsWith("__questionId:")) {
            storedQuestionId = tag.replace("__questionId:", "");
        } else if (tag.startsWith("__product:")) {
            storedProductName = tag.replace("__product:", "").trim();
        } else if (tag.startsWith("__mcqTitle:")) {
            storedMcqTitle = tag.replace("__mcqTitle:", "").trim();
        } else if (!tag.startsWith("__")) {
            filteredTags.push(tag);
        }
    }
    return {
        storedQuestionId,
        storedProductName,
        storedMcqTitle,
        filteredTags
    };
}
/** Fast path for admin list rows — skips heavy block/explanation transforms. */ function transformBackendToListItem(backendQuestion) {
    var _backendQuestion_topic, _backendQuestion_subtopic, _backendQuestion_category, _backendQuestion_category1, _backendQuestion_system_product, _backendQuestion_system, _backendQuestion_system1, _backendQuestion_system2, _backendQuestion_system_product1, _backendQuestion_system3;
    const choices = backendQuestion.choices || [];
    const options = choices.map((choice, index)=>({
            label: String.fromCharCode(65 + index),
            text: choice.text,
            correct: choice.isCorrect,
            value: String.fromCharCode(65 + index)
        }));
    const { storedQuestionId, storedProductName, storedMcqTitle, filteredTags } = parseQuestionTags(backendQuestion.tags);
    var _backendQuestion_topic_name;
    const topicName = (_backendQuestion_topic_name = (_backendQuestion_topic = backendQuestion.topic) === null || _backendQuestion_topic === void 0 ? void 0 : _backendQuestion_topic.name) !== null && _backendQuestion_topic_name !== void 0 ? _backendQuestion_topic_name : "";
    var _backendQuestion_subtopic_name;
    const subtopicName = (_backendQuestion_subtopic_name = (_backendQuestion_subtopic = backendQuestion.subtopic) === null || _backendQuestion_subtopic === void 0 ? void 0 : _backendQuestion_subtopic.name) !== null && _backendQuestion_subtopic_name !== void 0 ? _backendQuestion_subtopic_name : "";
    var _backendQuestion_category_name;
    const subjectDisplay = (_backendQuestion_category_name = (_backendQuestion_category = backendQuestion.category) === null || _backendQuestion_category === void 0 ? void 0 : _backendQuestion_category.name) !== null && _backendQuestion_category_name !== void 0 ? _backendQuestion_category_name : "";
    var _backendQuestion_category_name1;
    const categoryDisplay = (_backendQuestion_category_name1 = (_backendQuestion_category1 = backendQuestion.category) === null || _backendQuestion_category1 === void 0 ? void 0 : _backendQuestion_category1.name) !== null && _backendQuestion_category_name1 !== void 0 ? _backendQuestion_category_name1 : subjectDisplay;
    var _backendQuestion_system_product_name, _ref;
    const productDisplay = (_ref = (_backendQuestion_system_product_name = (_backendQuestion_system = backendQuestion.system) === null || _backendQuestion_system === void 0 ? void 0 : (_backendQuestion_system_product = _backendQuestion_system.product) === null || _backendQuestion_system_product === void 0 ? void 0 : _backendQuestion_system_product.name) !== null && _backendQuestion_system_product_name !== void 0 ? _backendQuestion_system_product_name : storedProductName) !== null && _ref !== void 0 ? _ref : "";
    return {
        id: backendQuestion.id,
        questionId: storedQuestionId || backendQuestion.questionId || null,
        stem: backendQuestion.question || "",
        questionStemBlocks: [],
        options,
        choices,
        subject: subjectDisplay,
        category: categoryDisplay,
        product: productDisplay,
        system: typeof backendQuestion.system === "string" ? backendQuestion.system : ((_backendQuestion_system1 = backendQuestion.system) === null || _backendQuestion_system1 === void 0 ? void 0 : _backendQuestion_system1.name) || "",
        systemId: backendQuestion.systemId || ((_backendQuestion_system2 = backendQuestion.system) === null || _backendQuestion_system2 === void 0 ? void 0 : _backendQuestion_system2.id) || "",
        subtopicName,
        mcqTitle: storedMcqTitle || backendQuestion.title || "",
        chapterId: "",
        categoryId: backendQuestion.categoryId || "",
        productId: ((_backendQuestion_system3 = backendQuestion.system) === null || _backendQuestion_system3 === void 0 ? void 0 : (_backendQuestion_system_product1 = _backendQuestion_system3.product) === null || _backendQuestion_system_product1 === void 0 ? void 0 : _backendQuestion_system_product1.id) || backendQuestion.productId || "",
        chapterName: "",
        topicName,
        productTagId: backendQuestion.categoryId || "",
        explanation: [],
        perAnswerExplanations: {},
        tags: filteredTags,
        createdAt: backendQuestion.createdAt,
        topicId: backendQuestion.topicId,
        subtopicId: backendQuestion.subtopicId || "",
        topic: backendQuestion.topic
    };
}
function AdminDashboard(param) {
    let { onQuestionViewChange, onEditorPreviewModeChange } = param;
    _s();
    const { t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LanguageContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    const { toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useToast"])();
    const { confirm } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useConfirm$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useConfirm"])();
    const [questions, setQuestions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [editingId, setEditingId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [viewingId, setViewingId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showNewQuestion, setShowNewQuestion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showMarkdownUploader, setShowMarkdownUploader] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showBulkUploader, setShowBulkUploader] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showDocxUploader, setShowDocxUploader] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showBulkDocxUploader, setShowBulkDocxUploader] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showQuestionBuilder, setShowQuestionBuilder] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [searchTerm, setSearchTerm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [debouncedSearchTerm, setDebouncedSearchTerm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [systemFilter, setSystemFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("all");
    const [currentPage, setCurrentPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        page: 1,
        limit: PAGE_SIZE,
        total: 0,
        totalPages: 0
    });
    const [bankSystems, setBankSystems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [questionStats, setQuestionStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [statsLoading, setStatsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [detailQuestion, setDetailQuestion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [detailLoading, setDetailLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [isRefreshing, setIsRefreshing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [parsedMarkdownData, setParsedMarkdownData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showNewQuestionMenu, setShowNewQuestionMenu] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isSelectMode, setIsSelectMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedQuestionIds, setSelectedQuestionIds] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const menuRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const loadRequestIdRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const filtersRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])({
        currentPage,
        debouncedSearchTerm,
        systemFilter
    });
    filtersRef.current = {
        currentPage,
        debouncedSearchTerm,
        systemFilter
    };
    const questionsService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AdminDashboard.useMemo[questionsService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["QuestionsService"]()
    }["AdminDashboard.useMemo[questionsService]"], []);
    const systemsService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AdminDashboard.useMemo[systemsService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SystemsService"]()
    }["AdminDashboard.useMemo[systemsService]"], []);
    const layoutHeader = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LayoutHeaderLeadingContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["useLayoutHeaderLeading"])();
    const showListSearchInHeader = !showNewQuestion && !editingId && !viewingId && !showMarkdownUploader && !showBulkUploader && !showDocxUploader && !showBulkDocxUploader && !showQuestionBuilder;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminDashboard.useEffect": ()=>{
            if (!layoutHeader) return;
            const { setLeadingContent } = layoutHeader;
            if (!showListSearchInHeader) {
                setLeadingContent(null);
                return;
            }
            setLeadingContent({
                "AdminDashboard.useEffect": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-full flex items-center min-w-0 max-w-full lg:max-w-2xl xl:max-w-3xl",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative w-full flex items-center rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-1.5 shadow-sm",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                    className: "absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 shrink-0 pointer-events-none",
                                    size: 16,
                                    "aria-hidden": true
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                                    lineNumber: 225,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "text",
                                    placeholder: t("questionGenerator.searchPlaceholder"),
                                    value: searchTerm,
                                    onChange: {
                                        "AdminDashboard.useEffect": (e)=>setSearchTerm(e.target.value)
                                    }["AdminDashboard.useEffect"],
                                    className: "w-full pl-8 pr-2 py-1 bg-transparent text-sm text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 rounded-md min-w-0",
                                    "aria-label": "Search questions"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                                    lineNumber: 230,
                                    columnNumber: 11
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                            lineNumber: 224,
                            columnNumber: 9
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                        lineNumber: 223,
                        columnNumber: 7
                    }, this)
            }["AdminDashboard.useEffect"]);
        }
    }["AdminDashboard.useEffect"], [
        layoutHeader,
        showListSearchInHeader,
        searchTerm,
        t
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminDashboard.useEffect": ()=>{
            return ({
                "AdminDashboard.useEffect": ()=>{
                    layoutHeader === null || layoutHeader === void 0 ? void 0 : layoutHeader.setLeadingContent(null);
                }
            })["AdminDashboard.useEffect"];
        }
    }["AdminDashboard.useEffect"], [
        layoutHeader
    ]);
    // Close menu when clicking outside
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminDashboard.useEffect": ()=>{
            const handleClickOutside = {
                "AdminDashboard.useEffect.handleClickOutside": (event)=>{
                    if (menuRef.current && !menuRef.current.contains(event.target)) {
                        setShowNewQuestionMenu(false);
                    }
                }
            }["AdminDashboard.useEffect.handleClickOutside"];
            if (showNewQuestionMenu) {
                document.addEventListener("mousedown", handleClickOutside);
            }
            return ({
                "AdminDashboard.useEffect": ()=>{
                    document.removeEventListener("mousedown", handleClickOutside);
                }
            })["AdminDashboard.useEffect"];
        }
    }["AdminDashboard.useEffect"], [
        showNewQuestionMenu
    ]);
    // Transform backend question to frontend format
    const transformBackendToFrontend = (backendQuestion)=>{
        var _backendQuestion_chapter, _backendQuestion_topic_chapter, _backendQuestion_topic, _backendQuestion_topic1, _backendQuestion_subtopic, _backendQuestion_productTag, _backendQuestion_category, _backendQuestion_system_product, _backendQuestion_system, _backendQuestion_metadata, _backendQuestion_system1, _backendQuestion_system2, _backendQuestion_system_product1, _backendQuestion_system3;
        const choices = backendQuestion.choices || [];
        const options = choices.map((choice, index)=>({
                label: String.fromCharCode(65 + index),
                text: choice.text,
                correct: choice.isCorrect,
                value: String.fromCharCode(65 + index)
            }));
        // Transform explanation blocks from backend format to frontend format
        const explanationBlocks = backendQuestion.explanationBlocks || [];
        const transformedExplanation = Array.isArray(explanationBlocks) ? explanationBlocks.map((block, index)=>{
            if (!block) return null;
            // Check for per-answer-explanation placeholder
            // Check for placeholder, isPerAnswerExplanation, or allChoices flags
            if (block.data && (block.data.placeholder === true || block.data.isPerAnswerExplanation === true || block.data.allChoices === true)) {
                return {
                    // Don't include id - backend doesn't accept it during creation
                    type: "per-answer-explanation",
                    order: typeof block.order === "number" ? block.order : index,
                    data: {
                        placeholder: true,
                        isPerAnswerExplanation: true,
                        allChoices: true
                    }
                };
            }
            // Transform block types to lowercase and ensure proper structure
            if (block.type === "TEXT") {
                const blockData = block.data || {};
                // Ensure HTML and markdown are preserved
                // If we have markdown but no HTML, the editor will convert it
                return {
                    id: block.id || "text-".concat(Date.now(), "-").concat(index),
                    type: "text",
                    order: typeof block.order === "number" ? block.order : index,
                    data: {
                        html: blockData.html || "",
                        markdown: blockData.markdown || blockData.content || "",
                        ...blockData
                    }
                };
            } else if (block.type === "TABLE") {
                return {
                    // Don't include id - backend doesn't accept it during creation
                    type: "table",
                    order: typeof block.order === "number" ? block.order : index,
                    data: block.data || {}
                };
            } else if (block.type === "IMAGES") {
                return {
                    // Don't include id - backend doesn't accept it during creation
                    type: "images",
                    order: typeof block.order === "number" ? block.order : index,
                    data: block.data || {}
                };
            } else {
                // Already in frontend format or unknown type
                return {
                    ...block,
                    order: typeof block.order === "number" ? block.order : index
                };
            }
        }).filter((b)=>b !== null).sort((a, b)=>{
            // Sort by order to maintain block sequence
            const orderA = typeof a.order === "number" ? a.order : 999;
            const orderB = typeof b.order === "number" ? b.order : 999;
            return orderA - orderB;
        }) : [];
        // Transform question stem blocks from backend format to frontend format
        const questionStemBlocks = Array.isArray(backendQuestion.questionStemBlocks) && backendQuestion.questionStemBlocks.length > 0 ? backendQuestion.questionStemBlocks.filter((block)=>block != null) // Filter out null/undefined first
        .map((block, index)=>{
            // Determine the type - handle both uppercase and lowercase
            let blockType = "text";
            if (block.type === "TEXT" || block.type === "text") {
                blockType = "text";
            } else if (block.type === "TABLE" || block.type === "table") {
                blockType = "table";
            } else if (block.type === "IMAGES" || block.type === "image" || block.type === "images" || block.type === "IMAGE") {
                blockType = "image"; // Frontend uses "image" not "images"
            } else if (block.type) {
                blockType = block.type.toLowerCase();
            }
            // Preserve block data - ensure it's an object
            let blockData = {};
            if (block.data && typeof block.data === "object" && block.data !== null) {
                blockData = {
                    ...block.data
                };
            } else if (block.data) {
                blockData = {
                    content: block.data
                };
            }
            // Handle table blocks - ensure html is preserved from tableHtml
            if (blockType === "table") {
                // If we have tableHtml from backend, also set it as html for frontend
                if (blockData.tableHtml && !blockData.html) {
                    blockData.html = blockData.tableHtml;
                }
            }
            // Handle text blocks - check if markdown contains a table and convert it
            if (blockType === "text" && blockData.markdown) {
                // Check if markdown contains a table
                const markdownText = typeof blockData.markdown === "string" ? blockData.markdown : "";
                if (markdownText.includes("|") && markdownText.match(/^\|.+\|/m)) {
                    // Markdown table detected - ensure we have HTML version
                    // If HTML is missing or contains raw markdown, we'll convert it in the editor
                    if (!blockData.html || blockData.html.includes("|") && !blockData.html.includes("<table")) {
                    // HTML is missing or contains raw markdown - will be converted in editor
                    // Keep markdown for now, editor will handle conversion
                    }
                }
                // Also preserve tableHtml for backward compatibility
                if (blockData.html && !blockData.tableHtml) {
                    blockData.tableHtml = blockData.html;
                }
            }
            // Handle image blocks - ensure images array is properly formatted
            if (blockType === "image" && blockData.images) {
                // Ensure images is an array
                if (!Array.isArray(blockData.images)) {
                    blockData.images = [];
                }
                // Convert to object format with url property (frontend expects objects)
                blockData.images = blockData.images.map((img, imgIdx)=>{
                    if (typeof img === "object" && img !== null && img.url) {
                        // Already in object format with url
                        return {
                            url: img.url,
                            alt: img.alt || "Image ".concat(imgIdx + 1),
                            id: img.id || "img-".concat(Date.now(), "-").concat(imgIdx)
                        };
                    }
                    if (typeof img === "string" && img.trim()) {
                        // String URL - convert to object
                        return {
                            url: img,
                            alt: "Image ".concat(imgIdx + 1),
                            id: "img-".concat(Date.now(), "-").concat(imgIdx)
                        };
                    }
                    return null;
                }).filter((img)=>img !== null);
                // Ensure count matches
                if (!blockData.count || blockData.count < blockData.images.length) {
                    blockData.count = Math.max(blockData.images.length, 2);
                }
            }
            return {
                // Don't include id - backend doesn't accept it during creation
                type: blockType,
                data: blockData,
                order: typeof block.order === "number" ? block.order : index
            };
        }).sort((a, b)=>{
            // Sort by order to maintain block sequence
            const orderA = typeof a.order === "number" ? a.order : 999;
            const orderB = typeof b.order === "number" ? b.order : 999;
            return orderA - orderB;
        }) : [];
        // Transform per-answer explanations from backend format to frontend format
        // Backend format: Array of { choiceLabel: "A", blocks: [...] }
        // Frontend format: Record<string, any[]> where key is option label
        const transformedPerAnswerExplanations = {};
        // Transform backend per-answer explanations if they exist
        if (backendQuestion.perAnswerExplanations && Array.isArray(backendQuestion.perAnswerExplanations)) {
            for (const pae of backendQuestion.perAnswerExplanations){
                if (!pae || !pae.choiceLabel) continue;
                const blocks = Array.isArray(pae.blocks) ? pae.blocks : [];
                // Check if we have rich content blocks (TABLE, IMAGES) or just TEXT
                const hasRichContent = blocks.some((b)=>b && (b.type === "TABLE" || b.type === "IMAGES"));
                if (hasRichContent) {
                    // Transform to frontend block format
                    const transformedBlocks = blocks.filter((b)=>b != null).map((b)=>{
                        const blockData = b.data || {};
                        if (b.type === "TEXT") {
                            // Ensure HTML and markdown are preserved
                            // If we have markdown but no HTML, the editor will convert it
                            return {
                                id: b.id || "text-".concat(Date.now(), "-").concat(Math.random().toString(36).substr(2, 9)),
                                type: "text",
                                order: typeof b.order === "number" ? b.order : 0,
                                data: {
                                    html: blockData.html || "",
                                    markdown: blockData.markdown || blockData.content || "",
                                    ...blockData
                                }
                            };
                        } else if (b.type === "TABLE") {
                            const tableBlockData = b.data || {};
                            return {
                                id: b.id || "table-".concat(Date.now(), "-").concat(Math.random().toString(36).substr(2, 9)),
                                type: "table",
                                order: typeof b.order === "number" ? b.order : 0,
                                data: {
                                    html: tableBlockData.html || tableBlockData.tableHtml || "",
                                    tableHtml: tableBlockData.tableHtml || tableBlockData.html || "",
                                    markdown: tableBlockData.markdown || "",
                                    ...tableBlockData
                                }
                            };
                        } else if (b.type === "IMAGES") {
                            const imageBlockData = b.data || {};
                            return {
                                id: b.id || "images-".concat(Date.now(), "-").concat(Math.random().toString(36).substr(2, 9)),
                                type: "images",
                                order: typeof b.order === "number" ? b.order : 0,
                                data: imageBlockData
                            };
                        }
                        // Default fallback
                        return {
                            id: b.id || "block-".concat(Date.now(), "-").concat(Math.random().toString(36).substr(2, 9)),
                            type: "text",
                            order: typeof b.order === "number" ? b.order : 0,
                            data: blockData
                        };
                    });
                } else {
                    // Simple text explanation - convert to text blocks for consistency
                    const textBlocks = blocks.filter((b)=>b != null && b.type === "TEXT").map((b)=>{
                        const blockData = b.data || {};
                        let markdown = "";
                        if (typeof blockData === "string") {
                            markdown = blockData;
                        } else if (blockData.markdown) {
                            markdown = blockData.markdown;
                        } else if (blockData.content) {
                            markdown = blockData.content;
                        } else if (blockData.html) {
                            markdown = blockData.html;
                        }
                        return markdown;
                    }).filter((text)=>text != null && text.trim().length > 0);
                    if (textBlocks.length > 0) {
                        // Convert text strings to text blocks
                        // Don't wrap markdown in HTML - let the editor convert it properly
                        // If text is already HTML, use it; otherwise leave html empty so markdown conversion happens
                        transformedPerAnswerExplanations[pae.choiceLabel] = textBlocks.map((text, idx)=>{
                            // Check if text is already HTML
                            const isHtml = text.trim().startsWith("<") && text.trim().includes(">");
                            return {
                                id: "text-".concat(Date.now(), "-").concat(idx, "-").concat(Math.random()),
                                type: "text",
                                order: idx,
                                data: {
                                    // Only set html if it's already HTML, otherwise leave empty for markdown conversion
                                    html: isHtml ? text : "",
                                    markdown: text
                                }
                            };
                        });
                    }
                }
            }
        }
        // Also check if perAnswerExplanations is already in frontend format (Record)
        // This handles cases where the question was already transformed
        if (backendQuestion.perAnswerExplanations && !Array.isArray(backendQuestion.perAnswerExplanations)) {
            Object.keys(backendQuestion.perAnswerExplanations).forEach((label)=>{
                const value = backendQuestion.perAnswerExplanations[label];
                if (Array.isArray(value) && value.length > 0) {
                    transformedPerAnswerExplanations[label] = value;
                }
            });
        }
        // Extract questionId and productTagIds from tags if stored there
        let storedQuestionId = null;
        let storedProductName = null;
        let storedMcqTitle = null;
        let storedProductTagIds = undefined;
        const tags = Array.isArray(backendQuestion.tags) ? backendQuestion.tags : [];
        const filteredTags = [];
        for (const tag of tags){
            if (typeof tag === "string" && tag.startsWith("__questionId:")) {
                storedQuestionId = tag.replace("__questionId:", "");
            } else if (typeof tag === "string" && tag.startsWith("__product:")) {
                storedProductName = tag.replace("__product:", "").trim();
            } else if (typeof tag === "string" && tag.startsWith("__mcqTitle:")) {
                storedMcqTitle = tag.replace("__mcqTitle:", "").trim();
            } else if (typeof tag === "string" && tag.startsWith("__productTagIds:")) {
                try {
                    const tagIdsJson = tag.replace("__productTagIds:", "");
                    storedProductTagIds = JSON.parse(tagIdsJson);
                } catch (e) {
                    console.warn("Failed to parse productTagIds from tags:", e);
                }
            } else {
                filteredTags.push(String(tag));
            }
        }
        // Use stored productTagIds or fallback to single productTagId/categoryId
        const categoryId = backendQuestion.categoryId || backendQuestion.productTagId;
        const productTagIds = storedProductTagIds || (categoryId ? [
            categoryId
        ] : undefined);
        var _backendQuestion_chapter_name, _ref;
        const chapterName = (_ref = (_backendQuestion_chapter_name = (_backendQuestion_chapter = backendQuestion.chapter) === null || _backendQuestion_chapter === void 0 ? void 0 : _backendQuestion_chapter.name) !== null && _backendQuestion_chapter_name !== void 0 ? _backendQuestion_chapter_name : (_backendQuestion_topic = backendQuestion.topic) === null || _backendQuestion_topic === void 0 ? void 0 : (_backendQuestion_topic_chapter = _backendQuestion_topic.chapter) === null || _backendQuestion_topic_chapter === void 0 ? void 0 : _backendQuestion_topic_chapter.name) !== null && _ref !== void 0 ? _ref : "";
        var _backendQuestion_topic_name;
        const topicName = (_backendQuestion_topic_name = (_backendQuestion_topic1 = backendQuestion.topic) === null || _backendQuestion_topic1 === void 0 ? void 0 : _backendQuestion_topic1.name) !== null && _backendQuestion_topic_name !== void 0 ? _backendQuestion_topic_name : "";
        var _backendQuestion_subtopic_name;
        const subtopicName = (_backendQuestion_subtopic_name = (_backendQuestion_subtopic = backendQuestion.subtopic) === null || _backendQuestion_subtopic === void 0 ? void 0 : _backendQuestion_subtopic.name) !== null && _backendQuestion_subtopic_name !== void 0 ? _backendQuestion_subtopic_name : "";
        var _backendQuestion_productTag_name, _ref1;
        // Subject = product tag name for display
        const subjectDisplay = (_ref1 = (_backendQuestion_productTag_name = (_backendQuestion_productTag = backendQuestion.productTag) === null || _backendQuestion_productTag === void 0 ? void 0 : _backendQuestion_productTag.name) !== null && _backendQuestion_productTag_name !== void 0 ? _backendQuestion_productTag_name : backendQuestion.subject) !== null && _ref1 !== void 0 ? _ref1 : "";
        var _backendQuestion_category_name;
        const categoryDisplay = (_backendQuestion_category_name = (_backendQuestion_category = backendQuestion.category) === null || _backendQuestion_category === void 0 ? void 0 : _backendQuestion_category.name) !== null && _backendQuestion_category_name !== void 0 ? _backendQuestion_category_name : subjectDisplay;
        var _backendQuestion_system_product_name, _ref2;
        const productDisplay = (_ref2 = (_backendQuestion_system_product_name = (_backendQuestion_system = backendQuestion.system) === null || _backendQuestion_system === void 0 ? void 0 : (_backendQuestion_system_product = _backendQuestion_system.product) === null || _backendQuestion_system_product === void 0 ? void 0 : _backendQuestion_system_product.name) !== null && _backendQuestion_system_product_name !== void 0 ? _backendQuestion_system_product_name : storedProductName) !== null && _ref2 !== void 0 ? _ref2 : "";
        return {
            id: backendQuestion.id,
            questionId: storedQuestionId || ((_backendQuestion_metadata = backendQuestion.metadata) === null || _backendQuestion_metadata === void 0 ? void 0 : _backendQuestion_metadata.questionId) || backendQuestion.questionId || null,
            stem: backendQuestion.question || "",
            questionStemBlocks,
            options,
            choices: backendQuestion.choices,
            subject: subjectDisplay,
            category: categoryDisplay,
            product: productDisplay,
            system: (typeof backendQuestion.system === 'string' ? backendQuestion.system : (_backendQuestion_system1 = backendQuestion.system) === null || _backendQuestion_system1 === void 0 ? void 0 : _backendQuestion_system1.name) || "",
            systemId: backendQuestion.systemId || ((_backendQuestion_system2 = backendQuestion.system) === null || _backendQuestion_system2 === void 0 ? void 0 : _backendQuestion_system2.id) || "",
            subtopicName,
            mcqTitle: storedMcqTitle || backendQuestion.title || "",
            chapterId: backendQuestion.chapterId || "",
            categoryId: backendQuestion.categoryId || backendQuestion.productTagId || "",
            productId: ((_backendQuestion_system3 = backendQuestion.system) === null || _backendQuestion_system3 === void 0 ? void 0 : (_backendQuestion_system_product1 = _backendQuestion_system3.product) === null || _backendQuestion_system_product1 === void 0 ? void 0 : _backendQuestion_system_product1.id) || backendQuestion.productId || "",
            chapterName,
            topicName,
            productTagId: backendQuestion.productTagId || "",
            productTagIds: productTagIds,
            explanation: transformedExplanation,
            perAnswerExplanations: transformedPerAnswerExplanations,
            tags: filteredTags,
            createdAt: backendQuestion.createdAt,
            topicId: backendQuestion.topicId,
            subtopicId: backendQuestion.subtopicId || "",
            topic: backendQuestion.topic
        };
    };
    // Transform frontend question to backend format
    const transformFrontendToBackend = (frontendQuestion, topicId)=>{
        var _frontendQuestion_metadata;
        const choices = frontendQuestion.options.map((opt, index)=>({
                text: opt.text,
                isCorrect: opt.correct,
                order: index
            }));
        // Transform explanation blocks - ensure proper format
        const explanationBlocks = Array.isArray(frontendQuestion.explanation) && frontendQuestion.explanation.length > 0 ? frontendQuestion.explanation.filter((block)=>block != null).map((block, idx)=>{
            // Handle per-answer-explanation placeholder blocks
            if (block.type === "per-answer-explanation" || block.data && (block.data.placeholder === true || block.data.allChoices === true)) {
                var _block_data;
                // Save as TEXT block with special marker
                return {
                    type: "TEXT",
                    order: typeof block.order === "number" ? block.order : idx,
                    data: {
                        placeholder: true,
                        isPerAnswerExplanation: true,
                        allChoices: ((_block_data = block.data) === null || _block_data === void 0 ? void 0 : _block_data.allChoices) === true || true
                    }
                };
            }
            // Handle different explanation formats
            let blockData = {};
            if (block.data && typeof block.data === "object" && block.data !== null) {
                // Deep clone to avoid circular references and ensure it's plain JSON
                try {
                    blockData = JSON.parse(JSON.stringify(block.data));
                    // Ensure it's still an object (not null, not array if it shouldn't be)
                    if (typeof blockData !== "object" || blockData === null) {
                        blockData = {};
                    }
                    // Handle image blocks - ensure images array is properly formatted
                    if (block.type === "IMAGES" || block.type === "image" || block.type === "images") {
                        // Convert image objects to URL strings if needed
                        if (Array.isArray(blockData.images)) {
                            blockData.images = blockData.images.map((img)=>{
                                if (typeof img === "object" && img !== null && img.url) {
                                    return img.url;
                                }
                                return typeof img === "string" ? img : "";
                            }).filter((url)=>url && url.trim());
                        }
                        // Ensure count matches actual images
                        if (blockData.count && Array.isArray(blockData.images)) {
                            blockData.count = Math.max(blockData.count, blockData.images.length);
                        }
                    }
                } catch (e) {
                    console.warn("Failed to clone block.data, using empty object:", e);
                    blockData = {};
                }
            } else if (block.content) {
                blockData = {
                    markdown: String(block.content)
                };
            } else if (block.markdown) {
                blockData = {
                    markdown: String(block.markdown)
                };
            } else {
                blockData = {};
            }
            // Ensure type is valid enum value
            const validTypes = [
                "TEXT",
                "TABLE",
                "IMAGES"
            ];
            let blockType = "TEXT";
            if (block.type) {
                const upperType = String(block.type).toUpperCase();
                // Map "image" to "IMAGES" for consistency
                if (upperType === "IMAGE") {
                    blockType = "IMAGES";
                } else if (validTypes.includes(upperType)) {
                    blockType = upperType;
                }
            }
            // Handle table blocks - ensure tableHtml is present
            if (blockType === "TABLE") {
                if (!blockData.tableHtml && blockData.html) {
                    blockData.tableHtml = blockData.html;
                }
                if (!blockData.tableHtml) {
                    // Create empty table HTML if missing
                    blockData.tableHtml = "<table><tr><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td></tr></table>";
                }
                // Ensure table structure fields
                if (!blockData.rows) blockData.rows = 3;
                if (!blockData.cols) blockData.cols = 3;
                if (!blockData.cells) blockData.cells = {};
            }
            // Clean up data - remove any undefined or null values that might cause issues
            const cleanedData = {};
            for (const [key, value] of Object.entries(blockData)){
                if (value !== undefined && value !== null) {
                    cleanedData[key] = value;
                }
            }
            return {
                type: blockType,
                order: typeof block.order === "number" ? block.order : idx,
                data: cleanedData
            };
        }) : undefined;
        // Transform per-answer explanations - ensure proper format
        const perAnswerExplanations = {};
        if (frontendQuestion.perAnswerExplanations && typeof frontendQuestion.perAnswerExplanations === "object") {
            for (const [label, blocks] of Object.entries(frontendQuestion.perAnswerExplanations)){
                if (Array.isArray(blocks) && blocks.length > 0) {
                    perAnswerExplanations[label] = blocks.filter((b)=>b != null).map((b, idx)=>{
                        let blockData = {};
                        if (b.data && typeof b.data === "object" && b.data !== null) {
                            try {
                                blockData = JSON.parse(JSON.stringify(b.data));
                                if (typeof blockData !== "object" || blockData === null) {
                                    blockData = {};
                                }
                                // Handle image blocks - ensure images array is properly formatted
                                if (b.type === "IMAGES" || b.type === "image" || b.type === "images") {
                                    // Convert image objects to URL strings if needed
                                    if (Array.isArray(blockData.images)) {
                                        blockData.images = blockData.images.map((img)=>{
                                            if (typeof img === "object" && img !== null && img.url) {
                                                return img.url;
                                            }
                                            return typeof img === "string" ? img : "";
                                        }).filter((url)=>url && url.trim());
                                    }
                                    // Ensure count matches actual images
                                    if (blockData.count && Array.isArray(blockData.images)) {
                                        blockData.count = Math.max(blockData.count, blockData.images.length);
                                    }
                                }
                            } catch (e) {
                                blockData = {};
                            }
                        } else if (b.content) {
                            blockData = {
                                markdown: String(b.content)
                            };
                        } else if (b.markdown) {
                            blockData = {
                                markdown: String(b.markdown)
                            };
                        } else {
                            blockData = {};
                        }
                        const validTypes = [
                            "TEXT",
                            "TABLE",
                            "IMAGES"
                        ];
                        let blockType = "TEXT";
                        if (b.type) {
                            const upperType = String(b.type).toUpperCase();
                            // Map "image" to "IMAGES" for consistency
                            if (upperType === "IMAGE") {
                                blockType = "IMAGES";
                            } else if (validTypes.includes(upperType)) {
                                blockType = upperType;
                            }
                        }
                        return {
                            type: blockType,
                            order: typeof b.order === "number" ? b.order : idx,
                            data: blockData
                        };
                    });
                }
            }
        }
        // Transform question stem blocks - ensure proper format
        const questionStemBlocks = Array.isArray(frontendQuestion.questionStemBlocks) && frontendQuestion.questionStemBlocks.length > 0 ? frontendQuestion.questionStemBlocks.filter((block)=>block != null).map((block, idx)=>{
            let blockData = {};
            if (block.data && typeof block.data === "object" && block.data !== null) {
                try {
                    blockData = JSON.parse(JSON.stringify(block.data));
                    if (typeof blockData !== "object" || blockData === null) {
                        blockData = {};
                    }
                    // Handle image blocks - ensure images array is properly formatted
                    const blockTypeUpper = String(block.type || "").toUpperCase();
                    if (blockTypeUpper === "IMAGES" || blockTypeUpper === "IMAGE") {
                        // Convert image objects to URL strings if needed
                        if (Array.isArray(blockData.images)) {
                            blockData.images = blockData.images.map((img)=>{
                                if (typeof img === "object" && img !== null && img.url) {
                                    return img.url;
                                }
                                return typeof img === "string" ? img : "";
                            }).filter((url)=>url && url.trim());
                        }
                        // Ensure count matches actual images
                        if (Array.isArray(blockData.images)) {
                            blockData.count = blockData.images.length;
                        } else {
                            blockData.count = 0;
                        }
                    }
                    // Ensure text blocks have at least empty html/markdown
                    if (blockTypeUpper === "TEXT") {
                        if (!blockData.html && !blockData.markdown) {
                            blockData.html = "";
                            blockData.markdown = "";
                        }
                    }
                    // Ensure table blocks have proper structure
                    if (blockTypeUpper === "TABLE") {
                        // Use html if tableHtml is missing
                        if (!blockData.tableHtml && blockData.html) {
                            blockData.tableHtml = blockData.html;
                            delete blockData.html;
                        }
                        // Ensure tableHtml exists (even if empty)
                        if (!blockData.tableHtml) {
                            blockData.tableHtml = "<table><tr><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td></tr></table>";
                        }
                        // Ensure table structure fields
                        if (!blockData.rows) blockData.rows = 3;
                        if (!blockData.cols) blockData.cols = 3;
                        if (!blockData.cells) blockData.cells = {};
                    }
                } catch (e) {
                    console.warn("Failed to clone block.data for question stem:", e);
                    blockData = {};
                }
            } else if (block.content) {
                blockData = {
                    markdown: String(block.content),
                    html: ""
                };
            } else if (block.markdown) {
                blockData = {
                    markdown: String(block.markdown),
                    html: ""
                };
            } else {
                blockData = {};
            }
            const validTypes = [
                "TEXT",
                "IMAGES",
                "TABLE"
            ];
            let blockType = "TEXT";
            if (block.type) {
                const upperType = String(block.type).toUpperCase();
                // Map "image" to "IMAGES" for consistency
                if (upperType === "IMAGE") {
                    blockType = "IMAGES";
                } else if (validTypes.includes(upperType)) {
                    blockType = upperType;
                }
            }
            // Remove id from block - backend doesn't expect it in create
            return {
                type: blockType,
                order: typeof block.order === "number" ? block.order : idx,
                data: blockData
            };
        }) : undefined;
        // Generate question text from stem blocks if stem is empty
        let questionText = String(frontendQuestion.stem || "");
        if (!questionText.trim() && Array.isArray(frontendQuestion.questionStemBlocks) && frontendQuestion.questionStemBlocks.length > 0) {
            // Extract text from blocks - use markdown or HTML from first text block
            const firstTextBlock = frontendQuestion.questionStemBlocks.find((b)=>b.type === "TEXT" || b.type === "text");
            if (firstTextBlock === null || firstTextBlock === void 0 ? void 0 : firstTextBlock.data) {
                questionText = firstTextBlock.data.markdown || firstTextBlock.data.html || "";
                // Strip HTML tags if it's HTML
                if (questionText && questionText.includes("<")) {
                    questionText = questionText.replace(/<[^>]*>/g, "").trim();
                }
            }
            // If still empty, create a placeholder
            if (!questionText.trim()) {
                questionText = "Question with rich content blocks";
            }
        }
        // Build the payload
        const payload = {
            topicId: String(topicId),
            ...frontendQuestion.subtopicId ? {
                subtopicId: String(frontendQuestion.subtopicId)
            } : {},
            question: questionText,
            difficulty: "medium",
            points: 1,
            isActive: true
        };
        // Only add optional fields if they have values
        if (frontendQuestion.categoryId && String(frontendQuestion.categoryId).trim()) {
            payload.categoryId = String(frontendQuestion.categoryId).trim();
        }
        if (frontendQuestion.productId && String(frontendQuestion.productId).trim()) {
            payload.productId = String(frontendQuestion.productId).trim();
        }
        if (frontendQuestion.systemId && String(frontendQuestion.systemId).trim()) {
            payload.systemId = String(frontendQuestion.systemId).trim();
        }
        if (frontendQuestion.title && String(frontendQuestion.title).trim()) {
            payload.title = String(frontendQuestion.title).trim();
        }
        if (frontendQuestion.subject && String(frontendQuestion.subject).trim()) {
            payload.subject = String(frontendQuestion.subject).trim();
        }
        if (frontendQuestion.system && String(frontendQuestion.system).trim()) {
            payload.system = String(frontendQuestion.system).trim();
        }
        // Handle tags - store questionId in tags as a special entry
        const tagsArray = [];
        if (Array.isArray(frontendQuestion.tags) && frontendQuestion.tags.length > 0) {
            tagsArray.push(...frontendQuestion.tags.filter((tag)=>tag && String(tag).trim() && !String(tag).startsWith("__questionId:")).map((tag)=>String(tag).trim()));
        }
        // Store questionId in tags if it exists in metadata (from convertNewQuestionToOld)
        const questionId = ((_frontendQuestion_metadata = frontendQuestion.metadata) === null || _frontendQuestion_metadata === void 0 ? void 0 : _frontendQuestion_metadata.questionId) || frontendQuestion.questionId;
        if (questionId && String(questionId).trim()) {
            tagsArray.push("__questionId:".concat(String(questionId).trim()));
        }
        if (tagsArray.length > 0) {
            payload.tags = tagsArray;
        }
        // Only include explanationBlocks if they exist and are valid
        if (explanationBlocks && explanationBlocks.length > 0) {
            // Remove id fields from all blocks - backend doesn't accept them
            payload.explanationBlocks = explanationBlocks.map((block)=>{
                const { id, ...blockWithoutId } = block;
                // Clean up data - remove undefined/null values and ensure proper structure
                if (blockWithoutId.data) {
                    const cleanedData = {};
                    for (const [key, value] of Object.entries(blockWithoutId.data)){
                        if (value !== undefined && value !== null) {
                            cleanedData[key] = value;
                        }
                    }
                    // Ensure table blocks have tableHtml
                    if (blockWithoutId.type === "TABLE") {
                        // If we have html, use it as tableHtml (but keep html too for frontend)
                        if (cleanedData.html && !cleanedData.tableHtml) {
                            cleanedData.tableHtml = cleanedData.html;
                        }
                        // Preserve cells data even if we have HTML - cells are useful for editing
                        // Only create empty table HTML if we have absolutely nothing
                        if (!cleanedData.tableHtml && !cleanedData.html && (!cleanedData.cells || Object.keys(cleanedData.cells || {}).length === 0)) {
                            cleanedData.tableHtml = "<table><tr><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td></tr><tr><td></td><td></td><td></td></tr></table>";
                        }
                    // Keep both html and tableHtml for compatibility - don't delete html
                    }
                    blockWithoutId.data = cleanedData;
                }
                return blockWithoutId;
            });
        }
        // Only include perAnswerExplanations if they exist and are valid
        if (Object.keys(perAnswerExplanations).length > 0) {
            // Remove id fields from all blocks - backend doesn't accept them
            const cleanedPerAnswerExplanations = {};
            for (const [label, blocks] of Object.entries(perAnswerExplanations)){
                cleanedPerAnswerExplanations[label] = blocks.map((block)=>{
                    const { id, ...blockWithoutId } = block;
                    // Clean up data - remove undefined/null values
                    if (blockWithoutId.data) {
                        const cleanedData = {};
                        for (const [key, value] of Object.entries(blockWithoutId.data)){
                            if (value !== undefined && value !== null) {
                                cleanedData[key] = value;
                            }
                        }
                        blockWithoutId.data = cleanedData;
                    }
                    return blockWithoutId;
                });
            }
            payload.perAnswerExplanations = cleanedPerAnswerExplanations;
        }
        // Only include questionStemBlocks if they exist and are valid
        if (questionStemBlocks && questionStemBlocks.length > 0) {
            // Ensure all blocks have proper order and are sorted, and remove id fields
            const sortedStemBlocks = questionStemBlocks.map((block, idx)=>{
                const { id, ...blockWithoutId } = block;
                return {
                    ...blockWithoutId,
                    order: typeof block.order === "number" ? block.order : idx
                };
            }).sort((a, b)=>{
                const orderA = typeof a.order === "number" ? a.order : 999;
                const orderB = typeof b.order === "number" ? b.order : 999;
                return orderA - orderB;
            });
            payload.questionStemBlocks = sortedStemBlocks;
        }
        // Persist display labels in compatible fields/tags
        if (frontendQuestion.system && String(frontendQuestion.system).trim()) {
            payload.system = String(frontendQuestion.system).trim();
        }
        // Note: questionId is generated on the frontend based on system, subject, and topic
        // It's not stored in the backend, but can be regenerated when needed
        // Store choices separately (not part of DTO)
        return {
            ...payload,
            _choices: choices
        };
    };
    const refreshQuestionStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AdminDashboard.useCallback[refreshQuestionStats]": async ()=>{
            try {
                const stats = await questionsService.getQuestionStats();
                setQuestionStats(stats);
            } catch (e) {
                setQuestionStats(null);
            } finally{
                setStatsLoading(false);
            }
        }
    }["AdminDashboard.useCallback[refreshQuestionStats]"], [
        questionsService
    ]);
    const loadQuestions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AdminDashboard.useCallback[loadQuestions]": async (options)=>{
            const silent = (options === null || options === void 0 ? void 0 : options.silent) === true;
            const { debouncedSearchTerm: search, systemFilter: system, currentPage: pageDefault } = filtersRef.current;
            var _options_page;
            const pageToLoad = (_options_page = options === null || options === void 0 ? void 0 : options.page) !== null && _options_page !== void 0 ? _options_page : pageDefault;
            const requestId = ++loadRequestIdRef.current;
            try {
                var _this, _this1;
                if (silent) {
                    setIsRefreshing(true);
                } else {
                    setLoading(true);
                }
                setError(null);
                const response = await questionsService.getQuestions({
                    status: "ACTIVE",
                    page: pageToLoad,
                    limit: PAGE_SIZE,
                    summary: true,
                    search: search.trim() || undefined,
                    systemName: system !== "all" ? system : undefined,
                    sortBy: "createdAt",
                    sortOrder: "desc",
                    _t: Date.now()
                });
                if (requestId !== loadRequestIdRef.current) return;
                const questionsData = Array.isArray(response) ? response : ((_this = response) === null || _this === void 0 ? void 0 : _this.data) || [];
                const transformedQuestions = questionsData.map(transformBackendToListItem);
                setQuestions(transformedQuestions);
                if (!Array.isArray(response) && ((_this1 = response) === null || _this1 === void 0 ? void 0 : _this1.pagination)) {
                    setPagination(response.pagination);
                } else {
                    setPagination({
                        page: pageToLoad,
                        limit: PAGE_SIZE,
                        total: transformedQuestions.length,
                        totalPages: transformedQuestions.length > 0 ? 1 : 0
                    });
                }
                void refreshQuestionStats();
            } catch (err) {
                if (requestId !== loadRequestIdRef.current) return;
                console.error("Failed to load questions:", err);
                if (__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ApiHttpError"].is(err) && err.status === 401) {
                    if ("TURBOPACK compile-time truthy", 1) {
                        localStorage.removeItem("authToken");
                        localStorage.removeItem("userData");
                    }
                    setError("Your session has expired. Please log in again to continue.");
                    setQuestions([]);
                } else {
                    setError((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getApiErrorMessage"])(err, "Failed to load questions"));
                    setQuestions([]);
                }
            } finally{
                if (requestId !== loadRequestIdRef.current) return;
                if (silent) {
                    setIsRefreshing(false);
                } else {
                    setLoading(false);
                }
            }
        }
    }["AdminDashboard.useCallback[loadQuestions]"], [
        questionsService,
        refreshQuestionStats
    ]);
    const loadQuestionDetail = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AdminDashboard.useCallback[loadQuestionDetail]": async (id)=>{
            setDetailLoading(true);
            try {
                const full = await questionsService.getQuestion(id);
                const transformed = transformBackendToFrontend(full);
                setDetailQuestion(transformed);
                setQuestions({
                    "AdminDashboard.useCallback[loadQuestionDetail]": (prev)=>prev.map({
                            "AdminDashboard.useCallback[loadQuestionDetail]": (q)=>q.id === id ? transformed : q
                        }["AdminDashboard.useCallback[loadQuestionDetail]"])
                }["AdminDashboard.useCallback[loadQuestionDetail]"]);
            } catch (err) {
                console.error("Failed to load question detail:", err);
                toast({
                    title: "Failed to load question",
                    description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getApiErrorMessage"])(err, "Could not load full question data."),
                    variant: "destructive"
                });
                setEditingId(null);
                setViewingId(null);
                setDetailQuestion(null);
            } finally{
                setDetailLoading(false);
            }
        }
    }["AdminDashboard.useCallback[loadQuestionDetail]"], [
        questionsService,
        toast
    ]);
    const searchInitializedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminDashboard.useEffect": ()=>{
            const timer = window.setTimeout({
                "AdminDashboard.useEffect.timer": ()=>{
                    setDebouncedSearchTerm(searchTerm);
                    if (searchInitializedRef.current) {
                        setCurrentPage(1);
                    } else {
                        searchInitializedRef.current = true;
                    }
                }
            }["AdminDashboard.useEffect.timer"], SEARCH_DEBOUNCE_MS);
            return ({
                "AdminDashboard.useEffect": ()=>window.clearTimeout(timer)
            })["AdminDashboard.useEffect"];
        }
    }["AdminDashboard.useEffect"], [
        searchTerm
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminDashboard.useEffect": ()=>{
            if (!__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].isAuthenticated()) return;
            const deferredId = window.setTimeout({
                "AdminDashboard.useEffect.deferredId": ()=>{
                    systemsService.getSystems({
                        status: "ACTIVE",
                        listAll: true
                    }).then({
                        "AdminDashboard.useEffect.deferredId": (response)=>{
                            var _this;
                            var _data;
                            const rows = Array.isArray(response) ? response : (_data = (_this = response) === null || _this === void 0 ? void 0 : _this.data) !== null && _data !== void 0 ? _data : [];
                            const names = rows.map({
                                "AdminDashboard.useEffect.deferredId.names": (s)=>{
                                    var _s_name;
                                    return String((_s_name = s === null || s === void 0 ? void 0 : s.name) !== null && _s_name !== void 0 ? _s_name : "").trim();
                                }
                            }["AdminDashboard.useEffect.deferredId.names"]).filter(Boolean).sort({
                                "AdminDashboard.useEffect.deferredId.names": (a, b)=>a.localeCompare(b)
                            }["AdminDashboard.useEffect.deferredId.names"]);
                            setBankSystems(names);
                        }
                    }["AdminDashboard.useEffect.deferredId"]).catch({
                        "AdminDashboard.useEffect.deferredId": ()=>setBankSystems([])
                    }["AdminDashboard.useEffect.deferredId"]);
                }
            }["AdminDashboard.useEffect.deferredId"], 0);
            return ({
                "AdminDashboard.useEffect": ()=>window.clearTimeout(deferredId)
            })["AdminDashboard.useEffect"];
        }
    }["AdminDashboard.useEffect"], [
        systemsService
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminDashboard.useEffect": ()=>{
            if (__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].isAuthenticated()) {
                void loadQuestions({
                    page: currentPage
                });
            } else {
                setLoading(false);
                setError("Please log in to access the admin dashboard.");
                setQuestions([]);
            }
        }
    }["AdminDashboard.useEffect"], [
        loadQuestions,
        currentPage,
        debouncedSearchTerm,
        systemFilter
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminDashboard.useEffect": ()=>{
            const detailId = editingId || viewingId;
            if (!detailId) {
                setDetailQuestion(null);
                return;
            }
            void loadQuestionDetail(detailId);
        }
    }["AdminDashboard.useEffect"], [
        editingId,
        viewingId,
        loadQuestionDetail
    ]);
    // Listen for question updates from other tabs/components
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminDashboard.useEffect": ()=>{
            const handleQuestionUpdate = {
                "AdminDashboard.useEffect.handleQuestionUpdate": ()=>{
                    if (__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].isAuthenticated()) {
                        loadQuestions({
                            silent: true
                        });
                    }
                }
            }["AdminDashboard.useEffect.handleQuestionUpdate"];
            // Listen for both event types
            window.addEventListener("questionUpdated", handleQuestionUpdate);
            window.addEventListener("questionsUpdated", handleQuestionUpdate);
            // Also listen for storage changes (cross-tab updates)
            const handleStorageChange = {
                "AdminDashboard.useEffect.handleStorageChange": (e)=>{
                    if (e.key === "questionsUpdated") {
                        if (__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].isAuthenticated()) {
                            loadQuestions({
                                silent: true
                            });
                        }
                    }
                }
            }["AdminDashboard.useEffect.handleStorageChange"];
            window.addEventListener("storage", handleStorageChange);
            return ({
                "AdminDashboard.useEffect": ()=>{
                    window.removeEventListener("questionUpdated", handleQuestionUpdate);
                    window.removeEventListener("questionsUpdated", handleQuestionUpdate);
                    window.removeEventListener("storage", handleStorageChange);
                }
            })["AdminDashboard.useEffect"];
        }
    }["AdminDashboard.useEffect"], [
        loadQuestions
    ]);
    const handleSaveQuestion = async (questionData, options)=>{
        try {
            setError(null);
            let metadata = questionData.metadata;
            const resolved = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$resolve$2d$creator$2d$metadata$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["resolveCreatorMetadataIds"])(metadata);
            metadata = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$resolve$2d$creator$2d$metadata$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["mergeResolvedMetadata"])(metadata, resolved);
            questionData = {
                ...questionData,
                metadata
            };
            if (!questionData.metadata.topicId) {
                const topicLabel = questionData.metadata.parsedTopicName;
                toast({
                    title: "Registration Error",
                    description: topicLabel ? 'Could not match topic "'.concat(topicLabel, '" in the database. Select an existing topic from the dropdown or use + to add it.') : "Please select a topic for this question.",
                    variant: "destructive"
                });
                return false;
            }
            // Convert new format to old format for backend compatibility
            const oldFormatData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$migration$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["convertNewQuestionToOld"])(questionData);
            const backendData = transformFrontendToBackend(oldFormatData, questionData.metadata.topicId);
            // Extract choices separately (they're not part of the DTO)
            const choices = backendData._choices || [];
            // Remove choices and _choices from the payload - create clean payload
            const { _choices, ...questionPayload } = backendData;
            // Validate payload before sending
            // Check for question text OR question stem blocks
            const hasQuestionText = questionPayload.question && questionPayload.question.trim();
            const hasQuestionStemBlocks = Array.isArray(questionPayload.questionStemBlocks) && questionPayload.questionStemBlocks.length > 0;
            if (!hasQuestionText && !hasQuestionStemBlocks) {
                throw new Error("Question stem content is required. Please add content to the Question Stem section.");
            }
            if (!questionPayload.topicId) {
                throw new Error("Topic ID is required");
            }
            // Final cleanup - remove any id fields and undefined/null values recursively
            const cleanPayload = (obj)=>{
                if (Array.isArray(obj)) {
                    return obj.map(cleanPayload).filter((item)=>item !== undefined && item !== null);
                } else if (obj && typeof obj === "object") {
                    const cleaned = {};
                    for (const [key, value] of Object.entries(obj)){
                        if (key === "id") continue; // Skip id fields
                        if (value !== undefined && value !== null) {
                            cleaned[key] = cleanPayload(value);
                        }
                    }
                    return cleaned;
                }
                return obj;
            };
            const finalPayload = cleanPayload(questionPayload);
            if (editingId) {
                // Transform explanation blocks if they exist as ContentBlocks
                const updatedData = {
                    question: questionData.stem ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["blocksToHTML"])(questionData.stem) : undefined,
                    questionStemBlocks: questionData.stem ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$migration$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["convertNewBlocksToOld"])(questionData.stem) : undefined,
                    explanationBlocks: questionData.mainExplanation ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$migration$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["convertNewBlocksToOld"])(questionData.mainExplanation) : undefined,
                    perAnswerExplanations: questionData.perAnswerExplanations ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$migration$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["convertNewPerAnswerExplanationsToOld"])(questionData.perAnswerExplanations) : undefined,
                    categoryId: questionData.metadata.categoryId,
                    productId: questionData.metadata.productId,
                    title: questionData.metadata.title,
                    topicId: questionData.metadata.topicId,
                    subtopicId: questionData.metadata.subtopicId,
                    systemId: questionData.metadata.systemId,
                    system: questionData.metadata.system,
                    tags: questionData.metadata.tags || []
                };
                // Final clean and update
                const cleanUpdated = cleanPayload(updatedData);
                await questionsService.updateQuestion(editingId, cleanUpdated);
                // Update choices separately
                if (questionData.choices) {
                    const QuestionChoicesService = (await __turbopack_context__.A("[project]/frontent-next/src/app/services/questions/question-choices.service.ts [client] (ecmascript, async loader)")).QuestionChoicesService;
                    const choicesService = new QuestionChoicesService();
                    try {
                        const existingChoicesRes = await choicesService.getQuestionChoices({
                            questionId: editingId
                        });
                        const existingChoices = Array.isArray(existingChoicesRes) ? existingChoicesRes : existingChoicesRes.data || [];
                        const newChoiceIds = questionData.choices.map((c)=>c.id).filter(Boolean);
                        // Delete removed choices
                        for (const ec of existingChoices){
                            if (!newChoiceIds.includes(ec.id)) {
                                try {
                                    await choicesService.deleteQuestionChoice(ec.id);
                                } catch (e) {
                                    console.error("Failed to delete choice", e);
                                }
                            }
                        }
                        // Create or update choices
                        for(let i = 0; i < questionData.choices.length; i++){
                            const choice = questionData.choices[i];
                            const order = choice.order !== undefined ? choice.order : i + 1;
                            if (choice.id && existingChoices.some((ec)=>ec.id === choice.id)) {
                                await choicesService.updateQuestionChoice(choice.id, {
                                    text: choice.text || "",
                                    isCorrect: choice.isCorrect !== undefined ? choice.isCorrect : choice.correct,
                                    order: order
                                });
                            } else {
                                await choicesService.createQuestionChoice({
                                    questionId: editingId,
                                    text: choice.text || "",
                                    isCorrect: choice.isCorrect !== undefined ? choice.isCorrect : choice.correct,
                                    order: order
                                });
                            }
                        }
                    } catch (error) {
                        console.error("Failed to sync choices:", error);
                    }
                }
                // Reload questions to get updated data
                await loadQuestions({
                    silent: true
                });
                // If viewing the edited question, refresh the view
                if (viewingId === editingId) {
                    setViewingId(null);
                    setTimeout(()=>setViewingId(editingId), 100);
                }
                // Notify other tabs/components that questions were updated
                // Use a unique timestamp to ensure the event is detected
                if ("TURBOPACK compile-time truthy", 1) {
                    const timestamp = Date.now().toString();
                    localStorage.setItem("questionsUpdated", timestamp);
                    // Dispatch event multiple times to ensure it's caught
                    window.dispatchEvent(new Event("questionUpdated"));
                    // Also dispatch a custom event with more details
                    window.dispatchEvent(new CustomEvent("questionsUpdated", {
                        detail: {
                            timestamp,
                            questionId: editingId
                        }
                    }));
                }
            } else {
                // Create new question
                let createdQuestion;
                try {
                    createdQuestion = await questionsService.createQuestion(finalPayload);
                } catch (createError) {
                    var _createError_response, _createError_response1, _createError_response_data, _createError_response2, _createError_response_data1, _createError_response3;
                    console.error("[Save] Error creating question:", createError);
                    console.error("[Save] Error response:", (_createError_response = createError.response) === null || _createError_response === void 0 ? void 0 : _createError_response.data);
                    console.error("[Save] Error status:", (_createError_response1 = createError.response) === null || _createError_response1 === void 0 ? void 0 : _createError_response1.status);
                    console.error("[Save] Payload that failed:", JSON.stringify(finalPayload, null, 2));
                    const errorMessage = ((_createError_response2 = createError.response) === null || _createError_response2 === void 0 ? void 0 : (_createError_response_data = _createError_response2.data) === null || _createError_response_data === void 0 ? void 0 : _createError_response_data.message) || ((_createError_response3 = createError.response) === null || _createError_response3 === void 0 ? void 0 : (_createError_response_data1 = _createError_response3.data) === null || _createError_response_data1 === void 0 ? void 0 : _createError_response_data1.error) || createError.message || "Internal server error";
                    throw new Error("Failed to save question: ".concat(errorMessage));
                }
                if (!createdQuestion) {
                    throw new Error("Failed to create question: No response from server");
                }
                // Get the question ID (handle both response formats)
                const questionId = typeof createdQuestion === "object" && "id" in createdQuestion ? createdQuestion.id : createdQuestion.id;
                if (!questionId) {
                    console.error("Created question response:", createdQuestion);
                    throw new Error("Failed to get question ID after creation");
                }
                // Then add choices using the question choices service
                const QuestionChoicesService = (await __turbopack_context__.A("[project]/frontent-next/src/app/services/questions/question-choices.service.ts [client] (ecmascript, async loader)")).QuestionChoicesService;
                const choicesService = new QuestionChoicesService();
                for (const choice of choices){
                    try {
                        await choicesService.createQuestionChoice({
                            questionId: questionId,
                            text: choice.text,
                            isCorrect: choice.isCorrect,
                            order: choice.order
                        });
                    } catch (choiceError) {
                        console.error("Failed to create choice ".concat(choice.order, ":"), choiceError);
                    // Continue with other choices even if one fails
                    }
                }
                // Reload questions to get new question with all data
                await loadQuestions({
                    silent: (options === null || options === void 0 ? void 0 : options.batchReview) === true
                });
                // Notify other tabs/components that questions were updated
                // Use a unique timestamp to ensure the event is detected
                if ("TURBOPACK compile-time truthy", 1) {
                    const timestamp = Date.now().toString();
                    localStorage.setItem("questionsUpdated", timestamp);
                    // Dispatch event multiple times to ensure it's caught
                    window.dispatchEvent(new Event("questionUpdated"));
                    // Also dispatch a custom event with more details
                    window.dispatchEvent(new CustomEvent("questionsUpdated", {
                        detail: {
                            timestamp,
                            questionId
                        }
                    }));
                }
            }
            if (!(options === null || options === void 0 ? void 0 : options.batchReview)) {
                setShowNewQuestion(false);
                setEditingId(null);
                setViewingId(null);
                setParsedMarkdownData(null);
            }
            return true;
        } catch (err) {
            console.error("Failed to save question:", err);
            setError((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getApiErrorMessage"])(err, "Failed to save question"));
            toast({
                title: "Error",
                description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getApiErrorMessage"])(err, "Unknown error during save"),
                variant: "destructive"
            });
            return false;
        }
    };
    const handleDeleteQuestion = async (id)=>{
        const isConfirmed = await confirm({
            title: "Delete Question",
            message: "Are you sure you want to delete this question? This action cannot be undone.",
            confirmText: "Delete",
            variant: "danger"
        });
        if (!isConfirmed) {
            return;
        }
        try {
            setError(null);
            await questionsService.delete(id);
            await loadQuestions(); // Reload to reflect deletion
        } catch (err) {
            console.error("Failed to delete question:", err);
            setError((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getApiErrorMessage"])(err, "Failed to delete question"));
            toast({
                title: "Error",
                description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getApiErrorMessage"])(err, "Failed to delete question"),
                variant: "destructive"
            });
        }
    };
    const handleBulkDeleteQuestions = async (ids)=>{
        if (ids.length === 0) return;
        const isConfirmed = await confirm({
            title: "Bulk Delete",
            message: "Are you sure you want to delete ".concat(ids.length, " question").concat(ids.length === 1 ? "" : "s", "? This cannot be undone."),
            confirmText: "Delete All",
            variant: "danger"
        });
        if (!isConfirmed) {
            return;
        }
        try {
            setError(null);
            await Promise.all(ids.map((id)=>questionsService.delete(id)));
            await loadQuestions();
            setSelectedQuestionIds([]);
            setIsSelectMode(false);
        } catch (err) {
            console.error("Failed to delete questions:", err);
            setError((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getApiErrorMessage"])(err, "Failed to delete questions"));
            toast({
                title: "Bulk Delete Failed",
                description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getApiErrorMessage"])(err, "Something went wrong."),
                variant: "destructive"
            });
        }
    };
    const handleMarkdownParsed = (questionData)=>{
        setParsedMarkdownData(questionData);
        setShowNewQuestion(true);
        setShowMarkdownUploader(false); // Hide uploader once parsed
        setEditingId(null);
        setViewingId(null);
    };
    const handleCreateManually = ()=>{
        setShowNewQuestion(true);
        setShowMarkdownUploader(false);
        setParsedMarkdownData(null);
        setEditingId(null);
        setViewingId(null);
        setShowNewQuestionMenu(false);
    };
    const handleUploadMarkdown = ()=>{
        setShowMarkdownUploader(true);
        setShowBulkUploader(false);
        setShowNewQuestion(false);
        setParsedMarkdownData(null);
        setEditingId(null);
        setViewingId(null);
        setShowNewQuestionMenu(false);
    };
    const handleBulkUploadMarkdown = ()=>{
        setShowBulkUploader(true);
        setShowMarkdownUploader(false);
        setShowNewQuestion(false);
        setParsedMarkdownData(null);
        setEditingId(null);
        setViewingId(null);
        setShowNewQuestionMenu(false);
    };
    const handleUploadDocx = ()=>{
        setShowDocxUploader(true);
        setShowBulkDocxUploader(false);
        setShowMarkdownUploader(false);
        setShowBulkUploader(false);
        setShowNewQuestion(false);
        setParsedMarkdownData(null);
        setEditingId(null);
        setViewingId(null);
        setShowNewQuestionMenu(false);
    };
    const handleBulkUploadDocx = ()=>{
        setShowBulkDocxUploader(true);
        setShowDocxUploader(false);
        setShowMarkdownUploader(false);
        setShowBulkUploader(false);
        setShowNewQuestion(false);
        setParsedMarkdownData(null);
        setEditingId(null);
        setViewingId(null);
        setShowNewQuestionMenu(false);
    };
    const handleDocxParsed = (questionData)=>{
        setParsedMarkdownData(questionData);
        setShowDocxUploader(false);
        setShowNewQuestion(true);
        setEditingId(null);
        setViewingId(null);
    };
    const handleQuestionBuilder = ()=>{
        setShowQuestionBuilder(true);
        setShowMarkdownUploader(false);
        setShowBulkUploader(false);
        setShowDocxUploader(false);
        setShowBulkDocxUploader(false);
        setShowNewQuestion(false);
        setParsedMarkdownData(null);
        setEditingId(null);
        setViewingId(null);
        setShowNewQuestionMenu(false);
    };
    const editingQuestion = editingId && (detailQuestion === null || detailQuestion === void 0 ? void 0 : detailQuestion.id) === editingId ? detailQuestion : null;
    const viewingQuestion = viewingId && (detailQuestion === null || detailQuestion === void 0 ? void 0 : detailQuestion.id) === viewingId ? detailQuestion : null;
    // Notify parent when viewing/editing changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminDashboard.useEffect": ()=>{
            const currentId = editingId || viewingId;
            if (!currentId) {
                onQuestionViewChange === null || onQuestionViewChange === void 0 ? void 0 : onQuestionViewChange(null, null, false);
                return;
            }
            const question = questions.find({
                "AdminDashboard.useEffect.question": (q)=>q.id === currentId
            }["AdminDashboard.useEffect.question"]);
            if (question) {
                // Use questionId if available, otherwise use the database id as fallback
                const questionId = question.questionId || question.id || null;
                const isViewing = !!viewingId && !editingId;
                onQuestionViewChange === null || onQuestionViewChange === void 0 ? void 0 : onQuestionViewChange(questionId, currentId, isViewing);
            } else {
                // Question not loaded yet, set to null
                onQuestionViewChange === null || onQuestionViewChange === void 0 ? void 0 : onQuestionViewChange(null, null, false);
            }
        }
    }["AdminDashboard.useEffect"], [
        editingId,
        viewingId,
        questions,
        onQuestionViewChange
    ]);
    // Handle close question view event from parent
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdminDashboard.useEffect": ()=>{
            const handleCloseQuestionView = {
                "AdminDashboard.useEffect.handleCloseQuestionView": ()=>{
                    setViewingId(null);
                    setEditingId(null);
                    // Notify parent that we're no longer viewing/editing
                    onQuestionViewChange === null || onQuestionViewChange === void 0 ? void 0 : onQuestionViewChange(null, null, false);
                }
            }["AdminDashboard.useEffect.handleCloseQuestionView"];
            const handleEditQuestion = {
                "AdminDashboard.useEffect.handleEditQuestion": (event)=>{
                    var _event_detail;
                    const questionId = (_event_detail = event.detail) === null || _event_detail === void 0 ? void 0 : _event_detail.questionId;
                    if (questionId) {
                        setEditingId(questionId);
                        setViewingId(null);
                    }
                }
            }["AdminDashboard.useEffect.handleEditQuestion"];
            window.addEventListener("closeQuestionView", handleCloseQuestionView);
            window.addEventListener("editQuestion", handleEditQuestion);
            return ({
                "AdminDashboard.useEffect": ()=>{
                    window.removeEventListener("closeQuestionView", handleCloseQuestionView);
                    window.removeEventListener("editQuestion", handleEditQuestion);
                }
            })["AdminDashboard.useEffect"];
        }
    }["AdminDashboard.useEffect"], [
        onQuestionViewChange
    ]);
    const displayedQuestions = questions;
    const bankStatCards = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AdminDashboard.useMemo[bankStatCards]": ()=>{
            const hasListFilters = systemFilter !== "all" || debouncedSearchTerm.trim().length > 0;
            var _questionStats_active;
            const totalActive = (_questionStats_active = questionStats === null || questionStats === void 0 ? void 0 : questionStats.active) !== null && _questionStats_active !== void 0 ? _questionStats_active : !hasListFilters ? pagination.total : null;
            const totalDisplay = statsLoading && questionStats == null && totalActive == null ? "…" : String(totalActive !== null && totalActive !== void 0 ? totalActive : "—");
            let optionSum = 0;
            questions.forEach({
                "AdminDashboard.useMemo[bankStatCards]": (q)=>{
                    var _q_options;
                    var _q_options_length;
                    optionSum += (_q_options_length = (_q_options = q.options) === null || _q_options === void 0 ? void 0 : _q_options.length) !== null && _q_options_length !== void 0 ? _q_options_length : 0;
                }
            }["AdminDashboard.useMemo[bankStatCards]"]);
            const avg = questions.length === 0 ? 0 : Math.round(optionSum / questions.length * 10) / 10;
            const systemsOnPage = new Set();
            const productsOnPage = new Set();
            questions.forEach({
                "AdminDashboard.useMemo[bankStatCards]": (q)=>{
                    var _q_system, _q_product;
                    if ((_q_system = q.system) === null || _q_system === void 0 ? void 0 : _q_system.trim()) systemsOnPage.add(q.system.trim());
                    if ((_q_product = q.product) === null || _q_product === void 0 ? void 0 : _q_product.trim()) productsOnPage.add(q.product.trim());
                }
            }["AdminDashboard.useMemo[bankStatCards]"]);
            return [
                {
                    id: "total",
                    title: t("questionGenerator.statTotal"),
                    value: totalDisplay,
                    hint: t("questionGenerator.statTotalHint")
                },
                {
                    id: "systems",
                    title: t("questionGenerator.statSystems"),
                    value: String(bankSystems.length || systemsOnPage.size)
                },
                {
                    id: "avgOptions",
                    title: t("questionGenerator.statAvgOptions"),
                    value: String(avg),
                    hint: t("questionGenerator.statAvgOptionsHint")
                },
                {
                    id: "products",
                    title: t("questionGenerator.statProducts"),
                    value: String(productsOnPage.size)
                }
            ];
        }
    }["AdminDashboard.useMemo[bankStatCards]"], [
        questions,
        t,
        questionStats,
        statsLoading,
        pagination.total,
        bankSystems.length,
        systemFilter,
        debouncedSearchTerm
    ]);
    if (loading && questions.length === 0 && !error) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-7xl mx-auto px-4 py-8",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                className: "p-12 bg-card dark:bg-gray-800 border-border dark:border-gray-700",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-muted-foreground dark:text-gray-400",
                        children: "Loading questions from database..."
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                        lineNumber: 1728,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                    lineNumber: 1727,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                lineNumber: 1726,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
            lineNumber: 1725,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "h-full flex flex-col overflow-hidden bg-background dark:bg-gray-900",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "px-4 py-8 flex-1 flex flex-col min-h-0 w-full",
            children: [
                error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-4 p-4 bg-destructive/10 dark:bg-destructive/20 border border-destructive/20 dark:border-destructive/30 rounded-lg",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-destructive dark:text-red-400",
                        children: error
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                        lineNumber: 1741,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                    lineNumber: 1740,
                    columnNumber: 9
                }, this),
                showMarkdownUploader && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-4",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$uploader$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                        onQuestionParsed: handleMarkdownParsed
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                        lineNumber: 1750,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                    lineNumber: 1749,
                    columnNumber: 9
                }, this),
                showBulkUploader && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-4 overflow-y-auto max-h-[calc(100vh-200px)]",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$bulk$2d$markdown$2d$uploader$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                        onQuestionsCreated: async (questionIds)=>{
                            // Reload questions after bulk creation
                            await loadQuestions();
                            toast({
                                title: "Success",
                                description: "Successfully created ".concat(questionIds.length, " question(s)!")
                            });
                        },
                        onQuestionEdit: (questionId)=>{
                            setEditingId(questionId);
                            setShowBulkUploader(false);
                            setShowNewQuestion(false);
                        },
                        onCancel: ()=>{
                            setShowBulkUploader(false);
                        }
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                        lineNumber: 1757,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                    lineNumber: 1756,
                    columnNumber: 9
                }, this),
                showDocxUploader && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-4",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$docx$2d$uploader$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                        onQuestionParsed: handleDocxParsed
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                        lineNumber: 1781,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                    lineNumber: 1780,
                    columnNumber: 9
                }, this),
                showQuestionBuilder && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-4 flex-1 min-h-0 overflow-hidden",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2d$uploader$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                        onSave: handleSaveQuestion,
                        onCancel: ()=>setShowQuestionBuilder(false)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                        lineNumber: 1788,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                    lineNumber: 1787,
                    columnNumber: 9
                }, this),
                showBulkDocxUploader && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mb-4 overflow-y-auto max-h-[calc(100vh-200px)]",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$bulk$2d$docx$2d$uploader$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                        onQuestionsCreated: async (questionIds)=>{
                            // Reload questions after bulk creation
                            await loadQuestions();
                            toast({
                                title: "Success",
                                description: "Successfully created ".concat(questionIds.length, " question(s)!")
                            });
                        },
                        onQuestionEdit: (questionId)=>{
                            setEditingId(questionId);
                            setShowBulkDocxUploader(false);
                            setShowNewQuestion(false);
                        },
                        onCancel: ()=>{
                            setShowBulkDocxUploader(false);
                        }
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                        lineNumber: 1798,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                    lineNumber: 1797,
                    columnNumber: 9
                }, this),
                showNewQuestion || editingId ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 min-h-0",
                    style: {
                        paddingTop: 0,
                        marginTop: 0
                    },
                    children: detailLoading && editingId ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                        className: "p-12 bg-card dark:bg-gray-800 border-border dark:border-gray-700",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-center text-muted-foreground dark:text-gray-400",
                            children: "Loading question…"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                            lineNumber: 1824,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                        lineNumber: 1823,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$creator$2f$QuestionCreator$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                        initialData: editingId && editingQuestion ? (()=>{
                            const converted = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$migration$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["convertOldQuestionToNew"])(editingQuestion);
                            return converted;
                        })() : parsedMarkdownData ? Array.isArray(parsedMarkdownData.stem) ? parsedMarkdownData : (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$migration$2d$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["convertOldQuestionToNew"])(parsedMarkdownData) : undefined,
                        onSave: handleSaveQuestion,
                        onCancel: ()=>{
                            setShowNewQuestion(false);
                            setShowMarkdownUploader(false);
                            setShowBulkUploader(false);
                            setShowDocxUploader(false);
                            setShowBulkDocxUploader(false);
                            setShowQuestionBuilder(false);
                            setEditingId(null);
                            setViewingId(null);
                            setParsedMarkdownData(null);
                            setShowNewQuestionMenu(false);
                        },
                        onPreviewModeChange: onEditorPreviewModeChange
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                        lineNumber: 1827,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                    lineNumber: 1821,
                    columnNumber: 9
                }, this) : viewingId ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 min-h-0",
                    style: {
                        paddingTop: 0,
                        marginTop: 0
                    },
                    children: detailLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                        className: "p-12 bg-card dark:bg-gray-800 border-border dark:border-gray-700",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-center text-muted-foreground dark:text-gray-400",
                            children: "Loading question…"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                            lineNumber: 1861,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                        lineNumber: 1860,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$admin$2d$question$2d$view$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                        question: viewingQuestion,
                        onEdit: ()=>{
                            setEditingId(viewingId);
                            setViewingId(null);
                        },
                        onCancel: ()=>{
                            setViewingId(null);
                        }
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                        lineNumber: 1864,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                    lineNumber: 1858,
                    columnNumber: 9
                }, this) : !showMarkdownUploader && !showBulkUploader && !showDocxUploader && !showBulkDocxUploader && !showQuestionBuilder ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 min-h-0 overflow-y-auto overflow-x-hidden",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$QuestionBankListHeader$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["QuestionBankListHeader"], {
                            title: t("questionGenerator.bankTitle"),
                            subtitle: t("questionGenerator.bankSubtitle"),
                            statCards: bankStatCards,
                            systems: bankSystems,
                            systemFilter: systemFilter,
                            onSystemChange: (value)=>{
                                setSystemFilter(value);
                                setCurrentPage(1);
                            },
                            allLabel: t("questionGenerator.filterAll"),
                            presentationLabel: t("questionGenerator.filterPresentation")
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                            lineNumber: 1878,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-4 flex flex-nowrap items-center justify-between gap-3 min-w-0 pt-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-muted-foreground dark:text-gray-400 min-w-0 shrink",
                                    children: [
                                        isRefreshing ? "Refreshing…" : null,
                                        pagination.total === 0 ? "No questions yet" : displayedQuestions.length === 0 ? "No questions match your search or system filter" : "Showing ".concat((pagination.page - 1) * pagination.limit + 1, "–").concat(Math.min(pagination.page * pagination.limit, pagination.total), " of ").concat(pagination.total, " questions")
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                                    lineNumber: 1893,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-nowrap items-center gap-3 sm:gap-4 shrink-0 pl-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative isolate",
                                            ref: menuRef,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                    type: "button",
                                                    size: "lg",
                                                    onClick: ()=>setShowNewQuestionMenu(!showNewQuestionMenu),
                                                    className: "bg-primary text-primary-foreground font-semibold shadow-md shadow-primary/20 ring-1 ring-primary/40 ring-offset-2 ring-offset-background hover:shadow-lg hover:shadow-primary/25 dark:ring-offset-gray-900",
                                                    children: "+ New Question"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                                                    lineNumber: 1903,
                                                    columnNumber: 17
                                                }, this),
                                                showNewQuestionMenu && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "absolute right-0 mt-2 w-56 bg-card dark:bg-gray-800 border border-border dark:border-gray-700 rounded-lg shadow-lg z-50",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "py-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: handleBulkUploadMarkdown,
                                                                className: "w-full text-left px-4 py-2 text-sm text-foreground dark:text-gray-100 hover:bg-muted dark:hover:bg-gray-700 transition-colors",
                                                                children: "Upload Markdown Questions"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                                                                lineNumber: 1914,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: handleBulkUploadDocx,
                                                                className: "text-left px-4 py-2 text-sm text-foreground dark:text-gray-100 hover:bg-muted dark:hover:bg-gray-700 transition-colors w-full",
                                                                children: "Upload DOCX Questions"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                                                                lineNumber: 1921,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: handleQuestionBuilder,
                                                                className: "w-full text-left px-4 py-2 text-sm text-foreground dark:text-gray-100 hover:bg-muted dark:hover:bg-gray-700 transition-colors",
                                                                children: "Question Builder"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                                                                lineNumber: 1928,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "border-t border-border dark:border-gray-700 my-1"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                                                                lineNumber: 1935,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: handleCreateManually,
                                                                className: "w-full text-left px-4 py-2 text-sm text-foreground dark:text-gray-100 hover:bg-muted dark:hover:bg-gray-700 transition-colors",
                                                                children: "✏️ Create Question Manually"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                                                                lineNumber: 1936,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                                                        lineNumber: 1913,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                                                    lineNumber: 1912,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                                            lineNumber: 1902,
                                            columnNumber: 15
                                        }, this),
                                        !isSelectMode ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                            type: "button",
                                            variant: "outline",
                                            size: "sm",
                                            onClick: ()=>{
                                                setIsSelectMode(true);
                                                setSelectedQuestionIds([]);
                                            },
                                            className: "border-border dark:border-gray-700 text-foreground dark:text-gray-100 hover:bg-muted dark:hover:bg-gray-700",
                                            children: "Select"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                                            lineNumber: 1948,
                                            columnNumber: 17
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                    type: "button",
                                                    variant: "outline",
                                                    size: "sm",
                                                    onClick: ()=>{
                                                        setIsSelectMode(false);
                                                        setSelectedQuestionIds([]);
                                                    },
                                                    className: "border-border dark:border-gray-700 text-foreground dark:text-gray-100",
                                                    children: "Cancel"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                                                    lineNumber: 1962,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                                    type: "button",
                                                    variant: "outline",
                                                    size: "sm",
                                                    disabled: selectedQuestionIds.length === 0,
                                                    onClick: ()=>handleBulkDeleteQuestions(selectedQuestionIds),
                                                    className: "text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/30 border-red-300 dark:border-red-800 disabled:opacity-50",
                                                    children: [
                                                        "Delete selected (",
                                                        selectedQuestionIds.length,
                                                        ")"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                                                    lineNumber: 1974,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                                    lineNumber: 1901,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                            lineNumber: 1892,
                            columnNumber: 11
                        }, this),
                        displayedQuestions.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                            className: "p-12 bg-card dark:bg-gray-800 border-border dark:border-gray-700",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-muted-foreground dark:text-gray-400 mb-4",
                                        children: questions.length === 0 ? "Get started by creating a question or uploading a batch." : "Try adjusting your search or system filter."
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                                        lineNumber: 1992,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                        onClick: handleCreateManually,
                                        variant: "outline",
                                        className: "border-border dark:border-gray-700 text-foreground dark:text-gray-100 hover:bg-muted dark:hover:bg-gray-700",
                                        children: questions.length === 0 ? "Create first question" : "New question"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                                        lineNumber: 1997,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                                lineNumber: 1991,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                            lineNumber: 1990,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$list$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                            questions: displayedQuestions,
                            onEdit: (id)=>{
                                setEditingId(id);
                                setViewingId(null);
                                setShowNewQuestion(false);
                            },
                            onView: (id)=>{
                                setViewingId(id);
                                setEditingId(null);
                                setShowNewQuestion(false);
                            },
                            onDelete: handleDeleteQuestion,
                            selectionMode: isSelectMode,
                            selectedIds: selectedQuestionIds,
                            onSelectionChange: setSelectedQuestionIds
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                            lineNumber: 2007,
                            columnNumber: 13
                        }, this),
                        pagination.totalPages > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-6 flex flex-wrap items-center justify-center gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    type: "button",
                                    variant: "outline",
                                    size: "sm",
                                    disabled: currentPage <= 1 || loading || isRefreshing,
                                    onClick: ()=>setCurrentPage((p)=>Math.max(1, p - 1)),
                                    children: "Previous"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                                    lineNumber: 2028,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-sm text-muted-foreground dark:text-gray-400",
                                    children: [
                                        "Page ",
                                        pagination.page,
                                        " of ",
                                        pagination.totalPages
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                                    lineNumber: 2037,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    type: "button",
                                    variant: "outline",
                                    size: "sm",
                                    disabled: currentPage >= pagination.totalPages || loading || isRefreshing,
                                    onClick: ()=>setCurrentPage((p)=>p + 1),
                                    children: "Next"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                                    lineNumber: 2040,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                            lineNumber: 2027,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
                    lineNumber: 1877,
                    columnNumber: 9
                }, this) : null
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
            lineNumber: 1737,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx",
        lineNumber: 1736,
        columnNumber: 5
    }, this);
}
_s(AdminDashboard, "szFDdKuKOexH701P7k5cHfQeQNE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LanguageContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["useLanguage"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useToast"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useConfirm$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useConfirm"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LayoutHeaderLeadingContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["useLayoutHeaderLeading"]
    ];
});
_c = AdminDashboard;
var _c;
__turbopack_context__.k.register(_c, "AdminDashboard");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=frontent-next_src_app_components_question-generator_admin-dashboard_tsx_6e174ddb._.js.map