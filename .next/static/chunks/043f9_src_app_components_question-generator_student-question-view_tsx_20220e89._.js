(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>StudentQuestionView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/navigation.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/use-toast.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/alert-dialog.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$panel$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/question-panel.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$explanation$2d$panel$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/explanation-panel.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/questions/questions.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$papers$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/assessments/question-papers.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$paper$2d$questions$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/assessments/question-paper-questions.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useSubscriptionUpgradeModal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/hooks/useSubscriptionUpgradeModal.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/api-http-error.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/link.js [client] (ecmascript)");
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
function parseQuestionTags(tags) {
    let storedQuestionId = null;
    let storedMcqTitle = null;
    const filteredTags = [];
    const tagList = Array.isArray(tags) ? tags : [];
    for (const tag of tagList){
        if (typeof tag !== "string") continue;
        if (tag.startsWith("__questionId:")) {
            storedQuestionId = tag.replace("__questionId:", "");
        } else if (tag.startsWith("__mcqTitle:")) {
            storedMcqTitle = tag.replace("__mcqTitle:", "").trim();
        } else if (!tag.startsWith("__")) {
            filteredTags.push(tag);
        }
    }
    return {
        storedQuestionId,
        storedMcqTitle,
        filteredTags
    };
}
function StudentQuestionView() {
    _s();
    const { toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useToast"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [selectedAnswer, setSelectedAnswer] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [answered, setAnswered] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [currentQuestionIndex, setCurrentQuestionIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [questions, setQuestions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showEndTestDialog, setShowEndTestDialog] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isEndingTest, setIsEndingTest] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [accessBlocked, setAccessBlocked] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [answers, setAnswers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [markedQuestions, setMarkedQuestions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [questionPaperQuestionIds, setQuestionPaperQuestionIds] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [questionStartTimes, setQuestionStartTimes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [questionTimeSpent, setQuestionTimeSpent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({});
    const questionsService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["QuestionsService"]();
    const questionPapersService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$papers$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["QuestionPapersService"]();
    const questionPaperQuestionsService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$paper$2d$questions$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["QuestionPaperQuestionsService"]();
    const { handleSubscriptionError, openUpgrade, UpgradeModal, hasAccess: hasQbankAccess } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useSubscriptionUpgradeModal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["useStudyFeatureGate"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useSubscriptionUpgradeModal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["STUDY_FEATURE_KEYS"].questionBank, "Question Bank");
    const blockForMissingQbankAccess = (err)=>{
        if (err) handleSubscriptionError(err, "Question Bank");
        else openUpgrade();
        setAccessBlocked(true);
        setError(null);
        setQuestions([]);
    };
    // #region agent log
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StudentQuestionView.useEffect": ()=>{
            const measureLayout = {
                "StudentQuestionView.useEffect.measureLayout": ()=>{
                    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
                    ;
                    const mainContainer = document.querySelector('[data-testid="student-question-view"]');
                    const header = document.querySelector('[data-testid="student-question-header"]');
                    const contentArea = document.querySelector('[data-testid="student-question-content"]');
                    const grid = document.querySelector('[data-testid="student-question-grid"]');
                    const leftColumn = document.querySelector('[data-testid="student-question-left"]');
                    const navButtons = document.querySelector('[data-testid="student-question-nav"]');
                    const measurements = {
                        viewportHeight: window.innerHeight,
                        viewportWidth: window.innerWidth,
                        mainContainerHeight: (mainContainer === null || mainContainer === void 0 ? void 0 : mainContainer.offsetHeight) || 0,
                        mainContainerScrollHeight: (mainContainer === null || mainContainer === void 0 ? void 0 : mainContainer.scrollHeight) || 0,
                        headerHeight: (header === null || header === void 0 ? void 0 : header.offsetHeight) || 0,
                        contentAreaHeight: (contentArea === null || contentArea === void 0 ? void 0 : contentArea.offsetHeight) || 0,
                        contentAreaScrollHeight: (contentArea === null || contentArea === void 0 ? void 0 : contentArea.scrollHeight) || 0,
                        gridHeight: (grid === null || grid === void 0 ? void 0 : grid.offsetHeight) || 0,
                        gridScrollHeight: (grid === null || grid === void 0 ? void 0 : grid.scrollHeight) || 0,
                        leftColumnHeight: (leftColumn === null || leftColumn === void 0 ? void 0 : leftColumn.offsetHeight) || 0,
                        leftColumnScrollHeight: (leftColumn === null || leftColumn === void 0 ? void 0 : leftColumn.scrollHeight) || 0,
                        navButtonsHeight: (navButtons === null || navButtons === void 0 ? void 0 : navButtons.offsetHeight) || 0,
                        documentScrollY: window.scrollY,
                        documentScrollHeight: document.documentElement.scrollHeight,
                        documentClientHeight: document.documentElement.clientHeight
                    };
                    fetch("http://127.0.0.1:7243/ingest/dd4f1a30-0aa3-4851-b0c4-b4c06fa5c388", {
                        method: "POST",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            location: "student-question-view.tsx:measureLayout",
                            message: "Layout measurements",
                            data: measurements,
                            timestamp: Date.now(),
                            sessionId: "debug-session",
                            runId: "run1",
                            hypothesisId: "A,B,C,D,E"
                        })
                    }).catch({
                        "StudentQuestionView.useEffect.measureLayout": ()=>{}
                    }["StudentQuestionView.useEffect.measureLayout"]);
                }
            }["StudentQuestionView.useEffect.measureLayout"];
            measureLayout();
            const timeoutId = setTimeout(measureLayout, 100);
            window.addEventListener("resize", measureLayout);
            return ({
                "StudentQuestionView.useEffect": ()=>{
                    clearTimeout(timeoutId);
                    window.removeEventListener("resize", measureLayout);
                }
            })["StudentQuestionView.useEffect"];
        }
    }["StudentQuestionView.useEffect"], [
        currentQuestionIndex,
        answered
    ]);
    // #endregion
    // Helper function to get URL search params
    const getSearchParams = ()=>{
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        return new URLSearchParams(window.location.search);
    };
    // Transform backend question to frontend format
    const transformBackendToFrontend = (backendQuestion)=>{
        var _backendQuestion_system;
        if (!backendQuestion) {
            throw new Error("Backend question is null or undefined");
        }
        const choices = Array.isArray(backendQuestion.choices) ? backendQuestion.choices : [];
        if (choices.length === 0) {
            console.warn("⚠️ Question ".concat(backendQuestion.id, " has no choices"));
        }
        const options = choices.map((choice, index)=>({
                label: String.fromCharCode(65 + index),
                value: String.fromCharCode(65 + index),
                text: choice.text || "",
                correct: choice.isCorrect || false
            }));
        // Transform explanation blocks
        const explanationBlocks = Array.isArray(backendQuestion.explanationBlocks) ? backendQuestion.explanationBlocks : [];
        const explanation = explanationBlocks.map((block)=>{
            if (!block) return null;
            // Check for per-answer-explanation placeholder FIRST, before processing TEXT blocks
            // This handles blocks saved as TEXT with placeholder marker
            if (block.type === "PER_ANSWER_EXPLANATION" || block.data && (block.data.placeholder === true || block.data.isPerAnswerExplanation === true)) {
                // Handle PER-ANSWER-EXPLANATION placeholder blocks
                return {
                    id: block.id || "per-answer-".concat(Math.random()),
                    type: "per-answer-explanation",
                    data: {
                        placeholder: true
                    }
                };
            }
            if (block.type === "TEXT") {
                // Handle TEXT blocks - preserve both HTML and markdown for backward compatibility
                const blockData = block.data || {};
                return {
                    id: block.id || "text-".concat(Math.random()),
                    type: "text",
                    data: {
                        // Preserve HTML if it exists
                        html: blockData.html || "",
                        // Preserve markdown as fallback (for old questions or conversion)
                        markdown: blockData.markdown || blockData.content || (typeof blockData === "string" ? blockData : ""),
                        // Keep other fields for backward compatibility
                        ...blockData
                    }
                };
            } else if (block.type === "TABLE") {
                // Handle TABLE blocks
                return {
                    id: block.id || "table-".concat(Math.random()),
                    type: "table",
                    data: block.data || {}
                };
            } else if (block.type === "IMAGES") {
                // Handle IMAGES blocks
                return {
                    id: block.id || "images-".concat(Math.random()),
                    type: "images",
                    data: block.data || {}
                };
            } else {
                // Default to text
                return {
                    id: block.id || "block-".concat(Math.random()),
                    type: "text",
                    data: block.data || {}
                };
            }
        }).filter((block)=>block !== null);
        // Transform per-answer explanations - preserve block structure for rich content
        const perAnswerExplanations = {};
        if (backendQuestion.perAnswerExplanations && Array.isArray(backendQuestion.perAnswerExplanations)) {
            for (const pae of backendQuestion.perAnswerExplanations){
                if (!pae || !pae.choiceLabel) continue;
                const blocks = Array.isArray(pae.blocks) ? pae.blocks : [];
                // Check if we have rich content blocks (TABLE, IMAGES) or just TEXT
                const hasRichContent = blocks.some((b)=>b && (b.type === "TABLE" || b.type === "IMAGES"));
                if (hasRichContent) {
                    // Transform to frontend block format
                    const transformedBlocks = blocks.filter((b)=>b != null).map((b)=>{
                        if (b.type === "TEXT") {
                            // Preserve HTML and markdown from block data
                            const blockData = b.data || {};
                            return {
                                id: b.id || "text-".concat(Math.random()),
                                type: "text",
                                data: {
                                    html: blockData.html || "",
                                    markdown: blockData.markdown || "",
                                    ...blockData
                                }
                            };
                        } else if (b.type === "TABLE") {
                            // Handle TABLE blocks - ensure tableHtml is present
                            const blockData = b.data || {};
                            // Use tableHtml if available, otherwise use html
                            if (!blockData.tableHtml && blockData.html) {
                                blockData.tableHtml = blockData.html;
                            }
                            return {
                                id: b.id || "table-".concat(Math.random()),
                                type: "table",
                                data: blockData
                            };
                        } else if (b.type === "IMAGES") {
                            return {
                                id: b.id || "images-".concat(Math.random()),
                                type: "images",
                                data: b.data || {}
                            };
                        }
                        return null;
                    }).filter((b)=>b !== null);
                    if (transformedBlocks.length > 0) {
                        perAnswerExplanations[pae.choiceLabel] = transformedBlocks;
                    }
                } else {
                    // Simple text explanation - preserve as blocks with HTML
                    const transformedBlocks = blocks.filter((b)=>b != null && b.type === "TEXT").map((b)=>{
                        const blockData = b.data || {};
                        return {
                            id: b.id || "text-".concat(Math.random()),
                            type: "text",
                            data: {
                                html: blockData.html || "",
                                markdown: blockData.markdown || "",
                                ...blockData
                            }
                        };
                    });
                    if (transformedBlocks.length > 0) {
                        perAnswerExplanations[pae.choiceLabel] = transformedBlocks;
                    }
                }
            }
        }
        // Transform question stem blocks from backend format to frontend format
        // Match the logic from admin-dashboard.tsx for consistency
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
                id: block.id || "block-".concat(Date.now(), "-").concat(index),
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
        const { storedQuestionId, storedMcqTitle, filteredTags } = parseQuestionTags(backendQuestion.tags);
        // Generate questionId based on system and topic (same logic as edit mode)
        // Only generate if not stored in tags
        const generateQuestionId = ()=>{
            var _backendQuestion_system, _backendQuestion_topic;
            const system = ((_backendQuestion_system = backendQuestion.system) === null || _backendQuestion_system === void 0 ? void 0 : _backendQuestion_system.name) || backendQuestion.system || "";
            const topicId = backendQuestion.topicId || ((_backendQuestion_topic = backendQuestion.topic) === null || _backendQuestion_topic === void 0 ? void 0 : _backendQuestion_topic.id) || "";
            if (!system && !topicId) {
                return null;
            }
            // Get abbreviations from names
            const systemAbbr = system ? system.split(" ").map((word)=>word.charAt(0).toUpperCase()).join("").substring(0, 4) : "SYS";
            // Use last 4 characters of topic ID as unique identifier
            const topicAbbr = topicId ? topicId.slice(-4).toUpperCase() : "TOP";
            return "Q-".concat(systemAbbr, "-").concat(topicAbbr);
        };
        return {
            id: backendQuestion.id,
            questionId: storedQuestionId || generateQuestionId(),
            stem: backendQuestion.question || "",
            questionStemBlocks,
            system: ((_backendQuestion_system = backendQuestion.system) === null || _backendQuestion_system === void 0 ? void 0 : _backendQuestion_system.name) || backendQuestion.system || "",
            topic: backendQuestion.topic,
            topicId: backendQuestion.topicId,
            mcqTitle: storedMcqTitle || backendQuestion.title || "",
            options,
            explanation,
            perAnswerExplanations,
            tags: filteredTags
        };
    };
    // Restore selected answer when question changes and track time
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StudentQuestionView.useEffect": ()=>{
            if (questions.length > 0 && currentQuestionIndex < questions.length) {
                const currentQuestion = questions[currentQuestionIndex];
                if (currentQuestion) {
                    const savedAnswer = answers[currentQuestion.id];
                    setSelectedAnswer(savedAnswer || null);
                    setAnswered(!!savedAnswer);
                    // Track start time for current question
                    const now = Date.now();
                    setQuestionStartTimes({
                        "StudentQuestionView.useEffect": (prev)=>{
                            // If this question hasn't been viewed before, record the start time
                            if (!prev[currentQuestion.id]) {
                                return {
                                    ...prev,
                                    [currentQuestion.id]: now
                                };
                            }
                            return prev;
                        }
                    }["StudentQuestionView.useEffect"]);
                }
            }
        }
    }["StudentQuestionView.useEffect"], [
        currentQuestionIndex,
        questions,
        answers
    ]);
    // Track time spent when leaving a question
    const recordTimeSpent = (questionId)=>{
        const startTime = questionStartTimes[questionId];
        if (startTime) {
            const timeSpent = Math.floor((Date.now() - startTime) / 1000) // Convert to seconds
            ;
            setQuestionTimeSpent((prev)=>{
                // Accumulate time if question was visited multiple times
                const existingTime = prev[questionId] || 0;
                return {
                    ...prev,
                    [questionId]: existingTime + timeSpent
                };
            });
            // Reset start time for this question
            setQuestionStartTimes((prev)=>{
                const updated = {
                    ...prev
                };
                delete updated[questionId];
                return updated;
            });
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StudentQuestionView.useEffect": ()=>{
            void loadQuestions().catch({
                "StudentQuestionView.useEffect": ()=>{}
            }["StudentQuestionView.useEffect"]);
        }
    }["StudentQuestionView.useEffect"], []);
    const loadQuestions = async ()=>{
        try {
            setLoading(true);
            setError(null);
            setAccessBlocked(false);
            // Check if auth token exists
            const token = ("TURBOPACK compile-time truthy", 1) ? localStorage.getItem("authToken") : "TURBOPACK unreachable";
            if (!token) {
                console.warn("⚠️ No auth token found. Questions endpoint requires authentication.");
                setError("Authentication required. Please log in to view questions.");
                setQuestions([]);
                setLoading(false);
                return;
            }
            // Check for filter parameters in URL
            const searchParams = getSearchParams();
            const questionPaperIdParam = searchParams.get("questionPaperId");
            const tagIdsParam = searchParams.get("tagIds");
            const systemIdsParam = searchParams.get("systemIds");
            const subjectIdsParam = searchParams.get("subjectIds") // Deprecated, but keep for fallback if needed during transition
            ;
            const topicIdsParam = searchParams.get("topicIds");
            const subtopicIdsParam = searchParams.get("subtopicIds");
            const poolParam = searchParams.get("pool");
            const markedParam = searchParams.get("marked");
            const limitParam = searchParams.get("limit");
            let allQuestions = [];
            // If questionPaperId is provided, load from saved test
            if (questionPaperIdParam) {
                var _this, _this1;
                // Fetch question paper questions
                const questionsResponse = await questionPaperQuestionsService.getQuestionPaperQuestions({
                    questionPaperId: questionPaperIdParam
                });
                // Handle paginated response
                let questionPaperQuestions = Array.isArray(questionsResponse) ? questionsResponse : ((_this = questionsResponse) === null || _this === void 0 ? void 0 : _this.data) || [];
                // If paginated, fetch all pages
                if (!Array.isArray(questionsResponse) && ((_this1 = questionsResponse) === null || _this1 === void 0 ? void 0 : _this1.pagination)) {
                    const pagination = questionsResponse.pagination;
                    let page = 2;
                    while(page <= pagination.totalPages){
                        var _this2;
                        const nextPage = await questionPaperQuestionsService.getQuestionPaperQuestions({
                            questionPaperId: questionPaperIdParam,
                            page
                        });
                        const nextPageData = Array.isArray(nextPage) ? nextPage : ((_this2 = nextPage) === null || _this2 === void 0 ? void 0 : _this2.data) || [];
                        questionPaperQuestions = [
                            ...questionPaperQuestions,
                            ...nextPageData
                        ];
                        page++;
                    }
                }
                // Sort by order to maintain question sequence
                questionPaperQuestions.sort((a, b)=>(a.order || 0) - (b.order || 0));
                // Extract question IDs and restore answers, marked status, and question paper question IDs
                const questionIds = questionPaperQuestions.map((qpq)=>qpq.questionId);
                const restoredAnswers = {};
                const restoredMarked = new Set();
                const restoredQPQIds = {};
                questionPaperQuestions.forEach((qpq)=>{
                    if (qpq.userAnswer) {
                        restoredAnswers[qpq.questionId] = qpq.userAnswer;
                    }
                    // Explicitly check for true (handle boolean, string "true", or 1)
                    const isMarked = qpq.markedForReview === true || qpq.markedForReview === "true" || qpq.markedForReview === 1;
                    if (isMarked) {
                        restoredMarked.add(qpq.questionId);
                    } else {
                        // Explicitly handle false values - question is NOT marked
                        const isUnmarked = qpq.markedForReview === false || qpq.markedForReview === "false" || qpq.markedForReview === 0;
                        if (isUnmarked) {
                            // Ensure question is NOT in the marked set (explicitly remove if it was there)
                            restoredMarked.delete(qpq.questionId);
                        } else if (qpq.markedForReview !== null && qpq.markedForReview !== undefined) {
                            // Log unexpected values (neither true nor false)
                            console.warn("⚠️ Unexpected markedForReview value for question ".concat(qpq.questionId, ":"), qpq.markedForReview, typeof qpq.markedForReview);
                        }
                    }
                    restoredQPQIds[qpq.questionId] = qpq.id;
                });
                setMarkedQuestions(restoredMarked);
                setQuestionPaperQuestionIds(restoredQPQIds);
                // Update answers state
                setAnswers(restoredAnswers);
                // Fetch full question details — probe first to avoid dozens of parallel 403s
                if (questionIds.length > 0) {
                    try {
                        const first = await questionsService.getQuestion(questionIds[0]);
                        if (questionIds.length === 1) {
                            allQuestions = [
                                first
                            ];
                        } else {
                            const rest = await Promise.all(questionIds.slice(1).map((id)=>questionsService.getQuestion(id)));
                            allQuestions = [
                                first,
                                ...rest
                            ];
                        }
                    } catch (err) {
                        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["isSubscriptionUpgradeRequiredError"])(err)) {
                            blockForMissingQbankAccess(err);
                            return;
                        }
                        throw err;
                    }
                }
            } else {
                // Original logic for loading from filters or all questions
                const hasFilters = tagIdsParam || systemIdsParam || topicIdsParam;
                if (hasFilters) {
                    // Use filtered questions endpoint
                    const filters = {};
                    if (tagIdsParam) {
                        filters.tagIds = tagIdsParam.split(",").filter((id)=>id.trim());
                    }
                    if (systemIdsParam) {
                        filters.systemIds = systemIdsParam.split(",").filter((id)=>id.trim());
                    }
                    if (topicIdsParam) {
                        filters.topicIds = topicIdsParam.split(",").filter((id)=>id.trim());
                    }
                    if (subtopicIdsParam) {
                        filters.subtopicIds = subtopicIdsParam.split(",").filter((id)=>id.trim());
                    }
                    if (limitParam) {
                        filters.limit = parseInt(limitParam, 10);
                    } else {
                        filters.limit = 100;
                    }
                    if (poolParam) {
                        if (poolParam === "marked") {
                            // Legacy support: if pool="marked", treat it as marked=true
                            filters.marked = true;
                        } else {
                            // Set pool for other types
                            filters.pool = poolParam;
                        }
                    }
                    if (markedParam === "true") {
                        filters.marked = true;
                    }
                    console.log("📋 Filter parameters:", filters);
                    allQuestions = await questionsService.getFilteredQuestions(filters);
                    console.log("✅ Loaded ".concat(allQuestions.length, " filtered questions"));
                } else {
                    // Use regular questions endpoint (load all)
                    console.log("🔍 Starting to load all questions from database...");
                    const cacheBuster = Date.now();
                    let page = 1;
                    const limit = 100;
                    let hasMore = true;
                    while(hasMore && page <= 10){
                        var _this3;
                        console.log("📄 Fetching page ".concat(page, "..."));
                        const response = await questionsService.getQuestions({
                            status: "ACTIVE",
                            page,
                            limit,
                            sortBy: "createdAt",
                            sortOrder: "asc",
                            _t: cacheBuster
                        });
                        const questionsData = Array.isArray(response) ? response : ((_this3 = response) === null || _this3 === void 0 ? void 0 : _this3.data) || [];
                        allQuestions = [
                            ...allQuestions,
                            ...questionsData
                        ];
                        if (Array.isArray(response)) {
                            hasMore = questionsData.length === limit;
                        } else {
                            var _this4;
                            const pagination = (_this4 = response) === null || _this4 === void 0 ? void 0 : _this4.pagination;
                            if (pagination) {
                                hasMore = page < pagination.totalPages;
                            } else {
                                hasMore = questionsData.length === limit;
                            }
                        }
                        if (questionsData.length === 0) {
                            hasMore = false;
                        }
                        page++;
                    }
                    console.log("✅ Loaded ".concat(allQuestions.length, " total questions from database"));
                }
            }
            if (allQuestions.length === 0) {
                setError("No questions found matching the selected filters.");
                setQuestions([]);
                setLoading(false);
                return;
            }
            const transformedQuestions = allQuestions.map((q, idx)=>{
                try {
                    return transformBackendToFrontend(q);
                } catch (transformErr) {
                    console.error("❌ Failed to transform question ".concat(idx, ":"), transformErr);
                    return null;
                }
            }).filter((q)=>q !== null);
            if (transformedQuestions.length === 0) {
                setError("Failed to process questions from database.");
                setQuestions([]);
            } else {
                setQuestions(transformedQuestions);
                // Check if questionPaperId exists in URL - if so, reload marked status from that paper
                const checkParams = getSearchParams();
                const existingQuestionPaperIdForCheck = checkParams.get("questionPaperId");
                if (existingQuestionPaperIdForCheck) {
                    // Reload marked status from the existing question paper
                    try {
                        // Fetch all question paper questions with pagination
                        let questionPaperQuestions = [];
                        let page = 1;
                        let hasMore = true;
                        while(hasMore){
                            var _this5;
                            const qpqResponse = await questionPaperQuestionsService.getQuestionPaperQuestions({
                                questionPaperId: existingQuestionPaperIdForCheck,
                                page
                            });
                            const qpqArray = Array.isArray(qpqResponse) ? qpqResponse : ((_this5 = qpqResponse) === null || _this5 === void 0 ? void 0 : _this5.data) || [];
                            questionPaperQuestions = [
                                ...questionPaperQuestions,
                                ...qpqArray
                            ];
                            // Check if there are more pages
                            if (Array.isArray(qpqResponse)) {
                                hasMore = false;
                            } else {
                                var _this6;
                                const pagination = (_this6 = qpqResponse) === null || _this6 === void 0 ? void 0 : _this6.pagination;
                                hasMore = pagination && page < pagination.totalPages;
                                page++;
                            }
                            if (qpqArray.length === 0) {
                                hasMore = false;
                            }
                        }
                        // Restore marked status and question paper question IDs
                        const restoredMarked = new Set();
                        const restoredQPQIds = {};
                        questionPaperQuestions.forEach((qpq)=>{
                            const isMarked = qpq.markedForReview === true || qpq.markedForReview === "true" || qpq.markedForReview === 1;
                            if (isMarked) {
                                restoredMarked.add(qpq.questionId);
                                console.log("✅ Restored marked status for question ".concat(qpq.questionId));
                            }
                            restoredQPQIds[qpq.questionId] = qpq.id;
                        });
                        console.log("📌 Restored ".concat(restoredMarked.size, " marked questions from question paper:"), Array.from(restoredMarked));
                        setMarkedQuestions(restoredMarked);
                        setQuestionPaperQuestionIds(restoredQPQIds);
                    } catch (error) {
                        console.error("Failed to reload marked status from question paper:", error);
                    }
                } else {
                    // Check if any questions were marked in previous tests (only when loading from filters, not from existing test)
                    // Only check for previously marked questions when creating a new test from filters
                    try {
                        const user = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getCurrentUser();
                        if (user && user.id && transformedQuestions.length > 0) {
                            console.log("🔍 Checking for previously marked questions...");
                            // Get all question paper questions for this user to find previously marked questions
                            const questionIds = transformedQuestions.map((q)=>q.id);
                            // Fetch all question papers for the user with pagination
                            let allQuestionPapers = [];
                            let page = 1;
                            let hasMore = true;
                            while(hasMore){
                                try {
                                    var _this7;
                                    const userQuestionPapers = await questionPapersService.getQuestionPapers({
                                        userId: user.id,
                                        page
                                    });
                                    const questionPaperArray = Array.isArray(userQuestionPapers) ? userQuestionPapers : ((_this7 = userQuestionPapers) === null || _this7 === void 0 ? void 0 : _this7.data) || [];
                                    allQuestionPapers = [
                                        ...allQuestionPapers,
                                        ...questionPaperArray
                                    ];
                                    // Check if there are more pages
                                    if (Array.isArray(userQuestionPapers)) {
                                        hasMore = false;
                                    } else {
                                        var _this8;
                                        const pagination = (_this8 = userQuestionPapers) === null || _this8 === void 0 ? void 0 : _this8.pagination;
                                        hasMore = pagination && page < pagination.totalPages;
                                        page++;
                                    }
                                    if (questionPaperArray.length === 0) {
                                        hasMore = false;
                                    }
                                } catch (error) {
                                    console.error("Failed to fetch question papers page ".concat(page, ":"), error);
                                    hasMore = false;
                                }
                            }
                            const questionPaperIds = allQuestionPapers.map((qp)=>qp.id);
                            if (questionPaperIds.length > 0) {
                                // Get all question paper questions for these question IDs
                                const allMarkedQuestions = new Set();
                                // Fetch question paper questions in batches with pagination
                                for (const questionPaperId of questionPaperIds){
                                    try {
                                        let qpqPage = 1;
                                        let qpqHasMore = true;
                                        while(qpqHasMore){
                                            var _this9;
                                            const qpqResponse = await questionPaperQuestionsService.getQuestionPaperQuestions({
                                                questionPaperId,
                                                page: qpqPage
                                            });
                                            const qpqArray = Array.isArray(qpqResponse) ? qpqResponse : ((_this9 = qpqResponse) === null || _this9 === void 0 ? void 0 : _this9.data) || [];
                                            // Check if any of our current questions were marked in this paper
                                            qpqArray.forEach((qpq)=>{
                                                if (questionIds.includes(qpq.questionId)) {
                                                    const isMarked = qpq.markedForReview === true || qpq.markedForReview === "true" || qpq.markedForReview === 1;
                                                    if (isMarked) {
                                                        allMarkedQuestions.add(qpq.questionId);
                                                    }
                                                }
                                            });
                                            // Check if there are more pages
                                            if (Array.isArray(qpqResponse)) {
                                                qpqHasMore = false;
                                            } else {
                                                var _this10;
                                                const pagination = (_this10 = qpqResponse) === null || _this10 === void 0 ? void 0 : _this10.pagination;
                                                qpqHasMore = pagination && qpqPage < pagination.totalPages;
                                                qpqPage++;
                                            }
                                            if (qpqArray.length === 0) {
                                                qpqHasMore = false;
                                            }
                                        }
                                    } catch (error) {
                                        console.error("Failed to fetch questions for paper ".concat(questionPaperId, ":"), error);
                                    }
                                }
                                if (allMarkedQuestions.size > 0) {
                                    console.log("📌 Found ".concat(allMarkedQuestions.size, " questions that were marked in previous tests:"), Array.from(allMarkedQuestions));
                                    // Merge with existing marked questions
                                    setMarkedQuestions((prev)=>{
                                        const merged = new Set(prev);
                                        allMarkedQuestions.forEach((id)=>merged.add(id));
                                        return merged;
                                    });
                                }
                            }
                        }
                    } catch (error) {
                        console.error("Failed to check for previously marked questions:", error);
                    // Don't block the UI if this fails
                    }
                }
                // If no questionPaperId exists yet, create one so marked status can be saved
                const params = getSearchParams();
                const existingQuestionPaperId = params.get("questionPaperId");
                if (!existingQuestionPaperId && transformedQuestions.length > 0) {
                    try {
                        const user = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getCurrentUser();
                        if (user && user.id) {
                            var _this11;
                            const questionPaper = await questionPapersService.createQuestionPaper({
                                userId: user.id,
                                name: "Practice Test - ".concat(new Date().toLocaleDateString()),
                                type: "practice",
                                totalQuestions: transformedQuestions.length,
                                isActive: true
                            });
                            const newQuestionPaperId = ((_this11 = questionPaper) === null || _this11 === void 0 ? void 0 : _this11.id) || questionPaper.id;
                            if (newQuestionPaperId) {
                                // Update URL to include questionPaperId
                                const currentUrl = new URL(window.location.href);
                                currentUrl.searchParams.set("questionPaperId", newQuestionPaperId);
                                window.history.replaceState({}, "", currentUrl.toString());
                                // Get current marked questions state (including previously marked ones)
                                // Use the marked questions that were already found above
                                const previouslyMarked = new Set();
                                // The marked questions state should already be updated from the check above
                                // We'll use a simple approach: check the current markedQuestions state
                                // But since state updates are async, we'll check directly from the database
                                try {
                                    // Fetch all question papers for the user with pagination
                                    let allQuestionPapers = [];
                                    let page = 1;
                                    let hasMore = true;
                                    while(hasMore){
                                        try {
                                            var _this12;
                                            const userQuestionPapers = await questionPapersService.getQuestionPapers({
                                                userId: user.id,
                                                page
                                            });
                                            const questionPaperArray = Array.isArray(userQuestionPapers) ? userQuestionPapers : ((_this12 = userQuestionPapers) === null || _this12 === void 0 ? void 0 : _this12.data) || [];
                                            allQuestionPapers = [
                                                ...allQuestionPapers,
                                                ...questionPaperArray
                                            ];
                                            // Check if there are more pages
                                            if (Array.isArray(userQuestionPapers)) {
                                                hasMore = false;
                                            } else {
                                                var _this13;
                                                const pagination = (_this13 = userQuestionPapers) === null || _this13 === void 0 ? void 0 : _this13.pagination;
                                                hasMore = pagination && page < pagination.totalPages;
                                                page++;
                                            }
                                            if (questionPaperArray.length === 0) {
                                                hasMore = false;
                                            }
                                        } catch (error) {
                                            console.error("Failed to fetch question papers page ".concat(page, ":"), error);
                                            hasMore = false;
                                        }
                                    }
                                    const questionPaperIds = allQuestionPapers.map((qp)=>qp.id).filter((id)=>id !== newQuestionPaperId) // Skip current paper
                                    ;
                                    for (const qpId of questionPaperIds){
                                        try {
                                            let qpqPage = 1;
                                            let qpqHasMore = true;
                                            while(qpqHasMore){
                                                var _this14;
                                                const qpqResponse = await questionPaperQuestionsService.getQuestionPaperQuestions({
                                                    questionPaperId: qpId,
                                                    page: qpqPage
                                                });
                                                const qpqArray = Array.isArray(qpqResponse) ? qpqResponse : ((_this14 = qpqResponse) === null || _this14 === void 0 ? void 0 : _this14.data) || [];
                                                qpqArray.forEach((qpq)=>{
                                                    if (transformedQuestions.some((q)=>q.id === qpq.questionId)) {
                                                        const isMarked = qpq.markedForReview === true || qpq.markedForReview === "true" || qpq.markedForReview === 1;
                                                        if (isMarked) {
                                                            previouslyMarked.add(qpq.questionId);
                                                        }
                                                    }
                                                });
                                                // Check if there are more pages
                                                if (Array.isArray(qpqResponse)) {
                                                    qpqHasMore = false;
                                                } else {
                                                    var _this15;
                                                    const pagination = (_this15 = qpqResponse) === null || _this15 === void 0 ? void 0 : _this15.pagination;
                                                    qpqHasMore = pagination && qpqPage < pagination.totalPages;
                                                    qpqPage++;
                                                }
                                                if (qpqArray.length === 0) {
                                                    qpqHasMore = false;
                                                }
                                            }
                                        } catch (error) {
                                        // Continue with other papers
                                        }
                                    }
                                } catch (error) {
                                // If this fails, just continue without preserving marked status
                                }
                                // Create question paper questions, preserving marked status from previous tests
                                await Promise.all(transformedQuestions.map(async (question, index)=>{
                                    try {
                                        var _this, _data, _this1;
                                        const wasMarkedInPreviousTest = previouslyMarked.has(question.id);
                                        const created = await questionPaperQuestionsService.createQuestionPaperQuestion({
                                            questionPaperId: newQuestionPaperId,
                                            questionId: question.id,
                                            order: index,
                                            markedForReview: wasMarkedInPreviousTest
                                        });
                                        const id = ((_this = created) === null || _this === void 0 ? void 0 : _this.id) || ((_this1 = created) === null || _this1 === void 0 ? void 0 : (_data = _this1.data) === null || _data === void 0 ? void 0 : _data.id) || (created === null || created === void 0 ? void 0 : created.id);
                                        if (id) {
                                            setQuestionPaperQuestionIds((prev)=>({
                                                    ...prev,
                                                    [question.id]: id
                                                }));
                                        }
                                        // Update marked questions state if this was marked in previous test
                                        if (wasMarkedInPreviousTest) {
                                            setMarkedQuestions((prev)=>{
                                                const updated = new Set(prev);
                                                updated.add(question.id);
                                                return updated;
                                            });
                                        }
                                    } catch (error) {
                                        var _error_message;
                                        // If already exists, fetch it
                                        if ((_error_message = error.message) === null || _error_message === void 0 ? void 0 : _error_message.includes("already exists")) {
                                            const existing = await questionPaperQuestionsService.getQuestionPaperQuestions({
                                                questionPaperId: newQuestionPaperId,
                                                questionId: question.id
                                            });
                                            const existingArray = Array.isArray(existing) ? existing : [];
                                            const existingQPQ = existingArray[0];
                                            if (existingQPQ) {
                                                setQuestionPaperQuestionIds((prev)=>({
                                                        ...prev,
                                                        [question.id]: existingQPQ.id
                                                    }));
                                                // Check if it was marked
                                                const isMarked = existingQPQ.markedForReview === true || typeof existingQPQ.markedForReview === "string" && existingQPQ.markedForReview === "true" || typeof existingQPQ.markedForReview === "number" && existingQPQ.markedForReview === 1;
                                                if (isMarked) {
                                                    setMarkedQuestions((prev)=>{
                                                        const updated = new Set(prev);
                                                        updated.add(question.id);
                                                        return updated;
                                                    });
                                                }
                                            }
                                        }
                                    }
                                }));
                                console.log("✅ Question paper created and questions initialized");
                            }
                        }
                    } catch (error) {
                        console.error("Failed to create question paper:", error);
                    // Don't block the UI if this fails
                    }
                }
            }
        } catch (err) {
            var _err_message, _err_message1, _err_message2, _err_message3, _err_message4, _err_message5;
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["isSubscriptionUpgradeRequiredError"])(err)) {
                blockForMissingQbankAccess(err);
                return;
            }
            console.error("❌ Failed to load questions:", err);
            let errorMessage = err.message || "Failed to load questions";
            if (((_err_message = err.message) === null || _err_message === void 0 ? void 0 : _err_message.includes("401")) || ((_err_message1 = err.message) === null || _err_message1 === void 0 ? void 0 : _err_message1.includes("Unauthorized"))) {
                errorMessage = "Authentication required. Please log in to view questions.";
            } else if (((_err_message2 = err.message) === null || _err_message2 === void 0 ? void 0 : _err_message2.includes("403")) || ((_err_message3 = err.message) === null || _err_message3 === void 0 ? void 0 : _err_message3.includes("Forbidden"))) {
                errorMessage = "You don't have permission to view questions.";
            } else if (((_err_message4 = err.message) === null || _err_message4 === void 0 ? void 0 : _err_message4.includes("Network")) || ((_err_message5 = err.message) === null || _err_message5 === void 0 ? void 0 : _err_message5.includes("fetch"))) {
                errorMessage = "Network error. Please check your connection.";
            }
            setAccessBlocked(false);
            setError(errorMessage);
            setQuestions([]);
        } finally{
            setLoading(false);
        }
    };
    const handleSelectAnswer = (option)=>{
        if (!answered) {
            setSelectedAnswer(option);
            setAnswered(true);
            // Save answer
            const currentQuestion = questions[currentQuestionIndex];
            if (currentQuestion) {
                setAnswers((prev)=>({
                        ...prev,
                        [currentQuestion.id]: option
                    }));
                // Save answer to database if question paper exists
                saveAnswerToDatabase(currentQuestion.id, option);
            }
        }
    };
    const handleToggleMark = async ()=>{
        const currentQuestion = questions[currentQuestionIndex];
        if (!currentQuestion) return;
        const isMarked = markedQuestions.has(currentQuestion.id);
        const newMarked = new Set(markedQuestions);
        if (isMarked) {
            newMarked.delete(currentQuestion.id);
        } else {
            newMarked.add(currentQuestion.id);
        }
        setMarkedQuestions(newMarked);
        // Save marked status to database
        await saveMarkedStatusToDatabase(currentQuestion.id, !isMarked);
    };
    const saveAnswerToDatabase = async (questionId, answer)=>{
        try {
            const params = getSearchParams();
            const questionPaperId = params.get("questionPaperId");
            if (!questionPaperId) return;
            const qpqId = questionPaperQuestionIds[questionId];
            if (!qpqId) return;
            const question = questions.find((q)=>q.id === questionId);
            if (!question) return;
            const correctOption = question.options.find((o)=>o.correct);
            const isCorrect = answer === (correctOption === null || correctOption === void 0 ? void 0 : correctOption.value) ? true : false;
            await questionPaperQuestionsService.updateQuestionPaperQuestion(qpqId, {
                userAnswer: answer,
                isCorrect: isCorrect,
                markedForReview: markedQuestions.has(questionId)
            });
        } catch (error) {
            console.error("Failed to save answer to database:", error);
        }
    };
    const saveMarkedStatusToDatabase = async (questionId, marked)=>{
        try {
            var _this, _data, _this1;
            const params = getSearchParams();
            const questionPaperId = params.get("questionPaperId");
            if (!questionPaperId) return;
            const qpqId = questionPaperQuestionIds[questionId];
            if (!qpqId) {
                // If question paper question doesn't exist yet, create it
                try {
                    var _this2, _data1, _this3;
                    const created = await questionPaperQuestionsService.createQuestionPaperQuestion({
                        questionPaperId,
                        questionId,
                        order: currentQuestionIndex,
                        markedForReview: marked
                    });
                    const id = ((_this2 = created) === null || _this2 === void 0 ? void 0 : _this2.id) || ((_this3 = created) === null || _this3 === void 0 ? void 0 : (_data1 = _this3.data) === null || _data1 === void 0 ? void 0 : _data1.id) || (created === null || created === void 0 ? void 0 : created.id);
                    if (id) {
                        setQuestionPaperQuestionIds((prev)=>({
                                ...prev,
                                [questionId]: id
                            }));
                    }
                } catch (error) {
                    var _error_message;
                    // If it already exists, try to update it
                    if ((_error_message = error.message) === null || _error_message === void 0 ? void 0 : _error_message.includes("already exists")) {
                        const existing = await questionPaperQuestionsService.getQuestionPaperQuestions({
                            questionPaperId,
                            questionId
                        });
                        const existingArray = Array.isArray(existing) ? existing : [];
                        const existingQPQ = existingArray[0];
                        if (existingQPQ) {
                            await questionPaperQuestionsService.updateQuestionPaperQuestion(existingQPQ.id, {
                                markedForReview: marked
                            });
                            setQuestionPaperQuestionIds((prev)=>({
                                    ...prev,
                                    [questionId]: existingQPQ.id
                                }));
                        }
                    }
                }
                return;
            }
            // Update existing question paper question
            const question = questions.find((q)=>q.id === questionId);
            const userAnswer = answers[questionId] || null;
            const correctOption = question === null || question === void 0 ? void 0 : question.options.find((o)=>o.correct);
            const isCorrect = userAnswer === (correctOption === null || correctOption === void 0 ? void 0 : correctOption.value) ? true : userAnswer ? false : null;
            // Explicitly include markedForReview even if false to ensure it's sent to the backend
            const updatePayload = {
                markedForReview: marked
            };
            // Only include userAnswer and isCorrect if they have values
            if (userAnswer) {
                updatePayload.userAnswer = userAnswer;
            }
            if (isCorrect !== null && isCorrect !== undefined) {
                updatePayload.isCorrect = isCorrect;
            }
            const updated = await questionPaperQuestionsService.updateQuestionPaperQuestion(qpqId, updatePayload);
            var _markedForReview;
            // Check the returned value from the update
            const returnedMarked = (_markedForReview = (_this = updated) === null || _this === void 0 ? void 0 : _this.markedForReview) !== null && _markedForReview !== void 0 ? _markedForReview : (_this1 = updated) === null || _this1 === void 0 ? void 0 : (_data = _this1.data) === null || _data === void 0 ? void 0 : _data.markedForReview;
            if (returnedMarked !== undefined) {
                const isMarkedInReturned = returnedMarked === true || returnedMarked === "true" || returnedMarked === 1;
                // Sync local state with returned value
                setMarkedQuestions((prev)=>{
                    const updated = new Set(prev);
                    if (isMarkedInReturned) {
                        updated.add(questionId);
                    } else {
                        updated.delete(questionId);
                    }
                    return updated;
                });
            }
            // Also verify by fetching the latest value to ensure consistency
            try {
                var _this4;
                // Wait a bit for the database to commit the transaction
                await new Promise((resolve)=>setTimeout(resolve, 100));
                const verify = await questionPaperQuestionsService.getQuestionPaperQuestions({
                    questionPaperId,
                    questionId
                });
                const verifyArray = Array.isArray(verify) ? verify : ((_this4 = verify) === null || _this4 === void 0 ? void 0 : _this4.data) || [];
                if (verifyArray.length > 0) {
                    const latestMarked = verifyArray[0].markedForReview;
                    const isMarkedInDb = latestMarked === true || latestMarked === "true" || latestMarked === 1;
                    // Sync local state with database value to ensure consistency
                    setMarkedQuestions((prev)=>{
                        const updated = new Set(prev);
                        if (isMarkedInDb) {
                            updated.add(questionId);
                        } else {
                            updated.delete(questionId);
                        }
                        return updated;
                    });
                }
            } catch (verifyError) {
                console.warn("Failed to verify marked status:", verifyError);
            }
        } catch (error) {
            console.error("Failed to save marked status to database:", error);
            // On error, revert the local state change to match what's in the database
            try {
                var _this5;
                const params = getSearchParams();
                const questionPaperIdForRevert = params.get("questionPaperId");
                if (!questionPaperIdForRevert) return;
                const current = await questionPaperQuestionsService.getQuestionPaperQuestions({
                    questionPaperId: questionPaperIdForRevert,
                    questionId
                });
                const currentArray = Array.isArray(current) ? current : ((_this5 = current) === null || _this5 === void 0 ? void 0 : _this5.data) || [];
                if (currentArray.length > 0) {
                    const dbMarked = currentArray[0].markedForReview;
                    const isMarkedInDb = dbMarked === true || dbMarked === "true" || dbMarked === 1;
                    setMarkedQuestions((prev)=>{
                        const updated = new Set(prev);
                        if (isMarkedInDb) {
                            updated.add(questionId);
                        } else {
                            updated.delete(questionId);
                        }
                        return updated;
                    });
                }
            } catch (revertError) {
                console.error("Failed to revert state on error:", revertError);
            }
        }
    };
    const handleNext = ()=>{
        if (currentQuestionIndex < questions.length - 1) {
            // Record time spent on current question before moving
            const currentQuestion = questions[currentQuestionIndex];
            if (currentQuestion) {
                recordTimeSpent(currentQuestion.id);
            }
            const nextIndex = currentQuestionIndex + 1;
            setCurrentQuestionIndex(nextIndex);
            const nextQuestion = questions[nextIndex];
            const savedAnswer = nextQuestion ? answers[nextQuestion.id] : null;
            setSelectedAnswer(savedAnswer || null);
            setAnswered(!!savedAnswer);
        }
    };
    const handlePrevious = ()=>{
        if (currentQuestionIndex > 0) {
            // Record time spent on current question before moving
            const currentQuestion = questions[currentQuestionIndex];
            if (currentQuestion) {
                recordTimeSpent(currentQuestion.id);
            }
            const prevIndex = currentQuestionIndex - 1;
            setCurrentQuestionIndex(prevIndex);
            const prevQuestion = questions[prevIndex];
            const savedAnswer = prevQuestion ? answers[prevQuestion.id] : null;
            setSelectedAnswer(savedAnswer || null);
            setAnswered(!!savedAnswer);
        }
    };
    const handleEndTest = async ()=>{
        setIsEndingTest(true);
        try {
            var _params_get, _params_get1, _params_get2, _params_get3;
            // Record time spent on current question before ending test
            const currentQuestion = questions[currentQuestionIndex];
            if (currentQuestion) {
                recordTimeSpent(currentQuestion.id);
            }
            const user = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getCurrentUser();
            if (!user || !user.id) {
                throw new Error("User not authenticated");
            }
            // Get URL params for test metadata
            const params = getSearchParams();
            const existingQuestionPaperId = params.get("questionPaperId");
            const tagIds = ((_params_get = params.get("tagIds")) === null || _params_get === void 0 ? void 0 : _params_get.split(",").filter(Boolean)) || [];
            const systemIds = ((_params_get1 = params.get("systemIds")) === null || _params_get1 === void 0 ? void 0 : _params_get1.split(",").filter(Boolean)) || [];
            const subjectIds = ((_params_get2 = params.get("subjectIds")) === null || _params_get2 === void 0 ? void 0 : _params_get2.split(",").filter(Boolean)) || [];
            const topicIds = ((_params_get3 = params.get("topicIds")) === null || _params_get3 === void 0 ? void 0 : _params_get3.split(",").filter(Boolean)) || [];
            const mode = params.get("mode") || "tutor";
            const isTimed = params.get("timed") === "true";
            let questionPaperId;
            // Check if we're resuming an existing test
            if (existingQuestionPaperId) {
                var _this, _this1, _this2;
                questionPaperId = existingQuestionPaperId;
                // Fetch existing question paper questions to get their IDs
                let existingQuestionPaperQuestions = await questionPaperQuestionsService.getQuestionPaperQuestions({
                    questionPaperId: existingQuestionPaperId
                });
                // Handle pagination if needed
                if (!Array.isArray(existingQuestionPaperQuestions)) {
                    var _this3;
                    existingQuestionPaperQuestions = ((_this3 = existingQuestionPaperQuestions) === null || _this3 === void 0 ? void 0 : _this3.data) || [];
                }
                // Fetch all pages if paginated
                const existingArray = Array.isArray(existingQuestionPaperQuestions) ? existingQuestionPaperQuestions : ((_this = existingQuestionPaperQuestions) === null || _this === void 0 ? void 0 : _this.data) || [];
                const pagination = !Array.isArray(existingQuestionPaperQuestions) && ((_this1 = existingQuestionPaperQuestions) === null || _this1 === void 0 ? void 0 : _this1.pagination);
                if (pagination && pagination.totalPages > 1) {
                    let allQuestions = [
                        ...existingArray
                    ];
                    let page = 2;
                    while(page <= pagination.totalPages){
                        var _this4;
                        const nextPage = await questionPaperQuestionsService.getQuestionPaperQuestions({
                            questionPaperId: existingQuestionPaperId,
                            page
                        });
                        const nextPageArray = Array.isArray(nextPage) ? nextPage : ((_this4 = nextPage) === null || _this4 === void 0 ? void 0 : _this4.data) || [];
                        if (nextPageArray.length === 0) break;
                        allQuestions = [
                            ...allQuestions,
                            ...nextPageArray
                        ];
                        page++;
                    }
                    existingQuestionPaperQuestions = allQuestions;
                }
                // Create a map of questionId -> QuestionPaperQuestion for quick lookup
                const existingQPQArray = Array.isArray(existingQuestionPaperQuestions) ? existingQuestionPaperQuestions : ((_this2 = existingQuestionPaperQuestions) === null || _this2 === void 0 ? void 0 : _this2.data) || [];
                const existingQPQMap = new Map(existingQPQArray.filter((qpq)=>{
                    var _qpq_question;
                    return qpq && (qpq.questionId || ((_qpq_question = qpq.question) === null || _qpq_question === void 0 ? void 0 : _qpq_question.id));
                }).map((qpq)=>{
                    var _qpq_question;
                    return [
                        qpq.questionId || ((_qpq_question = qpq.question) === null || _qpq_question === void 0 ? void 0 : _qpq_question.id),
                        qpq
                    ];
                }));
                const questionIdsInMap = Array.from(existingQPQMap.keys());
                const questionIdsToProcess = questions.map((q)=>q.id);
                const missingFromMap = questionIdsToProcess.filter((id)=>!questionIdsInMap.includes(id));
                if (missingFromMap.length > 0) {
                    console.warn("⚠️ Questions not found in map: ".concat(missingFromMap.join(', ')));
                }
                // Update or create question paper questions
                const questionUpdates = await Promise.all(questions.map(async (question, index)=>{
                    const existingQPQ = existingQPQMap.get(question.id);
                    if (existingQPQ) {
                        // Update existing question paper question
                        const userAnswer = answers[question.id] || null;
                        const correctOption = question.options.find((o)=>o.correct);
                        const isCorrect = userAnswer === (correctOption === null || correctOption === void 0 ? void 0 : correctOption.value) ? true : userAnswer ? false : null;
                        // Explicitly set markedForReview to true or false (not undefined)
                        const isMarked = markedQuestions.has(question.id);
                        // Get time spent for this question
                        const timeSpent = questionTimeSpent[question.id] || 0;
                        await questionPaperQuestionsService.updateQuestionPaperQuestion(existingQPQ.id, {
                            userAnswer: userAnswer || undefined,
                            isCorrect: isCorrect !== null && isCorrect !== void 0 ? isCorrect : undefined,
                            timeSpent: timeSpent,
                            order: index,
                            markedForReview: isMarked
                        });
                        return {
                            id: existingQPQ.id,
                            question,
                            success: true
                        };
                    } else {
                        // Create new question paper question if it doesn't exist
                        // First, double-check if it exists (in case it was added between map creation and now)
                        try {
                            var _this;
                            const doubleCheck = await questionPaperQuestionsService.getQuestionPaperQuestions({
                                questionPaperId,
                                questionId: question.id,
                                limit: 1
                            });
                            const doubleCheckArray = Array.isArray(doubleCheck) ? doubleCheck : ((_this = doubleCheck) === null || _this === void 0 ? void 0 : _this.data) || [];
                            const existingQPQFromCheck = doubleCheckArray.find((qpq)=>{
                                var _qpq_question;
                                return (qpq.questionId === question.id || ((_qpq_question = qpq.question) === null || _qpq_question === void 0 ? void 0 : _qpq_question.id) === question.id) && qpq.questionPaperId === questionPaperId;
                            }) || doubleCheckArray[0];
                            if (existingQPQFromCheck && existingQPQFromCheck.id) {
                                // It actually exists, update it instead
                                const userAnswer = answers[question.id] || null;
                                const correctOption = question.options.find((o)=>o.correct);
                                const isCorrect = userAnswer === (correctOption === null || correctOption === void 0 ? void 0 : correctOption.value) ? true : userAnswer ? false : null;
                                const isMarked = markedQuestions.has(question.id);
                                const timeSpent = questionTimeSpent[question.id] || 0;
                                await questionPaperQuestionsService.updateQuestionPaperQuestion(existingQPQFromCheck.id, {
                                    userAnswer: userAnswer || undefined,
                                    isCorrect: isCorrect !== null && isCorrect !== void 0 ? isCorrect : undefined,
                                    timeSpent: timeSpent,
                                    order: index,
                                    markedForReview: isMarked
                                });
                                return {
                                    id: existingQPQFromCheck.id,
                                    question,
                                    success: true
                                };
                            }
                        } catch (checkError) {
                            // If check fails, proceed with creation attempt
                            console.warn("⚠️ Double-check failed for question ".concat(question.id, ", proceeding with create:"), checkError);
                        }
                        try {
                            var _this1, _data, _this2;
                            const created = await questionPaperQuestionsService.createQuestionPaperQuestion({
                                questionPaperId,
                                questionId: question.id,
                                order: index
                            });
                            const id = ((_this1 = created) === null || _this1 === void 0 ? void 0 : _this1.id) || ((_this2 = created) === null || _this2 === void 0 ? void 0 : (_data = _this2.data) === null || _data === void 0 ? void 0 : _data.id) || (created === null || created === void 0 ? void 0 : created.id);
                            const userAnswer = answers[question.id] || null;
                            const correctOption = question.options.find((o)=>o.correct);
                            const isCorrect = userAnswer === (correctOption === null || correctOption === void 0 ? void 0 : correctOption.value) ? true : userAnswer ? false : null;
                            // Explicitly set markedForReview to true or false (not undefined)
                            const isMarked = markedQuestions.has(question.id);
                            // Get time spent for this question
                            const timeSpent = questionTimeSpent[question.id] || 0;
                            await questionPaperQuestionsService.updateQuestionPaperQuestion(id, {
                                userAnswer: userAnswer || undefined,
                                isCorrect: isCorrect !== null && isCorrect !== void 0 ? isCorrect : undefined,
                                timeSpent: timeSpent,
                                markedForReview: isMarked
                            });
                            return {
                                id,
                                question,
                                success: true
                            };
                        } catch (error) {
                            var _error_message, _error_message1;
                            // If question already exists, try to fetch it and update it instead
                            if (((_error_message = error.message) === null || _error_message === void 0 ? void 0 : _error_message.includes("already in the question paper")) || ((_error_message1 = error.message) === null || _error_message1 === void 0 ? void 0 : _error_message1.includes("already exists"))) {
                                console.warn("⚠️ Question ".concat(question.id, " already exists in paper, fetching existing record"));
                                try {
                                    var _this3;
                                    // Try to find existing question paper question
                                    const existing = await questionPaperQuestionsService.getQuestionPaperQuestions({
                                        questionPaperId,
                                        questionId: question.id,
                                        limit: 100
                                    });
                                    const existingArray = Array.isArray(existing) ? existing : ((_this3 = existing) === null || _this3 === void 0 ? void 0 : _this3.data) || [];
                                    console.log("🔍 Fetched ".concat(existingArray.length, " existing records for question ").concat(question.id));
                                    const existingQPQ = existingArray.find((qpq)=>{
                                        var _qpq_question;
                                        return (qpq.questionId === question.id || ((_qpq_question = qpq.question) === null || _qpq_question === void 0 ? void 0 : _qpq_question.id) === question.id) && qpq.questionPaperId === questionPaperId;
                                    }) || existingArray[0];
                                    if (existingQPQ && existingQPQ.id) {
                                        // Update the existing question paper question
                                        const userAnswer = answers[question.id] || null;
                                        const correctOption = question.options.find((o)=>o.correct);
                                        const isCorrect = userAnswer === (correctOption === null || correctOption === void 0 ? void 0 : correctOption.value) ? true : userAnswer ? false : null;
                                        const isMarked = markedQuestions.has(question.id);
                                        const timeSpent = questionTimeSpent[question.id] || 0;
                                        await questionPaperQuestionsService.updateQuestionPaperQuestion(existingQPQ.id, {
                                            userAnswer: userAnswer || undefined,
                                            isCorrect: isCorrect !== null && isCorrect !== void 0 ? isCorrect : undefined,
                                            timeSpent: timeSpent,
                                            order: index,
                                            markedForReview: isMarked
                                        });
                                        return {
                                            id: existingQPQ.id,
                                            question,
                                            success: true
                                        };
                                    } else {
                                        console.error("❌ Could not find existing question paper question for ".concat(question.id, " in fetched results"));
                                    }
                                } catch (fetchError) {
                                    console.error("❌ Failed to fetch existing question ".concat(question.id, ":"), (fetchError === null || fetchError === void 0 ? void 0 : fetchError.message) || fetchError);
                                }
                            }
                            console.error("Failed to create question paper question for ".concat(question.id, ":"), error);
                            return {
                                id: null,
                                question,
                                success: false
                            };
                        }
                    }
                }));
            } else {
                // Create new question paper
                const questionPaper = await questionPapersService.createQuestionPaper({
                    userId: user.id,
                    name: "Practice Test - ".concat(new Date().toLocaleDateString()),
                    type: "practice",
                    totalQuestions: questions.length,
                    timeLimit: isTimed ? undefined : undefined,
                    isActive: true
                });
                questionPaperId = questionPaper.id || questionPaper.id;
                if (!questionPaperId) {
                    throw new Error("Failed to create question paper: No ID returned");
                }
                // Update URL to include questionPaperId so marked status can be saved
                const currentUrl = new URL(window.location.href);
                currentUrl.searchParams.set("questionPaperId", questionPaperId);
                window.history.replaceState({}, "", currentUrl.toString());
                // Create question paper questions first, then update with answers
                const createdQuestions = await Promise.all(questions.map(async (question, index)=>{
                    try {
                        var _this, _data, _this1;
                        const created = await questionPaperQuestionsService.createQuestionPaperQuestion({
                            questionPaperId,
                            questionId: question.id,
                            order: index,
                            markedForReview: markedQuestions.has(question.id)
                        });
                        // Extract ID from response - handle different response formats
                        const id = ((_this = created) === null || _this === void 0 ? void 0 : _this.id) || ((_this1 = created) === null || _this1 === void 0 ? void 0 : (_data = _this1.data) === null || _data === void 0 ? void 0 : _data.id) || (created === null || created === void 0 ? void 0 : created.id);
                        // Store the mapping
                        if (id) {
                            setQuestionPaperQuestionIds((prev)=>({
                                    ...prev,
                                    [question.id]: id
                                }));
                        }
                        return {
                            id,
                            created,
                            question,
                            index,
                            success: true
                        };
                    } catch (error) {
                        var _error_message, _error_message1;
                        // If question already exists, try to fetch it instead
                        if (((_error_message = error.message) === null || _error_message === void 0 ? void 0 : _error_message.includes("already in the question paper")) || ((_error_message1 = error.message) === null || _error_message1 === void 0 ? void 0 : _error_message1.includes("already exists"))) {
                            console.warn("Question ".concat(question.id, " already exists in paper, fetching existing record"));
                            try {
                                // Try to find existing question paper question
                                const existing = await questionPaperQuestionsService.getQuestionPaperQuestions({
                                    questionPaperId,
                                    questionId: question.id
                                });
                                const existingArray = Array.isArray(existing) ? existing : [];
                                const existingQPQ = existingArray[0];
                                if (existingQPQ) {
                                    return {
                                        id: existingQPQ.id,
                                        created: existingQPQ,
                                        question,
                                        index,
                                        success: true
                                    };
                                }
                            } catch (fetchError) {
                                console.error("Failed to fetch existing question:", fetchError);
                            }
                        }
                        // Re-throw if we can't handle it
                        throw error;
                    }
                }));
                // Update each question with answers and marked status
                await Promise.all(createdQuestions.filter((item)=>item.success && item.id).map(async (param)=>{
                    let { id, question } = param;
                    const userAnswer = answers[question.id] || null;
                    const correctOption = question.options.find((o)=>o.correct);
                    const isCorrect = userAnswer === (correctOption === null || correctOption === void 0 ? void 0 : correctOption.value) ? true : userAnswer ? false : null;
                    // Get time spent for this question
                    const timeSpent = questionTimeSpent[question.id] || 0;
                    await questionPaperQuestionsService.updateQuestionPaperQuestion(id, {
                        userAnswer: userAnswer || undefined,
                        isCorrect: isCorrect !== null && isCorrect !== void 0 ? isCorrect : undefined,
                        timeSpent: timeSpent,
                        markedForReview: markedQuestions.has(question.id)
                    });
                }));
                // After creating question paper questions, reload them to restore marked status
                console.log("🔄 Reloading question paper questions to restore marked status...");
                try {
                    var _this5;
                    const reloadedResponse = await questionPaperQuestionsService.getQuestionPaperQuestions({
                        questionPaperId
                    });
                    const reloadedQuestions = Array.isArray(reloadedResponse) ? reloadedResponse : ((_this5 = reloadedResponse) === null || _this5 === void 0 ? void 0 : _this5.data) || [];
                    // Restore marked status from database
                    const reloadedMarked = new Set();
                    reloadedQuestions.forEach((qpq)=>{
                        const isMarked = qpq.markedForReview === true || qpq.markedForReview === "true" || qpq.markedForReview === 1;
                        if (isMarked) {
                            reloadedMarked.add(qpq.questionId);
                        }
                    });
                    console.log("📌 Restored ".concat(reloadedMarked.size, " marked questions after creation:"), Array.from(reloadedMarked));
                    setMarkedQuestions(reloadedMarked);
                } catch (reloadError) {
                    console.error("Failed to reload question paper questions:", reloadError);
                }
            }
            // Prompt upgrade when test ends without full qbank access
            if (!hasQbankAccess) {
                openUpgrade();
            } else {
                router.push("/previous-tests");
            }
        } catch (error) {
            console.error("Failed to end test:", error);
            toast({
                title: "Error",
                description: "Failed to save test. Please try again.",
                variant: "destructive"
            });
        } finally{
            setIsEndingTest(false);
            setShowEndTestDialog(false);
        }
    };
    if (accessBlocked) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-full flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-background dark:bg-gray-900",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                    className: "p-8 sm:p-12 text-center w-full max-w-md bg-card/50 dark:bg-gray-800/50 backdrop-blur-sm border-border dark:border-gray-700",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-lg font-semibold text-foreground dark:text-slate-100",
                            children: "Question bank access required"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                            lineNumber: 1657,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-2 text-sm text-muted-foreground dark:text-slate-400",
                            children: "Your current plan doesn't include the question bank. Upgrade to start practicing."
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                            lineNumber: 1660,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: ()=>openUpgrade(),
                                    children: "View plans"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                    lineNumber: 1664,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "outline",
                                    asChild: true,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/dashboard",
                                        children: "Back to dashboard"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                        lineNumber: 1666,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                    lineNumber: 1665,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                            lineNumber: 1663,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                    lineNumber: 1656,
                    columnNumber: 9
                }, this),
                UpgradeModal
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
            lineNumber: 1655,
            columnNumber: 7
        }, this);
    }
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-full flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-background dark:bg-gray-900",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                className: "p-8 sm:p-12 text-center w-full max-w-md bg-card/50 dark:bg-gray-800/50 backdrop-blur-sm border-border dark:border-gray-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-foreground/70 dark:text-gray-300",
                        children: "Loading questions from database..."
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                        lineNumber: 1679,
                        columnNumber: 11
                    }, this),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-destructive dark:text-red-400 mt-2 text-sm",
                        children: error
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                        lineNumber: 1681,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                lineNumber: 1678,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
            lineNumber: 1677,
            columnNumber: 7
        }, this);
    }
    if (questions.length === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-full flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-background dark:bg-gray-900",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                className: "p-8 sm:p-12 text-center w-full max-w-md bg-card/50 dark:bg-gray-800/50 backdrop-blur-sm border-border dark:border-gray-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-foreground/70 dark:text-gray-300 mb-4",
                        children: error ? "Failed to load questions" : "No questions available"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                        lineNumber: 1692,
                        columnNumber: 11
                    }, this),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-4 p-4 bg-destructive/10 dark:bg-red-900/20 border border-destructive/20 dark:border-red-800/30 rounded-lg",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-destructive dark:text-red-400 text-sm",
                            children: error
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                            lineNumber: 1697,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                        lineNumber: 1696,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                lineNumber: 1691,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
            lineNumber: 1690,
            columnNumber: 7
        }, this);
    }
    const currentQuestion = questions[currentQuestionIndex];
    if (!currentQuestion) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-full flex items-center justify-center bg-background dark:bg-gray-900",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                className: "p-8 text-center bg-card dark:bg-gray-800 border-border dark:border-gray-700",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-foreground/70 dark:text-gray-300",
                    children: "No question available"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                    lineNumber: 1710,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                lineNumber: 1709,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
            lineNumber: 1708,
            columnNumber: 7
        }, this);
    }
    const correctOption = currentQuestion.options.find((o)=>o.correct);
    const isCorrect = selectedAnswer === (correctOption === null || correctOption === void 0 ? void 0 : correctOption.value);
    const correctAnswerLabel = correctOption === null || correctOption === void 0 ? void 0 : correctOption.label;
    const correctAnswerText = correctOption === null || correctOption === void 0 ? void 0 : correctOption.text;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "h-full bg-background dark:bg-gray-900 flex flex-col",
        "data-testid": "student-question-view",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-shrink-0 px-4 sm:px-6 lg:px-8 py-2 border-b border-border/40 dark:border-gray-700/50 bg-card/20 dark:bg-gray-800/50 backdrop-blur-sm",
                "data-testid": "student-question-header",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-full",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3 flex-wrap flex-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-sm text-foreground/60 dark:text-gray-300 bg-primary/10 dark:bg-primary/20 px-3 py-1.5 rounded-lg w-fit border border-primary/20 dark:border-primary/30 font-semibold tracking-wide uppercase",
                                        children: [
                                            "Question ",
                                            currentQuestionIndex + 1,
                                            " of ",
                                            questions.length
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                        lineNumber: 1728,
                                        columnNumber: 15
                                    }, this),
                                    currentQuestion.questionId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-sm font-mono font-bold text-foreground dark:text-gray-100 bg-card dark:bg-gray-700 px-3 py-1.5 rounded border border-border dark:border-gray-600",
                                        children: currentQuestion.questionId
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                        lineNumber: 1732,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: handleToggleMark,
                                        className: "px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors flex items-center gap-1.5 ".concat(markedQuestions.has(currentQuestion.id) ? "text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20 border-yellow-300 dark:border-yellow-700" : "text-foreground/70 dark:text-gray-300 hover:text-foreground dark:hover:text-gray-100 bg-secondary/10 dark:bg-gray-700/30 hover:bg-secondary/20 dark:hover:bg-gray-700/50 border-border/40 dark:border-gray-600"),
                                        title: markedQuestions.has(currentQuestion.id) ? "Unmark question" : "Mark question for review",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                className: "w-4 h-4 ".concat(markedQuestions.has(currentQuestion.id) ? "fill-current" : ""),
                                                fill: "none",
                                                stroke: "currentColor",
                                                viewBox: "0 0 24 24",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                    strokeWidth: 2,
                                                    d: "M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                                    lineNumber: 1751,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                                lineNumber: 1745,
                                                columnNumber: 17
                                            }, this),
                                            markedQuestions.has(currentQuestion.id) ? "Marked" : "Mark"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                        lineNumber: 1736,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: async ()=>{
                                            console.log("🔄 Manual refresh triggered");
                                            setLoading(true);
                                            // Small delay to ensure any pending database updates are committed
                                            await new Promise((resolve)=>setTimeout(resolve, 200));
                                            // Force reload by clearing any cached state
                                            setMarkedQuestions(new Set());
                                            setAnswers({});
                                            await loadQuestions();
                                        },
                                        disabled: loading,
                                        className: "px-3 py-1.5 text-xs font-medium text-foreground/70 dark:text-gray-300 hover:text-foreground dark:hover:text-gray-100 bg-secondary/10 dark:bg-gray-700/30 hover:bg-secondary/20 dark:hover:bg-gray-700/50 border border-border/40 dark:border-gray-600 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                                        title: "Refresh questions",
                                        children: loading ? "⏳ Loading..." : "↻ Refresh"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                        lineNumber: 1760,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                lineNumber: 1727,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 flex-shrink-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: handlePrevious,
                                        disabled: currentQuestionIndex === 0,
                                        className: "px-3 py-2 rounded-lg border border-border/50 dark:border-gray-600 text-foreground/80 dark:text-gray-300 hover:text-primary dark:hover:text-blue-400 hover:border-primary/30 dark:hover:border-blue-500/30 hover:bg-primary/5 dark:hover:bg-blue-500/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 font-semibold text-sm whitespace-nowrap",
                                        children: "← Previous"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                        lineNumber: 1779,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: handleNext,
                                        disabled: currentQuestionIndex === questions.length - 1,
                                        className: "px-3 py-2 rounded-lg border border-border/50 dark:border-gray-600 text-foreground/80 dark:text-gray-300 hover:text-primary dark:hover:text-blue-400 hover:border-primary/30 dark:hover:border-blue-500/30 hover:bg-primary/5 dark:hover:bg-blue-500/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 font-semibold text-sm whitespace-nowrap",
                                        children: "Next →"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                        lineNumber: 1786,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                        onClick: ()=>setShowEndTestDialog(true),
                                        variant: "destructive",
                                        size: "lg",
                                        className: "whitespace-nowrap font-semibold shadow-lg hover:shadow-xl transition-all text-white bg-red-600 hover:bg-red-700 dark:bg-red-600 dark:hover:bg-red-700",
                                        children: "End Test"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                        lineNumber: 1793,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                lineNumber: 1778,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                        lineNumber: 1726,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                    lineNumber: 1725,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                lineNumber: 1724,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialog"], {
                open: showEndTestDialog,
                onOpenChange: setShowEndTestDialog,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogContent"], {
                    className: "bg-card dark:bg-gray-800 border-border dark:border-gray-700",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogHeader"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogTitle"], {
                                    className: "text-orange-600 dark:text-orange-400",
                                    children: "End Test"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                    lineNumber: 1810,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogDescription"], {
                                    className: "text-foreground dark:text-gray-300",
                                    children: [
                                        "Do you want to end this exam?",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                            lineNumber: 1815,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm text-muted-foreground dark:text-gray-400 mt-2 block",
                                            children: "You can always resume the exam from previous tests."
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                            lineNumber: 1816,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                    lineNumber: 1813,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                            lineNumber: 1809,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogFooter"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogCancel"], {
                                    disabled: isEndingTest,
                                    className: "dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600 dark:hover:bg-gray-600 dark:hover:text-gray-100",
                                    children: "No"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                    lineNumber: 1822,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["AlertDialogAction"], {
                                    onClick: handleEndTest,
                                    disabled: isEndingTest,
                                    className: "bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-700 dark:text-white",
                                    children: isEndingTest ? "Saving..." : "Yes"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                    lineNumber: 1825,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                            lineNumber: 1821,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                    lineNumber: 1808,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                lineNumber: 1807,
                columnNumber: 7
            }, this),
            UpgradeModal,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 min-h-0 overflow-hidden",
                "data-testid": "student-question-content",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "h-full min-h-0 grid grid-cols-1 lg:grid-cols-5 gap-2 p-2 lg:p-3",
                    "data-testid": "student-question-grid",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-2 flex flex-col overflow-hidden min-h-0",
                            "data-testid": "student-question-left",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1 min-h-0 overflow-y-auto pr-2",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "animate-fade-in",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$panel$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                                                question: currentQuestion,
                                                selectedAnswer: selectedAnswer,
                                                answered: answered,
                                                onSelectAnswer: handleSelectAnswer
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                                lineNumber: 1846,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                            lineNumber: 1845,
                                            columnNumber: 17
                                        }, this),
                                        answered && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "animate-slide-in-up",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "p-3 rounded-xl border-l-4 backdrop-blur-sm shadow-md transition-all ".concat(isCorrect ? "border-success/70 bg-success/12 dark:bg-success/8" : "border-destructive/70 bg-destructive/12 dark:bg-destructive/8"),
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-start gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-xl flex-shrink-0 ".concat(isCorrect ? "text-success" : "text-destructive"),
                                                            children: isCorrect ? "✓" : "✕"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                                            lineNumber: 1865,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex flex-col gap-1",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "font-bold text-sm ".concat(isCorrect ? "text-success" : "text-destructive"),
                                                                    children: isCorrect ? "Correct!" : "Incorrect"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                                                    lineNumber: 1869,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-foreground/70 dark:text-gray-300 text-xs",
                                                                    children: [
                                                                        "Correct Answer:",
                                                                        " ",
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "font-semibold text-foreground dark:text-gray-100",
                                                                            children: [
                                                                                correctAnswerLabel,
                                                                                ". ",
                                                                                correctAnswerText
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                                                            lineNumber: 1874,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                                                    lineNumber: 1872,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                                            lineNumber: 1868,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                                    lineNumber: 1864,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                                lineNumber: 1857,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                            lineNumber: 1856,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                    lineNumber: 1844,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                lineNumber: 1843,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                            lineNumber: 1841,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-3 flex flex-col overflow-hidden min-h-0",
                            children: answered ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1 min-h-0 pr-2",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$explanation$2d$panel$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                                    correct: isCorrect,
                                    selectedAnswer: selectedAnswer,
                                    explanation: currentQuestion.explanation,
                                    correctAnswerLabel: correctAnswerLabel,
                                    options: currentQuestion.options,
                                    perAnswerExplanations: currentQuestion.perAnswerExplanations,
                                    chapter: currentQuestion.system,
                                    chapterLabel: "System",
                                    topic: currentQuestion.topic,
                                    mcqTitle: currentQuestion.mcqTitle
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                    lineNumber: 1891,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                lineNumber: 1890,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1 flex items-center justify-center px-4",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Card"], {
                                    className: "p-8 sm:p-12 text-center w-full bg-gradient-to-br from-primary/8 dark:from-primary/10 to-secondary/8 dark:to-secondary/10 backdrop-blur-sm border border-border/40 dark:border-gray-700/50 animate-fade-in shadow-sm hover:shadow-md transition-shadow",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col items-center gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 dark:from-primary/30 to-secondary/20 dark:to-secondary/30 flex items-center justify-center animate-pulse border border-primary/30 dark:border-primary/40",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                    className: "w-7 h-7 text-primary dark:text-blue-400",
                                                    fill: "none",
                                                    stroke: "currentColor",
                                                    viewBox: "0 0 24 24",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        strokeWidth: 2,
                                                        d: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                                        lineNumber: 1910,
                                                        columnNumber: 25
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                                    lineNumber: 1909,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                                lineNumber: 1908,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-foreground/70 dark:text-gray-300 font-semibold tracking-wide",
                                                children: "Select an answer to unlock the detailed explanation"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                                lineNumber: 1918,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                        lineNumber: 1907,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                    lineNumber: 1906,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                lineNumber: 1905,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                            lineNumber: 1888,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                    lineNumber: 1839,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                lineNumber: 1838,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
        lineNumber: 1723,
        columnNumber: 5
    }, this);
}
_s(StudentQuestionView, "lHb6f5TxfoBG/R/dt6l44O4lKUE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useToast"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useSubscriptionUpgradeModal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["useStudyFeatureGate"]
    ];
});
_c = StudentQuestionView;
var _c;
__turbopack_context__.k.register(_c, "StudentQuestionView");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=043f9_src_app_components_question-generator_student-question-view_tsx_20220e89._.js.map