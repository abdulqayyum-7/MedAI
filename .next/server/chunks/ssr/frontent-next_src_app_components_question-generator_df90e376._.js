module.exports = [
"[project]/frontent-next/src/app/components/question-generator/question-list.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>QuestionList
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/check.js [ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/badge.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$checkbox$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/checkbox.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tooltip$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/tooltip.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$checkbox$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tooltip$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$checkbox$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tooltip$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
;
;
;
;
function QuestionList({ questions, onEdit, onView, onDelete, selectionMode = false, selectedIds = [], onSelectionChange }) {
    const toPlainText = (value)=>(value || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    const selectedSet = new Set(selectedIds);
    const handleToggleOne = (id, checked)=>{
        if (!onSelectionChange) return;
        if (checked) {
            onSelectionChange([
                ...selectedIds,
                id
            ]);
        } else {
            onSelectionChange(selectedIds.filter((x)=>x !== id));
        }
    };
    const handleSelectAll = (checked)=>{
        if (!onSelectionChange) return;
        if (checked) {
            onSelectionChange(questions.map((q)=>q.id));
        } else {
            onSelectionChange([]);
        }
    };
    const allSelected = questions.length > 0 && questions.every((q)=>selectedSet.has(q.id));
    const someSelected = selectedIds.length > 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "space-y-4",
        children: [
            selectionMode && questions.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2 pb-2 border-b border-border dark:border-gray-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$checkbox$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Checkbox"], {
                        id: "select-all-questions",
                        checked: allSelected ? true : someSelected ? "indeterminate" : false,
                        onCheckedChange: (c)=>handleSelectAll(c === true)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                        lineNumber: 78,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("label", {
                        htmlFor: "select-all-questions",
                        className: "text-sm text-muted-foreground dark:text-gray-400 cursor-pointer",
                        children: "Select all on page"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                        lineNumber: 83,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                lineNumber: 77,
                columnNumber: 9
            }, this),
            questions.map((question)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
                    className: "p-5 sm:p-6 hover:shadow-md transition-shadow bg-card dark:bg-gray-800/60 border-border/80 dark:border-gray-700",
                    children: (()=>{
                        const plainStem = toPlainText(question.stem);
                        const correct = question.options.find((o)=>o.correct)?.label;
                        const meta = (label, value)=>value ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "min-w-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                        className: "text-[11px] font-semibold uppercase tracking-wide text-muted-foreground dark:text-gray-400",
                                        children: label
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                        lineNumber: 99,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-foreground dark:text-gray-100 truncate",
                                        title: value,
                                        children: value
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                        lineNumber: 102,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                lineNumber: 98,
                                columnNumber: 17
                            }, this) : null;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: `flex gap-4 ${selectionMode ? "flex-row" : ""}`,
                            children: [
                                selectionMode && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "flex items-start flex-shrink-0 pt-1",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$checkbox$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Checkbox"], {
                                        checked: selectedSet.has(question.id),
                                        onCheckedChange: (c)=>handleToggleOne(question.id, c === true)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                        lineNumber: 111,
                                        columnNumber: 21
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                    lineNumber: 110,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "flex-1 min-w-0 space-y-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tooltip$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tooltip$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["TooltipTrigger"], {
                                                            asChild: true,
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                                                className: "text-base sm:text-lg font-semibold text-foreground dark:text-gray-50 line-clamp-3 cursor-help pr-0 sm:pr-4 flex-1 min-w-0",
                                                                children: plainStem
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                                                lineNumber: 121,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                                            lineNumber: 120,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tooltip$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["TooltipContent"], {
                                                            side: "top",
                                                            align: "start",
                                                            className: "max-w-[700px] whitespace-pre-wrap break-words text-sm leading-relaxed",
                                                            children: plainStem
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                                            lineNumber: 125,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                                    lineNumber: 119,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-wrap gap-1.5 shrink-0 sm:justify-end",
                                                    children: [
                                                        onView && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                            type: "button",
                                                            onClick: ()=>onView(question.id),
                                                            variant: "ghost",
                                                            size: "sm",
                                                            className: "h-8 text-muted-foreground hover:text-foreground dark:text-gray-300 dark:hover:text-white",
                                                            children: "View"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                                            lineNumber: 135,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                            type: "button",
                                                            onClick: ()=>onEdit(question.id),
                                                            variant: "ghost",
                                                            size: "sm",
                                                            className: "h-8 text-muted-foreground hover:text-foreground dark:text-gray-300 dark:hover:text-white",
                                                            children: "Edit"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                                            lineNumber: 145,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                            type: "button",
                                                            onClick: ()=>onDelete(question.id),
                                                            variant: "ghost",
                                                            size: "sm",
                                                            className: "h-8 text-red-600/90 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300",
                                                            children: "Delete"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                                            lineNumber: 154,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                                    lineNumber: 133,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                            lineNumber: 118,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3 text-sm border-t border-border/60 dark:border-gray-700 pt-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: "space-y-3 min-w-0",
                                                    children: [
                                                        meta("Product", question.product),
                                                        meta("Topic", question.topicName),
                                                        meta("Title", question.mcqTitle),
                                                        (question.category || question.subject) && meta("Category", question.category || question.subject)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                                    lineNumber: 167,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: "space-y-3 min-w-0",
                                                    children: [
                                                        meta("System", question.system || question.chapterName),
                                                        meta("Subtopic", question.subtopicName)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                                    lineNumber: 174,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                            lineNumber: 166,
                                            columnNumber: 19
                                        }, this),
                                        question.tags.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap gap-1.5",
                                            children: question.tags.filter((tag)=>!tag.startsWith("__")).map((tag)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$badge$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Badge"], {
                                                    variant: "secondary",
                                                    className: "text-xs font-normal bg-muted/80 text-muted-foreground dark:bg-gray-800/80 dark:text-gray-300 dark:border-gray-700",
                                                    children: tag
                                                }, tag, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                                    lineNumber: 185,
                                                    columnNumber: 27
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                            lineNumber: 181,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-border/60 dark:border-gray-700",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                    className: "text-sm text-muted-foreground dark:text-gray-400",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                            className: "font-medium text-foreground dark:text-gray-100",
                                                            children: question.options.length
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                                            lineNumber: 198,
                                                            columnNumber: 23
                                                        }, this),
                                                        " ",
                                                        "options"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                                    lineNumber: 197,
                                                    columnNumber: 21
                                                }, this),
                                                correct && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                    className: "inline-flex items-center gap-1 rounded-md bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground shadow-sm",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                            className: "h-3.5 w-3.5",
                                                            strokeWidth: 2.5,
                                                            "aria-hidden": true
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                                            lineNumber: 205,
                                                            columnNumber: 25
                                                        }, this),
                                                        "Answer: ",
                                                        correct
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                                    lineNumber: 204,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                            lineNumber: 196,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                                    lineNumber: 117,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                            lineNumber: 108,
                            columnNumber: 15
                        }, this);
                    })()
                }, question.id, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
                    lineNumber: 89,
                    columnNumber: 9
                }, this))
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/question-list.tsx",
        lineNumber: 75,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/parse-metadata-utils.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "decodeHtmlEntities",
    ()=>decodeHtmlEntities,
    "extractDocxHierarchyMetadata",
    ()=>extractDocxHierarchyMetadata,
    "extractSystemFirstSegment",
    ()=>extractSystemFirstSegment,
    "isAuxiliaryDocxMetadataLine",
    ()=>isAuxiliaryDocxMetadataLine,
    "mergeParsedHierarchy",
    ()=>mergeParsedHierarchy,
    "parseHierarchyLabelLine",
    ()=>parseHierarchyLabelLine,
    "parseKeywordBlock",
    ()=>parseKeywordBlock,
    "parseKeywordLine",
    ()=>parseKeywordLine,
    "parseTagsFromString",
    ()=>parseTagsFromString,
    "parseTagsFromYamlLine",
    ()=>parseTagsFromYamlLine
]);
function decodeHtmlEntities(text) {
    return text.replace(/&amp;/gi, "&").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">").replace(/&quot;/gi, '"').replace(/&#39;/gi, "'").replace(/&nbsp;/gi, " ").trim();
}
function cleanMetadataValue(value) {
    return decodeHtmlEntities(value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
}
function extractLabelValue(source, labels) {
    for (const label of labels){
        const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const htmlRe = new RegExp(`<strong>\\s*${escaped}\\s*:?\\s*</strong>\\s*([^<]+)`, "i");
        const htmlMatch = source.match(htmlRe);
        if (htmlMatch?.[1]) {
            const v = cleanMetadataValue(htmlMatch[1]);
            if (v) return v;
        }
        const plainRe = new RegExp(`^\\s*(?:\\*\\*)?${escaped}(?:\\*\\*)?\\s*:\\s*(.+)$`, "im");
        const plainMatch = source.match(plainRe);
        if (plainMatch?.[1]) {
            const v = cleanMetadataValue(plainMatch[1]);
            if (v) return v;
        }
    }
    return undefined;
}
function extractDocxHierarchyMetadata(source) {
    if (!source?.trim()) return {};
    const meta = {};
    const category = extractLabelValue(source, [
        "Category"
    ]);
    const product = extractLabelValue(source, [
        "Product"
    ]);
    const system = extractLabelValue(source, [
        "System"
    ]);
    const topic = extractLabelValue(source, [
        "Topic"
    ]);
    const subtopic = extractLabelValue(source, [
        "Sub-Topic",
        "Subtopic",
        "Sub topic"
    ]);
    const mcqTitle = extractLabelValue(source, [
        "MCQ Title",
        "MCQ title"
    ]);
    if (category) meta.category = category;
    if (product) meta.product = product;
    if (system) meta.system = system;
    if (topic) meta.topic = topic;
    if (subtopic) meta.subtopic = subtopic;
    if (mcqTitle) meta.mcqTitle = mcqTitle;
    return meta;
}
function mergeParsedHierarchy(parsed, fromSource) {
    return {
        category: parsed.category || fromSource.category,
        product: parsed.product || fromSource.product,
        system: parsed.system || fromSource.system,
        topic: parsed.topic || fromSource.topic,
        subtopic: parsed.subtopic || fromSource.subtopic,
        mcqTitle: parsed.mcqTitle || fromSource.mcqTitle
    };
}
/** DOCX auxiliary bullets (infer frontmatter only — not question body). */ const AUXILIARY_DOCX_METADATA = /^(?:[-*•]\s+)?(?:\*\*)?(?:Domain|Competency\s+Domain|Cognitive\s+Level|Clinical\s+Skill|Difficulty\s+Level)(?:\*\*)?\s*:/i;
function isAuxiliaryDocxMetadataLine(line) {
    return AUXILIARY_DOCX_METADATA.test(line.trim());
}
function parseHierarchyLabelLine(line) {
    const trimmed = line.trim();
    const match = trimmed.match(/^(?:\*\*)?(Category|Product|System|Topic|Sub-?Topic|MCQ\s*Title)(?:\*\*)?\s*:\s*(.+)$/i);
    if (!match) return null;
    const value = decodeHtmlEntities(match[2].trim());
    if (!value) return null;
    return {
        label: match[1].trim(),
        value
    };
}
function extractSystemFirstSegment(system) {
    if (!system || typeof system !== "string") return "";
    const trimmed = system.trim();
    if (!trimmed) return "";
    const segments = trimmed.split(/\s*[-–—]\s+/);
    const first = (segments[0] ?? "").trim();
    // Strip parenthetical content (e.g. "(Labour Physiology and Stages)")
    return first.replace(/\s*\([^)]*\)\s*/g, "").trim();
}
function parseTagsFromString(tagString) {
    if (!tagString || typeof tagString !== "string") return [];
    const raw = tagString.split(",").map((t)=>t.trim()).filter(Boolean);
    const seen = new Set();
    const result = [];
    for (const t of raw){
        const key = t.toLowerCase();
        if (!seen.has(key)) {
            seen.add(key);
            result.push(t);
        }
    }
    return result;
}
function parseTagsFromYamlLine(yamlLine) {
    if (!yamlLine || !yamlLine.includes("tags:")) return null;
    const trimmed = yamlLine.trim();
    const bracketMatch = trimmed.match(/tags:\s*\[\s*([\s\S]*?)\s*\]/i);
    if (bracketMatch) {
        const inner = bracketMatch[1].trim();
        if (!inner) return [];
        return parseTagsFromString(inner);
    }
    const plainMatch = trimmed.match(/tags:\s*(.+)/);
    if (plainMatch) return parseTagsFromString(plainMatch[1].trim());
    return null;
}
/** Skip lines that are section headers or boilerplate, not keyword entries */ const KEYWORD_SKIP_PATTERN = /^(Classic|This|These|Explanation|Choice-by-Choice|Subject|Topic|System|Keywords|Answer|Correct)\b/i;
function parseKeywordLine(line) {
    const trimmed = line.trim();
    if (!trimmed) return null;
    if (KEYWORD_SKIP_PATTERN.test(trimmed)) return null;
    // Strip optional list prefix: "- " or "* "
    let content = trimmed.replace(/^[-*]\s+/, "").trim();
    // Strip optional markdown bold around first part: **"keyword"** or **keyword**
    content = content.replace(/^\*\*([^*]+)\*\*\s*/, "$1 ");
    // 1) Quoted or unquoted word(s) followed by dash/arrow then explanation (most reliable)
    const sepMatch = content.match(/^["']?(.+?)["']?\s*[\u2013\u2014\u2192\-]\s*(.+)$/);
    if (sepMatch) {
        const keyword = sepMatch[1].trim().replace(/^["']|["']$/g, "");
        const explanation = sepMatch[2].trim();
        if (keyword && explanation) {
            return {
                keyword,
                explanation
            };
        }
    }
    // 2) keyword: explanation (colon)
    const colonMatch = content.match(/^(.+?):\s*(.+)$/);
    if (colonMatch && colonMatch[1].length < 80) {
        const keyword = colonMatch[1].trim().replace(/^["']|["']$/g, "");
        const explanation = colonMatch[2].trim();
        if (keyword && explanation) return {
            keyword,
            explanation
        };
    }
    // 3) keyword - explanation (hyphen, keyword not too long)
    const hyphen = content.match(/^(.+?)\s+-\s+(.+)$/);
    if (hyphen && hyphen[1].trim().length < 80) {
        const keyword = hyphen[1].trim().replace(/^["']|["']$/g, "");
        const explanation = hyphen[2].trim();
        if (keyword && explanation) return {
            keyword,
            explanation
        };
    }
    return null;
}
function parseKeywordBlock(text) {
    if (!text || typeof text !== "string") return [];
    const lines = text.split("\n").map((l)=>l.trim()).filter(Boolean);
    const result = [];
    const seen = new Set();
    for (const line of lines){
        const entry = parseKeywordLine(line);
        if (entry) {
            const key = entry.keyword.toLowerCase();
            if (!seen.has(key)) {
                seen.add(key);
                result.push(entry);
            }
        }
    }
    return result;
}
}),
"[project]/frontent-next/src/app/components/question-generator/markdown-parser-utils.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "convertMarkdownToExplanationBlocks",
    ()=>convertMarkdownToExplanationBlocks,
    "extractImageReferences",
    ()=>extractImageReferences,
    "parseMarkdown",
    ()=>parseMarkdown,
    "replaceImagePaths",
    ()=>replaceImagePaths,
    "replaceImagePathsInBlocks",
    ()=>replaceImagePathsInBlocks
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$parse$2d$metadata$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/parse-metadata-utils.ts [ssr] (ecmascript)");
;
/** Preserve stem markdown as produced by the converter (no line-merging). */ function normalizeQuestionStemParagraphs(stem) {
    if (!stem || !stem.trim()) return stem;
    return stem.replace(/\n{3,}/g, "\n\n").trim();
}
const PER_ANSWER_SLOT = "<!--PER_ANSWER_EXPLANATION_SLOT-->";
/** One markdown pass for ## Explanation; slot marker becomes the per-answer UI placeholder. */ function parseExplanationSection(lines, startIndex, convertMd) {
    const body = [];
    let j = startIndex + 1;
    while(j < lines.length){
        const t = lines[j].trim();
        if (t.match(/^##\s+(Question|Clinical Case|Stem)\s*$/i)) break;
        if (t.match(/^##\s+Choice-by-Choice\s+Explanations\s*$/i)) {
            body.push(PER_ANSWER_SLOT);
            j++;
            continue;
        }
        body.push(lines[j]);
        j++;
    }
    const blocks = [];
    let blockId = Date.now();
    const parts = body.join("\n").split(PER_ANSWER_SLOT);
    parts.forEach((part, idx)=>{
        const text = part.trim();
        if (text) {
            convertMd(text).forEach((b)=>{
                b.id = blockId++;
                b.order = blocks.length;
                blocks.push(b);
            });
        }
        if (idx < parts.length - 1) {
            blocks.push({
                id: blockId++,
                type: "per-answer-explanation",
                order: blocks.length,
                data: {
                    placeholder: true,
                    isPerAnswerExplanation: true
                }
            });
        }
    });
    return {
        blocks,
        lastIndex: j - 1
    };
}
function parseMarkdown(content) {
    const lines = content.split("\n");
    const questionData = {
        options: [],
        perAnswerExplanations: {},
        tags: [],
        mainExplanation: [],
        questionId: undefined
    };
    let i = 0;
    if (lines[0].trim() === "---") {
        i++;
        const yamlLines = [];
        while(i < lines.length && lines[i].trim() !== "---"){
            yamlLines.push(lines[i]);
            i++;
        }
        if (i < lines.length && lines[i].trim() === "---") {
            i++; // Skip closing ---
        }
        // Parse YAML metadata
        for (const yamlLine of yamlLines){
            if (yamlLine.includes("title:")) {
                const titleMatch = yamlLine.match(/title:\s*"?([^"]*)"?/);
                if (titleMatch) {
                    const fullTitle = titleMatch[1];
                    questionData.title = fullTitle.trim();
                    // Split by " — " (em dash) to separate Product and System
                    const titleParts = fullTitle.split(" — ");
                    if (titleParts.length >= 2) {
                        // Product ID is the first part (maps to Product)
                        questionData.productId = titleParts[0].trim();
                        // System: only first segment (e.g. "Female Reproductive System") for strict chapter matching
                        questionData.system = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$parse$2d$metadata$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["extractSystemFirstSegment"])(titleParts.slice(1).join(" — ").trim());
                    } else if (titleParts.length === 1) {
                        // If no " — " separator, use entire title as product
                        questionData.productId = titleParts[0].trim();
                    }
                }
            }
            if (yamlLine.includes("tags:")) {
                const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$parse$2d$metadata$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["parseTagsFromYamlLine"])(yamlLine);
                if (parsed) questionData.tags = parsed;
            }
            if (yamlLine.includes("correct_answer:")) {
                const answerMatch = yamlLine.match(/correct_answer:\s*([A-E])/);
                if (answerMatch) {
                    questionData.correctAnswer = answerMatch[1];
                }
            }
            if (yamlLine.includes("question_id:")) {
                const questionIdMatch = yamlLine.match(/question_id:\s*(.+)/);
                if (questionIdMatch) {
                    questionData.questionId = questionIdMatch[1].trim();
                }
            }
        }
    }
    // Track if we've seen per-answer explanations section
    let keywordsFromSection = [];
    // Parse rest of the file
    while(i < lines.length){
        const line = lines[i].trim();
        // Extract hierarchy metadata lines (plain or **Label:** value).
        const hierarchyLine = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$parse$2d$metadata$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["parseHierarchyLabelLine"])(line);
        if (hierarchyLine) {
            const label = hierarchyLine.label.toLowerCase().replace(/\s+/g, "");
            const value = hierarchyLine.value;
            if (label === "category") {
                questionData.category = value;
                questionData.subject = value;
            } else if (label === "product") {
                questionData.product = value;
                questionData.productId = value;
            } else if (label === "system") {
                questionData.system = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$parse$2d$metadata$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["extractSystemFirstSegment"])(value);
            } else if (label === "topic") {
                questionData.topic = value;
            } else if (label === "subtopic" || label === "sub-topic") {
                questionData.subtopic = value;
            } else if (label === "mcqtitle") {
                questionData.title = value;
            }
            i++;
            continue;
        }
        // Extract title (# Title) - fallback if YAML not present
        if (line.startsWith("# ") && !questionData.productId) {
            const titleText = line.slice(2).trim();
            // Split by " — " (em dash) to separate Product and System
            const titleParts = titleText.split(" — ");
            if (titleParts.length >= 2) {
                // Product ID is the first part (maps to Product)
                questionData.productId = titleParts[0].trim();
                // System: only first segment for strict chapter matching
                questionData.system = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$parse$2d$metadata$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["extractSystemFirstSegment"])(titleParts.slice(1).join(" — ").trim());
            } else if (titleParts.length === 1) {
                // If no " — " separator, use entire title as product
                questionData.productId = titleParts[0].trim();
            }
            i++;
            continue;
        }
        // Extract topic (## Topic: ...)
        if (line.match(/^##\s+Topic:\s*(.+)/i)) {
            const topicMatch = line.match(/^##\s+Topic:\s*(.+)/i);
            if (topicMatch) {
                questionData.topic = topicMatch[1].trim();
            }
            i++;
            continue;
        }
        // Extract subtopic (## Subtopic: ...)
        if (line.match(/^##\s+Subtopic:\s*(.+)/i)) {
            const subtopicMatch = line.match(/^##\s+Subtopic:\s*(.+)/i);
            if (subtopicMatch) {
                questionData.subtopic = subtopicMatch[1].trim();
            }
            i++;
            continue;
        }
        // Extract Keywords section (## Keywords or ### Keywords or ### Keywords in the Stem...)
        // Same parsing logic as DOCX via parseKeywordBlock for consistency
        if (line.match(/^##+\s+Keywords/i) || line.match(/^###\s+Keywords\s+in\s+the\s+Stem/i)) {
            let keywordLines = [];
            const sectionLevel = (line.match(/^(#+)/) || [])[1]?.length ?? 2;
            i++;
            while(i < lines.length){
                const next = lines[i];
                const nextTrimmed = next.trim();
                if (!nextTrimmed) {
                    keywordLines.push(next);
                    i++;
                    continue;
                }
                const nextHeader = nextTrimmed.match(/^(#+)\s/);
                if (nextHeader && nextHeader[1].length <= sectionLevel) break;
                keywordLines.push(next);
                i++;
            }
            const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$parse$2d$metadata$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["parseKeywordBlock"])(keywordLines.join("\n"));
            if (parsed.length > 0) keywordsFromSection = parsed;
            continue;
        }
        // Extract question ID lines and ensure they do NOT end up in the visible stem
        // Supported formats (case-insensitive):
        // - "Question (ID: 714025):"
        // - "**Question (ID: 714025):**"
        // - "Question ID: 714025"
        // - "Question Id: 714025"
        const questionIdMatchParen = line.match(/(?:\*\*)?Question\s*\(ID:\s*([^)]+)\)(?:\*\*)?:?/i);
        const questionIdMatchLabel = line.match(/^\s*(?:\*\*)?Question\s+I[dn]:\s*([A-Za-z0-9\-_.]+)/i);
        const questionIdMatch = questionIdMatchParen || questionIdMatchLabel;
        if (questionIdMatch && questionIdMatch[1]) {
            questionData.questionId = questionIdMatch[1].trim();
            // Do NOT include this line in the stem; skip it entirely
            i++;
            continue;
        }
        // Handle Clinical Case and Question sections (can be ## or ###)
        if (line.match(/^##+ (Clinical Case|Question|Stem)/)) {
            let caseLines = [];
            if (questionData.stem) {
                // If we already have stem content, split it and add to lines
                caseLines = questionData.stem.split("\n").filter((l)=>l.trim());
            }
            i++;
            // Collect text until we hit options, "## Options and Explanations", or another section (stem = all content before that)
            while(i < lines.length && !lines[i].trim().match(/^\*?\*?[A-E]\.\*?\*?\s+/) && !lines[i].match(/^##+\s+Options and Explanations/i) && !lines[i].match(/^##+ (Explanation|Choice-by-Choice|Additional|Raw|Example|Question)/) && !lines[i].trim().match(/^### (?:Explanation|Choice)\s+[A-E]/)){
                const currentLine = lines[i];
                // Skip empty lines and horizontal rules, but keep other content
                const trimmed = currentLine.trim();
                if (trimmed && trimmed !== "---" && !trimmed.match(/^---+$/)) {
                    // Stop at "## Options and Explanations" or other section headers (do not include that line in stem)
                    if (trimmed.match(/^##+\s+Options and Explanations/i)) break;
                    if (trimmed.match(/^##+\s+(Clinical Case|Question|Stem|Explanation|Choice-by-Choice)/)) {
                        break;
                    }
                    // Check if this line contains a question ID pattern
                    const questionIdMatch = trimmed.match(/(?:\*\*)?Question\s*\(ID:\s*([^)]+)\)(?:\*\*)?:?/i);
                    if (questionIdMatch && questionIdMatch[1] && !questionData.questionId) {
                        // Extract question ID if not already found
                        questionData.questionId = questionIdMatch[1].trim();
                        // Remove the question ID from the line if it's the only content
                        const lineWithoutId = trimmed.replace(/(?:\*\*)?Question\s*\(ID:\s*[^)]+\)(?:\*\*)?:?\s*/i, "").trim();
                        if (lineWithoutId) {
                            // If there's remaining content after removing the ID, keep it
                            caseLines.push(lineWithoutId);
                        }
                    // Otherwise skip this line entirely (don't add it to caseLines)
                    } else {
                        // Preserve the original line (with proper spacing) to maintain markdown structure
                        // This is important for images, tables, and formatting
                        caseLines.push(currentLine);
                    }
                } else if (!trimmed) {
                    // Preserve empty lines to maintain paragraph separation
                    caseLines.push("");
                }
                i++;
            }
            questionData.stem = normalizeQuestionStemParagraphs(caseLines.join("\n"));
            continue;
        }
        // Fallback: if no stem found and we hit options, collect all text before options
        if (!questionData.stem && line.match(/^\*?\*?[A-E]\.\*?\*?\s+/) && i > 0) {
            let stemLines = [];
            for(let j = 0; j < i; j++){
                const prevLine = lines[j];
                const trimmed = prevLine.trim();
                // Check if this line contains a question ID pattern
                const questionIdMatch = trimmed.match(/(?:\*\*)?Question\s*\(ID:\s*([^)]+)\)(?:\*\*)?:?/i);
                if (questionIdMatch && questionIdMatch[1] && !questionData.questionId) {
                    // Extract question ID if not already found
                    questionData.questionId = questionIdMatch[1].trim();
                    // Remove the question ID from the line if it's the only content
                    const lineWithoutId = trimmed.replace(/(?:\*\*)?Question\s*\(ID:\s*[^)]+\)(?:\*\*)?:?\s*/i, "").trim();
                    if (lineWithoutId) {
                        // If there's remaining content after removing the ID, keep it
                        stemLines.push(lineWithoutId);
                    }
                    continue;
                }
                if (trimmed && !trimmed.startsWith("#") && !trimmed.startsWith("---") && !trimmed.includes("title:") && !trimmed.includes("tags:") && !trimmed.includes("difficulty:") && !trimmed.includes("correct_answer:") && trimmed !== "") {
                    stemLines.push(prevLine);
                } else if (!trimmed) {
                    // Preserve empty lines
                    stemLines.push("");
                }
            }
            questionData.stem = normalizeQuestionStemParagraphs(stemLines.join("\n"));
        }
        // Extract options (A., B., C., D., E.) and inline per-answer explanations
        if (line.match(/^\*?\*?[A-E]\.\*?\*?\s+/)) {
            const optionMatch = line.match(/^\*?\*?([A-E])\.\*?\*?\s+(.+)/);
            if (optionMatch) {
                const label = optionMatch[1];
                let text = optionMatch[2].replace(/\*\*/g, "").replace(/$$.*?%$$/g, "") // Remove percentages
                .trim();
                // Check if option text contains indicators of correct answer
                const hasCheckmark = text.includes("✅");
                const isMarkedCorrect = text.match(/\(correct\)/i);
                questionData.options?.push({
                    label,
                    text: text.replace(/✅/g, "").replace(/\(correct\)/gi, "").trim(),
                    correct: label === questionData.correctAnswer || hasCheckmark || !!isMarkedCorrect
                });
                // If this option is marked as correct and we don't have a correct answer yet, set it
                if ((hasCheckmark || isMarkedCorrect) && !questionData.correctAnswer) {
                    questionData.correctAnswer = label;
                }
                // Check for inline per-answer explanation right after this option
                // Look for "### Choice [A-E] Explanation" on the next non-empty line
                let j = i + 1;
                // Skip empty lines
                while(j < lines.length && !lines[j].trim()){
                    j++;
                }
                // Check if the next non-empty line is a per-answer explanation for this choice
                if (j < lines.length) {
                    const nextLine = lines[j].trim();
                    const perAnswerMatch1 = nextLine.match(/^###\s+Choice\s+([A-E])\s+Explanation/);
                    const perAnswerMatch2 = nextLine.match(/^###\s+Explanation\s+([A-E])(?:\s|$)/);
                    const perAnswerMatch = perAnswerMatch1 || perAnswerMatch2;
                    if (perAnswerMatch && perAnswerMatch[1] === label) {
                        // Found inline per-answer explanation for this choice
                        let explanationText = "";
                        // Start from the line after the explanation header
                        let k = j + 1;
                        // Collect content until we hit the next option, next per-answer explanation, or a major section
                        while(k < lines.length && !lines[k].trim().match(/^\*?\*?[A-E]\.\*?\*?\s+/) && // Next option
                        !lines[k].trim().match(/^###\s+(Explanation|Choice)\s+[A-E]/) && // Next per-answer explanation
                        !lines[k].trim().match(/^##+\s+(Explanation|Choice-by-Choice|Clinical Case|Question|Stem|Topic)/i) && // Major section
                        !lines[k].trim().match(/^Correct Answer:/i) && // Correct answer line
                        !lines[k].trim().match(/^\*End of test question/i) // End marker
                        ){
                            explanationText += lines[k] + "\n";
                            k++;
                        }
                        if (explanationText.trim()) {
                            if (!questionData.perAnswerExplanations) {
                                questionData.perAnswerExplanations = {};
                            }
                            // Convert explanation to content blocks
                            questionData.perAnswerExplanations[label] = convertMarkdownToExplanationBlocks(explanationText.trim());
                            // Skip the lines we just processed
                            i = k - 1;
                        } else {
                            i = j;
                        }
                    } else {
                        i++;
                    }
                } else {
                    i++;
                }
            } else {
                i++;
            }
            continue;
        }
        // Extract correct answer (various formats)
        if (!questionData.correctAnswer) {
            // Pattern 1: "Correct Answer: C" or "**Correct Answer:** C"
            if (line.includes("Correct Answer:") || line.includes("**Correct Answer:**")) {
                const match = line.match(/[A-E]/i);
                if (match) {
                    questionData.correctAnswer = match[0].toUpperCase();
                    if (questionData.options && questionData.options.length > 0) {
                        questionData.options = questionData.options.map((opt)=>({
                                ...opt,
                                correct: opt.label === questionData.correctAnswer
                            }));
                    }
                    i++;
                    continue;
                }
            }
            // Pattern 2: "ANSWER: C" or "Answer: C"
            if (line.match(/^(?:ANSWER|Answer):\s*([A-E])/i)) {
                const match = line.match(/^(?:ANSWER|Answer):\s*([A-E])/i);
                if (match) {
                    questionData.correctAnswer = match[1].toUpperCase();
                    if (questionData.options && questionData.options.length > 0) {
                        questionData.options = questionData.options.map((opt)=>({
                                ...opt,
                                correct: opt.label === questionData.correctAnswer
                            }));
                    }
                    i++;
                    continue;
                }
            }
            // Pattern 3: "The correct answer is C" or "Correct option is C"
            if (line.match(/(?:correct|right)\s+(?:answer|option|choice)\s+is\s+([A-E])/i)) {
                const match = line.match(/(?:correct|right)\s+(?:answer|option|choice)\s+is\s+([A-E])/i);
                if (match) {
                    questionData.correctAnswer = match[1].toUpperCase();
                    if (questionData.options && questionData.options.length > 0) {
                        questionData.options = questionData.options.map((opt)=>({
                                ...opt,
                                correct: opt.label === questionData.correctAnswer
                            }));
                    }
                    i++;
                    continue;
                }
            }
        }
        if (line.startsWith("## Explanation") && !line.startsWith("### Explanation") && !line.match(/^## Choice/)) {
            const { blocks, lastIndex } = parseExplanationSection(lines, i, convertMarkdownToExplanationBlocks);
            if (keywordsFromSection.length > 0) {
                const keywordsMarkdown = "### Keywords in the Stem to Identify the Correct Option\n\n" + keywordsFromSection.map((kw)=>`- **"${kw.keyword}"** – ${kw.explanation}`).join("\n") + "\n";
                blocks.unshift({
                    id: Date.now(),
                    type: "text",
                    order: 0,
                    data: {
                        markdown: keywordsMarkdown
                    }
                });
                blocks.forEach((block, idx)=>{
                    block.order = idx;
                });
                keywordsFromSection = [];
            }
            questionData.mainExplanation = blocks;
            i = lastIndex;
            i++;
            continue;
        }
        // Extract tags (body line) – same logic as DOCX for consistency
        if (line.startsWith("Tags:") || line.startsWith("**Tags:**")) {
            const tagsText = line.replace(/\*\*Tags:\*\*|Tags:/i, "").trim();
            const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$parse$2d$metadata$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["parseTagsFromString"])(tagsText);
            if (parsed.length > 0) questionData.tags = parsed;
            i++;
            continue;
        }
        i++;
    }
    if (!questionData.stem) {
        throw new Error("Invalid markdown format: Missing question stem. Please ensure your markdown includes a question or clinical case before the options (A, B, C, D, E).");
    }
    if (!questionData.options || questionData.options.length === 0) {
        throw new Error("Invalid markdown format: Missing options. Please ensure your markdown includes options formatted as **A.** Option text, **B.** Option text, etc.");
    }
    // Try to infer correct answer if not explicitly set
    if (!questionData.correctAnswer) {
        // Method 1: Check if any option is marked as correct
        const correctOption = questionData.options.find((opt)=>opt.correct);
        if (correctOption) {
            questionData.correctAnswer = correctOption.label;
            console.log(`[parseMarkdown] Inferred correct answer from option flag: ${questionData.correctAnswer}`);
        } else {
            // Method 2: Check for visual markers in option text
            for (const opt of questionData.options){
                if (opt.text && (opt.text.includes("✅") || opt.text.match(/\(correct\)/i))) {
                    questionData.correctAnswer = opt.label;
                    console.log(`[parseMarkdown] Inferred correct answer from option marker: ${questionData.correctAnswer}`);
                    break;
                }
            }
        }
        // Method 3: Analyze per-answer explanations to infer correct answer
        if (!questionData.correctAnswer && questionData.perAnswerExplanations) {
            const explanationScores = {};
            // Score each option based on explanation characteristics
            for (const [label, blocks] of Object.entries(questionData.perAnswerExplanations)){
                if (!Array.isArray(blocks)) continue;
                let score = 0;
                const explanationText = blocks.map((block)=>{
                    if (block.type === 'text' && block.data?.markdown) return block.data.markdown;
                    if (block.type === 'text' && block.data?.content) return block.data.content;
                    return '';
                }).join(' ').toLowerCase();
                // Positive indicators (correct answer)
                if (explanationText.includes('correct') || explanationText.includes('right answer')) score += 10;
                if (explanationText.includes('gold standard') || explanationText.includes('definitive')) score += 8;
                if (explanationText.includes('is the answer') || explanationText.includes('is correct')) score += 7;
                if (explanationText.includes('most likely') || explanationText.includes('best answer')) score += 5;
                if (explanationText.length > 200) score += 3; // Longer explanations often indicate correct answer
                // Negative indicators (incorrect answer)
                if (explanationText.includes('incorrect') || explanationText.includes('wrong')) score -= 5;
                if (explanationText.includes('is not') || explanationText.includes('does not')) score -= 3;
                if (explanationText.includes('cannot') || explanationText.includes('unlikely')) score -= 2;
                explanationScores[label] = score;
            }
            // Find option with highest score
            const sortedScores = Object.entries(explanationScores).sort((a, b)=>b[1] - a[1]);
            if (sortedScores.length > 0 && sortedScores[0][1] > 0) {
                questionData.correctAnswer = sortedScores[0][0];
                console.log(`[parseMarkdown] Inferred correct answer from explanation analysis: ${questionData.correctAnswer} (score: ${sortedScores[0][1]})`);
            }
        }
        // Method 4: Check main explanation for answer hints
        if (!questionData.correctAnswer && questionData.mainExplanation && questionData.mainExplanation.length > 0) {
            const mainText = questionData.mainExplanation.map((block)=>{
                if (block.type === 'text' && block.data?.markdown) return block.data.markdown;
                if (block.type === 'text' && block.data?.content) return block.data.content;
                return '';
            }).join(' ').toLowerCase();
            // Look for patterns like "Option C is correct" or "Answer is C"
            const answerPatterns = [
                /(?:option|answer|correct)\s+([a-e])/gi,
                /([a-e])\s+(?:is|are)\s+(?:correct|the answer|right)/gi
            ];
            for (const pattern of answerPatterns){
                const match = mainText.match(pattern);
                if (match) {
                    const letter = match[0].match(/[a-e]/i)?.[0]?.toUpperCase();
                    if (letter && [
                        'A',
                        'B',
                        'C',
                        'D',
                        'E'
                    ].includes(letter)) {
                        questionData.correctAnswer = letter;
                        console.log(`[parseMarkdown] Inferred correct answer from main explanation: ${questionData.correctAnswer}`);
                        break;
                    }
                }
            }
        }
        // Method 5: Last resort - use first option (better than failing)
        if (!questionData.correctAnswer && questionData.options && questionData.options.length > 0) {
            questionData.correctAnswer = questionData.options[0].label;
            console.warn(`[parseMarkdown] ⚠️ Could not determine correct answer, defaulting to first option: ${questionData.correctAnswer}`);
        }
    }
    // Final validation - should not reach here if all methods above worked
    if (!questionData.correctAnswer) {
        throw new Error('Invalid markdown format: Missing correct answer indicator. Please include "Correct Answer: X" where X is A, B, C, D, or E, or set correct_answer in the frontmatter.');
    }
    // Ensure the correct option is marked
    if (questionData.options && questionData.correctAnswer) {
        questionData.options = questionData.options.map((opt)=>({
                ...opt,
                correct: opt.label === questionData.correctAnswer
            }));
    }
    // Final cleanup: Remove question ID patterns and "Options and Explanations" from stem
    let finalStem = questionData.stem || "";
    finalStem = finalStem.replace(/\n\s*#+\s*Options and Explanations\s*(?=\n|$)/gim, "\n").replace(/\n\s*\*\*Options and Explanations\*\*\s*(?=\n|$)/gim, "\n").replace(/\n\s*Options and Explanations\s*(?=\n|$)/gim, "\n").replace(/^\s*#+\s*Options and Explanations\s*(?=\n|$)/gim, "").replace(/^\s*\*\*Options and Explanations\*\*\s*(?=\n|$)/gim, "").replace(/^\s*Options and Explanations\s*(?=\n|$)/gim, "").replace(/\n{3,}/g, "\n\n").trim();
    if (finalStem && !questionData.questionId) {
        // Try to extract question ID from stem text if not already found
        const questionIdMatch = finalStem.match(/(?:\*\*)?Question\s*\(ID:\s*([^)]+)\)(?:\*\*)?:?\s*/i);
        if (questionIdMatch && questionIdMatch[1]) {
            questionData.questionId = questionIdMatch[1].trim();
            // Remove the question ID pattern from stem
            finalStem = finalStem.replace(/(?:\*\*)?Question\s*\(ID:\s*[^)]+\)(?:\*\*)?:?\s*/gi, "").trim();
        }
    } else if (finalStem && questionData.questionId) {
        // Remove question ID pattern from stem if it exists (cleanup)
        finalStem = finalStem.replace(/(?:\*\*)?Question\s*\(ID:\s*[^)]+\)(?:\*\*)?:?\s*/gi, "").trim();
    }
    return {
        stem: finalStem,
        options: questionData.options || [],
        correctAnswer: questionData.correctAnswer || "",
        productId: questionData.productId || "General",
        product: questionData.product,
        category: questionData.category,
        subject: questionData.subject || questionData.category,
        system: questionData.system || "General",
        topic: questionData.topic,
        subtopic: questionData.subtopic,
        title: questionData.title,
        mainExplanation: questionData.mainExplanation || [],
        perAnswerExplanations: questionData.perAnswerExplanations || {},
        tags: questionData.tags || [],
        questionId: questionData.questionId
    };
}
/**
 * Ensure long run-on paragraphs get paragraph breaks so rendering shows structure.
 * Used for per-choice explanation content that may be one long paragraph from LLM.
 */ function ensureParagraphBreaksInPlainText(markdown) {
    if (!markdown || markdown.length < 120) return markdown;
    if (markdown.includes("\n\n")) return markdown;
    if (/^[-*+]\s/m.test(markdown) || /^\d+\.\s/m.test(markdown)) return markdown;
    return markdown.replace(/([a-z])\.\s+([A-Z])/g, "$1.\n\n$2");
}
const MD_TABLE_ROW_RE = /^\|.+\|$/;
const MD_TABLE_SEP_RE = /^\|[\s\-:|]+\|$/;
const MD_IMAGE_LINE_RE = /!\[[^\]]*\]\([^)]+\)/;
const IMAGE_PLACEHOLDER_RE = /\[IMAGE_PLACEHOLDER:[^\]]+\]/i;
function isMdTableRow(line) {
    const t = line.trim();
    return MD_TABLE_ROW_RE.test(t) || MD_TABLE_SEP_RE.test(t);
}
function isStandaloneImageLine(line) {
    const t = line.trim();
    if (!t) return false;
    const stripped = t.replace(MD_IMAGE_LINE_RE, "").replace(IMAGE_PLACEHOLDER_RE, "").trim();
    return stripped.length === 0 && (MD_IMAGE_LINE_RE.test(t) || IMAGE_PLACEHOLDER_RE.test(t));
}
function convertMarkdownToExplanationBlocks(markdownText) {
    const cleanedMarkdown = markdownText.replace(/^\s*(\*\*)?Correct Answer(\*\*)?\s*:\s*(\*\*)?\s*[A-Ea-e]\s*$/gim, "").replace(/^---+$/gm, "").trim();
    if (!cleanedMarkdown) return [];
    const lines = cleanedMarkdown.split("\n");
    const blocks = [];
    let textBuf = [];
    let blockId = Date.now();
    let blockOrder = 0;
    let i = 0;
    const flushText = ()=>{
        const md = textBuf.join("\n").trim();
        textBuf = [];
        if (!md) return;
        const withBreaks = ensureParagraphBreaksInPlainText(md);
        blocks.push({
            id: blockId++,
            type: "text",
            order: blockOrder++,
            data: {
                markdown: withBreaks
            }
        });
    };
    while(i < lines.length){
        const line = lines[i];
        const trimmed = line.trim();
        if (/<table[\s>]/i.test(trimmed)) {
            flushText();
            let htmlTable = line;
            i++;
            while(i < lines.length && !/<\/table>/i.test(htmlTable)){
                htmlTable += "\n" + lines[i];
                i++;
            }
            blocks.push({
                id: blockId++,
                type: "table",
                order: blockOrder++,
                data: {
                    html: htmlTable
                }
            });
            continue;
        }
        if (isStandaloneImageLine(line)) {
            flushText();
            blocks.push({
                id: blockId++,
                type: "text",
                order: blockOrder++,
                data: {
                    markdown: line.trim()
                }
            });
            i++;
            continue;
        }
        if (isMdTableRow(trimmed)) {
            flushText();
            const tableLines = [];
            while(i < lines.length){
                const t = lines[i].trim();
                if (isMdTableRow(t)) {
                    tableLines.push(lines[i]);
                    i++;
                    continue;
                }
                if (t === "" && i + 1 < lines.length && isMdTableRow(lines[i + 1].trim())) {
                    tableLines.push(lines[i]);
                    i++;
                    continue;
                }
                break;
            }
            blocks.push({
                id: blockId++,
                type: "text",
                order: blockOrder++,
                data: {
                    markdown: tableLines.join("\n")
                }
            });
            continue;
        }
        textBuf.push(line);
        i++;
    }
    flushText();
    return blocks;
}
function extractImageReferences(markdownContent) {
    const imageReferences = [];
    // Pattern for markdown images: ![alt](path)
    const imagePattern = /!\[([^\]]*)\]\(([^)]+)\)/g;
    let match;
    while((match = imagePattern.exec(markdownContent)) !== null){
        const imagePath = match[2];
        if (imagePath && !imagePath.startsWith('http://') && !imagePath.startsWith('https://')) {
            // Only include local paths, not URLs
            imageReferences.push(imagePath);
        }
    }
    // Also check for plain image URLs in content blocks (already processed)
    // This is handled in convertMarkdownToExplanationBlocks
    return Array.from(new Set(imageReferences)) // Remove duplicates
    ;
}
function replaceImagePaths(markdownContent, pathMapping) {
    let updatedContent = markdownContent;
    // Replace image references: ![alt](oldPath) -> ![alt](newUrl)
    const imagePattern = /!\[([^\]]*)\]\(([^)]+)\)/g;
    updatedContent = updatedContent.replace(imagePattern, (match, alt, path)=>{
        // If this path has a mapping, replace it
        if (pathMapping[path]) {
            return `![${alt}](${pathMapping[path]})`;
        }
        // Otherwise keep the original
        return match;
    });
    return updatedContent;
}
function replaceImagePathsInBlocks(blocks, pathMapping) {
    return blocks.map((block)=>{
        if (block.type === 'text' && block.data?.markdown) {
            // Replace image paths in markdown text
            return {
                ...block,
                data: {
                    ...block.data,
                    markdown: replaceImagePaths(block.data.markdown, pathMapping)
                }
            };
        } else if (block.type === 'images' && block.data?.images) {
            // Replace image URLs in image blocks
            return {
                ...block,
                data: {
                    ...block.data,
                    images: block.data.images.map((imgUrl)=>{
                        // Check if this URL matches any of our mapped paths
                        for (const [oldPath, newUrl] of Object.entries(pathMapping)){
                            // Handle both relative paths and full URLs
                            if (imgUrl === oldPath || imgUrl.includes(oldPath)) {
                                return newUrl;
                            }
                        }
                        return imgUrl;
                    })
                }
            };
        }
        return block;
    });
}
}),
"[project]/frontent-next/src/app/components/question-generator/markdown-uploader.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>MarkdownUploader
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/markdown-parser-utils.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
;
function MarkdownUploader({ onQuestionParsed }) {
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [success, setSuccess] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const fileInputRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(null);
    const handleFileUpload = async (event)=>{
        const file = event.target.files?.[0];
        if (!file) return;
        if (!file.name.endsWith(".md")) {
            setError("Please upload a .md (Markdown) file");
            return;
        }
        setIsLoading(true);
        setError(null);
        setSuccess(false);
        try {
            const content = await file.text();
            const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["parseMarkdown"])(content);
            const questionData = {
                stem: parsed.stem,
                category: parsed.category || parsed.subject,
                product: parsed.product,
                subject: parsed.subject,
                system: parsed.system,
                options: parsed.options,
                explanation: parsed.mainExplanation,
                perAnswerExplanations: parsed.perAnswerExplanations,
                tags: parsed.tags,
                questionId: parsed.questionId,
                topic: parsed.topic,
                subtopic: parsed.subtopic,
                title: parsed.title
            };
            onQuestionParsed(questionData);
            setSuccess(true);
            // Clear success message after 3 seconds
            setTimeout(()=>setSuccess(false), 3000);
            // Reset file input
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Failed to parse markdown file";
            setError(errorMessage);
        } finally{
            setIsLoading(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
        className: "p-6 shadow-lg border-2 border-dashed border-primary/30",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "space-y-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                            className: "text-lg font-bold text-foreground mb-2",
                            children: "Upload Markdown Question"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/markdown-uploader.tsx",
                            lineNumber: 75,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                            className: "text-sm text-muted-foreground",
                            children: "Upload a .md file to automatically parse and populate all question fields"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/markdown-uploader.tsx",
                            lineNumber: 76,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/markdown-uploader.tsx",
                    lineNumber: 74,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "relative border-2 border-dashed border-border rounded-lg p-8 hover:bg-muted/30 transition-colors cursor-pointer",
                    onClick: ()=>fileInputRef.current?.click(),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                            ref: fileInputRef,
                            type: "file",
                            accept: ".md",
                            onChange: handleFileUpload,
                            disabled: isLoading,
                            className: "hidden"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/markdown-uploader.tsx",
                            lineNumber: 86,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "mb-3 text-4xl",
                                    children: "📄"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/markdown-uploader.tsx",
                                    lineNumber: 96,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    className: "font-semibold text-foreground mb-1",
                                    children: "Drop your markdown file here"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/markdown-uploader.tsx",
                                    lineNumber: 97,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-muted-foreground",
                                    children: "or click to browse"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/markdown-uploader.tsx",
                                    lineNumber: 98,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-muted-foreground mt-2",
                                    children: "Supported format: .md (Markdown)"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/markdown-uploader.tsx",
                                    lineNumber: 99,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/markdown-uploader.tsx",
                            lineNumber: 95,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/markdown-uploader.tsx",
                    lineNumber: 82,
                    columnNumber: 9
                }, this),
                isLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "p-3 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-600 text-sm",
                    children: "Parsing markdown file..."
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/markdown-uploader.tsx",
                    lineNumber: 105,
                    columnNumber: 11
                }, this),
                error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "p-3 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-sm",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
                            children: "Error:"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/markdown-uploader.tsx",
                            lineNumber: 112,
                            columnNumber: 13
                        }, this),
                        " ",
                        error
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/markdown-uploader.tsx",
                    lineNumber: 111,
                    columnNumber: 11
                }, this),
                success && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "p-3 rounded-lg bg-green-500/10 border border-green-500/30 text-green-600 text-sm",
                    children: "✓ Successfully parsed markdown! Question fields have been populated."
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/markdown-uploader.tsx",
                    lineNumber: 117,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("details", {
                    className: "text-sm",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("summary", {
                            className: "cursor-pointer font-semibold text-foreground hover:text-primary transition-colors",
                            children: "View Example Markdown Format"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/markdown-uploader.tsx",
                            lineNumber: 124,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "mt-3 p-4 rounded-lg bg-muted/50 border border-border overflow-x-auto",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("pre", {
                                className: "text-xs text-foreground/80 font-mono whitespace-pre-wrap break-words",
                                children: `# Pathology - Endocrine

### Clinical Case
A 13-year-old girl is brought to the clinic...

**A.** 5 alpha-reductase
**B.** 17 alpha-hydroxylase
**C.** 11 beta-hydroxylase
**D.** 17,20-lyase
**E.** 3 beta-hydroxysteroid dehydrogenase

**Correct Answer:** B

## Explanation

This patient is genetically male (46,XY)...

| Enzyme | Key Feature |
|--------|------------|
| 17α-hydroxylase | ↑ Mineralocorticoid |

### Explanation A
5 alpha-reductase deficiency causes...

### Explanation B
17 alpha-hydroxylase deficiency causes...

### Explanation C
11 beta-hydroxylase deficiency causes...

### Explanation D
17,20-lyase deficiency causes...

### Explanation E
3 beta-HSD deficiency causes...`
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/markdown-uploader.tsx",
                                lineNumber: 128,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/markdown-uploader.tsx",
                            lineNumber: 127,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/markdown-uploader.tsx",
                    lineNumber: 123,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/markdown-uploader.tsx",
            lineNumber: 73,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/markdown-uploader.tsx",
        lineNumber: 72,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/metadata-auto-match.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Shared metadata auto-match: match parsed document values (category/system/topic)
 * to DB entities (system/topic/subtopic) using fuzzy name matching.
 * Used by both bulk-docx-uploader and bulk-markdown-uploader.
 */ __turbopack_context__.s([
    "fuzzyMatch",
    ()=>fuzzyMatch,
    "normalizeName",
    ()=>normalizeName,
    "pickByName",
    ()=>pickByName,
    "runAutoMatch",
    ()=>runAutoMatch
]);
function normalizeName(name) {
    if (!name) return "";
    return name.toLowerCase().trim().replace(/&/g, " and ").replace(/[–—−]/g, "-").replace(/\//g, " ").replace(/[()]/g, " ").replace(/\s+/g, " ");
}
function fuzzyMatch(str1, str2) {
    const n1 = normalizeName(str1);
    const n2 = normalizeName(str2);
    if (n1 === n2) return true;
    if (n1.includes(n2) || n2.includes(n1)) return true;
    const words1 = n1.split(/\s+/).filter((w)=>w.length > 0);
    const words2 = n2.split(/\s+/).filter((w)=>w.length > 0);
    if (words1.length > 0 && words2.length > 0) {
        const shorter = words1.length <= words2.length ? words1 : words2;
        const longer = words1.length > words2.length ? words1 : words2;
        return shorter.every((word)=>longer.some((lw)=>lw.includes(word) || word.includes(lw)));
    }
    return false;
}
function pickByName(list, name, constrain) {
    const n = String(name || "").trim();
    if (!n || !Array.isArray(list) || list.length === 0) return null;
    const filtered = constrain ? list.filter(constrain) : list;
    if (filtered.length === 0) return null;
    const exact = filtered.find((item)=>normalizeName(item?.name || "") === normalizeName(n));
    if (exact) return exact;
    return filtered.find((item)=>fuzzyMatch(item?.name || "", n)) || null;
}
async function runAutoMatch(input, systems, options) {
    const { parsedCategory, parsedProduct, parsedSystem, parsedTopic, parsedSubtopic } = input;
    const { products = [], categories = [], getTopicsForSystem, getSubtopicsForTopic } = options;
    let matchedProductId = "";
    let matchedSystemId = "";
    let matchedTopicId = "";
    let matchedSubtopicId = "";
    let matchedCategoryId = "";
    // Match Category → Category (fuzzy)
    if (parsedCategory && categories.length > 0) {
        const matchedCategory = pickByName(categories, parsedCategory);
        if (matchedCategory) {
            matchedCategoryId = matchedCategory.id;
        }
    }
    const productPool = matchedCategoryId && products.length > 0 ? products.filter((product)=>product.categoryId === matchedCategoryId || product.category?.id === matchedCategoryId) : products;
    // Match Product → Product (prefer products under matched category)
    if (parsedProduct && products.length > 0) {
        const matchedProduct = pickByName(productPool.length > 0 ? productPool : products, parsedProduct);
        if (matchedProduct) {
            matchedProductId = matchedProduct.id;
            if (!matchedCategoryId && matchedProduct.categoryId) {
                matchedCategoryId = matchedProduct.categoryId;
            }
        }
    }
    const systemPool = matchedProductId && systems.length > 0 ? systems.filter((system)=>system.productId === matchedProductId || system.product?.id === matchedProductId) : systems;
    // Match System → System (prefer systems under matched product)
    if (parsedSystem && systems.length > 0) {
        const matchedSystem = pickByName(systemPool.length > 0 ? systemPool : systems, parsedSystem);
        if (matchedSystem) {
            matchedSystemId = matchedSystem.id;
            matchedProductId = matchedProductId || matchedSystem.productId || matchedSystem.product?.id || "";
            if (!matchedCategoryId && matchedSystem.product?.categoryId) {
                matchedCategoryId = matchedSystem.product.categoryId;
            }
            const systemTopics = await getTopicsForSystem(matchedSystemId);
            if (parsedTopic && systemTopics.length > 0) {
                const matchedTopic = pickByName(systemTopics, parsedTopic);
                if (matchedTopic) matchedTopicId = matchedTopic.id;
            }
            if (matchedTopicId) {
                const topicSubtopics = await getSubtopicsForTopic(matchedTopicId);
                if (parsedSubtopic && topicSubtopics.length > 0) {
                    const matchedSubtopic = pickByName(topicSubtopics, parsedSubtopic);
                    if (matchedSubtopic) matchedSubtopicId = matchedSubtopic.id;
                }
            }
        }
    }
    // Legacy fallback: system label equals a product name (only when system did not match)
    if (!matchedSystemId && !matchedProductId && parsedSystem && products.length > 0) {
        const normalizedSystem = normalizeName(parsedSystem);
        const matchedProduct = products.find((p)=>normalizeName(p.name) === normalizedSystem);
        if (matchedProduct) {
            matchedProductId = matchedProduct.id;
            const productSystems = systems.filter((s)=>s.productId === matchedProduct.id || s.product?.id === matchedProduct.id);
            if (productSystems.length > 0) {
                let matchedSystem = productSystems[0]; // Default to first system
                matchedSystemId = matchedSystem.id;
                const systemTopics = await getTopicsForSystem(matchedSystemId);
                if (parsedTopic && systemTopics.length > 0) {
                    const matchedTopic = pickByName(systemTopics, parsedTopic);
                    if (matchedTopic) matchedTopicId = matchedTopic.id;
                    else if (systemTopics.length === 1) matchedTopicId = systemTopics[0].id;
                } else if (systemTopics.length === 1) {
                    matchedTopicId = systemTopics[0].id;
                }
                // Apply same subtopic resolution logically
                if (matchedTopicId) {
                    const topicSubtopics = await getSubtopicsForTopic(matchedTopicId);
                    if (parsedSubtopic && topicSubtopics.length > 0) {
                        const matchedSubtopic = pickByName(topicSubtopics, parsedSubtopic);
                        if (matchedSubtopic) matchedSubtopicId = matchedSubtopic.id;
                        else if (topicSubtopics.length === 1) matchedSubtopicId = topicSubtopics[0].id;
                    } else if (topicSubtopics.length === 1) {
                        matchedSubtopicId = topicSubtopics[0].id;
                    }
                }
            }
        }
    }
    const result = {};
    if (matchedProductId) result.productId = matchedProductId;
    if (matchedSystemId) result.systemId = matchedSystemId;
    if (matchedTopicId) result.topicId = matchedTopicId;
    if (matchedSubtopicId) result.subtopicId = matchedSubtopicId;
    if (matchedCategoryId) result.categoryId = matchedCategoryId;
    return result;
}
}),
"[project]/frontent-next/src/app/components/question-generator/question-metadata-validation.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "METADATA_FIELD_LABELS",
    ()=>METADATA_FIELD_LABELS,
    "buildBulkMetadataValidationReport",
    ()=>buildBulkMetadataValidationReport,
    "formatBulkMetadataValidationErrors",
    ()=>formatBulkMetadataValidationErrors,
    "getMissingMetadataFields",
    ()=>getMissingMetadataFields
]);
const METADATA_FIELD_LABELS = {
    category: "Category",
    product: "Product",
    system: "System",
    topic: "Topic",
    subtopic: "Subtopic",
    mcqTitle: "MCQ Title"
};
function getMissingMetadataFields(metadata, parsedTitle) {
    const m = metadata || {};
    const missing = [];
    if (!m.categoryId?.trim()) missing.push("category");
    if (!m.productId?.trim()) missing.push("product");
    if (!m.systemId?.trim()) missing.push("system");
    if (!m.topicId?.trim()) missing.push("topic");
    const title = (m.title || parsedTitle || "").trim();
    if (!title) missing.push("mcqTitle");
    return missing;
}
function buildBulkMetadataValidationReport(results, questionMetadata) {
    const issues = [];
    for (const result of results){
        if (result.status !== "success" || !result.questionData) continue;
        const missing = getMissingMetadataFields(questionMetadata[result.fileName], result.questionData.title);
        if (missing.length > 0) {
            issues.push({
                fileName: result.fileName,
                missing,
                missingLabels: missing.map((key)=>METADATA_FIELD_LABELS[key])
            });
        }
    }
    return {
        isComplete: issues.length === 0,
        issues
    };
}
function formatBulkMetadataValidationErrors(report) {
    return report.issues.map((issue)=>`${issue.fileName}: missing ${issue.missingLabels.join(", ")}`);
}
}),
"[project]/frontent-next/src/app/components/question-generator/bulk-metadata-validation-panel.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BulkMetadataValidationPanel",
    ()=>BulkMetadataValidationPanel
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-alert.js [ssr] (ecmascript) <export default as AlertCircle>");
;
;
function BulkMetadataValidationPanel({ report }) {
    if (report.isComplete) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "rounded-lg border border-amber-500/40 bg-amber-500/10 p-3 dark:border-amber-500/30 dark:bg-amber-500/10",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "flex items-start gap-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                    className: "mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-metadata-validation-panel.tsx",
                    lineNumber: 16,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "min-w-0 flex-1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                            className: "text-sm font-medium text-amber-800 dark:text-amber-300",
                            children: "Complete metadata for every question before creating"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-metadata-validation-panel.tsx",
                            lineNumber: 18,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("ul", {
                            className: "mt-2 max-h-40 space-y-1 overflow-y-auto text-xs text-amber-900 dark:text-amber-200",
                            children: report.issues.map((issue)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                    className: "break-words",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                            className: "font-medium",
                                            children: issue.fileName
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-metadata-validation-panel.tsx",
                                            lineNumber: 24,
                                            columnNumber: 17
                                        }, this),
                                        " — ",
                                        "missing ",
                                        issue.missingLabels.join(", ")
                                    ]
                                }, issue.fileName, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-metadata-validation-panel.tsx",
                                    lineNumber: 23,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-metadata-validation-panel.tsx",
                            lineNumber: 21,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-metadata-validation-panel.tsx",
                    lineNumber: 17,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-metadata-validation-panel.tsx",
            lineNumber: 15,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/bulk-metadata-validation-panel.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
}),
"[project]/frontent-next/src/app/components/question-generator/metadata-label-utils.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Coerce DOCX/API metadata labels to display strings. */ __turbopack_context__.s([
    "coerceLabelString",
    ()=>coerceLabelString
]);
function coerceLabelString(value) {
    if (value == null || value === "") return "";
    if (typeof value === "string") return value.trim();
    if (typeof value === "number" || typeof value === "boolean") {
        return String(value).trim();
    }
    if (typeof value === "object") {
        const name = value.name;
        if (typeof name === "string") return name.trim();
    }
    return "";
}
}),
"[project]/frontent-next/src/app/components/question-generator/stem-blocks-utils.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Question stem block utilities — single pipeline from markdown/string to UI.
 * Ensures the stem is never rendered as one sentence per line in edit or preview.
 * Stem = all content before "## Options and Explanations"; that heading is never shown in UI.
 */ /** Strip "## Options and Explanations" from stem string so it never appears in edit or preview. */ __turbopack_context__.s([
    "isOptionsAndExplanationsBlock",
    ()=>isOptionsAndExplanationsBlock,
    "normalizeStemBlocksForDisplay",
    ()=>normalizeStemBlocksForDisplay,
    "normalizeStemToParagraphs",
    ()=>normalizeStemToParagraphs,
    "stemStringToStemBlocks",
    ()=>stemStringToStemBlocks,
    "stripOptionsAndExplanationsFromBlock",
    ()=>stripOptionsAndExplanationsFromBlock,
    "stripOptionsAndExplanationsFromStemString",
    ()=>stripOptionsAndExplanationsFromStemString
]);
function stripOptionsAndExplanationsFromStemString(stem) {
    if (!stem || !stem.trim()) return stem;
    return stem.replace(/\n\s*#+\s*Options and Explanations\s*(?=\n|$)/gim, "\n").replace(/\n\s*\*\*Options and Explanations\*\*\s*(?=\n|$)/gim, "\n").replace(/\n\s*Options and Explanations\s*(?=\n|$)/gim, "\n").replace(/^\s*#+\s*Options and Explanations\s*(?=\n|$)/gim, "").replace(/^\s*\*\*Options and Explanations\*\*\s*(?=\n|$)/gim, "").replace(/^\s*Options and Explanations\s*(?=\n|$)/gim, "").replace(/\n{3,}/g, "\n\n").trim();
}
function isOptionsAndExplanationsBlock(block) {
    if (!block || !block.data) return false;
    const md = String(block.data.markdown ?? block.data.content ?? "").trim();
    const html = String(block.data.html ?? "").trim();
    const plainFromMd = md.replace(/^#+\s*/i, "").replace(/\*\*/g, "").trim();
    const plainFromHtml = html.replace(/<[^>]+>/g, "").trim();
    const text = (plainFromMd || plainFromHtml).trim();
    return text.toLowerCase() === "options and explanations";
}
function stripOptionsAndExplanationsFromBlock(block) {
    if (!block?.data) return block;
    const strip = (s)=>(s ?? "").replace(/\n\s*#+\s*Options and Explanations\s*(?=\n|$)/gim, "\n").replace(/\n\s*\*\*Options and Explanations\*\*\s*(?=\n|$)/gim, "\n").replace(/\n\s*Options and Explanations\s*(?=\n|$)/gim, "\n").replace(/^\s*#+\s*Options and Explanations\s*(?=\n|$)/gim, "").replace(/^\s*\*\*Options and Explanations\*\*\s*(?=\n|$)/gim, "").replace(/^\s*Options and Explanations\s*(?=\n|$)/gim, "").replace(/\n{3,}/g, "\n\n").trim();
    const stripHtml = (s)=>(s ?? "").replace(/<h[1-6][^>]*>\s*Options and Explanations\s*<\/h[1-6]>/gim, "").replace(/<p[^>]*>\s*(<strong[^>]*>)?\s*Options and Explanations\s*(<\/strong>)?\s*<\/p>/gim, "").replace(/<div[^>]*>\s*Options and Explanations\s*<\/div>/gim, "").trim();
    const data = {
        ...block.data
    };
    if (typeof data.markdown === "string") data.markdown = strip(data.markdown);
    if (typeof data.html === "string") data.html = stripHtml(data.html);
    if (typeof data.content === "string") data.content = data.content.includes("<") ? stripHtml(data.content) : strip(data.content);
    return {
        ...block,
        data
    };
}
function normalizeStemToParagraphs(text) {
    if (!text || !text.trim()) return text;
    return text.split(/\n\n+/).map((p)=>p.replace(/\n/g, " ").trim()).filter(Boolean).join("\n\n");
}
function stemStringToStemBlocks(stem) {
    const cleaned = stripOptionsAndExplanationsFromStemString(stem ?? "");
    if (!cleaned || !cleaned.trim()) {
        return [
            {
                id: `stem-${Date.now()}`,
                type: "text",
                order: 0,
                data: {
                    markdown: "",
                    html: ""
                }
            }
        ];
    }
    const normalized = normalizeStemToParagraphs(cleaned);
    const paragraphs = normalized.split(/\n\n+/).map((p)=>p.trim()).filter(Boolean);
    const blockIdBase = Date.now();
    return paragraphs.map((markdown, idx)=>({
            id: `stem-${blockIdBase}-${idx}`,
            type: "text",
            order: idx,
            data: {
                markdown,
                html: ""
            }
        }));
}
function isTextBlock(block) {
    const t = (block?.type ?? "").toString().toLowerCase();
    return t === "text";
}
function normalizeStemBlocksForDisplay(blocks) {
    if (!Array.isArray(blocks) || blocks.length === 0) return blocks;
    // Strip "Options and Explanations" from each block and drop blocks that are only that heading
    let list = blocks.map(stripOptionsAndExplanationsFromBlock).filter((b)=>{
        if (isOptionsAndExplanationsBlock(b)) return false;
        const md = (b?.data?.markdown ?? b?.data?.content ?? "").trim();
        return md !== "";
    });
    if (list.length === 0) return blocks.length ? [
        stripOptionsAndExplanationsFromBlock(blocks[0])
    ] : blocks;
    if (list.length === 1) {
        const b = list[0];
        if (isTextBlock(b) && (b?.data?.markdown ?? b?.data?.content)) {
            const md = normalizeStemToParagraphs(String(b.data.markdown ?? b.data.content ?? ""));
            return [
                {
                    ...b,
                    data: {
                        ...b.data,
                        markdown: md,
                        html: ""
                    }
                }
            ];
        }
        return list;
    }
    const result = [];
    let i = 0;
    while(i < list.length){
        const block = list[i];
        if (!isTextBlock(block)) {
            result.push(block);
            i++;
            continue;
        }
        const run = [
            block
        ];
        let j = i + 1;
        while(j < list.length && isTextBlock(list[j])){
            run.push(list[j]);
            j++;
        }
        const mergedMarkdown = run.map((b)=>(b?.data?.markdown ?? b?.data?.content ?? "").trim()).filter(Boolean).join(" ");
        const normalizedMarkdown = normalizeStemToParagraphs(mergedMarkdown);
        result.push({
            ...run[0],
            data: {
                ...run[0].data,
                markdown: normalizedMarkdown,
                html: "",
                content: ""
            }
        });
        i = j;
    }
    return result;
}
}),
"[project]/frontent-next/src/app/components/question-generator/migration-utils.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Migration utilities to convert between old and new question formats
__turbopack_context__.s([
    "convertChoicesToOldOptions",
    ()=>convertChoicesToOldOptions,
    "convertNewBlocksToOld",
    ()=>convertNewBlocksToOld,
    "convertNewPerAnswerExplanationsToOld",
    ()=>convertNewPerAnswerExplanationsToOld,
    "convertNewQuestionToOld",
    ()=>convertNewQuestionToOld,
    "convertOldBlocksToNew",
    ()=>convertOldBlocksToNew,
    "convertOldOptionsToChoices",
    ()=>convertOldOptionsToChoices,
    "convertOldPerAnswerExplanationsToNew",
    ()=>convertOldPerAnswerExplanationsToNew,
    "convertOldQuestionToNew",
    ()=>convertOldQuestionToNew
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/metadata-label-utils.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$stem$2d$blocks$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/stem-blocks-utils.ts [ssr] (ecmascript)");
;
;
function convertOldBlocksToNew(oldBlocks) {
    if (!Array.isArray(oldBlocks)) return [];
    return oldBlocks.filter((block)=>block != null).map((block, index)=>{
        // Check if this is a per-answer-explanation placeholder first
        // This handles both PER_ANSWER_EXPLANATION type and TEXT blocks with markers
        const isPerAnswerExplanation = block.type === "PER_ANSWER_EXPLANATION" || block.type === "per-answer-explanation" || block.data && (block.data.placeholder === true || block.data.isPerAnswerExplanation === true || block.data.allChoices === true);
        // Preserve the original type for proper conversion
        const originalType = block.type || "TEXT";
        const convertedType = isPerAnswerExplanation ? "per-answer-explanation" : convertOldTypeToNew(originalType);
        const convertedData = convertOldDataToNew(originalType, block.data);
        const newBlock = {
            id: block.id || `block-${Date.now()}-${index}-${Math.random().toString(36).substr(2, 9)}`,
            type: convertedType,
            data: convertedData,
            order: typeof block.order === "number" ? block.order : index
        };
        return newBlock;
    }).sort((a, b)=>{
        // Sort by order to maintain block sequence
        const orderA = typeof a.order === "number" ? a.order : 999;
        const orderB = typeof b.order === "number" ? b.order : 999;
        return orderA - orderB;
    });
}
function convertNewBlocksToOld(newBlocks) {
    if (!Array.isArray(newBlocks)) return [];
    return newBlocks.filter((block)=>block != null).map((block, index)=>({
            id: block.id || `block-${Date.now()}-${index}`,
            type: convertNewTypeToOld(block.type),
            data: convertNewDataToOld(block.type, block.data),
            order: typeof block.order === "number" ? block.order : index
        })).sort((a, b)=>{
        // Sort by order to maintain sequence
        const orderA = typeof a.order === "number" ? a.order : 999;
        const orderB = typeof b.order === "number" ? b.order : 999;
        return orderA - orderB;
    });
}
function convertOldQuestionToNew(oldQuestion) {
    // Handle stem - prioritize questionStemBlocks over plain string stem
    // This ensures rich content blocks are preserved when editing
    let stemBlocks = [];
    // PRIORITY 1: Use questionStemBlocks if they exist (rich content blocks)
    if (Array.isArray(oldQuestion.questionStemBlocks) && oldQuestion.questionStemBlocks.length > 0) {
        stemBlocks = convertOldBlocksToNew(oldQuestion.questionStemBlocks);
    } else if (Array.isArray(oldQuestion.stem) && oldQuestion.stem.length > 0) {
        stemBlocks = convertOldBlocksToNew(oldQuestion.stem);
    } else if (typeof oldQuestion.stem === "string" && oldQuestion.stem.trim()) {
        stemBlocks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$stem$2d$blocks$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["stemStringToStemBlocks"])(oldQuestion.stem);
    }
    // Extract questionId from tags if stored there
    let questionId = oldQuestion.questionId || oldQuestion.metadata?.questionId;
    const tags = Array.isArray(oldQuestion.tags) ? oldQuestion.tags : [];
    const filteredTags = [];
    for (const tag of tags){
        if (typeof tag === "string" && tag.startsWith("__questionId:")) {
            questionId = tag.replace("__questionId:", "");
            if ("TURBOPACK compile-time truthy", 1) {
                console.log("[convertOldQuestionToNew] Extracted questionId from tags:", questionId);
            }
        } else {
            filteredTags.push(String(tag));
        }
    }
    if (("TURBOPACK compile-time value", "development") === "development" && questionId) {
        console.log("[convertOldQuestionToNew] Final questionId for metadata:", questionId);
    }
    return {
        stem: stemBlocks,
        choices: convertOldOptionsToChoices(oldQuestion.options || []),
        perAnswerExplanations: convertOldPerAnswerExplanationsToNew(oldQuestion.perAnswerExplanations || {}),
        mainExplanation: convertOldBlocksToNew(oldQuestion.explanation || []),
        metadata: {
            subject: oldQuestion.category || oldQuestion.subject,
            system: oldQuestion.system,
            systemId: oldQuestion.systemId,
            topicId: oldQuestion.topicId,
            subtopicId: oldQuestion.subtopicId,
            productId: oldQuestion.productId,
            categoryId: oldQuestion.categoryId,
            title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(oldQuestion.mcqTitle ?? oldQuestion.title),
            parsedProductName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(oldQuestion.product),
            parsedTopicName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(oldQuestion.topic ?? oldQuestion.topicName),
            parsedSubtopicName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(oldQuestion.subtopic ?? oldQuestion.subtopicName),
            parsedMcqTitle: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(oldQuestion.mcqTitle ?? oldQuestion.title),
            productTagId: oldQuestion.productTagId,
            // Convert single productTagId/categoryId to array for backward compatibility
            productTagIds: oldQuestion.categoryId ? [
                oldQuestion.categoryId
            ] : oldQuestion.productTagId ? [
                oldQuestion.productTagId
            ] : oldQuestion.productTagIds || undefined,
            tags: filteredTags,
            questionId: questionId
        }
    };
}
function convertNewQuestionToOld(newData) {
    return {
        questionStemBlocks: convertNewBlocksToOld(newData.stem),
        options: convertChoicesToOldOptions(newData.choices),
        perAnswerExplanations: convertNewPerAnswerExplanationsToOld(newData.perAnswerExplanations),
        explanation: convertNewBlocksToOld(newData.mainExplanation),
        subject: newData.metadata.subject,
        system: newData.metadata.system,
        systemId: newData.metadata.systemId,
        productId: newData.metadata.productId,
        topicId: newData.metadata.topicId,
        subtopicId: newData.metadata.subtopicId,
        title: newData.metadata.title,
        categoryId: newData.metadata.categoryId,
        productTagId: newData.metadata.categoryId || newData.metadata.productTagId || (newData.metadata.productTagIds && newData.metadata.productTagIds.length > 0 ? newData.metadata.productTagIds[0] : undefined),
        productTagIds: newData.metadata.productTagIds,
        tags: newData.metadata.tags || [],
        metadata: {
            questionId: newData.metadata.questionId
        }
    };
}
// Helper functions
function convertOldTypeToNew(oldType) {
    const typeMap = {
        text: "text",
        TEXT: "text",
        table: "table",
        TABLE: "table",
        images: "image",
        IMAGES: "image",
        image: "image",
        IMAGE: "image",
        "per-answer-explanation": "per-answer-explanation",
        "PER_ANSWER_EXPLANATION": "per-answer-explanation",
        "internal-link": "internal-link",
        "external-link": "external-link"
    };
    return typeMap[oldType] || "text";
}
function convertNewTypeToOld(newType) {
    const typeMap = {
        text: "TEXT",
        table: "TABLE",
        image: "IMAGES",
        images: "IMAGES",
        "internal-link": "TEXT",
        "external-link": "TEXT",
        "per-answer-explanation": "PER_ANSWER_EXPLANATION"
    };
    return typeMap[newType] || "TEXT";
}
function convertOldDataToNew(oldType, oldData) {
    const normalizedType = oldType?.toLowerCase();
    if (normalizedType === "text" || normalizedType === "TEXT") {
        // If we have markdown but no HTML, keep markdown - TextEditor will convert it
        return {
            html: oldData?.html || "",
            markdown: oldData?.markdown || oldData?.content || ""
        };
    }
    if (normalizedType === "table" || normalizedType === "TABLE") {
        // Preserve all table data - TableEditor will convert rows/cols/cells to HTML if needed
        return {
            tableHtml: oldData?.html || oldData?.tableHtml || "",
            rows: oldData?.rows || 3,
            cols: oldData?.cols || 3,
            cells: oldData?.cells || {}
        };
    }
    if (normalizedType === "images" || normalizedType === "image" || normalizedType === "IMAGE" || normalizedType === "IMAGES") {
        // Convert old image format (array of strings) to new format (array of objects)
        // But also handle if it's already in object format
        let images = [];
        if (Array.isArray(oldData?.images)) {
            images = oldData.images.map((img, idx)=>{
                if (typeof img === "object" && img !== null && img.url) {
                    // Already in object format
                    return {
                        url: img.url,
                        alt: img.alt || `Image ${idx + 1}`,
                        id: img.id || `img-${Date.now()}-${idx}`
                    };
                }
                if (typeof img === "string" && img.trim()) {
                    // String URL format
                    return {
                        url: img,
                        alt: `Image ${idx + 1}`,
                        id: `img-${Date.now()}-${idx}`
                    };
                }
                return null;
            }).filter((img)=>img !== null);
        }
        return {
            images,
            count: oldData?.count || images.length || 2
        };
    }
    if (normalizedType === "per-answer-explanation" || normalizedType === "PER_ANSWER_EXPLANATION") {
        // Handle per-answer-explanation placeholder
        // Preserve allChoices flag if it exists
        return {
            placeholder: true,
            isPerAnswerExplanation: true,
            allChoices: oldData?.allChoices === true || true
        };
    }
    // Also check if it's a TEXT block with per-answer-explanation markers
    // (This case is now handled in convertOldBlocksToNew before calling convertOldDataToNew)
    if (normalizedType === "text" || normalizedType === "TEXT") {
        if (oldData?.placeholder === true || oldData?.isPerAnswerExplanation === true || oldData?.allChoices === true) {
            // This is a per-answer-explanation placeholder saved as TEXT
            return {
                placeholder: true,
                isPerAnswerExplanation: true,
                allChoices: oldData?.allChoices === true || true
            };
        }
    }
    return oldData || {};
}
function convertNewDataToOld(newType, newData) {
    if (newType === "text") {
        return {
            html: newData?.html || "",
            markdown: newData?.markdown || ""
        };
    }
    if (newType === "table") {
        return {
            html: newData?.tableHtml || "",
            rows: newData?.rows || 3,
            cols: newData?.cols || 3,
            cells: newData?.cells || {}
        };
    }
    if (newType === "image") {
        // Convert new image format (array of objects) to old format (array of strings)
        const images = Array.isArray(newData?.images) ? newData.images.map((img)=>typeof img === "object" ? img.url : img) : [];
        return {
            images,
            count: newData?.count || images.length || 2
        };
    }
    // For internal-link and external-link, store as text with special markers
    if (newType === "internal-link" || newType === "external-link") {
        return {
            html: `<a href="${newType === "internal-link" ? `#${newData?.targetId}` : newData?.url || ""}" ${newData?.openInNewTab ? 'target="_blank"' : ""}>${newData?.linkText || ""}</a>`,
            markdown: `[${newData?.linkText || ""}](${newType === "internal-link" ? `#${newData?.targetId}` : newData?.url || ""})`,
            linkType: newType,
            ...newData
        };
    }
    // For per-answer-explanation placeholder
    if (newType === "per-answer-explanation") {
        return {
            placeholder: true,
            isPerAnswerExplanation: true,
            allChoices: newData?.allChoices === true || true
        };
    }
    return newData || {};
}
function convertOldOptionsToChoices(oldOptions) {
    if (!Array.isArray(oldOptions)) return [];
    return oldOptions.map((opt)=>({
            label: opt.label || String.fromCharCode(65 + oldOptions.indexOf(opt)),
            text: opt.text || "",
            correct: opt.correct || false,
            value: opt.value || opt.label || String.fromCharCode(65 + oldOptions.indexOf(opt))
        }));
}
function convertChoicesToOldOptions(choices) {
    if (!Array.isArray(choices)) return [];
    return choices.map((choice, index)=>({
            label: choice.label,
            text: choice.text,
            correct: choice.correct,
            value: choice.value || choice.label,
            order: index
        }));
}
function convertOldPerAnswerExplanationsToNew(oldExplanations) {
    if (Array.isArray(oldExplanations)) {
        // Old format: array of { choiceLabel, blocks }
        const result = {};
        oldExplanations.forEach((item)=>{
            if (item?.choiceLabel && Array.isArray(item.blocks)) {
                result[item.choiceLabel] = convertOldBlocksToNew(item.blocks);
            }
        });
        return result;
    }
    if (typeof oldExplanations === "object" && oldExplanations !== null) {
        // Already in Record format, but might have old block format
        const result = {};
        Object.entries(oldExplanations).forEach(([label, blocks])=>{
            if (Array.isArray(blocks)) {
                result[label] = convertOldBlocksToNew(blocks);
            } else {
                result[label] = [];
            }
        });
        return result;
    }
    return {};
}
function convertNewPerAnswerExplanationsToOld(newExplanations) {
    const result = {};
    Object.entries(newExplanations).forEach(([label, blocks])=>{
        if (Array.isArray(blocks) && blocks.length > 0) {
            result[label] = convertNewBlocksToOld(blocks);
        }
    });
    return result;
}
}),
"[project]/frontent-next/src/app/components/question-generator/docx-html-order.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Preserve table/image order from DOCX HTML when the LLM reorders markdown.
 */ __turbopack_context__.s([
    "applyDocxHtmlOrderFixes",
    ()=>applyDocxHtmlOrderFixes,
    "fixMediaOrderInMarkdown",
    ()=>fixMediaOrderInMarkdown,
    "getHtmlMediaSequence",
    ()=>getHtmlMediaSequence
]);
const IMAGE_PLACEHOLDER_RE = /\[IMAGE_PLACEHOLDER:([^\]]+)\]/i;
const MD_IMAGE_RE = /!\[[^\]]*\]\([^)]+\)/;
const MD_TABLE_ROW_RE = /^\|.+\|$/;
const MD_TABLE_SEP_RE = /^\|[\s\-:|]+\|$/;
function getHtmlMediaSequence(html) {
    if (!html?.trim()) return [];
    const hits = [];
    let tableIndex = 0;
    const imgRe = /<img[^>]+src=["']\[IMAGE_PLACEHOLDER:([^"']+)\]["'][^>]*>/gi;
    let m;
    while(m = imgRe.exec(html)){
        hits.push({
            pos: m.index,
            item: {
                type: "image",
                key: m[1]
            }
        });
    }
    const tableRe = /<table\b/gi;
    while(m = tableRe.exec(html)){
        hits.push({
            pos: m.index,
            item: {
                type: "table",
                index: tableIndex++
            }
        });
    }
    hits.sort((a, b)=>a.pos - b.pos);
    return hits.map((h)=>h.item);
}
function extractImageKey(line) {
    const m = line.match(IMAGE_PLACEHOLDER_RE);
    return m?.[1] ?? null;
}
function isMostlyImageLine(line) {
    const t = line.trim();
    if (!t) return false;
    const withoutImg = t.replace(MD_IMAGE_RE, "").replace(IMAGE_PLACEHOLDER_RE, "").trim();
    return withoutImg.length === 0 && (MD_IMAGE_RE.test(t) || IMAGE_PLACEHOLDER_RE.test(t));
}
function isMdTableRow(line) {
    const t = line.trim();
    return MD_TABLE_ROW_RE.test(t) || MD_TABLE_SEP_RE.test(t);
}
function extractSegments(body) {
    const lines = body.split("\n");
    const segments = [];
    let textLines = [];
    let i = 0;
    let tableCounter = 0;
    const flushText = ()=>{
        if (textLines.length === 0) return;
        const content = textLines.join("\n");
        textLines = [];
        if (content.trim()) segments.push({
            kind: "text",
            content
        });
    };
    while(i < lines.length){
        const line = lines[i];
        const trimmed = line.trim();
        const imgKey = extractImageKey(line);
        if (imgKey && isMostlyImageLine(line)) {
            flushText();
            segments.push({
                kind: "image",
                key: imgKey,
                content: line
            });
            i++;
            continue;
        }
        if (/<table[\s>]/i.test(trimmed)) {
            flushText();
            let html = line;
            i++;
            while(i < lines.length && !/<\/table>/i.test(html)){
                html += "\n" + lines[i];
                i++;
            }
            segments.push({
                kind: "table",
                tableIndex: tableCounter++,
                content: html
            });
            continue;
        }
        if (isMdTableRow(trimmed)) {
            flushText();
            const tableLines = [];
            while(i < lines.length){
                const t = lines[i].trim();
                if (isMdTableRow(t)) {
                    tableLines.push(lines[i]);
                    i++;
                    continue;
                }
                if (t === "" && i + 1 < lines.length && isMdTableRow(lines[i + 1].trim())) {
                    tableLines.push(lines[i]);
                    i++;
                    continue;
                }
                break;
            }
            segments.push({
                kind: "table",
                tableIndex: tableCounter++,
                content: tableLines.join("\n")
            });
            continue;
        }
        textLines.push(line);
        i++;
    }
    flushText();
    return segments;
}
/** Match a consecutive image/table run to mammoth HTML order (images by key, tables by appearance). */ function sortMediaRun(run, htmlSeq) {
    if (run.length < 2) return run;
    const htmlMedia = htmlSeq.filter((h)=>h.type === "image" || h.type === "table");
    const used = new Set();
    const ordered = [];
    for (const h of htmlMedia){
        if (h.type === "image") {
            const idx = run.findIndex((s, j)=>s.kind === "image" && s.key === h.key && !used.has(j));
            if (idx >= 0) {
                ordered.push(run[idx]);
                used.add(idx);
            }
            continue;
        }
        const idx = run.findIndex((s, j)=>s.kind === "table" && !used.has(j));
        if (idx >= 0) {
            ordered.push(run[idx]);
            used.add(idx);
        }
    }
    for(let j = 0; j < run.length; j++){
        if (!used.has(j)) ordered.push(run[j]);
    }
    return ordered.length > 0 ? ordered : run;
}
function fixMediaOrderInMarkdown(markdown, htmlSeq) {
    const segments = extractSegments(markdown);
    if (segments.length < 2) return markdown;
    const hasMedia = segments.some((s)=>s.kind !== "text");
    if (!hasMedia) return markdown;
    const result = [];
    let i = 0;
    while(i < segments.length){
        if (segments[i].kind === "text") {
            result.push(segments[i]);
            i++;
            continue;
        }
        const run = [];
        while(i < segments.length && segments[i].kind !== "text"){
            run.push(segments[i]);
            i++;
        }
        result.push(...sortMediaRun(run, htmlSeq));
    }
    return result.map((s)=>s.content).join("\n\n");
}
function fixMarkdownSection(markdown, sectionRe, htmlSeq) {
    const match = sectionRe.exec(markdown);
    if (!match || match.index === undefined) return markdown;
    const start = match.index + match[0].length;
    const rest = markdown.slice(start);
    const next = rest.search(/^##\s+(?!#)/m);
    const end = next >= 0 ? start + next : markdown.length;
    const body = markdown.slice(start, end);
    if (!body.trim()) return markdown;
    const fixed = fixMediaOrderInMarkdown(body, htmlSeq);
    if (fixed === body) return markdown;
    return markdown.slice(0, start) + fixed + markdown.slice(end);
}
function applyDocxHtmlOrderFixes(markdown, html, _imagePlaceholders) {
    const htmlSeq = getHtmlMediaSequence(html);
    if (htmlSeq.length < 2) return markdown;
    let out = markdown;
    out = fixMarkdownSection(out, /^##\s+Question\s*$/im, htmlSeq);
    out = fixMarkdownSection(out, /^##\s+Explanation\s*$/im, htmlSeq);
    return out;
}
}),
"[project]/frontent-next/src/app/components/question-generator/docx-to-markdown-converter.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * DOCX to Markdown Converter
 * Extracts content from DOCX and sends to backend for LLM conversion
 */ __turbopack_context__.s([
    "convertDocxToMarkdown",
    ()=>convertDocxToMarkdown,
    "extractDocxText",
    ()=>extractDocxText
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mammoth__$5b$external$5d$__$28$mammoth$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/mammoth [external] (mammoth, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/questions/questions.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$docx$2d$html$2d$order$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/docx-html-order.ts [ssr] (ecmascript)");
;
;
;
async function extractDocxText(file) {
    const arrayBuffer = await file.arrayBuffer();
    // Validate file is actually a DOCX (ZIP archive)
    const view = new Uint8Array(arrayBuffer);
    if (view.length < 2 || view[0] !== 0x50 || view[1] !== 0x4B) {
        throw new Error("Invalid DOCX file. The file does not appear to be a valid DOCX document. " + "Please ensure the file was created in Microsoft Word or similar software.");
    }
    const extractedImages = [];
    let imageCounter = 0;
    // Convert DOCX to HTML and extract images
    const { value: html, messages } = await __TURBOPACK__imported__module__$5b$externals$5d2f$mammoth__$5b$external$5d$__$28$mammoth$2c$__cjs$29$__["default"].convertToHtml({
        arrayBuffer
    }, {
        convertImage: __TURBOPACK__imported__module__$5b$externals$5d2f$mammoth__$5b$external$5d$__$28$mammoth$2c$__cjs$29$__["default"].images.imgElement(async (image)=>{
            try {
                const imageBuffer = await image.read();
                const contentType = image.contentType || "image/png";
                const imageName = `image_${imageCounter++}.${contentType.split("/")[1] || "png"}`;
                // Convert to ArrayBuffer - imageBuffer is Uint8Array
                // Create a new ArrayBuffer from the Uint8Array data
                const buffer = new ArrayBuffer(imageBuffer.byteLength);
                new Uint8Array(buffer).set(imageBuffer);
                extractedImages.push({
                    buffer: buffer,
                    contentType,
                    name: imageName
                });
                // Return placeholder for now - images will be uploaded separately
                return {
                    src: `[IMAGE_PLACEHOLDER:${imageName}]`
                };
            } catch (error) {
                console.error("Error processing image:", error);
                return {
                    src: "[IMAGE_ERROR]"
                };
            }
        })
    });
    // Return HTML with image placeholders already in place
    // The HTML preserves document structure (tables, formatting, etc.)
    // Images are already replaced with [IMAGE_PLACEHOLDER:filename] in the HTML
    // This HTML will be sent to LLM which can better understand structure
    return {
        text: html,
        html,
        images: extractedImages
    };
}
async function convertDocxToMarkdown(file) {
    // Extract HTML (with image placeholders) and images from DOCX
    const { html, images } = await extractDocxText(file);
    // Get image placeholders
    const imagePlaceholders = images.map((img)=>img.name);
    // Convert HTML to Markdown using backend service
    // LLM will see the full document structure and place images correctly
    const questionsService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["QuestionsService"]();
    const { markdown: rawMarkdown } = await questionsService.convertDocxToMarkdown(html, imagePlaceholders);
    const markdown = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$docx$2d$html$2d$order$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["applyDocxHtmlOrderFixes"])(rawMarkdown, html, imagePlaceholders);
    if (("TURBOPACK compile-time value", "development") === "development" && imagePlaceholders.length > 0) {
        const htmlSeq = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$docx$2d$html$2d$order$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getHtmlMediaSequence"])(html).map((x)=>x.type === "image" ? `image:${x.key}` : `table:${x.index}`).join(" → ");
        console.log("[DOCX] HTML media order:", htmlSeq);
    }
    return {
        markdown,
        images
    };
}
}),
"[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>DocxUploader
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/markdown-parser-utils.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$docx$2d$to$2d$markdown$2d$converter$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/docx-to-markdown-converter.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$parse$2d$metadata$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/parse-metadata-utils.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/questions/questions.service.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
;
;
;
;
;
function DocxUploader({ onQuestionParsed }) {
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [success, setSuccess] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [progress, setProgress] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const fileInputRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(null);
    const questionsService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["QuestionsService"]();
    // Helper to yield control back to browser
    const yieldToBrowser = ()=>new Promise((resolve)=>setTimeout(resolve, 0));
    const handleFileUpload = async (event)=>{
        const file = event.target.files?.[0];
        if (!file) return;
        if (!file.name.endsWith(".docx") && !file.name.endsWith(".doc")) {
            setError("Please upload a .docx or .doc file");
            return;
        }
        setIsLoading(true);
        setError(null);
        setSuccess(false);
        setProgress("Initializing...");
        try {
            // Yield to browser to keep UI responsive
            await yieldToBrowser();
            // Step 1: Extract HTML (with image placeholders) and images from DOCX
            setProgress("Extracting content from DOCX file...");
            console.log("[DocxUploader] Step 1: Extracting content from DOCX file:", file.name);
            const { html, images } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$docx$2d$to$2d$markdown$2d$converter$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["extractDocxText"])(file);
            const hierarchyFromHtml = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$parse$2d$metadata$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["extractDocxHierarchyMetadata"])(html);
            console.log("[DocxUploader] Extracted:", {
                htmlLength: html.length,
                imagesCount: images.length,
                imageNames: images.map((img)=>img.name)
            });
            // Yield after heavy extraction
            await yieldToBrowser();
            // Step 2: Upload images first (BEFORE LLM conversion)
            const imageMapping = {};
            if (images.length > 0) {
                setProgress(`Uploading ${images.length} image(s)...`);
                console.log("[DocxUploader] Step 2: Uploading", images.length, "image(s)...");
                for(let idx = 0; idx < images.length; idx++){
                    const image = images[idx];
                    try {
                        setProgress(`Uploading image ${idx + 1}/${images.length}...`);
                        // Convert ArrayBuffer to Blob
                        const blob = new Blob([
                            image.buffer
                        ], {
                            type: image.contentType
                        });
                        const imageFile = new File([
                            blob
                        ], image.name, {
                            type: image.contentType
                        });
                        console.log(`[DocxUploader] Uploading image ${idx + 1}/${images.length}: ${image.name} (${image.contentType}, ${image.buffer.byteLength} bytes)`);
                        const result = await questionsService.uploadImage(imageFile);
                        imageMapping[image.name] = result.url;
                        console.log(`[DocxUploader] ✅ Uploaded image: ${image.name} -> ${result.url}`);
                        // Yield periodically during uploads
                        if (idx % 2 === 0) await yieldToBrowser();
                    } catch (uploadError) {
                        console.error(`[DocxUploader] ❌ Failed to upload image ${image.name}:`, uploadError);
                        // Continue with placeholder - will be replaced later
                        imageMapping[image.name] = `[IMAGE_UPLOAD_FAILED:${image.name}]`;
                    }
                }
                console.log("[DocxUploader] Image upload complete. Mapping:", Object.keys(imageMapping).length, "images");
            } else {
                console.log("[DocxUploader] No images found in DOCX file");
            }
            // Yield before LLM call
            await yieldToBrowser();
            // Step 3: Convert DOCX to Markdown using backend LLM service
            setProgress("Converting to Markdown using AI (this may take 30-60 seconds)...");
            console.log("[DocxUploader] Step 3: Converting to Markdown using OpenAI (backend)...");
            // Add timeout wrapper for LLM call
            const convertWithTimeout = Promise.race([
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$docx$2d$to$2d$markdown$2d$converter$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["convertDocxToMarkdown"])(file),
                new Promise((_, reject)=>setTimeout(()=>reject(new Error("Conversion timeout: The AI processing is taking too long. Please try again.")), 120000) // 2 minute timeout
                )
            ]);
            const { markdown } = await convertWithTimeout;
            console.log("[DocxUploader] Generated Markdown length:", markdown.length);
            // Yield after LLM call
            await yieldToBrowser();
            // Step 4: Replace image placeholders with uploaded URLs
            setProgress("Processing Markdown and replacing image placeholders...");
            let processedMarkdown = markdown;
            console.log("[DocxUploader] Step 4: Replacing image placeholders...");
            console.log("[DocxUploader] Image mapping:", Object.keys(imageMapping).length, "images mapped");
            // Track replacements for logging
            let replacementCount = 0;
            // Replace placeholders in multiple formats that LLM might use
            for (const [imageName, url] of Object.entries(imageMapping)){
                const escapedName = imageName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                let found = false;
                // Format 1: ![alt]([IMAGE_PLACEHOLDER:name]) - LLM might use this
                const format1Pattern = new RegExp(`!\\[([^\\]]*)\\]\\(\\[IMAGE_PLACEHOLDER:${escapedName}\\]\\)`, "g");
                if (format1Pattern.test(processedMarkdown)) {
                    processedMarkdown = processedMarkdown.replace(format1Pattern, (match, alt)=>{
                        found = true;
                        replacementCount++;
                        return `![${alt || "Image"}](${url})`;
                    });
                }
                // Format 2: [IMAGE_PLACEHOLDER:name] - Standalone placeholder
                const format2Pattern = new RegExp(`\\[IMAGE_PLACEHOLDER:${escapedName}\\]`, "g");
                if (format2Pattern.test(processedMarkdown)) {
                    processedMarkdown = processedMarkdown.replace(format2Pattern, ()=>{
                        if (!found) replacementCount++;
                        found = true;
                        return url;
                    });
                }
                // Format 3: [IMAGE: description] [IMAGE_PLACEHOLDER:name] - Our format with description
                const format3Pattern = new RegExp(`\\[IMAGE:[^\\]]+\\]\\s*\\[IMAGE_PLACEHOLDER:${escapedName}\\]`, "g");
                if (format3Pattern.test(processedMarkdown)) {
                    processedMarkdown = processedMarkdown.replace(format3Pattern, (match)=>{
                        const descMatch = match.match(/\[IMAGE:\s*([^\]]+)\]/);
                        const description = descMatch ? descMatch[1] : "Image";
                        if (!found) replacementCount++;
                        found = true;
                        return `![${description}](${url})`;
                    });
                }
                // Format 4: ![alt](name) - LLM might use just the filename
                const format4Pattern = new RegExp(`!\\[([^\\]]*)\\]\\(${escapedName}\\)`, "g");
                if (format4Pattern.test(processedMarkdown)) {
                    processedMarkdown = processedMarkdown.replace(format4Pattern, (match, alt)=>{
                        if (!found) replacementCount++;
                        found = true;
                        return `![${alt || "Image"}](${url})`;
                    });
                }
                if (found) {
                    console.log(`[DocxUploader] ✅ Replaced placeholders for image: ${imageName}`);
                }
            }
            const finalImageUrlCount = (processedMarkdown.match(/https?:\/\/[^\s)]+\.(jpg|jpeg|png|gif|webp|svg)/gi) || []).length;
            console.log("[DocxUploader] After replacement:", {
                replacements: replacementCount,
                imageURLsInMarkdown: finalImageUrlCount,
                expectedImages: images.length
            });
            // Warn if not all images were replaced
            if (replacementCount < images.length) {
                console.warn(`[DocxUploader] ⚠️ Only replaced ${replacementCount} of ${images.length} image placeholders`);
            }
            // Step 5: Parse Markdown using existing parser
            setProgress("Parsing Markdown content...");
            console.log("[DocxUploader] Step 5: Parsing Markdown...");
            const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["parseMarkdown"])(processedMarkdown);
            console.log("[DocxUploader] Parsed question:", {
                subject: parsed.subject,
                system: parsed.system,
                optionsCount: parsed.options.length
            });
            // Yield before final processing
            await yieldToBrowser();
            // Step 6: Replace image paths in parsed content
            const updatedStem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["replaceImagePaths"])(parsed.stem || "", imageMapping);
            const updatedMainExplanation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["replaceImagePathsInBlocks"])(parsed.mainExplanation || [], imageMapping);
            const updatedPerAnswerExplanations = {};
            for (const [key, blocks] of Object.entries(parsed.perAnswerExplanations || {})){
                updatedPerAnswerExplanations[key] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["replaceImagePathsInBlocks"])(blocks, imageMapping);
            }
            // Format for question creator
            const questionData = {
                stem: updatedStem,
                category: hierarchy.category || parsed.category || parsed.subject,
                product: hierarchy.product || parsed.product,
                subject: hierarchy.category || parsed.category || parsed.subject,
                system: hierarchy.system || parsed.system,
                options: parsed.options,
                explanation: updatedMainExplanation,
                perAnswerExplanations: updatedPerAnswerExplanations,
                tags: parsed.tags,
                questionId: parsed.questionId,
                topic: hierarchy.topic || parsed.topic,
                subtopic: hierarchy.subtopic || parsed.subtopic,
                title: hierarchy.mcqTitle || parsed.title,
                mcqTitle: hierarchy.mcqTitle || parsed.title
            };
            setProgress("Finalizing...");
            onQuestionParsed(questionData);
            setSuccess(true);
            setProgress("");
            // Clear success message after 3 seconds
            setTimeout(()=>setSuccess(false), 3000);
            // Reset file input
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }
        } catch (err) {
            console.error("[DocxUploader] Error:", err);
            let errorMessage = "Failed to parse DOCX file";
            if (err instanceof Error) {
                errorMessage = err.message;
                // Format multi-line error messages for display
                if (errorMessage.includes("\n")) {
                    errorMessage = errorMessage.split("\n").join(" ");
                }
            }
            setError(errorMessage);
            setProgress("");
        } finally{
            setIsLoading(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
        className: "p-6 shadow-lg border-2 border-dashed border-primary/30",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "space-y-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                            className: "text-lg font-bold text-foreground mb-2",
                            children: "Upload DOCX Question (AI Conversion)"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                            lineNumber: 263,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                            className: "text-sm text-muted-foreground",
                            children: "Upload a .docx file. It will be converted to Markdown using OpenAI GPT-4o, then parsed automatically. Images will be extracted and uploaded."
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                            lineNumber: 264,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                    lineNumber: 262,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "relative border-2 border-dashed border-border rounded-lg p-8 hover:bg-muted/30 transition-colors cursor-pointer",
                    onClick: ()=>fileInputRef.current?.click(),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                            ref: fileInputRef,
                            type: "file",
                            accept: ".docx,.doc",
                            onChange: handleFileUpload,
                            disabled: isLoading,
                            className: "hidden"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                            lineNumber: 274,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "mb-3 text-4xl",
                                    children: "📄"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                                    lineNumber: 284,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    className: "font-semibold text-foreground mb-1",
                                    children: "Drop your DOCX file here"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                                    lineNumber: 285,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-muted-foreground",
                                    children: "or click to browse"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                                    lineNumber: 286,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-muted-foreground mt-2",
                                    children: "Supported format: .docx, .doc"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                                    lineNumber: 287,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                            lineNumber: 283,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                    lineNumber: 270,
                    columnNumber: 9
                }, this),
                isLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "p-3 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-600 text-sm",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                                lineNumber: 295,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "flex-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "font-medium",
                                        children: "Processing..."
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                                        lineNumber: 297,
                                        columnNumber: 17
                                    }, this),
                                    progress && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "text-xs text-blue-500/80 mt-1",
                                        children: progress
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                                        lineNumber: 299,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                                lineNumber: 296,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                        lineNumber: 294,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                    lineNumber: 293,
                    columnNumber: 11
                }, this),
                error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "p-3 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-sm",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
                            children: "Error:"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                            lineNumber: 308,
                            columnNumber: 13
                        }, this),
                        " ",
                        error
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                    lineNumber: 307,
                    columnNumber: 11
                }, this),
                success && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "p-3 rounded-lg bg-green-500/10 border border-green-500/30 text-green-600 text-sm",
                    children: "✓ Successfully parsed DOCX! Question fields have been populated."
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                    lineNumber: 313,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("details", {
                    className: "text-sm",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("summary", {
                            className: "cursor-pointer text-muted-foreground hover:text-foreground",
                            children: "ℹ️ What gets extracted?"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                            lineNumber: 320,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "mt-2 p-3 bg-muted/50 rounded-lg text-xs space-y-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    children: "• Question ID, Subject, System, Topic"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                                    lineNumber: 324,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    children: "• Question stem"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                                    lineNumber: 325,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    children: "• Options (A, B, C, D, E) with correct answer"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                                    lineNumber: 326,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    children: "• Keywords section"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                                    lineNumber: 327,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    children: "• Per-answer explanations"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                                    lineNumber: 328,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    children: "• Main explanation with tables and images"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                                    lineNumber: 329,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    children: "• Embedded images (automatically uploaded)"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                                    lineNumber: 330,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                            lineNumber: 323,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
                    lineNumber: 319,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
            lineNumber: 261,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/docx-uploader.tsx",
        lineNumber: 260,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "BatchReviewSidebar",
    ()=>BatchReviewSidebar
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-check.js [ssr] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle.js [ssr] (ecmascript) <export default as Circle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/loader-circle.js [ssr] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-alert.js [ssr] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/upload.js [ssr] (ecmascript) <export default as Upload>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
function BatchReviewSidebar({ results, statuses, activeId, loadingId, saving, onSelect, onUploadMore, onFinish }) {
    const succeeded = results.filter((r)=>r.success && r.questionId);
    const failed = results.filter((r)=>!r.success);
    const savedCount = succeeded.filter((r)=>r.questionId && statuses[r.questionId] === "saved").length;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("aside", {
        className: "flex w-72 shrink-0 flex-col border-r border-border bg-muted/30 dark:border-gray-700 dark:bg-gray-900/40",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "border-b border-border p-4 dark:border-gray-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                        className: "text-sm font-semibold",
                        children: "Batch review"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                        className: "mt-1 text-xs text-muted-foreground dark:text-gray-400",
                        children: [
                            savedCount,
                            " of ",
                            succeeded.length,
                            " saved",
                            failed.length > 0 && ` · ${failed.length} failed`
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "mt-3 flex gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                type: "button",
                                variant: "outline",
                                size: "sm",
                                className: "flex-1 text-xs",
                                disabled: saving,
                                onClick: onUploadMore,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__["Upload"], {
                                        className: "mr-1 h-3 w-3"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                        lineNumber: 52,
                                        columnNumber: 13
                                    }, this),
                                    "Upload more"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                lineNumber: 44,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                type: "button",
                                variant: "secondary",
                                size: "sm",
                                className: "flex-1 text-xs",
                                disabled: saving,
                                onClick: onFinish,
                                children: "Done"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                lineNumber: 55,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                        lineNumber: 43,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex-1 overflow-y-auto p-2 space-y-4",
                children: [
                    failed.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("section", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                className: "mb-2 px-2 text-xs font-medium text-red-600 dark:text-red-400",
                                children: "Failed validation"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                lineNumber: 71,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("ul", {
                                className: "space-y-1",
                                children: failed.map((result)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                        className: "flex items-start gap-2 rounded-lg border border-red-200 bg-red-50/80 p-2 text-left dark:border-red-900 dark:bg-red-950/20",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                                                className: "mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                                lineNumber: 80,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "min-w-0 flex-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                        className: "truncate text-xs font-medium",
                                                        children: result.sourceName
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                                        lineNumber: 82,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                        className: "mt-0.5 text-[11px] text-red-700 dark:text-red-300 line-clamp-2",
                                                        children: result.error ?? result.validation?.summary ?? "Validation failed"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                                        lineNumber: 83,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                                lineNumber: 81,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, result.sourceName, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                        lineNumber: 76,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                lineNumber: 74,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                        lineNumber: 70,
                        columnNumber: 11
                    }, this),
                    succeeded.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("section", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                className: "mb-2 px-2 text-xs font-medium text-green-700 dark:text-green-400",
                                children: "Ready to review"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                lineNumber: 95,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("ul", {
                                className: "space-y-1",
                                children: succeeded.map((result)=>{
                                    const id = result.questionId;
                                    const isActive = activeId === id;
                                    const isSaved = statuses[id] === "saved";
                                    const isLoading = loadingId === id;
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            disabled: isLoading || saving,
                                            className: `flex w-full items-center gap-2 rounded-lg border p-2.5 text-left transition-colors disabled:opacity-60 ${isActive ? "border-primary bg-primary/10 dark:bg-primary/20" : isSaved ? "border-green-300 bg-green-50/60 hover:bg-green-50 dark:border-green-800 dark:bg-green-950/20 dark:hover:bg-green-950/30" : "border-border bg-card hover:bg-muted/60 dark:border-gray-700 dark:bg-gray-800/60"}`,
                                            onClick: ()=>onSelect(id),
                                            children: [
                                                isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                    className: "h-4 w-4 shrink-0 animate-spin text-muted-foreground"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                                    lineNumber: 120,
                                                    columnNumber: 25
                                                }, this) : isSaved ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                    className: "h-4 w-4 shrink-0 text-green-600 dark:text-green-400"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                                    lineNumber: 122,
                                                    columnNumber: 25
                                                }, this) : isActive ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"], {
                                                    className: "h-4 w-4 shrink-0 fill-primary text-primary"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                                    lineNumber: 124,
                                                    columnNumber: 25
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"], {
                                                    className: "h-4 w-4 shrink-0 text-muted-foreground"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                                    lineNumber: 126,
                                                    columnNumber: 25
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: "min-w-0 flex-1",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center gap-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                                    className: "text-sm font-semibold",
                                                                    children: id
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                                                    lineNumber: 130,
                                                                    columnNumber: 27
                                                                }, this),
                                                                isSaved && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                    className: "rounded bg-green-100 px-1.5 py-0.5 text-[10px] font-medium text-green-700 dark:bg-green-900/40 dark:text-green-300",
                                                                    children: "Saved"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                                                    lineNumber: 132,
                                                                    columnNumber: 29
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                                            lineNumber: 129,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                            className: "truncate text-[11px] text-muted-foreground",
                                                            children: result.sourceName
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                                            lineNumber: 137,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                                    lineNumber: 128,
                                                    columnNumber: 23
                                                }, this),
                                                result.validation?.warnings.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                    className: "shrink-0 text-[10px] text-amber-600 dark:text-amber-400",
                                                    children: [
                                                        result.validation.warnings.length,
                                                        "w"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                                    lineNumber: 142,
                                                    columnNumber: 25
                                                }, this) : null
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                            lineNumber: 107,
                                            columnNumber: 21
                                        }, this)
                                    }, result.sourceName, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                        lineNumber: 106,
                                        columnNumber: 19
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                                lineNumber: 98,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                        lineNumber: 94,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
                lineNumber: 68,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/question-builder/batch-review-utils.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "countSaved",
    ()=>countSaved,
    "initialStatuses",
    ()=>initialStatuses,
    "nextPendingId",
    ()=>nextPendingId
]);
function initialStatuses(results) {
    const statuses = {};
    for (const result of results){
        if (result.success && result.questionId) {
            statuses[result.questionId] = "pending";
        }
    }
    return statuses;
}
function nextPendingId(results, statuses, afterId) {
    const succeeded = results.filter((r)=>r.success && r.questionId);
    const startIdx = afterId != null ? Math.max(0, succeeded.findIndex((r)=>r.questionId === afterId) + 1) : 0;
    for(let i = startIdx; i < succeeded.length; i += 1){
        const id = succeeded[i].questionId;
        if (statuses[id] !== "saved") return id;
    }
    for(let i = 0; i < startIdx; i += 1){
        const id = succeeded[i].questionId;
        if (statuses[id] !== "saved") return id;
    }
    return null;
}
function countSaved(results, statuses) {
    return results.filter((r)=>r.success && r.questionId && statuses[r.questionId] === "saved").length;
}
}),
"[project]/frontent-next/src/app/components/question-generator/question-builder/table-html-utils.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** TipTap table cells must allow lists — otherwise `<ul>` inside `<td>` is misparsed as extra columns. */ __turbopack_context__.s([
    "TIPTAP_TABLE_CELL_CONTENT",
    ()=>TIPTAP_TABLE_CELL_CONTENT,
    "buildTableHtmlFromRows",
    ()=>buildTableHtmlFromRows,
    "normalizeTableHtmlForEditor",
    ()=>normalizeTableHtmlForEditor
]);
const TIPTAP_TABLE_CELL_CONTENT = "(paragraph | bulletList | orderedList)+";
function wrapCellBlockContent(html) {
    const trimmed = html.trim();
    if (!trimmed) return "<p></p>";
    if (/^<(p|ul|ol|h[1-6]|div|blockquote)\b/i.test(trimmed)) return trimmed;
    return `<p>${trimmed}</p>`;
}
function normalizeTableHtmlForEditor(html, colCount) {
    if (!html?.includes("<table")) return html;
    if (typeof DOMParser === "undefined") return html;
    const doc = new DOMParser().parseFromString(html, "text/html");
    const table = doc.querySelector("table");
    if (!table) return html;
    const headerCells = table.querySelectorAll("thead tr > th, thead tr > td");
    const resolvedColCount = colCount ?? headerCells.length ?? table.querySelector("tr")?.children.length ?? 3;
    const rows = table.querySelectorAll("tbody tr");
    const bodyRows = rows.length > 0 ? Array.from(rows) : Array.from(table.querySelectorAll("tr")).slice(1);
    for (const row of bodyRows){
        let cells = Array.from(row.querySelectorAll(":scope > th, :scope > td"));
        if (cells.length > resolvedColCount) {
            const keep = cells.slice(0, resolvedColCount);
            const overflow = cells.slice(resolvedColCount);
            const target = keep[resolvedColCount - 1];
            for (const extra of overflow){
                if (extra.innerHTML.trim()) {
                    target.innerHTML = `${target.innerHTML}${extra.innerHTML}`;
                }
                extra.remove();
            }
            cells = keep;
        }
        while(cells.length < resolvedColCount){
            const td = doc.createElement("td");
            td.innerHTML = "<p></p>";
            row.appendChild(td);
            cells.push(td);
        }
        for (const cell of cells){
            cell.innerHTML = wrapCellBlockContent(cell.innerHTML);
        }
    }
    const headerRow = table.querySelector("thead tr");
    if (headerRow) {
        for (const cell of Array.from(headerRow.querySelectorAll(":scope > th, :scope > td"))){
            cell.innerHTML = wrapCellBlockContent(cell.innerHTML);
        }
    }
    return table.outerHTML;
}
function buildTableHtmlFromRows(headers, rows) {
    const colCount = headers.length;
    const headerCells = headers.map((h)=>`<th>${escapeHtml(h)}</th>`).join("");
    const bodyRows = rows.map((row)=>{
        const cells = Array.from({
            length: colCount
        }, (_, index)=>{
            const cellHtml = row.html?.[index]?.trim();
            const cellText = row.text[index] ?? "";
            const inner = cellHtml || formatPlainCellContent(cellText);
            return `<td>${wrapCellBlockContent(inner)}</td>`;
        });
        return `<tr>${cells.join("")}</tr>`;
    }).join("");
    const html = `<table><thead><tr>${headerCells}</tr></thead><tbody>${bodyRows}</tbody></table>`;
    return normalizeTableHtmlForEditor(html, colCount);
}
function escapeHtml(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function formatPlainCellContent(text) {
    if (!text) return "<p></p>";
    const withBullets = text.replace(/•\s*/g, "\n• ").trim();
    return escapeHtml(withBullets).replace(/\n/g, "<br>");
}
}),
"[project]/frontent-next/src/app/components/question-generator/question-builder/question-builder-to-question.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "convertQuestionBuilderToCreatorData",
    ()=>convertQuestionBuilderToCreatorData
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/markdown-parser-utils.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$rich$2d$editor$2f$types$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/rich-editor/types.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/metadata-label-utils.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$table$2d$html$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/question-builder/table-html-utils.ts [ssr] (ecmascript)");
;
;
;
;
function escapeHtml(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function isMeaningfulHtml(html) {
    if (!html?.trim()) return false;
    const stripped = html.replace(/<br\s*\/?>/gi, "").replace(/<\/?p>/gi, "").replace(/&nbsp;/gi, " ").trim();
    return stripped.length > 0;
}
function labeledRichTextBlock(label, text, html, order) {
    const markdown = `${label} ${text ?? ""}`.trim();
    const bodyHtml = isMeaningfulHtml(html) ? html.replace(/^<p>|<\/p>$/g, "").replace(/^<br\s*\/?>/i, "").trim() : text ? escapeHtml(text) : "";
    const blockHtml = bodyHtml ? `<p><strong>${label}</strong> ${bodyHtml}</p>` : "";
    return richTextBlock(markdown, blockHtml || undefined, order);
}
function textBlock(markdown, order, html = "") {
    return {
        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$rich$2d$editor$2f$types$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["generateBlockId"])(),
        type: "text",
        order,
        data: {
            html,
            markdown
        }
    };
}
function richTextBlock(markdown, html, order) {
    return textBlock(markdown, order, html?.trim() || "");
}
function tableBlock(html, order) {
    return {
        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$rich$2d$editor$2f$types$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["generateBlockId"])(),
        type: "table",
        order,
        data: {
            tableHtml: html,
            html
        }
    };
}
function imageBlock(url, alt, order) {
    return {
        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$rich$2d$editor$2f$types$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["generateBlockId"])(),
        type: "image",
        order,
        data: {
            images: [
                {
                    url,
                    alt,
                    id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$rich$2d$editor$2f$types$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["generateBlockId"])()
                }
            ]
        }
    };
}
function perAnswerPlaceholder(order) {
    return {
        id: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$rich$2d$editor$2f$types$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["generateBlockId"])(),
        type: "per-answer-explanation",
        order,
        data: {
            placeholder: true,
            isPerAnswerExplanation: true,
            allChoices: true
        }
    };
}
function buildPerAnswerBlocks(exp) {
    const blocks = [];
    let order = 0;
    if (exp.body || exp.bodyHtml) {
        blocks.push(richTextBlock(exp.body, exp.bodyHtml, order++));
    }
    if (exp.clinicalReasoning || exp.clinicalReasoningHtml) {
        blocks.push(labeledRichTextBlock("Clinical reasoning:", exp.clinicalReasoning, exp.clinicalReasoningHtml, order++));
    }
    if (exp.systemInvolved || exp.systemInvolvedHtml) {
        blocks.push(labeledRichTextBlock("System involved:", exp.systemInvolved, exp.systemInvolvedHtml, order++));
    }
    return blocks.length ? blocks : (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$markdown$2d$parser$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["convertMarkdownToExplanationBlocks"])(buildPerAnswerMarkdown(exp));
}
function buildPerAnswerMarkdown(exp) {
    const parts = [];
    if (exp.body) parts.push(exp.body);
    if (exp.clinicalReasoning) {
        parts.push(`Clinical reasoning: ${exp.clinicalReasoning}`);
    }
    if (exp.systemInvolved) {
        parts.push(`System involved: ${exp.systemInvolved}`);
    }
    return parts.join("\n\n");
}
function keywordsMarkdownFromData(data) {
    const heading = "### Keywords in the Stem to Identify the Correct Option\n\n";
    const usesOrderedList = data.keywordsHtml?.some((html)=>html.includes("<ol")) ?? false;
    if (usesOrderedList) {
        return heading + data.keywords.map((keyword, index)=>`${index + 1}. ${keyword}`).join("\n");
    }
    return heading + data.keywords.map((keyword)=>`- ${keyword}`).join("\n");
}
function keywordsHtmlFromData(data) {
    const heading = "<h3>Keywords in the Stem to Identify the Correct Option</h3>";
    const body = data.keywordsHtml?.length ? mergeAdjacentListHtml(data.keywordsHtml.join("")) : `<ul>${data.keywords.map((keyword)=>`<li>${escapeHtml(keyword)}</li>`).join("")}</ul>`;
    return heading + body;
}
function mergeAdjacentListHtml(html) {
    let merged = html;
    let previous = "";
    while(merged !== previous){
        previous = merged;
        merged = merged.replace(/<\/ol>\s*<ol>/g, "").replace(/<\/ul>\s*<ul>/g, "");
    }
    return merged;
}
function buildMainExplanationBlocks(data, imageUrls) {
    const blocks = [];
    let order = 0;
    if (data.keywords.length > 0) {
        blocks.push(richTextBlock(keywordsMarkdownFromData(data), keywordsHtmlFromData(data), order++));
    }
    if (data.classicTriad) {
        const triadTitle = data.classicTriadTitle?.trim() || "Classic Triad";
        const triadBodyHtml = data.classicTriadHtml?.trim() || `<p>${escapeHtml(data.classicTriad)}</p>`;
        blocks.push(richTextBlock(`### ${triadTitle}\n\n${data.classicTriad}`, `<h3>${escapeHtml(triadTitle)}</h3>${triadBodyHtml}`, order++));
    }
    blocks.push(perAnswerPlaceholder(order++));
    if (data.keyConcept) {
        const keyConceptTitle = data.keyConceptTitle?.trim() || "Key Concept";
        const keyConceptBodyHtml = data.keyConceptHtml?.trim() || `<p>${escapeHtml(data.keyConcept)}</p>`;
        blocks.push(richTextBlock(`### ${keyConceptTitle}\n\n${data.keyConcept}`, `<h3>${escapeHtml(keyConceptTitle)}</h3>${keyConceptBodyHtml}`, order++));
    }
    const supplementalTables = data.tables?.filter((table)=>table.rows?.length) ?? [
        data.table1,
        data.table2
    ].filter((table)=>Boolean(table?.rows?.length));
    for (const table of supplementalTables){
        blocks.push(richTextBlock(`### ${table.heading}`, table.headingHtml ? `<h3>${table.headingHtml.replace(/^<p>|<\/p>$/g, "")}</h3>` : `<h3>${escapeHtml(table.heading)}</h3>`, order++));
        blocks.push(tableBlock((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$table$2d$html$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["buildTableHtmlFromRows"])(table.columns, table.rows.map((row)=>({
                text: row.cells,
                html: row.cellsHtml
            }))), order++));
    }
    const supplementalDiagrams = data.diagrams?.length ? data.diagrams : data.diagram ? [
        data.diagram
    ] : [];
    for (const diagram of supplementalDiagrams){
        if (diagram.images?.length) {
            for (const img of diagram.images){
                const url = imageUrls[img.filename];
                if (url) {
                    blocks.push(imageBlock(url, diagram.heading || img.filename, order++));
                }
            }
        }
        if (diagram.heading) {
            blocks.push(richTextBlock(`### ${diagram.heading}`, diagram.headingHtml ? `<h3>${diagram.headingHtml.replace(/^<p>|<\/p>$/g, "")}</h3>` : `<h3>${escapeHtml(diagram.heading)}</h3>`, order++));
        }
        if (diagram.description) {
            blocks.push(richTextBlock(diagram.description, diagram.descriptionHtml || `<p>${escapeHtml(diagram.description)}</p>`, order++));
        }
    }
    return blocks;
}
function convertQuestionBuilderToCreatorData(data, imageUrls = {}) {
    const letters = [
        "A",
        "B",
        "C",
        "D",
        "E"
    ];
    const choices = data.options.map((text, index)=>({
            label: letters[index] ?? String(index + 1),
            text,
            correct: letters[index] === data.correctAnswer,
            value: letters[index] ?? String(index + 1)
        }));
    const perAnswerExplanations = {};
    for (const letter of letters){
        const exp = data.explanations[letter];
        if (!exp) continue;
        perAnswerExplanations[letter] = buildPerAnswerBlocks(exp);
    }
    const meta = data.metadata;
    const tags = [];
    if (meta.competencyDomain) tags.push(meta.competencyDomain);
    if (meta.cognitiveLevel) tags.push(meta.cognitiveLevel);
    if (meta.clinicalSkill) tags.push(meta.clinicalSkill);
    if (meta.difficultyLevel) tags.push(meta.difficultyLevel);
    return {
        stem: [
            richTextBlock(data.stem, data.stemHtml || `<p>${escapeHtml(data.stem)}</p>`, 0)
        ],
        choices,
        mainExplanation: buildMainExplanationBlocks(data, imageUrls),
        perAnswerExplanations,
        metadata: {
            subject: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(meta.category),
            parsedCategoryName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(meta.category),
            system: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(meta.system),
            title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(meta.mcqTitle),
            parsedProductName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(meta.product),
            parsedTopicName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(meta.topic),
            parsedSubtopicName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(meta.subtopic),
            parsedMcqTitle: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(meta.mcqTitle),
            tags,
            questionId: data.questionId
        }
    };
}
}),
"[project]/frontent-next/src/app/components/question-generator/rich-editor/types.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Content block types for rich content editing
 * These types are used across the question generator for stem, explanations, and per-answer explanations
 */ __turbopack_context__.s([
    "generateBlockId",
    ()=>generateBlockId,
    "getDefaultDataForType",
    ()=>getDefaultDataForType
]);
function generateBlockId() {
    return `block-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
function getDefaultDataForType(type) {
    switch(type){
        case "text":
            return {
                html: "<p></p>",
                markdown: ""
            };
        case "table":
            return {
                tableHtml: "<table><tr><th></th></tr><tr><td></td></tr></table>"
            };
        case "image":
        case "images":
            return {
                images: []
            };
        case "internal-link":
            return {
                questionId: "",
                text: ""
            };
        case "external-link":
            return {
                url: "",
                text: ""
            };
        case "per-answer-explanation":
            return {
                placeholder: true,
                isPerAnswerExplanation: true,
                allChoices: true
            };
        default:
            return {};
    }
}
}),
"[project]/frontent-next/src/app/components/question-generator/resolve-creator-metadata.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "mergeResolvedMetadata",
    ()=>mergeResolvedMetadata,
    "resolveCreatorMetadataIds",
    ()=>resolveCreatorMetadataIds
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$auto$2d$match$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/metadata-auto-match.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$categories$2f$categories$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/categories/categories.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$products$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/products/products.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/systems/systems.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$topics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/content/topics.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$subtopics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/content/subtopics.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/metadata-label-utils.ts [ssr] (ecmascript)");
;
;
;
;
;
;
;
function unwrapList(response) {
    return Array.isArray(response) ? response : response?.data || [];
}
async function resolveCreatorMetadataIds(metadata) {
    const parsedCategory = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(metadata.parsedCategoryName) || (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(metadata.subject);
    const parsedProduct = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(metadata.parsedProductName);
    const parsedSystem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(typeof metadata.system === "string" ? metadata.system : metadata.system) || undefined;
    const parsedTopic = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(metadata.parsedTopicName);
    const parsedSubtopic = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(metadata.parsedSubtopicName);
    if (!parsedCategory && !parsedProduct && !parsedSystem && !parsedTopic && !parsedSubtopic) {
        return {};
    }
    const categoriesService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$categories$2f$categories$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["CategoriesService"]();
    const productsService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$products$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["ProductsService"]();
    const systemsService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["SystemsService"]();
    const topicsService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$topics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["TopicsService"]();
    const subtopicsService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$subtopics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["SubtopicsService"]();
    const [categoriesRes, productsRes, systemsRes] = await Promise.all([
        categoriesService.getCategories({
            status: "ACTIVE"
        }),
        productsService.getProducts({
            status: "ACTIVE"
        }),
        systemsService.getSystems({
            status: "ACTIVE",
            listAll: true
        })
    ]);
    const categories = unwrapList(categoriesRes);
    const products = unwrapList(productsRes);
    const systems = unwrapList(systemsRes);
    const getTopicsForSystem = async (systemId)=>{
        const response = await topicsService.getTopics({
            systemId,
            status: "ACTIVE",
            listAll: true
        });
        return unwrapList(response);
    };
    const getSubtopicsForTopic = async (topicId)=>{
        const response = await subtopicsService.getSubtopics({
            topicId,
            status: "ACTIVE",
            listAll: true
        });
        return unwrapList(response);
    };
    const match = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$auto$2d$match$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["runAutoMatch"])({
        parsedCategory,
        parsedProduct,
        parsedSystem,
        parsedTopic,
        parsedSubtopic
    }, systems, {
        products,
        categories,
        getTopicsForSystem,
        getSubtopicsForTopic
    });
    const systemId = match.systemId || metadata.systemId;
    let topicId = match.topicId || metadata.topicId;
    let subtopicId = match.subtopicId || metadata.subtopicId;
    if (systemId && parsedTopic && !topicId) {
        const topics = await getTopicsForSystem(systemId);
        const topic = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$auto$2d$match$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["pickByName"])(topics, parsedTopic);
        if (topic) topicId = topic.id;
    }
    if (topicId && parsedSubtopic && !subtopicId) {
        const subtopics = await getSubtopicsForTopic(topicId);
        const subtopic = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$auto$2d$match$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["pickByName"])(subtopics, parsedSubtopic);
        if (subtopic) subtopicId = subtopic.id;
    }
    return {
        categoryId: match.categoryId || metadata.categoryId,
        productId: match.productId || metadata.productId,
        systemId,
        topicId,
        subtopicId
    };
}
function mergeResolvedMetadata(metadata, resolved) {
    return {
        ...metadata,
        categoryId: resolved.categoryId || metadata.categoryId,
        productId: resolved.productId || metadata.productId,
        systemId: resolved.systemId || metadata.systemId,
        topicId: resolved.topicId || metadata.topicId,
        subtopicId: resolved.subtopicId || metadata.subtopicId,
        productTagId: resolved.categoryId || metadata.productTagId,
        productTagIds: resolved.categoryId ? [
            resolved.categoryId
        ] : metadata.productTagIds
    };
}
}),
"[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>AdvancedTableEditor
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/use-toast.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$react__$5b$external$5d$__$2840$tiptap$2f$react$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/react [external] (@tiptap/react, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$starter$2d$kit__$5b$external$5d$__$2840$tiptap$2f$starter$2d$kit$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/starter-kit [external] (@tiptap/starter-kit, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$link__$5b$external$5d$__$2840$tiptap$2f$extension$2d$link$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-link [external] (@tiptap/extension-link, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$image__$5b$external$5d$__$2840$tiptap$2f$extension$2d$image$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-image [external] (@tiptap/extension-image, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-table [external] (@tiptap/extension-table, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$header__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$header$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-table-header [external] (@tiptap/extension-table-header, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$row__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$row$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-table-row [external] (@tiptap/extension-table-row, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$cell__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$cell$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-table-cell [external] (@tiptap/extension-table-cell, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$text$2d$align__$5b$external$5d$__$2840$tiptap$2f$extension$2d$text$2d$align$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-text-align [external] (@tiptap/extension-text-align, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$underline__$5b$external$5d$__$2840$tiptap$2f$extension$2d$underline$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-underline [external] (@tiptap/extension-underline, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$strike__$5b$external$5d$__$2840$tiptap$2f$extension$2d$strike$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-strike [external] (@tiptap/extension-strike, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$text$2d$style__$5b$external$5d$__$2840$tiptap$2f$extension$2d$text$2d$style$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-text-style [external] (@tiptap/extension-text-style, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$color__$5b$external$5d$__$2840$tiptap$2f$extension$2d$color$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-color [external] (@tiptap/extension-color, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$highlight__$5b$external$5d$__$2840$tiptap$2f$extension$2d$highlight$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/@tiptap/extension-highlight [external] (@tiptap/extension-highlight, esm_import)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$FontSizeExtension$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/FontSizeExtension.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$FontFamilyExtension$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/FontFamilyExtension.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$table$2d$html$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/question-builder/table-html-utils.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$unified__$5b$external$5d$__$28$unified$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/unified [external] (unified, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$parse__$5b$external$5d$__$28$remark$2d$parse$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/remark-parse [external] (remark-parse, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/remark-gfm [external] (remark-gfm, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$rehype__$5b$external$5d$__$28$remark$2d$rehype$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/remark-rehype [external] (remark-rehype, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$stringify__$5b$external$5d$__$28$remark$2d$stringify$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/remark-stringify [external] (remark-stringify, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$stringify__$5b$external$5d$__$28$rehype$2d$stringify$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/rehype-stringify [external] (rehype-stringify, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$parse__$5b$external$5d$__$28$rehype$2d$parse$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/rehype-parse [external] (rehype-parse, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$remark__$5b$external$5d$__$28$rehype$2d$remark$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/rehype-remark [external] (rehype-remark, esm_import)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/cn.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$textarea$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/textarea.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/tabs.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tooltip$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/tooltip.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$react__$5b$external$5d$__$2840$tiptap$2f$react$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$starter$2d$kit__$5b$external$5d$__$2840$tiptap$2f$starter$2d$kit$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$link__$5b$external$5d$__$2840$tiptap$2f$extension$2d$link$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$image__$5b$external$5d$__$2840$tiptap$2f$extension$2d$image$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$header__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$header$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$row__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$row$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$cell__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$cell$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$text$2d$align__$5b$external$5d$__$2840$tiptap$2f$extension$2d$text$2d$align$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$underline__$5b$external$5d$__$2840$tiptap$2f$extension$2d$underline$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$strike__$5b$external$5d$__$2840$tiptap$2f$extension$2d$strike$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$text$2d$style__$5b$external$5d$__$2840$tiptap$2f$extension$2d$text$2d$style$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$color__$5b$external$5d$__$2840$tiptap$2f$extension$2d$color$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$highlight__$5b$external$5d$__$2840$tiptap$2f$extension$2d$highlight$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$FontSizeExtension$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$FontFamilyExtension$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$unified__$5b$external$5d$__$28$unified$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$parse__$5b$external$5d$__$28$remark$2d$parse$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$rehype__$5b$external$5d$__$28$remark$2d$rehype$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$stringify__$5b$external$5d$__$28$remark$2d$stringify$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$stringify__$5b$external$5d$__$28$rehype$2d$stringify$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$parse__$5b$external$5d$__$28$rehype$2d$parse$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$remark__$5b$external$5d$__$28$rehype$2d$remark$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$textarea$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tooltip$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$react__$5b$external$5d$__$2840$tiptap$2f$react$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$starter$2d$kit__$5b$external$5d$__$2840$tiptap$2f$starter$2d$kit$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$link__$5b$external$5d$__$2840$tiptap$2f$extension$2d$link$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$image__$5b$external$5d$__$2840$tiptap$2f$extension$2d$image$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$header__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$header$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$row__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$row$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$cell__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$cell$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$text$2d$align__$5b$external$5d$__$2840$tiptap$2f$extension$2d$text$2d$align$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$underline__$5b$external$5d$__$2840$tiptap$2f$extension$2d$underline$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$strike__$5b$external$5d$__$2840$tiptap$2f$extension$2d$strike$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$text$2d$style__$5b$external$5d$__$2840$tiptap$2f$extension$2d$text$2d$style$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$color__$5b$external$5d$__$2840$tiptap$2f$extension$2d$color$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$highlight__$5b$external$5d$__$2840$tiptap$2f$extension$2d$highlight$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$FontSizeExtension$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$FontFamilyExtension$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$unified__$5b$external$5d$__$28$unified$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$parse__$5b$external$5d$__$28$remark$2d$parse$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$rehype__$5b$external$5d$__$28$remark$2d$rehype$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$stringify__$5b$external$5d$__$28$remark$2d$stringify$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$stringify__$5b$external$5d$__$28$rehype$2d$stringify$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$parse__$5b$external$5d$__$28$rehype$2d$parse$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$remark__$5b$external$5d$__$28$rehype$2d$remark$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$textarea$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tooltip$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
function prepareTableEditorHtml(html) {
    if (!html?.includes("<table")) return html;
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$table$2d$html$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["normalizeTableHtmlForEditor"])(html);
}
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
const CustomTableCell = __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$cell__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$cell$2c$__esm_import$29$__["default"].extend({
    content: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$table$2d$html$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["TIPTAP_TABLE_CELL_CONTENT"],
    addAttributes () {
        const parentAttrs = this.parent?.() || {};
        return {
            ...parentAttrs,
            textAlign: {
                default: "left",
                parseHTML: (element)=>element.style.textAlign || element.getAttribute("data-text-align") || "left",
                renderHTML: (attributes)=>{
                    const styles = [
                        `text-align: ${attributes.textAlign}`
                    ];
                    return {
                        "data-text-align": attributes.textAlign,
                        style: styles.join("; ")
                    };
                }
            },
            backgroundColor: {
                default: null,
                parseHTML: (element)=>element.style.backgroundColor || element.getAttribute("data-background-color"),
                renderHTML: (attributes)=>{
                    if (!attributes.backgroundColor) {
                        return {};
                    }
                    return {
                        "data-background-color": attributes.backgroundColor,
                        style: `background-color: ${attributes.backgroundColor}`
                    };
                }
            },
            borderColor: {
                default: null,
                parseHTML: (element)=>element.style.borderColor || element.getAttribute("data-border-color"),
                renderHTML: (attributes)=>{
                    if (!attributes.borderColor) {
                        return {};
                    }
                    return {
                        "data-border-color": attributes.borderColor,
                        style: `border-color: ${attributes.borderColor}`
                    };
                }
            }
        };
    },
    addKeyboardShortcuts () {
        const parentShortcuts = this.parent?.() || {};
        return {
            ...parentShortcuts,
            // Ensure Tab and Enter work correctly in cells
            Tab: ()=>{
                // Let default Tab behavior work (move to next cell)
                return false;
            },
            'Shift-Tab': ()=>{
                // Let default Shift-Tab behavior work (move to previous cell)
                return false;
            }
        };
    }
});
function AdvancedTableEditor({ initialContent, initialFormat = "html", onChange, className, showToolbar = false, editorRef }) {
    const { toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["useToast"])();
    const [mode, setMode] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("visual");
    const [markdownDraft, setMarkdownDraft] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const [importMarkdownText, setImportMarkdownText] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const [importHtmlText, setImportHtmlText] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const [initialized, setInitialized] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const initialContentRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(undefined);
    const hasUserEditedRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(false) // Track if user has manually edited the table
    ;
    const hasLoadedInitialContentRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(false) // Track if we've loaded initial content once
    ;
    const onChangeTimeoutRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(null) // For debouncing onChange
    ;
    const isTypingRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(false) // Track if user is actively typing
    ;
    const colorPalette = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>[
            "",
            "#f97316",
            "#facc15",
            "#34d399",
            "#38bdf8",
            "#a855f7",
            "#ef4444",
            "#94a3b8"
        ], []);
    const editor = (0, __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$react__$5b$external$5d$__$2840$tiptap$2f$react$2c$__esm_import$29$__["useEditor"])({
        extensions: [
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$underline__$5b$external$5d$__$2840$tiptap$2f$extension$2d$underline$2c$__esm_import$29$__["default"].configure({
                HTMLAttributes: {
                    class: 'underline-text'
                }
            }).extend({
                inclusive: false
            }),
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$starter$2d$kit__$5b$external$5d$__$2840$tiptap$2f$starter$2d$kit$2c$__esm_import$29$__["default"].configure({
                bulletList: {
                    keepMarks: true
                },
                orderedList: {
                    keepMarks: true
                }
            }),
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$strike__$5b$external$5d$__$2840$tiptap$2f$extension$2d$strike$2c$__esm_import$29$__["default"],
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$link__$5b$external$5d$__$2840$tiptap$2f$extension$2d$link$2c$__esm_import$29$__["default"].configure({
                openOnClick: false,
                autolink: true
            }).extend({
                inclusive: false
            }),
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$image__$5b$external$5d$__$2840$tiptap$2f$extension$2d$image$2c$__esm_import$29$__["default"].configure({
                inline: true
            }),
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2c$__esm_import$29$__["Table"].configure({
                resizable: true,
                lastColumnResizable: true,
                allowTableNodeSelection: true
            }),
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$row__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$row$2c$__esm_import$29$__["default"],
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$table$2d$header__$5b$external$5d$__$2840$tiptap$2f$extension$2d$table$2d$header$2c$__esm_import$29$__["default"].extend({
                content: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$table$2d$html$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["TIPTAP_TABLE_CELL_CONTENT"]
            }),
            CustomTableCell,
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$text$2d$align__$5b$external$5d$__$2840$tiptap$2f$extension$2d$text$2d$align$2c$__esm_import$29$__["default"].configure({
                types: [
                    "heading",
                    "paragraph",
                    "tableHeader",
                    "tableCell"
                ]
            }),
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$text$2d$style__$5b$external$5d$__$2840$tiptap$2f$extension$2d$text$2d$style$2c$__esm_import$29$__["TextStyle"],
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$color__$5b$external$5d$__$2840$tiptap$2f$extension$2d$color$2c$__esm_import$29$__["default"],
            __TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$extension$2d$highlight__$5b$external$5d$__$2840$tiptap$2f$extension$2d$highlight$2c$__esm_import$29$__["default"].configure({
                multicolor: true
            }),
            __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$FontSizeExtension$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["FontSize"],
            __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$FontFamilyExtension$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["FontFamily"]
        ],
        content: "",
        autofocus: false,
        onUpdate: async ({ editor })=>{
            if (mode === "visual") {
                // Mark that user has edited the content
                hasUserEditedRef.current = true;
                isTypingRef.current = true;
                // Debounce onChange to prevent excessive re-renders and cursor loss
                if (onChangeTimeoutRef.current) {
                    clearTimeout(onChangeTimeoutRef.current);
                }
                onChangeTimeoutRef.current = setTimeout(async ()=>{
                    let html = editor.getHTML();
                    // Remove empty rows from HTML before saving
                    html = html.replace(/<tr[^>]*>[\s\n]*(?:<t[dh][^>]*>[\s\n]*<\/t[dh]>[\s\n]*)+<\/tr>/gi, '');
                    const markdown = await htmlToMarkdown(html);
                    onChange?.({
                        html,
                        markdown
                    });
                    isTypingRef.current = false;
                }, 300); // 300ms debounce
            }
        },
        immediatelyRender: false
    });
    // Expose editor via ref if provided
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (editorRef && editor) {
            editorRef(editor);
        }
    }, [
        editor,
        editorRef
    ]);
    const createDefaultTable = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        if (!editor) return;
        // Clear any existing content first
        editor.commands.clearContent();
        // Use TipTap's insertTable command to create a table with 3 columns and 3 rows (1 header + 2 data rows)
        // This ensures proper table structure with visible cells
        editor.chain().focus().insertTable({
            rows: 3,
            cols: 3,
            withHeaderRow: true
        }).run();
        setInitialized(true);
        // Trigger onChange to save the initial table after a short delay to ensure table is rendered
        setTimeout(()=>{
            const html = editor.getHTML();
            if (html && html.includes('<table')) {
                htmlToMarkdown(html).then((markdown)=>{
                    onChange?.({
                        html,
                        markdown
                    });
                });
            }
        }, 150);
    }, [
        editor,
        onChange
    ]);
    // Cleanup timeout on unmount
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        return ()=>{
            if (onChangeTimeoutRef.current) {
                clearTimeout(onChangeTimeoutRef.current);
            }
        };
    }, []);
    const loadInitialContent = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
        if (!editor) return;
        // CRITICAL: Don't reload if user is actively typing
        if (isTypingRef.current) {
            return;
        }
        // CRITICAL: Only load initial content once on first mount
        // After that, don't reload even if initialContent prop changes
        // This prevents clearing user's manual edits
        if (hasLoadedInitialContentRef.current) {
            return;
        }
        // CRITICAL: Don't reload if user has manually edited the content
        // This prevents clearing user's manual edits when component re-renders
        if (hasUserEditedRef.current && initialized) {
            return;
        }
        // If initialContent hasn't changed, don't reload
        if (initialContentRef.current === initialContent && initialized) {
            return;
        }
        // If no initial content, create default table
        if (!initialContent || initialContent.trim() === "") {
            if (!initialized) {
                createDefaultTable();
            }
            return;
        }
        let desiredHtml = initialContent || "";
        // If loading from markdown, preserve it in markdownDraft
        if (initialContent && initialFormat === "markdown") {
            // Preserve the original markdown for markdown mode
            setMarkdownDraft(initialContent);
            desiredHtml = await markdownToHTML(initialContent);
        } else if (initialFormat === "html" && initialContent) {
            // If loading from HTML, try to generate markdown for markdown mode
            // This ensures markdown mode has content when switching
            try {
                const generatedMarkdown = await htmlToMarkdown(initialContent);
                if (generatedMarkdown && generatedMarkdown.trim() && generatedMarkdown.includes("|")) {
                    setMarkdownDraft(generatedMarkdown);
                } else {
                    // Fallback: extract table from HTML
                    const extractedMarkdown = extractTableFromHTML(initialContent);
                    if (extractedMarkdown) {
                        setMarkdownDraft(extractedMarkdown);
                    }
                }
            } catch (error) {
                console.error("Error generating markdown from HTML:", error);
            }
        }
        // Remove empty rows from HTML before loading
        if (desiredHtml) {
            desiredHtml = desiredHtml.replace(/<tr[^>]*>[\s\n]*(?:<t[dh][^>]*>[\s\n]*<\/t[dh]>[\s\n]*)+<\/tr>/gi, '');
        }
        // If after processing we have no content, create default table
        if (!desiredHtml || desiredHtml.trim() === "" || desiredHtml.trim() === "<p></p>" || !desiredHtml.includes("<table")) {
            if (!initialized) {
                createDefaultTable();
            }
            return;
        }
        // Avoid resetting if content matches editor state
        if (initialized) {
            const current = editor.getHTML().trim();
            if (desiredHtml.trim() && current === desiredHtml.trim()) {
                initialContentRef.current = initialContent;
                return;
            }
        }
        // Only set content if we haven't initialized yet, or if initialContent actually changed
        editor.commands.setContent(prepareTableEditorHtml(desiredHtml || ""), {
            emitUpdate: false
        }); // Don't emit update to prevent loops
        initialContentRef.current = initialContent;
        setInitialized(true);
        hasLoadedInitialContentRef.current = true; // Mark that we've loaded initial content
        hasUserEditedRef.current = false; // Reset edit flag when loading new content
    }, [
        editor,
        initialContent,
        initialFormat,
        initialized,
        createDefaultTable
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        loadInitialContent();
    }, [
        loadInitialContent
    ]);
    const handleModeToggle = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async (nextMode)=>{
        if (!editor || nextMode === mode) return;
        if (nextMode === "markdown") {
            // Save current visual mode content before switching
            const html = editor.getHTML();
            // Try to convert HTML to markdown
            let markdown = await htmlToMarkdown(html);
            // If conversion resulted in empty or invalid markdown, try to extract table structure from HTML
            if (!markdown || !markdown.trim() || !markdown.includes("|")) {
                // Fallback: manually extract table from HTML
                markdown = extractTableFromHTML(html);
            }
            // Save the current state before switching
            if (html && html.includes("<table")) {
                onChange?.({
                    html,
                    markdown: markdown || ""
                });
            }
            setMarkdownDraft(markdown || "");
        } else {
            // Save markdown changes before switching to visual
            const html = await markdownToHTML(markdownDraft);
            editor.commands.setContent(prepareTableEditorHtml(html), {
                emitUpdate: false
            });
            // Mark as edited when user switches back from markdown mode
            hasUserEditedRef.current = true;
            // Save the converted content
            if (html && html.includes("<table")) {
                onChange?.({
                    html,
                    markdown: markdownDraft
                });
            }
        }
        setMode(nextMode);
    }, [
        editor,
        markdownDraft,
        mode,
        onChange
    ]);
    const applyMarkdownDraft = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
        if (!editor) return;
        const html = prepareTableEditorHtml(await markdownToHTML(markdownDraft));
        editor.commands.setContent(html, {
            emitUpdate: false
        });
        setMode("visual");
        setInitialized(true);
        hasUserEditedRef.current = true; // Mark as edited when applying markdown
        // Save the applied content
        if (html && html.includes("<table")) {
            onChange?.({
                html,
                markdown: markdownDraft
            });
        }
    }, [
        editor,
        markdownDraft,
        onChange
    ]);
    const runEditorCommand = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((run)=>{
        if (!editor) return;
        // Ensure editor is focused before running command
        editor.commands.focus();
        run();
    }, [
        editor
    ]);
    const importMarkdown = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
        if (!editor || !importMarkdownText.trim()) return;
        const html = prepareTableEditorHtml(await markdownToHTML(importMarkdownText));
        editor.commands.setContent(html, {
            emitUpdate: false
        });
        setImportMarkdownText("");
        setMode("visual");
    }, [
        editor,
        importMarkdownText
    ]);
    const importHtml = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
        if (!editor || !importHtmlText.trim()) return;
        editor.commands.setContent(prepareTableEditorHtml(importHtmlText), {
            emitUpdate: false
        });
        // Generate markdown from imported HTML
        try {
            const markdown = await htmlToMarkdown(importHtmlText);
            if (markdown && markdown.includes("|")) {
                setMarkdownDraft(markdown);
            } else {
                const extracted = extractTableFromHTML(importHtmlText);
                if (extracted) {
                    setMarkdownDraft(extracted);
                }
            }
        } catch (error) {
            console.error("Error generating markdown from imported HTML:", error);
        }
        setImportHtmlText("");
        setMode("visual");
        hasUserEditedRef.current = true;
        // Save the imported content
        if (importHtmlText.includes("<table")) {
            const markdown = await htmlToMarkdown(importHtmlText).catch(()=>extractTableFromHTML(importHtmlText) || "");
            onChange?.({
                html: importHtmlText,
                markdown
            });
        }
    }, [
        editor,
        importHtmlText,
        onChange
    ]);
    const renderToolbar = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        if (!editor) return null;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "flex flex-wrap items-center gap-2 border border-border bg-muted/40 rounded-md p-2",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tooltip$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["TooltipProvider"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ToolbarButton, {
                                tooltip: "Bold",
                                onClick: ()=>runEditorCommand(()=>editor.chain().focus().toggleBold().run()),
                                active: editor.isActive("bold"),
                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                    className: "font-semibold",
                                    children: "B"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                    lineNumber: 451,
                                    columnNumber: 21
                                }, void 0)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 447,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ToolbarButton, {
                                tooltip: "Italic",
                                onClick: ()=>runEditorCommand(()=>editor.chain().focus().toggleItalic().run()),
                                active: editor.isActive("italic"),
                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                    className: "italic",
                                    children: "I"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                    lineNumber: 457,
                                    columnNumber: 21
                                }, void 0)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 453,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ToolbarButton, {
                                tooltip: "Underline",
                                onClick: ()=>runEditorCommand(()=>editor.chain().focus().toggleUnderline().run()),
                                active: editor.isActive("underline"),
                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                    style: {
                                        textDecoration: 'underline'
                                    },
                                    children: "U"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                    lineNumber: 463,
                                    columnNumber: 21
                                }, void 0)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 459,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ToolbarButton, {
                                tooltip: "Strikethrough",
                                onClick: ()=>runEditorCommand(()=>editor.chain().focus().toggleStrike().run()),
                                active: editor.isActive("strike"),
                                icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                    className: "line-through",
                                    children: "S"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                    lineNumber: 469,
                                    columnNumber: 21
                                }, void 0)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 465,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ToolbarButton, {
                                tooltip: "Inline code",
                                onClick: ()=>runEditorCommand(()=>editor.chain().focus().toggleCode().run()),
                                active: editor.isActive("code"),
                                icon: "{ }"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 471,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                        lineNumber: 446,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1 border-l border-border pl-2",
                        children: [
                            [
                                1,
                                2,
                                3
                            ].map((level)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ToolbarButton, {
                                    tooltip: `Heading ${level}`,
                                    onClick: ()=>runEditorCommand(()=>editor.chain().focus().toggleHeading({
                                                level: level
                                            }).run()),
                                    active: editor.isActive("heading", {
                                        level: level
                                    }),
                                    icon: `H${level}`
                                }, level, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                    lineNumber: 481,
                                    columnNumber: 15
                                }, this)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ToolbarButton, {
                                tooltip: "Paragraph",
                                onClick: ()=>runEditorCommand(()=>editor.chain().focus().setParagraph().run()),
                                active: editor.isActive("paragraph"),
                                icon: "¶"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 489,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                        lineNumber: 479,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1 border-l border-border pl-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ToolbarButton, {
                                tooltip: "Bulleted list",
                                onClick: ()=>runEditorCommand(()=>editor.chain().focus().toggleBulletList().run()),
                                active: editor.isActive("bulletList"),
                                icon: "• •"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 498,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ToolbarButton, {
                                tooltip: "Numbered list",
                                onClick: ()=>runEditorCommand(()=>editor.chain().focus().toggleOrderedList().run()),
                                active: editor.isActive("orderedList"),
                                icon: "1."
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 504,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                        lineNumber: 497,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1 border-l border-border pl-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ToolbarButton, {
                                tooltip: "Align left",
                                onClick: ()=>runEditorCommand(()=>editor.chain().focus().setCellAttribute("textAlign", "left").run()),
                                active: editor.isActive("tableCell", {
                                    textAlign: "left"
                                }),
                                icon: "⟸"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 513,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ToolbarButton, {
                                tooltip: "Align center",
                                onClick: ()=>runEditorCommand(()=>editor.chain().focus().setCellAttribute("textAlign", "center").run()),
                                active: editor.isActive("tableCell", {
                                    textAlign: "center"
                                }),
                                icon: "⇔"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 519,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ToolbarButton, {
                                tooltip: "Align right",
                                onClick: ()=>runEditorCommand(()=>editor.chain().focus().setCellAttribute("textAlign", "right").run()),
                                active: editor.isActive("tableCell", {
                                    textAlign: "right"
                                }),
                                icon: "⟹"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 525,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                        lineNumber: 512,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1 border-l border-border pl-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ToolbarButton, {
                                tooltip: "Merge cells (click and drag to select multiple cells, then click Merge)",
                                onClick: ()=>{
                                    if (!editor) return;
                                    editor.commands.focus();
                                    setTimeout(()=>{
                                        // Check if we have a cell selection
                                        const { state } = editor;
                                        const { selection } = state;
                                        // Try to merge cells
                                        const result = editor.chain().focus().mergeCells().run();
                                        if (!result) {
                                            // If merge failed, try to create a cell selection first
                                            // This is a workaround - user should select cells manually
                                            console.warn("Merge failed. Please select multiple cells by clicking and dragging, then try again.");
                                            // Show a helpful message
                                            toast({
                                                title: "Selection Needed",
                                                description: "Please select multiple cells by clicking and dragging across them, then click Merge again.",
                                                variant: "destructive"
                                            });
                                        } else {
                                            // Force update to ensure HTML is saved
                                            setTimeout(async ()=>{
                                                const html = editor.getHTML();
                                                const markdown = await htmlToMarkdown(html);
                                                onChange?.({
                                                    html,
                                                    markdown
                                                });
                                            }, 50);
                                        }
                                    }, 10);
                                },
                                icon: "Merge"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 534,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ToolbarButton, {
                                tooltip: "Split cell",
                                onClick: ()=>runEditorCommand(()=>editor.chain().focus().splitCell().run()),
                                icon: "Split"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 569,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ToolbarButton, {
                                tooltip: "Toggle header row",
                                onClick: ()=>runEditorCommand(()=>editor.chain().focus().toggleHeaderRow().run()),
                                icon: "Header"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 574,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                        lineNumber: 533,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1 border-l border-border pl-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ToolbarButton, {
                                tooltip: "Add row above",
                                onClick: ()=>{
                                    if (!editor) return;
                                    editor.commands.focus();
                                    // Small delay to ensure focus is set
                                    setTimeout(()=>{
                                        editor.chain().focus().addRowBefore().run();
                                    }, 10);
                                },
                                icon: "Row↑"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 582,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ToolbarButton, {
                                tooltip: "Add row below",
                                onClick: ()=>{
                                    if (!editor) return;
                                    editor.commands.focus();
                                    setTimeout(()=>{
                                        editor.chain().focus().addRowAfter().run();
                                    }, 10);
                                },
                                icon: "Row↓"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 594,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ToolbarButton, {
                                tooltip: "Add column left",
                                onClick: ()=>{
                                    if (!editor) return;
                                    editor.commands.focus();
                                    setTimeout(()=>{
                                        editor.chain().focus().addColumnBefore().run();
                                    }, 10);
                                },
                                icon: "Col←"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 605,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ToolbarButton, {
                                tooltip: "Add column right",
                                onClick: ()=>{
                                    if (!editor) return;
                                    editor.commands.focus();
                                    setTimeout(()=>{
                                        editor.chain().focus().addColumnAfter().run();
                                    }, 10);
                                },
                                icon: "Col→"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 616,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ToolbarButton, {
                                tooltip: "Delete row",
                                onClick: ()=>runEditorCommand(()=>editor.chain().focus().deleteRow().run()),
                                icon: "Del Row"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 627,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ToolbarButton, {
                                tooltip: "Delete column",
                                onClick: ()=>runEditorCommand(()=>editor.chain().focus().deleteColumn().run()),
                                icon: "Del Col"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 632,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(ToolbarButton, {
                                tooltip: "Delete table",
                                onClick: ()=>runEditorCommand(()=>editor.chain().focus().deleteTable().run()),
                                icon: "Del Tbl"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 637,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                        lineNumber: 581,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1 border-l border-border pl-2",
                        children: [
                            colorPalette.map((color)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])("w-6 h-6 rounded-sm border border-border hover:ring-2 hover:ring-primary/40 transition", color ? "" : "relative"),
                                    style: {
                                        backgroundColor: color || "transparent"
                                    },
                                    onClick: ()=>runEditorCommand(()=>editor.chain().focus().setCellAttribute("backgroundColor", color || null).run()),
                                    children: !color && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                        className: "absolute inset-0 flex items-center justify-center text-xs",
                                        children: "×"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                        lineNumber: 660,
                                        columnNumber: 28
                                    }, this)
                                }, `bg-${color || "none"}`, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                    lineNumber: 646,
                                    columnNumber: 15
                                }, this)),
                            colorPalette.map((color)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])("w-6 h-6 rounded-sm border border-border hover:ring-2 hover:ring-primary/40 transition", color ? "" : "relative"),
                                    style: {
                                        borderColor: color || "#e5e7eb",
                                        backgroundColor: color ? color : "transparent"
                                    },
                                    onClick: ()=>runEditorCommand(()=>editor.chain().focus().setCellAttribute("borderColor", color || null).run()),
                                    children: !color && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                        className: "absolute inset-0 flex items-center justify-center text-xs",
                                        children: "×"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                        lineNumber: 678,
                                        columnNumber: 28
                                    }, this)
                                }, `border-${color || "none"}`, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                    lineNumber: 664,
                                    columnNumber: 15
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                        lineNumber: 644,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                lineNumber: 445,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
            lineNumber: 444,
            columnNumber: 7
        }, this);
    }, [
        editor,
        runEditorCommand,
        colorPalette
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])("space-y-4", className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        size: "sm",
                        variant: mode === "visual" ? "default" : "outline",
                        onClick: ()=>handleModeToggle("visual"),
                        children: "Visual Mode"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                        lineNumber: 690,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        size: "sm",
                        variant: mode === "markdown" ? "default" : "outline",
                        onClick: ()=>handleModeToggle("markdown"),
                        children: "Markdown Mode"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                        lineNumber: 697,
                        columnNumber: 9
                    }, this),
                    mode === "markdown" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        size: "sm",
                        variant: "secondary",
                        onClick: applyMarkdownDraft,
                        children: "Apply Markdown"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                        lineNumber: 705,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                lineNumber: 689,
                columnNumber: 7
            }, this),
            mode === "visual" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "space-y-3",
                children: [
                    showToolbar && renderToolbar(),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "border border-border rounded-md overflow-hidden",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f40$tiptap$2f$react__$5b$external$5d$__$2840$tiptap$2f$react$2c$__esm_import$29$__["EditorContent"], {
                            editor: editor,
                            className: "prose prose-sm dark:prose-invert max-w-none"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                            lineNumber: 715,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                        lineNumber: 714,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(TableImportPanel, {
                        markdownValue: importMarkdownText,
                        onMarkdownChange: setImportMarkdownText,
                        onMarkdownImport: importMarkdown,
                        htmlValue: importHtmlText,
                        onHtmlChange: setImportHtmlText,
                        onHtmlImport: importHtml
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                        lineNumber: 717,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                lineNumber: 712,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "space-y-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$textarea$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Textarea"], {
                        value: markdownDraft,
                        onChange: (event)=>setMarkdownDraft(event.target.value),
                        className: "min-h-[320px] font-mono",
                        placeholder: "Edit Markdown table content here..."
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                        lineNumber: 728,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                className: "text-xs text-muted-foreground",
                                children: "Markdown supports GitHub Flavored syntax. Use the toolbar in Visual mode for advanced formatting or merged cells."
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 735,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                size: "sm",
                                onClick: applyMarkdownDraft,
                                children: "Apply and Switch to Visual"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                                lineNumber: 739,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                        lineNumber: 734,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                lineNumber: 727,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("style", {
                dangerouslySetInnerHTML: {
                    __html: `
        .ProseMirror {
          min-height: 320px;
          padding: 16px;
          outline: none;
        }
        .ProseMirror table {
          table-layout: fixed;
          width: 100%;
          border-collapse: collapse !important;
          border-spacing: 0 !important;
          border: 2px solid #e5e7eb !important;
          margin: 16px 0;
          background-color: #ffffff;
        }
        .dark .ProseMirror table {
          border: 2px solid #374151 !important;
          background-color: #1f2937;
        }
        .ProseMirror table th,
        .ProseMirror table td {
          border: 1px solid #e5e7eb !important;
          border-top: 1px solid #e5e7eb !important;
          border-left: 1px solid #e5e7eb !important;
          border-right: 1px solid #e5e7eb !important;
          border-bottom: 1px solid #e5e7eb !important;
          padding: 8px 12px !important;
          vertical-align: top;
          min-width: 50px;
          min-height: 40px !important;
          position: relative;
          cursor: cell;
          background-color: #ffffff;
          display: table-cell !important;
        }
        .dark .ProseMirror table th,
        .dark .ProseMirror table td {
          border: 1px solid #374151 !important;
          border-top: 1px solid #374151 !important;
          border-left: 1px solid #374151 !important;
          border-right: 1px solid #374151 !important;
          border-bottom: 1px solid #374151 !important;
          background-color: #1f2937;
        }
        /* For merged cells with colspan, hide the left border of the cell immediately after */
        /* This removes the visual border between the merged cell and the next cell */
        .ProseMirror table th[colspan] + th,
        .ProseMirror table td[colspan] + td,
        .ProseMirror table th[colspan] + td,
        .ProseMirror table td[colspan] + th {
          border-left: none !important;
        }
        /* For rowspan cells, TipTap automatically removes the cells below, so borders should be correct */
        /* But we need to ensure the rowspan cell doesn't show a bottom border where it spans */
        /* The actual cells are removed by TipTap, so this should work automatically with border-collapse */
        /* Ensure merged cells maintain their outer borders */
        .ProseMirror table th[colspan],
        .ProseMirror table td[colspan] {
          border-right: 1px solid #e5e7eb !important;
        }
        .dark .ProseMirror table th[colspan],
        .dark .ProseMirror table td[colspan] {
          border-right: 1px solid #374151 !important;
        }
        .ProseMirror table th[rowspan],
        .ProseMirror table td[rowspan] {
          border-bottom: 1px solid #e5e7eb !important;
        }
        .dark .ProseMirror table th[rowspan],
        .dark .ProseMirror table td[rowspan] {
          border-bottom: 1px solid #374151 !important;
        }
        /* Cell selection styling - make it very visible */
        .ProseMirror table th.selectedCell,
        .ProseMirror table td.selectedCell {
          background-color: rgba(59, 130, 246, 0.3) !important;
          border-color: #3b82f6 !important;
          border-width: 2px !important;
        }
        .dark .ProseMirror table th.selectedCell,
        .dark .ProseMirror table td.selectedCell {
          background-color: rgba(59, 130, 246, 0.4) !important;
          border-color: #60a5fa !important;
          border-width: 2px !important;
        }
        /* Selected cell range */
        .ProseMirror .selectedCells {
          background-color: rgba(59, 130, 246, 0.2) !important;
        }
        .ProseMirror table th[data-selected],
        .ProseMirror table td[data-selected] {
          background-color: rgba(59, 130, 246, 0.2) !important;
          border-color: #3b82f6 !important;
        }
        .dark .ProseMirror table th[data-selected],
        .dark .ProseMirror table td[data-selected] {
          background-color: rgba(59, 130, 246, 0.3) !important;
          border-color: #60a5fa !important;
        }
        .ProseMirror table th {
          border-bottom: 2px solid #e5e7eb !important;
          background-color: #f3f4f6 !important;
          font-weight: 600;
        }
        .dark .ProseMirror table th {
          border-bottom: 2px solid #374151 !important;
          background-color: #1f2937 !important;
        }
        .ProseMirror table tr {
          border-bottom: 1px solid #e5e7eb !important;
        }
        .dark .ProseMirror table tr {
          border-bottom: 1px solid #374151 !important;
        }
        .ProseMirror table tr:last-child {
          border-bottom: none !important;
        }
        .ProseMirror table tbody tr:hover {
          background-color: rgba(243, 244, 246, 0.5) !important;
        }
        .dark .ProseMirror table tbody tr:hover {
          background-color: rgba(31, 41, 55, 0.5) !important;
        }
        .ProseMirror .column-resize-handle {
          position: absolute;
          right: -2px;
          top: 0;
          bottom: 0;
          width: 4px;
          background: hsl(var(--primary));
          opacity: 0;
          transition: opacity 0.2s ease;
        }
        .ProseMirror .column-resize-handle:hover,
        .ProseMirror .column-resize-handle:active,
        .ProseMirror th:hover .column-resize-handle,
        .ProseMirror td:hover .column-resize-handle {
          opacity: 0.6;
        }
        .tableWrapper {
          overflow-x: auto;
        }
        .ProseMirror table {
          user-select: none;
        }
        .ProseMirror table th,
        .ProseMirror table td {
          user-select: text;
        }
        .ProseMirror table th p,
        .ProseMirror table td p {
          margin: 0;
          min-height: 1.5em;
        }
        .ProseMirror table th ul,
        .ProseMirror table td ul {
          list-style-type: disc !important;
          list-style-position: outside !important;
          margin: 0.25rem 0 !important;
          padding-left: 1.25rem !important;
        }
        .ProseMirror table th ol,
        .ProseMirror table td ol {
          list-style-type: decimal !important;
          list-style-position: outside !important;
          margin: 0.25rem 0 !important;
          padding-left: 1.25rem !important;
        }
        .ProseMirror table th li,
        .ProseMirror table td li {
          display: list-item !important;
        }
        .ProseMirror table th:empty::before,
        .ProseMirror table td:empty::before {
          content: '\u00A0';
          display: inline-block;
          width: 1px;
          color: transparent;
        }
        .ProseMirror table th p:empty::before,
        .ProseMirror table td p:empty::before {
          content: '\u00A0';
          display: inline-block;
          min-height: 1.5em;
        }
        .ProseMirror table th:focus,
        .ProseMirror table td:focus {
          outline: 2px solid hsl(var(--primary));
          outline-offset: -2px;
        }
        .ProseMirror table th::selection,
        .ProseMirror table td::selection {
          background-color: rgba(59, 130, 246, 0.3);
        }
        .ProseMirror .selectedCell {
          background-color: rgba(59, 130, 246, 0.2) !important;
        }
        .dark .ProseMirror .selectedCell {
          background-color: rgba(59, 130, 246, 0.3) !important;
        }
        .ProseMirror u,
        .ProseMirror .underline-text {
          text-decoration: underline !important;
          font-style: normal !important;
        }
        .ProseMirror em,
        .ProseMirror i {
          font-style: italic !important;
          text-decoration: none !important;
        }
      `
                }
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                lineNumber: 746,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
        lineNumber: 688,
        columnNumber: 5
    }, this);
}
function ToolbarButton({ onClick, tooltip, icon, active }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tooltip$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tooltip$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["TooltipTrigger"], {
                asChild: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                    variant: active ? "secondary" : "ghost",
                    size: "sm",
                    onClick: onClick,
                    className: "h-8 px-2",
                    type: "button",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: "text-xs font-semibold",
                        children: icon
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                        lineNumber: 981,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                    lineNumber: 974,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                lineNumber: 973,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tooltip$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["TooltipContent"], {
                children: tooltip
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                lineNumber: 984,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
        lineNumber: 972,
        columnNumber: 5
    }, this);
}
function TableImportPanel({ markdownValue, onMarkdownChange, onMarkdownImport, htmlValue, onHtmlChange, onHtmlImport }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Tabs"], {
        defaultValue: "markdown",
        className: "w-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["TabsList"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                        value: "markdown",
                        children: "Import Markdown"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                        lineNumber: 1009,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["TabsTrigger"], {
                        value: "html",
                        children: "Import HTML"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                        lineNumber: 1010,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                lineNumber: 1008,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["TabsContent"], {
                value: "markdown",
                className: "mt-3 space-y-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$textarea$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Textarea"], {
                        value: markdownValue,
                        onChange: (event)=>onMarkdownChange(event.target.value),
                        placeholder: "Paste Markdown table (supports GFM)",
                        className: "min-h-[120px] font-mono"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                        lineNumber: 1013,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex justify-end",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            size: "sm",
                            onClick: onMarkdownImport,
                            disabled: !markdownValue.trim(),
                            children: "Import Markdown"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                            lineNumber: 1020,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                        lineNumber: 1019,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                lineNumber: 1012,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$tabs$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["TabsContent"], {
                value: "html",
                className: "mt-3 space-y-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$textarea$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Textarea"], {
                        value: htmlValue,
                        onChange: (event)=>onHtmlChange(event.target.value),
                        placeholder: "Paste HTML table markup",
                        className: "min-h-[120px] font-mono"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                        lineNumber: 1026,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex justify-end",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            size: "sm",
                            onClick: onHtmlImport,
                            disabled: !htmlValue.trim(),
                            children: "Import HTML"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                            lineNumber: 1033,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                        lineNumber: 1032,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
                lineNumber: 1025,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/advanced-table-editor.tsx",
        lineNumber: 1007,
        columnNumber: 5
    }, this);
}
async function markdownToHTML(markdown) {
    const file = await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$unified__$5b$external$5d$__$28$unified$2c$__esm_import$29$__["unified"])().use(__TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$parse__$5b$external$5d$__$28$remark$2d$parse$2c$__esm_import$29$__["default"]).use(__TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__["default"]).use(__TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$rehype__$5b$external$5d$__$28$remark$2d$rehype$2c$__esm_import$29$__["default"], {
        allowDangerousHtml: true
    }).use(__TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$stringify__$5b$external$5d$__$28$rehype$2d$stringify$2c$__esm_import$29$__["default"], {
        allowDangerousHtml: true
    }).process(markdown);
    return String(file);
}
// Extract table structure directly from HTML as fallback
function extractTableFromHTML(html) {
    try {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, "text/html");
        const table = doc.querySelector("table");
        if (!table) {
            return "";
        }
        const rows = [];
        const thead = table.querySelector("thead");
        const tbody = table.querySelector("tbody") || table;
        // Process header row
        if (thead) {
            const headerRow = thead.querySelector("tr");
            if (headerRow) {
                const cells = Array.from(headerRow.querySelectorAll("th, td")).map((cell)=>{
                    let text = cell.innerHTML || cell.textContent || "";
                    // Convert HTML formatting back to markdown
                    text = text.replace(/<strong>(.*?)<\/strong>/gi, "**$1**");
                    text = text.replace(/<em>(.*?)<\/em>/gi, "*$1*");
                    text = text.replace(/<[^>]+>/g, ""); // Remove remaining HTML tags
                    // Decode HTML entities
                    text = text.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
                    text = text.replace(/&quot;/g, '"').replace(/&#39;/g, "'");
                    // Escape pipe characters
                    return text.replace(/\|/g, "\\|").trim();
                });
                if (cells.length > 0) {
                    rows.push(cells);
                }
            }
        }
        // Process body rows
        const bodyRows = tbody.querySelectorAll("tr");
        bodyRows.forEach((row)=>{
            const cells = Array.from(row.querySelectorAll("td, th")).map((cell)=>{
                let text = cell.innerHTML || cell.textContent || "";
                // Convert HTML formatting back to markdown
                text = text.replace(/<strong>(.*?)<\/strong>/gi, "**$1**");
                text = text.replace(/<em>(.*?)<\/em>/gi, "*$1*");
                text = text.replace(/<[^>]+>/g, ""); // Remove remaining HTML tags
                // Decode HTML entities
                text = text.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
                text = text.replace(/&quot;/g, '"').replace(/&#39;/g, "'");
                // Escape pipe characters
                return text.replace(/\|/g, "\\|").trim();
            });
            if (cells.length > 0) {
                rows.push(cells);
            }
        });
        if (rows.length === 0) {
            return "";
        }
        // Generate markdown table
        const markdownLines = [];
        rows.forEach((row, index)=>{
            markdownLines.push("| " + row.join(" | ") + " |");
            // Add separator after header row
            if (index === 0 && rows.length > 1) {
                const separator = "| " + row.map(()=>"---").join(" | ") + " |";
                markdownLines.push(separator);
            }
        });
        return markdownLines.join("\n");
    } catch (error) {
        console.error("Error extracting table from HTML:", error);
        return "";
    }
}
async function htmlToMarkdown(html) {
    try {
        const file = await (0, __TURBOPACK__imported__module__$5b$externals$5d2f$unified__$5b$external$5d$__$28$unified$2c$__esm_import$29$__["unified"])().use(__TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$parse__$5b$external$5d$__$28$rehype$2d$parse$2c$__esm_import$29$__["default"], {
            fragment: true
        }).use(__TURBOPACK__imported__module__$5b$externals$5d2f$rehype$2d$remark__$5b$external$5d$__$28$rehype$2d$remark$2c$__esm_import$29$__["default"]).use(__TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__["default"]).use(__TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$stringify__$5b$external$5d$__$28$remark$2d$stringify$2c$__esm_import$29$__["default"]).process(html);
        const result = String(file);
        // If the result doesn't contain a table, try manual extraction
        if ((!result || !result.trim() || !result.includes("|")) && html.includes("<table")) {
            return extractTableFromHTML(html);
        }
        return result;
    } catch (error) {
        console.error("Error converting HTML to markdown:", error);
        // Fallback to manual extraction
        return extractTableFromHTML(html);
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/question-panel.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>QuestionPanel
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$markdown__$5b$external$5d$__$28$react$2d$markdown$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/react-markdown [external] (react-markdown, esm_import)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/remark-gfm [external] (remark-gfm, esm_import)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$rich$2d$content$2d$renderer$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/external-link.js [ssr] (ecmascript) <export default as ExternalLink>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/check.js [ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$stem$2d$blocks$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/stem-blocks-utils.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$markdown__$5b$external$5d$__$28$react$2d$markdown$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$rich$2d$content$2d$renderer$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$markdown__$5b$external$5d$__$28$react$2d$markdown$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$rich$2d$content$2d$renderer$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
;
;
;
;
function QuestionPanel({ question, selectedAnswer, answered, onSelectAnswer, isPreviewMode = false }) {
    if (!question) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
            className: "p-7 shadow-xl border border-border/30 dark:border-gray-700 bg-card/50 dark:bg-gray-800/50 backdrop-blur-sm sticky top-6 rounded-xl",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "text-center py-12",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                    className: "text-foreground/60 dark:text-gray-400 text-base",
                    children: "No question available"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                    lineNumber: 28,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                lineNumber: 27,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
            lineNumber: 26,
            columnNumber: 7
        }, this);
    }
    // Check if question has stem blocks (rich content)
    const rawStemBlocks = question.questionStemBlocks && Array.isArray(question.questionStemBlocks) ? question.questionStemBlocks : [];
    const questionStemBlocksFiltered = rawStemBlocks.filter((b)=>!(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$stem$2d$blocks$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["isOptionsAndExplanationsBlock"])(b));
    const questionStemBlocksMerged = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$stem$2d$blocks$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["normalizeStemBlocksForDisplay"])(questionStemBlocksFiltered);
    const hasStemBlocks = questionStemBlocksMerged.length > 0;
    // Use stem as-is; no hardcoded parsing or line-breaking. Doc structure is preserved.
    const displayStem = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$stem$2d$blocks$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["stripOptionsAndExplanationsFromStemString"])(question.stem || "");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
        className: "p-2 shadow-md border border-border/40 dark:border-gray-700 bg-card/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "flex-1 min-h-0",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "animate-fade-in",
                children: [
                    hasStemBlocks ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "text-foreground text-pretty text-base leading-normal font-medium mb-1",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$rich$2d$content$2d$renderer$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                            content: questionStemBlocksMerged.map((b)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$stem$2d$blocks$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["stripOptionsAndExplanationsFromBlock"])(b)),
                            stemMode: true
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                            lineNumber: 51,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                        lineNumber: 50,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "prose prose-sm dark:prose-invert max-w-none text-foreground dark:text-gray-200 text-pretty text-base leading-normal font-medium mb-1 [&_h1]:font-bold [&_h1]:text-center [&_h2]:font-bold [&_h2]:text-center [&_h3]:font-bold [&_h3]:text-center [&_h4]:font-bold [&_h4]:text-center [&_h5]:font-bold [&_h5]:text-center [&_h6]:font-bold [&_h6]:text-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2d$markdown__$5b$external$5d$__$28$react$2d$markdown$2c$__esm_import$29$__["default"], {
                            remarkPlugins: [
                                __TURBOPACK__imported__module__$5b$externals$5d2f$remark$2d$gfm__$5b$external$5d$__$28$remark$2d$gfm$2c$__esm_import$29$__["default"]
                            ],
                            components: {
                                p: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                        className: "text-foreground/90 dark:text-gray-200 leading-normal mb-1.5",
                                        ...props
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                        lineNumber: 59,
                                        columnNumber: 17
                                    }, void 0),
                                strong: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("strong", {
                                        className: "font-semibold text-foreground dark:text-gray-100",
                                        ...props
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                        lineNumber: 62,
                                        columnNumber: 17
                                    }, void 0),
                                em: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("em", {
                                        className: "italic text-foreground/90 dark:text-gray-200",
                                        ...props
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                        lineNumber: 65,
                                        columnNumber: 17
                                    }, void 0),
                                h1: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                                        className: "text-2xl font-bold text-center text-foreground dark:text-gray-100 mt-4 mb-2",
                                        ...props
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                        lineNumber: 68,
                                        columnNumber: 17
                                    }, void 0),
                                h2: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                                        className: "text-xl font-bold text-center text-foreground dark:text-gray-100 mt-3 mb-1.5",
                                        ...props
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                        lineNumber: 71,
                                        columnNumber: 17
                                    }, void 0),
                                h3: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                        className: "text-lg font-bold text-center text-foreground dark:text-gray-100 mt-2 mb-1",
                                        ...props
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                        lineNumber: 74,
                                        columnNumber: 17
                                    }, void 0),
                                ul: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("ul", {
                                        className: "list-disc list-outside space-y-0.5 mb-2 text-foreground/90 dark:text-gray-200 ml-4",
                                        ...props
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                        lineNumber: 77,
                                        columnNumber: 17
                                    }, void 0),
                                ol: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("ol", {
                                        className: "list-decimal list-outside space-y-0.5 mb-2 text-foreground/90 dark:text-gray-200 ml-4",
                                        ...props
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                        lineNumber: 80,
                                        columnNumber: 17
                                    }, void 0),
                                li: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                        className: "text-foreground/90 dark:text-gray-200",
                                        ...props
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                        lineNumber: 83,
                                        columnNumber: 17
                                    }, void 0),
                                code: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("code", {
                                        className: "bg-muted dark:bg-gray-800 text-foreground dark:text-gray-100 px-1.5 py-0.5 rounded text-sm font-mono",
                                        ...props
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                        lineNumber: 86,
                                        columnNumber: 17
                                    }, void 0),
                                pre: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("pre", {
                                        className: "bg-muted dark:bg-gray-800 text-foreground dark:text-gray-100 p-2 rounded overflow-x-auto",
                                        ...props
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                        lineNumber: 89,
                                        columnNumber: 17
                                    }, void 0),
                                blockquote: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("blockquote", {
                                        className: "border-l-4 border-border dark:border-gray-600 pl-3 italic text-foreground/80 dark:text-gray-300",
                                        ...props
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                        lineNumber: 92,
                                        columnNumber: 17
                                    }, void 0),
                                img: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("img", {
                                        ...props,
                                        className: "max-w-full h-auto rounded-lg my-2 border border-border dark:border-gray-700",
                                        alt: props.alt || "Image"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                        lineNumber: 95,
                                        columnNumber: 17
                                    }, void 0),
                                a: ({ node, ...props })=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("a", {
                                        className: "text-blue-600 dark:text-blue-400 underline hover:text-blue-800 dark:hover:text-blue-300 transition-colors inline-flex items-center gap-1",
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        ...props,
                                        children: [
                                            props.children,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                                                className: "w-3 h-3 flex-shrink-0 text-blue-600 dark:text-blue-400"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                                lineNumber: 109,
                                                columnNumber: 19
                                            }, void 0)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                        lineNumber: 102,
                                        columnNumber: 17
                                    }, void 0)
                            },
                            children: displayStem
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                            lineNumber: 55,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                        lineNumber: 54,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "space-y-1",
                        children: question.options.map((option, idx)=>{
                            const isSelected = selectedAnswer === option.value;
                            const isCorrect = option.correct;
                            const showFeedback = answered && isSelected;
                            // In preview mode, show correct answer highlighted even when not answered
                            // In student mode, show correct answer highlighted after selection
                            const showCorrectHighlight = isPreviewMode ? isCorrect : answered && isCorrect;
                            const showCorrectTick = isPreviewMode ? isCorrect : answered && isCorrect;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                onClick: ()=>onSelectAnswer(option.value),
                                disabled: answered,
                                className: `w-full text-left p-2 rounded-lg border-2 transition-all duration-300 flex items-center gap-1.5 group ${isSelected ? isCorrect ? "border-green-500 bg-green-50 dark:bg-green-900/20 shadow-md" : "border-red-500 bg-red-50 dark:bg-red-900/20 shadow-md" : showCorrectHighlight ? "border-green-500 bg-green-50 dark:bg-green-900/20 shadow-sm" : "border-border/50 dark:border-gray-600 hover:border-primary/40 dark:hover:border-blue-500/40 hover:bg-primary/5 dark:hover:bg-blue-500/10"} ${answered && !isSelected && !showCorrectHighlight ? "opacity-45" : ""} ${!answered ? "cursor-pointer hover:shadow-sm" : ""}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: `w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${isSelected ? isCorrect ? "border-green-500 bg-green-100 dark:bg-green-900/30" : "border-red-500 bg-red-100 dark:bg-red-900/30" : showCorrectHighlight ? "border-green-500 bg-green-100 dark:bg-green-900/30" : "border-border/60 dark:border-gray-600 group-hover:border-primary/40 dark:group-hover:border-blue-500/40"}`,
                                        children: isSelected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                            className: "w-3.5 h-3.5 animate-scale-in",
                                            strokeWidth: 3,
                                            style: {
                                                color: isCorrect ? '#22c55e' : '#ef4444'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                            lineNumber: 157,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                        lineNumber: 145,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "flex-1 min-w-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                className: "font-bold text-sm text-foreground dark:text-gray-100",
                                                children: [
                                                    option.label,
                                                    "."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                                lineNumber: 166,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                className: "text-sm text-foreground/75 dark:text-gray-300",
                                                children: [
                                                    " ",
                                                    option.text
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                                lineNumber: 167,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                        lineNumber: 165,
                                        columnNumber: 15
                                    }, this),
                                    showFeedback && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: `flex-shrink-0 text-xs font-semibold px-2 py-1 rounded animate-bounce-subtle ${isCorrect ? "text-success bg-success/10 border border-success/20" : "text-primary bg-primary/10 border border-primary/20"}`,
                                        children: isCorrect ? "✓ Correct" : "(You selected)"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                        lineNumber: 171,
                                        columnNumber: 17
                                    }, this),
                                    showCorrectTick && !isSelected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "flex-shrink-0 text-success",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                            className: "w-5 h-5 animate-scale-in",
                                            strokeWidth: 3
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                            lineNumber: 183,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                        lineNumber: 182,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, option.value, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                                lineNumber: 131,
                                columnNumber: 13
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                        lineNumber: 120,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
                lineNumber: 47,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
            lineNumber: 46,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/question-panel.tsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/explanation-panel.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>ExplanationPanel
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$rich$2d$content$2d$renderer$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/rich-content-renderer.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$rich$2d$content$2d$renderer$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$rich$2d$content$2d$renderer$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
function ExplanationPanel({ correct, selectedAnswer, explanation = [], correctAnswerLabel = "C", options = [], perAnswerExplanations = {}, chapter, chapterLabel = "System", topic, mcqTitle }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "animate-fade-in flex flex-col h-full min-h-0 overflow-hidden",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
            className: "shadow-md overflow-hidden flex-1 flex flex-col bg-card/60 dark:bg-gray-800/60 backdrop-blur-sm border border-border/40 dark:border-gray-700 rounded-xl hover:shadow-lg transition-all duration-300 min-h-0 !py-0 !gap-0 !m-0",
            style: {
                padding: 0,
                margin: 0,
                height: '100%'
            },
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "overflow-y-auto flex-1 min-h-0",
                style: {
                    maxHeight: '100%',
                    height: '100%',
                    paddingRight: '0.25rem',
                    overflowAnchor: 'none'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "px-2 pb-2 pt-0 space-y-1 text-sm",
                    style: {
                        marginTop: 0,
                        marginBottom: 0,
                        paddingTop: 0
                    },
                    children: [
                        explanation && explanation.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$rich$2d$content$2d$renderer$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                            content: explanation,
                            perAnswerExplanations: perAnswerExplanations,
                            options: options,
                            selectedAnswer: selectedAnswer
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/explanation-panel.tsx",
                            lineNumber: 38,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "text-center py-12 text-foreground/60 dark:text-gray-400",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                className: "text-sm font-medium",
                                children: "No detailed explanation available for this question."
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/explanation-panel.tsx",
                                lineNumber: 46,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/explanation-panel.tsx",
                            lineNumber: 45,
                            columnNumber: 15
                        }, this),
                        (chapter || topic && (typeof topic === "string" ? topic : topic?.name) || mcqTitle) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "border-t border-border/40 dark:border-gray-700/50 pt-1 mt-1",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-3 gap-1",
                                children: [
                                    chapter && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "text-xs font-semibold text-muted-foreground dark:text-gray-400 uppercase tracking-wide mb-0",
                                                children: chapterLabel
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/explanation-panel.tsx",
                                                lineNumber: 57,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "text-sm font-bold text-foreground dark:text-gray-100",
                                                children: chapter
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/explanation-panel.tsx",
                                                lineNumber: 58,
                                                columnNumber: 23
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/explanation-panel.tsx",
                                        lineNumber: 56,
                                        columnNumber: 21
                                    }, this),
                                    topic && (typeof topic === "string" ? topic : topic?.name) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "text-xs font-semibold text-muted-foreground dark:text-gray-400 uppercase tracking-wide mb-0",
                                                children: "Topic"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/explanation-panel.tsx",
                                                lineNumber: 63,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "text-sm font-bold text-foreground dark:text-gray-100",
                                                children: typeof topic === "string" ? topic : topic?.name || ""
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/explanation-panel.tsx",
                                                lineNumber: 64,
                                                columnNumber: 23
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/explanation-panel.tsx",
                                        lineNumber: 62,
                                        columnNumber: 21
                                    }, this),
                                    mcqTitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "text-xs font-semibold text-muted-foreground dark:text-gray-400 uppercase tracking-wide mb-0",
                                                children: "Title"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/explanation-panel.tsx",
                                                lineNumber: 71,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "text-sm font-bold text-foreground dark:text-gray-100",
                                                children: mcqTitle
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/explanation-panel.tsx",
                                                lineNumber: 72,
                                                columnNumber: 23
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/explanation-panel.tsx",
                                        lineNumber: 70,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/explanation-panel.tsx",
                                lineNumber: 54,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/explanation-panel.tsx",
                            lineNumber: 53,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/explanation-panel.tsx",
                    lineNumber: 35,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/explanation-panel.tsx",
                lineNumber: 34,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/explanation-panel.tsx",
            lineNumber: 33,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/explanation-panel.tsx",
        lineNumber: 32,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>UnifiedQuestionPreview
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$panel$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/question-panel.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$explanation$2d$panel$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/explanation-panel.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/content-utils.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/systems/systems.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$topics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/content/topics.service.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$panel$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$explanation$2d$panel$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$panel$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$explanation$2d$panel$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
;
;
;
;
;
function UnifiedQuestionPreview({ questionData, questionId, onEdit, onClose }) {
    const [selectedAnswer, setSelectedAnswer] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [answered, setAnswered] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    // Metadata name states
    const [chapterName, setChapterName] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const [topicName, setTopicName] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("");
    const systemsService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["SystemsService"]();
    const topicsService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$topics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["TopicsService"]();
    // Fetch metadata names
    const fetchMetadataNames = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
        const metadata = questionData.metadata;
        if (!metadata) return;
        const promises = [];
        // Fetch chapter name
        if (metadata.systemId) {
            promises.push(systemsService.getSystem(metadata.systemId).then((chapter)=>{
                setChapterName(chapter?.name || metadata.system || "");
            }).catch(()=>setChapterName(metadata.system || "")));
        } else if (metadata.system) {
            setChapterName(metadata.system);
        }
        // Fetch topic name
        if (metadata.topicId) {
            promises.push(topicsService.getTopic(metadata.topicId).then((topic)=>{
                setTopicName(topic?.name || "");
            }).catch(()=>setTopicName("")));
        }
        await Promise.all(promises);
    }, [
        questionData.metadata?.systemId,
        questionData.metadata?.topicId
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchMetadataNames();
    }, [
        fetchMetadataNames
    ]);
    const handleSelectAnswer = (option)=>{
        if (!answered) {
            setSelectedAnswer(option);
            setAnswered(true);
        }
    };
    // Transform QuestionCreatorData to the format expected by QuestionPanel and ExplanationPanel
    const choices = questionData.choices || [];
    const correctOption = choices.find((choice)=>choice.correct);
    const isCorrect = selectedAnswer === correctOption?.value;
    const correctAnswerLabel = correctOption?.label || "";
    const correctAnswerText = correctOption?.text || "";
    const options = choices.map((choice)=>({
            label: choice.label,
            text: choice.text,
            value: choice.value,
            correct: choice.correct
        }));
    const question = {
        stem: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$content$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["blocksToHTML"])(questionData.stem || []),
        questionStemBlocks: questionData.stem || [],
        options: options.length > 0 ? options : [],
        explanation: questionData.mainExplanation || [],
        perAnswerExplanations: questionData.perAnswerExplanations || {}
    };
    // Prepare metadata for ExplanationPanel
    const systemMeta = questionData.metadata?.system;
    const displayChapterName = chapterName || (typeof systemMeta === 'string' ? systemMeta : systemMeta?.name) || "";
    const displayTopic = topicName ? {
        name: topicName
    } : questionData.metadata?.topicId ? {
        name: "Loading..."
    } : undefined;
    const displayMcqTitle = questionData.metadata?.title || "";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "h-full bg-background dark:bg-gray-900 flex flex-col w-full",
        style: {
            marginTop: '-2rem',
            paddingTop: 0
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex-shrink-0 px-2 sm:px-3 lg:px-4 py-0 border-b border-border/40 dark:border-gray-700 bg-card/20 dark:bg-gray-800/20 backdrop-blur-sm w-full",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "w-full",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 py-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                                        className: "text-base font-bold text-foreground dark:text-gray-100 m-0 leading-tight py-0",
                                        children: "Question ID"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                        lineNumber: 116,
                                        columnNumber: 15
                                    }, this),
                                    questionId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                        className: "text-xs font-mono font-bold text-foreground dark:text-gray-100 bg-card dark:bg-gray-800 px-2 py-1 rounded border border-border dark:border-gray-700",
                                        children: questionId
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                        lineNumber: 118,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                lineNumber: 115,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "flex-1 flex justify-center -ml-48 py-0",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                                    className: "text-base font-bold text-primary dark:text-blue-400 tracking-wide uppercase m-0 leading-tight",
                                    children: "Explanation"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                    lineNumber: 124,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                lineNumber: 123,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 py-0",
                                children: (onEdit || onClose) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "flex gap-1.5",
                                    children: [
                                        onEdit && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            onClick: onEdit,
                                            size: "sm",
                                            className: "bg-primary dark:bg-blue-600 text-primary-foreground dark:text-white hover:bg-primary/90 dark:hover:bg-blue-700",
                                            children: "Edit"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                            lineNumber: 130,
                                            columnNumber: 21
                                        }, this),
                                        onClose && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            onClick: onClose,
                                            variant: "outline",
                                            size: "sm",
                                            children: "Close"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                            lineNumber: 135,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                    lineNumber: 128,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                lineNumber: 126,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                        lineNumber: 114,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                    lineNumber: 113,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                lineNumber: 112,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex-1 overflow-hidden w-full",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "h-full grid grid-cols-1 lg:grid-cols-5 gap-1 p-1 w-full",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-2 flex flex-col overflow-hidden min-h-0",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "overflow-y-auto flex-1 pr-1",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "animate-fade-in space-y-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$panel$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            question: question,
                                            selectedAnswer: selectedAnswer,
                                            answered: answered,
                                            onSelectAnswer: handleSelectAnswer,
                                            isPreviewMode: true
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                            lineNumber: 154,
                                            columnNumber: 17
                                        }, this),
                                        answered && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "animate-slide-in-up",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: `p-2 rounded-lg border-l-4 backdrop-blur-sm shadow-md transition-all ${isCorrect ? "border-success/70 bg-success/12 dark:bg-success/8" : "border-destructive/70 bg-destructive/12 dark:bg-destructive/8"}`,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: "flex items-start gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                            className: `text-xl flex-shrink-0 ${isCorrect ? "text-success" : "text-destructive"}`,
                                                            children: isCorrect ? "✓" : "✕"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                                            lineNumber: 173,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                            className: "flex flex-col gap-0.5",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                                    className: `font-bold text-sm ${isCorrect ? "text-success" : "text-destructive"}`,
                                                                    children: isCorrect ? "Correct!" : "Incorrect"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                                                    lineNumber: 177,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                                    className: "text-foreground/70 dark:text-gray-300 text-xs",
                                                                    children: [
                                                                        "Correct Answer:",
                                                                        " ",
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                            className: "font-semibold text-foreground dark:text-gray-100",
                                                                            children: [
                                                                                correctAnswerLabel,
                                                                                ". ",
                                                                                correctAnswerText
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                                                            lineNumber: 182,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                                                    lineNumber: 180,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                                            lineNumber: 176,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                                    lineNumber: 172,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                                lineNumber: 165,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                            lineNumber: 164,
                                            columnNumber: 19
                                        }, this),
                                        answered && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                                onClick: ()=>{
                                                    setSelectedAnswer(null);
                                                    setAnswered(false);
                                                },
                                                variant: "outline",
                                                size: "sm",
                                                className: "w-full",
                                                children: "Reset Answer"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                                lineNumber: 195,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                            lineNumber: 194,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                    lineNumber: 153,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                lineNumber: 152,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                            lineNumber: 150,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-3 flex flex-col overflow-hidden min-h-0",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$explanation$2d$panel$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                correct: answered ? isCorrect : false,
                                selectedAnswer: selectedAnswer,
                                explanation: question.explanation,
                                correctAnswerLabel: correctAnswerLabel,
                                options: options,
                                perAnswerExplanations: question.perAnswerExplanations,
                                chapter: displayChapterName || undefined,
                                chapterLabel: "System",
                                topic: displayTopic,
                                mcqTitle: displayMcqTitle || undefined
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                                lineNumber: 214,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                            lineNumber: 213,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                    lineNumber: 148,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
                lineNumber: 147,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx",
        lineNumber: 110,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/question-creator/QuestionCreator.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>QuestionCreator
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$QuestionEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-editor/QuestionEditor.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$QuestionEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$QuestionEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
function QuestionCreator(props) {
    const handleSave = async (data)=>{
        const questionData = {
            stem: data.stem,
            choices: data.choices,
            perAnswerExplanations: data.perAnswerExplanations,
            mainExplanation: data.mainExplanation,
            metadata: data.metadata
        };
        return props.onSave(questionData);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$editor$2f$QuestionEditor$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
        initialData: props.initialData,
        onSave: handleSave,
        onCancel: props.onCancel,
        onPreviewModeChange: props.onPreviewModeChange,
        isSavingExternal: props.isSavingExternal,
        saveBusyLabel: props.saveBusyLabel
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/question-creator/QuestionCreator.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>QuestionBuilderUploader
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useConfirm$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/hooks/useConfirm.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/use-toast.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/loader-circle.js [ssr] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/file-text.js [ssr] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/upload.js [ssr] (ecmascript) <export default as Upload>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/x.js [ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$question$2d$mark$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileQuestion$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/file-question-mark.js [ssr] (ecmascript) <export default as FileQuestion>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$question$2d$builder$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/questions/question-builder.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/questions/questions.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/api-http-error.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$BatchReviewSidebar$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/question-builder/BatchReviewSidebar.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$batch$2d$review$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/question-builder/batch-review-utils.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$question$2d$builder$2d$to$2d$question$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/question-builder/question-builder-to-question.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$resolve$2d$creator$2d$metadata$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/resolve-creator-metadata.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$creator$2f$QuestionCreator$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/question-creator/QuestionCreator.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$migration$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/migration-utils.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/metadata-label-utils.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$BatchReviewSidebar$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$creator$2f$QuestionCreator$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$BatchReviewSidebar$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$creator$2f$QuestionCreator$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
const BATCH_STORAGE_KEY = "question-builder-batch-v1";
function readPersistedBatch() {
    if ("TURBOPACK compile-time truthy", 1) return null;
    //TURBOPACK unreachable
    ;
}
function persistBatch(data) {
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
}
function QuestionBuilderUploader({ onSave, onCancel }) {
    const { toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["useToast"])();
    const { confirm } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useConfirm$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["useConfirm"])();
    const fileInputRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(null);
    const [selectedFiles, setSelectedFiles] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [uploading, setUploading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [dragOver, setDragOver] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("upload");
    const [showUploadPanel, setShowUploadPanel] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [batchResults, setBatchResults] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [statuses, setStatuses] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({});
    const [activeId, setActiveId] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [loadingId, setLoadingId] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [saving, setSaving] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [creatorData, setCreatorData] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const dataCacheRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])({});
    const restoredRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(false);
    const questionBuilderService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$question$2d$builder$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["QuestionBuilderService"](), []);
    const questionsService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["QuestionsService"](), []);
    const addFiles = (incoming)=>{
        const docxFiles = Array.from(incoming).filter((file)=>file.name.toLowerCase().endsWith(".docx"));
        if (!docxFiles.length) {
            toast({
                title: "Invalid files",
                description: "Please select .docx files only",
                variant: "destructive"
            });
            return;
        }
        setSelectedFiles((prev)=>{
            const names = new Set(prev.map((f)=>f.name));
            const merged = [
                ...prev
            ];
            for (const file of docxFiles){
                if (!names.has(file.name)) merged.push(file);
            }
            return merged;
        });
    };
    const uploadImagesForQuestion = async (questionId, data)=>{
        const imageUrls = {};
        const diagramSources = data.diagrams?.length ? data.diagrams : data.diagram ? [
            data.diagram
        ] : [];
        for (const diagram of diagramSources){
            for (const img of diagram.images ?? []){
                try {
                    const blob = await questionBuilderService.fetchImageBlob(questionId, img.filename);
                    const file = new File([
                        blob
                    ], img.filename, {
                        type: blob.type || "image/png"
                    });
                    let url;
                    try {
                        const result = await questionsService.uploadImage(file);
                        url = result.url;
                    } catch  {
                    // Fall back to blob URL if permanent upload fails
                    }
                    imageUrls[img.filename] = url || URL.createObjectURL(blob);
                } catch  {
                // Skip images that cannot be fetched
                }
            }
        }
        return imageUrls;
    };
    const loadQuestionForEdit = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async (questionId)=>{
        setShowUploadPanel(false);
        if (dataCacheRef.current[questionId]) {
            setActiveId(questionId);
            setCreatorData(dataCacheRef.current[questionId]);
            return;
        }
        setLoadingId(questionId);
        try {
            const data = await questionBuilderService.getQuestion(questionId);
            const imageUrls = await uploadImagesForQuestion(questionId, data);
            const parsed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$question$2d$builder$2d$to$2d$question$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["convertQuestionBuilderToCreatorData"])(data, imageUrls);
            if (parsed.metadata) {
                const resolved = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$resolve$2d$creator$2d$metadata$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["resolveCreatorMetadataIds"])(parsed.metadata).catch(()=>({}));
                parsed.metadata = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$resolve$2d$creator$2d$metadata$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["mergeResolvedMetadata"])(parsed.metadata, resolved);
            }
            dataCacheRef.current[questionId] = parsed;
            setActiveId(questionId);
            setCreatorData(parsed);
        } catch (err) {
            toast({
                title: "Error",
                description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getApiErrorMessage"])(err, "Failed to load question"),
                variant: "destructive"
            });
        } finally{
            setLoadingId(null);
        }
    }, [
        questionBuilderService,
        questionsService,
        toast
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (phase !== "batch" || !batchResults.length) return;
        persistBatch({
            batchResults,
            statuses,
            activeId
        });
    }, [
        phase,
        batchResults,
        statuses,
        activeId
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (restoredRef.current) return;
        restoredRef.current = true;
        const saved = readPersistedBatch();
        if (!saved) return;
        setBatchResults(saved.batchResults);
        setStatuses(saved.statuses ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$batch$2d$review$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["initialStatuses"])(saved.batchResults));
        setPhase("batch");
        const openId = saved.activeId && saved.statuses?.[saved.activeId] !== "saved" ? saved.activeId : (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$batch$2d$review$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["nextPendingId"])(saved.batchResults, saved.statuses ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$batch$2d$review$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["initialStatuses"])(saved.batchResults));
        if (openId) {
            void loadQuestionForEdit(openId);
        }
    }, [
        loadQuestionForEdit
    ]);
    const startBatch = (results)=>{
        const nextStatuses = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$batch$2d$review$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["initialStatuses"])(results);
        setBatchResults(results);
        setStatuses(nextStatuses);
        setPhase("batch");
        setShowUploadPanel(false);
        setActiveId(null);
        setCreatorData(null);
        const first = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$batch$2d$review$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["nextPendingId"])(results, nextStatuses);
        if (first) {
            void loadQuestionForEdit(first);
        }
    };
    const handleUpload = async ()=>{
        if (!selectedFiles.length || uploading) return;
        setUploading(true);
        try {
            const response = await questionBuilderService.convertFiles(selectedFiles);
            setSelectedFiles([]);
            if (phase === "batch") {
                setBatchResults((prev)=>{
                    const merged = [
                        ...prev
                    ];
                    const names = new Set(prev.map((r)=>r.sourceName));
                    for (const result of response.results){
                        if (!names.has(result.sourceName)) merged.push(result);
                    }
                    return merged;
                });
                setStatuses((prev)=>({
                        ...prev,
                        ...(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$batch$2d$review$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["initialStatuses"])(response.results)
                    }));
                setShowUploadPanel(false);
                const firstNew = response.results.find((r)=>r.success && r.questionId);
                if (firstNew?.questionId) {
                    void loadQuestionForEdit(firstNew.questionId);
                }
            } else {
                startBatch(response.results);
            }
            toast({
                title: response.failed > 0 ? "Conversion completed with errors" : "Success",
                description: response.failed > 0 ? `${response.succeeded} succeeded, ${response.failed} failed validation` : `Converted ${response.succeeded} question(s)`
            });
        } catch (err) {
            toast({
                title: "Upload failed",
                description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getApiErrorMessage"])(err, "Failed to convert files"),
                variant: "destructive"
            });
        } finally{
            setUploading(false);
        }
    };
    const handleEditorSave = async (questionData)=>{
        if (!activeId || saving) return false;
        const savedId = activeId;
        setSaving(true);
        try {
            const ok = await onSave(questionData, {
                batchReview: true
            });
            if (!ok) return false;
            dataCacheRef.current[savedId] = {
                ...questionData,
                metadata: {
                    ...questionData.metadata,
                    parsedCategoryName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(questionData.metadata.parsedCategoryName),
                    parsedProductName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(questionData.metadata.parsedProductName),
                    parsedTopicName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(questionData.metadata.parsedTopicName),
                    parsedSubtopicName: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(questionData.metadata.parsedSubtopicName),
                    parsedMcqTitle: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(questionData.metadata.parsedMcqTitle),
                    subject: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(questionData.metadata.subject),
                    system: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$metadata$2d$label$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["coerceLabelString"])(questionData.metadata.system)
                }
            };
            const updatedStatuses = {
                ...statuses,
                [savedId]: "saved"
            };
            setStatuses(updatedStatuses);
            toast({
                title: "Saved",
                description: `Question ${savedId} saved to the bank.`
            });
            const nextId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$batch$2d$review$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["nextPendingId"])(batchResults, updatedStatuses, savedId);
            if (nextId) {
                await loadQuestionForEdit(nextId);
            } else {
                setActiveId(null);
                setCreatorData(null);
                persistBatch(null);
                toast({
                    title: "Batch complete",
                    description: "All questions in this batch have been saved."
                });
            }
            return true;
        } finally{
            setSaving(false);
        }
    };
    const handleEditorCancel = ()=>{
        setActiveId(null);
        setCreatorData(null);
    };
    const handleFinishBatch = async ()=>{
        const pending = Object.entries(statuses).filter(([, s])=>s === "pending");
        if (pending.length > 0) {
            const proceed = await confirm({
                title: "Leave batch review?",
                message: `${pending.length} question(s) are not saved yet. Leave batch review anyway?`,
                confirmText: "Leave",
                variant: "danger"
            });
            if (!proceed) return;
        }
        persistBatch(null);
        onCancel?.();
    };
    const handleUploadMore = ()=>{
        setShowUploadPanel(true);
        setActiveId(null);
        setCreatorData(null);
        setSelectedFiles([]);
    };
    const renderUploadDropzone = (compact = false)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: `rounded-lg border-2 border-dashed text-center transition-colors ${compact ? "p-6" : "p-8"} ${dragOver ? "border-primary bg-primary/5" : "border-border dark:border-gray-600"} ${uploading ? "pointer-events-none opacity-60" : ""}`,
            onDragOver: (e)=>{
                e.preventDefault();
                setDragOver(true);
            },
            onDragLeave: ()=>setDragOver(false),
            onDrop: (e)=>{
                e.preventDefault();
                setDragOver(false);
                addFiles(e.dataTransfer.files);
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__["Upload"], {
                    className: `mx-auto text-muted-foreground ${compact ? "mb-2 h-8 w-8" : "mb-3 h-10 w-10"}`
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                    lineNumber: 375,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                    className: `font-medium ${compact ? "text-sm" : "text-sm mb-1"}`,
                    children: "Drop .docx files here"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                    lineNumber: 376,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                    className: `text-muted-foreground ${compact ? "text-xs mb-2" : "text-xs mb-3"}`,
                    children: "Multiple files supported"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                    lineNumber: 379,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                    ref: fileInputRef,
                    type: "file",
                    accept: ".docx",
                    multiple: true,
                    hidden: true,
                    disabled: uploading,
                    onChange: (e)=>{
                        if (e.target.files) addFiles(e.target.files);
                        e.target.value = "";
                    }
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                    lineNumber: 382,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                    type: "button",
                    variant: "outline",
                    size: "sm",
                    disabled: uploading,
                    onClick: ()=>fileInputRef.current?.click(),
                    children: "Browse files"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                    lineNumber: 394,
                    columnNumber: 7
                }, this),
                selectedFiles.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "mt-4 space-y-3 text-left",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                    className: "text-sm text-muted-foreground",
                                    children: [
                                        selectedFiles.length,
                                        " file(s) ready"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                    lineNumber: 406,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    type: "button",
                                    size: "sm",
                                    disabled: uploading,
                                    onClick: ()=>void handleUpload(),
                                    children: uploading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                className: "mr-2 h-4 w-4 animate-spin"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                                lineNumber: 417,
                                                columnNumber: 19
                                            }, this),
                                            "Converting…"
                                        ]
                                    }, void 0, true) : `Convert ${selectedFiles.length} file(s)`
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                    lineNumber: 409,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                            lineNumber: 405,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("ul", {
                            className: "max-h-40 space-y-1 overflow-y-auto",
                            children: selectedFiles.map((file)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                    className: "flex items-center gap-2 rounded bg-muted/50 px-2 py-1 text-sm dark:bg-gray-700/50",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                            className: "h-4 w-4 shrink-0 text-muted-foreground"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                            lineNumber: 431,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                            className: "flex-1 truncate",
                                            children: file.name
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                            lineNumber: 432,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "text-muted-foreground hover:text-foreground",
                                            disabled: uploading,
                                            onClick: ()=>setSelectedFiles((prev)=>prev.filter((f)=>f.name !== file.name)),
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                className: "h-4 w-4"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                                lineNumber: 441,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                            lineNumber: 433,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, file.name, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                    lineNumber: 427,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                            lineNumber: 425,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                    lineNumber: 404,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
            lineNumber: 356,
            columnNumber: 5
        }, this);
    const editorInitialData = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>{
        if (!creatorData) return undefined;
        return Array.isArray(creatorData.stem) ? creatorData : (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$migration$2d$utils$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["convertOldQuestionToNew"])(creatorData);
    }, [
        creatorData
    ]);
    if (phase === "batch") {
        const succeededCount = batchResults.filter((r)=>r.success).length;
        const isBatchBusy = saving || !!loadingId;
        const saveBusyLabel = saving ? loadingId ? "Loading next…" : "Saving…" : loadingId ? "Loading…" : undefined;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "flex h-[calc(100vh-12rem)] min-h-[520px] overflow-hidden rounded-xl border border-border bg-card dark:border-gray-700 dark:bg-gray-800",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$builder$2f$BatchReviewSidebar$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["BatchReviewSidebar"], {
                    results: batchResults,
                    statuses: statuses,
                    activeId: activeId,
                    loadingId: loadingId,
                    saving: isBatchBusy,
                    onSelect: (id)=>{
                        if (isBatchBusy) return;
                        void loadQuestionForEdit(id);
                    },
                    onUploadMore: handleUploadMore,
                    onFinish: ()=>void handleFinishBatch()
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                    lineNumber: 471,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "relative flex min-w-0 flex-1 flex-col",
                    children: [
                        isBatchBusy && activeId && creatorData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "absolute inset-0 z-20 flex items-center justify-center bg-background/75 backdrop-blur-[2px] dark:bg-gray-950/75",
                            "aria-live": "polite",
                            "aria-busy": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "flex flex-col items-center gap-3 rounded-xl border border-border bg-card px-8 py-6 shadow-lg dark:border-gray-700 dark:bg-gray-800",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                        className: "h-8 w-8 animate-spin text-primary dark:text-blue-400"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                        lineNumber: 493,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "text-center",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                className: "text-sm font-semibold text-foreground dark:text-gray-100",
                                                children: saving ? loadingId ? "Loading next question" : "Saving question" : "Loading question"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                                lineNumber: 495,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                className: "mt-1 text-xs text-muted-foreground dark:text-gray-400",
                                                children: "Please wait — do not save again until this finishes."
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                                lineNumber: 498,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                        lineNumber: 494,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                lineNumber: 492,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                            lineNumber: 487,
                            columnNumber: 13
                        }, this),
                        showUploadPanel ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "flex flex-1 flex-col overflow-y-auto p-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "mb-4 flex items-center justify-between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                            className: "text-sm font-semibold",
                                            children: "Add more files to this batch"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                            lineNumber: 508,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            type: "button",
                                            variant: "ghost",
                                            size: "sm",
                                            onClick: ()=>setShowUploadPanel(false),
                                            children: "Cancel"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                            lineNumber: 509,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                    lineNumber: 507,
                                    columnNumber: 15
                                }, this),
                                renderUploadDropzone(true)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                            lineNumber: 506,
                            columnNumber: 13
                        }, this) : activeId && creatorData ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "flex min-h-0 flex-1 flex-col overflow-hidden",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "flex shrink-0 items-center justify-between border-b border-border px-4 py-2 dark:border-gray-700",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-muted-foreground dark:text-gray-400",
                                            children: [
                                                "Reviewing",
                                                " ",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                    className: "font-semibold text-foreground",
                                                    children: activeId
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                                    lineNumber: 525,
                                                    columnNumber: 19
                                                }, this),
                                                statuses[activeId] === "saved" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                    className: "ml-2 text-green-600 dark:text-green-400",
                                                    children: "(saved)"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                                    lineNumber: 527,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                            lineNumber: 523,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                            type: "button",
                                            variant: "ghost",
                                            size: "sm",
                                            disabled: isBatchBusy,
                                            onClick: handleEditorCancel,
                                            children: "Back to list"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                            lineNumber: 530,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                    lineNumber: 522,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "min-h-0 flex-1 overflow-y-auto",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$creator$2f$QuestionCreator$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        initialData: editorInitialData,
                                        onSave: handleEditorSave,
                                        onCancel: handleEditorCancel,
                                        isSavingExternal: isBatchBusy,
                                        saveBusyLabel: saveBusyLabel
                                    }, activeId, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                        lineNumber: 541,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                    lineNumber: 540,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                            lineNumber: 521,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$question$2d$mark$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileQuestion$3e$__["FileQuestion"], {
                                    className: "h-12 w-12 text-muted-foreground/60"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                    lineNumber: 553,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                            className: "font-medium",
                                            children: "Select a question to review"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                            lineNumber: 555,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                            className: "mt-1 text-sm text-muted-foreground dark:text-gray-400",
                                            children: succeededCount > 0 ? "Choose an item from the batch list on the left, then review and save." : "No questions converted successfully. Upload more files or finish."
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                            lineNumber: 556,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                    lineNumber: 554,
                                    columnNumber: 15
                                }, this),
                                succeededCount === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    type: "button",
                                    variant: "outline",
                                    onClick: handleUploadMore,
                                    children: "Upload files"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                    lineNumber: 563,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                            lineNumber: 552,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                    lineNumber: 485,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
            lineNumber: 470,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "space-y-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
            className: "border-border bg-card p-6 dark:border-gray-700 dark:bg-gray-800",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "mb-4 flex items-center justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                                    className: "text-lg font-semibold",
                                    children: "Question Builder"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                    lineNumber: 579,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-muted-foreground dark:text-gray-400",
                                    children: "Upload structured .docx files — validated and converted without AI"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                    lineNumber: 580,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                            lineNumber: 578,
                            columnNumber: 11
                        }, this),
                        onCancel && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            type: "button",
                            variant: "outline",
                            size: "sm",
                            onClick: onCancel,
                            children: "Back to list"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                            lineNumber: 585,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                    lineNumber: 577,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: `rounded-lg border-2 border-dashed p-8 text-center transition-colors ${dragOver ? "border-primary bg-primary/5" : "border-border dark:border-gray-600"} ${uploading ? "pointer-events-none opacity-60" : ""}`,
                    onDragOver: (e)=>{
                        e.preventDefault();
                        setDragOver(true);
                    },
                    onDragLeave: ()=>setDragOver(false),
                    onDrop: (e)=>{
                        e.preventDefault();
                        setDragOver(false);
                        addFiles(e.dataTransfer.files);
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$upload$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Upload$3e$__["Upload"], {
                            className: "mx-auto mb-3 h-10 w-10 text-muted-foreground"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                            lineNumber: 608,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                            className: "mb-1 text-sm font-medium",
                            children: "Drop .docx files here"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                            lineNumber: 609,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                            className: "mb-3 text-xs text-muted-foreground",
                            children: "or browse — multiple files supported (MCQ template format)"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                            lineNumber: 610,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                            ref: fileInputRef,
                            type: "file",
                            accept: ".docx",
                            multiple: true,
                            hidden: true,
                            disabled: uploading,
                            onChange: (e)=>{
                                if (e.target.files) addFiles(e.target.files);
                                e.target.value = "";
                            }
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                            lineNumber: 613,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            type: "button",
                            variant: "outline",
                            size: "sm",
                            disabled: uploading,
                            onClick: ()=>fileInputRef.current?.click(),
                            children: "Browse files"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                            lineNumber: 625,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                    lineNumber: 591,
                    columnNumber: 9
                }, this),
                selectedFiles.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "mt-4 space-y-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                    className: "text-sm text-muted-foreground",
                                    children: [
                                        selectedFiles.length,
                                        " file(s) ready"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                    lineNumber: 639,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    type: "button",
                                    disabled: uploading,
                                    onClick: ()=>void handleUpload(),
                                    children: uploading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                                                className: "mr-2 h-4 w-4 animate-spin"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                                lineNumber: 649,
                                                columnNumber: 21
                                            }, this),
                                            "Validating & converting…"
                                        ]
                                    }, void 0, true) : `Convert ${selectedFiles.length} file(s)`
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                    lineNumber: 642,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                            lineNumber: 638,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("ul", {
                            className: "space-y-1",
                            children: selectedFiles.map((file)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                    className: "flex items-center gap-2 rounded bg-muted/50 px-2 py-1 text-sm dark:bg-gray-700/50",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                            className: "h-4 w-4 shrink-0 text-muted-foreground"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                            lineNumber: 663,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                            className: "flex-1 truncate",
                                            children: file.name
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                            lineNumber: 664,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "text-muted-foreground hover:text-foreground",
                                            disabled: uploading,
                                            onClick: ()=>setSelectedFiles((prev)=>prev.filter((f)=>f.name !== file.name)),
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                className: "h-4 w-4"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                                lineNumber: 673,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                            lineNumber: 665,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, file.name, true, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                                    lineNumber: 659,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                            lineNumber: 657,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
                    lineNumber: 637,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
            lineNumber: 576,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/question-builder-uploader.tsx",
        lineNumber: 575,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/admin-question-view.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>AdminQuestionView
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$question$2d$preview$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/unified-question-preview.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$question$2d$preview$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$question$2d$preview$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
function AdminQuestionView({ question, onEdit, onCancel }) {
    if (!question) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "h-full flex items-center justify-center p-2",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                    className: "text-muted-foreground",
                    children: "No question available"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/admin-question-view.tsx",
                    lineNumber: 17,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/admin-question-view.tsx",
                lineNumber: 16,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/admin-question-view.tsx",
            lineNumber: 15,
            columnNumber: 7
        }, this);
    }
    // Transform question from admin-dashboard format to QuestionCreatorData format
    const questionData = {
        stem: Array.isArray(question.questionStemBlocks) ? question.questionStemBlocks : [],
        choices: Array.isArray(question.options) ? question.options.map((opt)=>({
                label: opt?.label || "",
                value: opt?.value || "",
                text: opt?.text || "",
                correct: opt?.correct || false
            })) : [],
        mainExplanation: Array.isArray(question.explanation) ? question.explanation : [],
        perAnswerExplanations: question.perAnswerExplanations && typeof question.perAnswerExplanations === 'object' ? question.perAnswerExplanations : {},
        metadata: {
            systemId: question.systemId || "",
            topicId: question.topicId || "",
            title: question.mcqTitle || question.title || "",
            productTagId: question.productTagId || "",
            productTagIds: Array.isArray(question.productTagIds) ? question.productTagIds : [],
            subject: question.subject || "",
            system: question.system || ""
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$unified$2d$question$2d$preview$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
        questionData: questionData,
        questionId: question.questionId || question.id,
        onEdit: onEdit,
        onClose: onCancel
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/admin-question-view.tsx",
        lineNumber: 46,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/QuestionBankListHeader.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "QuestionBankListHeader",
    ()=>QuestionBankListHeader
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/funnel.js [ssr] (ecmascript) <export default as Filter>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
const filterPillClass = (active)=>active ? "border-primary bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-foreground dark:border-primary" : "border-border bg-background text-muted-foreground hover:border-primary/40 dark:border-gray-700 dark:bg-gray-800/50 dark:text-gray-300 dark:hover:border-primary/50";
function QuestionBankListHeader({ title, subtitle, statCards, systems, systemFilter, onSystemChange, allLabel, presentationLabel, onPresentationClick }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "space-y-5 mb-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                            className: "text-2xl font-bold tracking-tight text-foreground dark:text-gray-50",
                            children: title
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionBankListHeader.tsx",
                            lineNumber: 47,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                            className: "text-sm text-muted-foreground dark:text-gray-400 mt-0.5",
                            children: subtitle
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionBankListHeader.tsx",
                            lineNumber: 50,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionBankListHeader.tsx",
                    lineNumber: 46,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionBankListHeader.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3",
                children: statCards.map((card)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "rounded-xl border border-border/80 dark:border-gray-700 bg-card dark:bg-gray-800/60 px-4 py-3 shadow-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                className: "text-[10px] font-semibold tracking-wide text-muted-foreground dark:text-gray-400 uppercase",
                                children: card.title
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionBankListHeader.tsx",
                                lineNumber: 62,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                className: "text-2xl font-bold text-foreground dark:text-white mt-1 tabular-nums",
                                children: card.value
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionBankListHeader.tsx",
                                lineNumber: 65,
                                columnNumber: 13
                            }, this),
                            card.hint ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                className: "text-xs text-muted-foreground dark:text-gray-400 mt-0.5 truncate",
                                children: card.hint
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionBankListHeader.tsx",
                                lineNumber: 69,
                                columnNumber: 15
                            }, this) : null
                        ]
                    }, card.id, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionBankListHeader.tsx",
                        lineNumber: 58,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionBankListHeader.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center gap-2 min-w-0",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>onSystemChange("all"),
                                className: `rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${filterPillClass(systemFilter === "all")}`,
                                children: allLabel
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionBankListHeader.tsx",
                                lineNumber: 79,
                                columnNumber: 11
                            }, this),
                            systems.map((name)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>onSystemChange(name),
                                    className: `rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors max-w-[200px] truncate ${filterPillClass(systemFilter === name)}`,
                                    title: name,
                                    children: name
                                }, name, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionBankListHeader.tsx",
                                    lineNumber: 87,
                                    columnNumber: 13
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionBankListHeader.tsx",
                        lineNumber: 78,
                        columnNumber: 9
                    }, this),
                    onPresentationClick ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "outline",
                        size: "sm",
                        onClick: onPresentationClick,
                        className: "shrink-0 gap-2 border-dashed dark:border-gray-600 dark:text-gray-300",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$funnel$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Filter$3e$__["Filter"], {
                                className: "h-4 w-4",
                                "aria-hidden": true
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionBankListHeader.tsx",
                                lineNumber: 106,
                                columnNumber: 13
                            }, this),
                            presentationLabel
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionBankListHeader.tsx",
                        lineNumber: 99,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionBankListHeader.tsx",
                lineNumber: 77,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionBankListHeader.tsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorAdmin.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>QuestionGeneratorAdmin
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$admin$2d$dashboard$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/admin-dashboard.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$admin$2d$dashboard$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$admin$2d$dashboard$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
function QuestionGeneratorAdmin() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "flex h-full min-h-0 flex-col overflow-hidden bg-background dark:bg-gray-900",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "min-h-0 flex-1 overflow-hidden",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$admin$2d$dashboard$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorAdmin.tsx",
                lineNumber: 12,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorAdmin.tsx",
            lineNumber: 11,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorAdmin.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorPage.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>QuestionGeneratorPage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/router.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useAccessControl$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/hooks/useAccessControl.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$QuestionGeneratorAdmin$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorAdmin.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$QuestionGeneratorAdmin$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$QuestionGeneratorAdmin$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
;
;
const ADMIN_ROLES = [
    "ADMIN",
    "SUPERADMIN"
];
function QuestionGeneratorPage() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const { loading, hasAccess } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useAccessControl$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["default"])();
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (loading) return;
        if (!hasAccess({
            role: ADMIN_ROLES
        })) {
            void router.replace("/study/question-bank");
        }
    }, [
        loading,
        hasAccess,
        router
    ]);
    if (loading || !hasAccess({
        role: ADMIN_ROLES
    })) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "flex min-h-[40vh] items-center justify-center text-sm text-muted-foreground",
            children: "Loading…"
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorPage.tsx",
            lineNumber: 23,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$QuestionGeneratorAdmin$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorPage.tsx",
        lineNumber: 29,
        columnNumber: 10
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>StudentQuestionView
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/navigation.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/card.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/use-toast.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/alert-dialog.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$panel$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/question-panel.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$explanation$2d$panel$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/explanation-panel.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/questions/questions.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$papers$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/assessments/question-papers.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$paper$2d$questions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/assessments/question-paper-questions.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useSubscriptionUpgradeModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/hooks/useSubscriptionUpgradeModal.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/api-http-error.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/link.js [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$panel$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$explanation$2d$panel$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useSubscriptionUpgradeModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$panel$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$explanation$2d$panel$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useSubscriptionUpgradeModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
    const { toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["useToast"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const [selectedAnswer, setSelectedAnswer] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [answered, setAnswered] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [currentQuestionIndex, setCurrentQuestionIndex] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(0);
    const [questions, setQuestions] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [showEndTestDialog, setShowEndTestDialog] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [isEndingTest, setIsEndingTest] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [accessBlocked, setAccessBlocked] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [answers, setAnswers] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({});
    const [markedQuestions, setMarkedQuestions] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(new Set());
    const [questionPaperQuestionIds, setQuestionPaperQuestionIds] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({});
    const [questionStartTimes, setQuestionStartTimes] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({});
    const [questionTimeSpent, setQuestionTimeSpent] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({});
    const questionsService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["QuestionsService"]();
    const questionPapersService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$papers$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["QuestionPapersService"]();
    const questionPaperQuestionsService = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$paper$2d$questions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["QuestionPaperQuestionsService"]();
    const { handleSubscriptionError, openUpgrade, UpgradeModal, hasAccess: hasQbankAccess } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useSubscriptionUpgradeModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["useStudyFeatureGate"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useSubscriptionUpgradeModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["STUDY_FEATURE_KEYS"].questionBank, "Question Bank");
    const blockForMissingQbankAccess = (err)=>{
        if (err) handleSubscriptionError(err, "Question Bank");
        else openUpgrade();
        setAccessBlocked(true);
        setError(null);
        setQuestions([]);
    };
    // #region agent log
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const measureLayout = ()=>{
            if ("TURBOPACK compile-time truthy", 1) return;
            //TURBOPACK unreachable
            ;
            const mainContainer = undefined;
            const header = undefined;
            const contentArea = undefined;
            const grid = undefined;
            const leftColumn = undefined;
            const navButtons = undefined;
            const measurements = undefined;
        };
        measureLayout();
        const timeoutId = setTimeout(measureLayout, 100);
        window.addEventListener("resize", measureLayout);
        return ()=>{
            clearTimeout(timeoutId);
            window.removeEventListener("resize", measureLayout);
        };
    }, [
        currentQuestionIndex,
        answered
    ]);
    // #endregion
    // Helper function to get URL search params
    const getSearchParams = ()=>{
        if ("TURBOPACK compile-time truthy", 1) return new URLSearchParams();
        //TURBOPACK unreachable
        ;
    };
    // Transform backend question to frontend format
    const transformBackendToFrontend = (backendQuestion)=>{
        if (!backendQuestion) {
            throw new Error("Backend question is null or undefined");
        }
        const choices = Array.isArray(backendQuestion.choices) ? backendQuestion.choices : [];
        if (choices.length === 0) {
            console.warn(`⚠️ Question ${backendQuestion.id} has no choices`);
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
                    id: block.id || `per-answer-${Math.random()}`,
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
                    id: block.id || `text-${Math.random()}`,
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
                    id: block.id || `table-${Math.random()}`,
                    type: "table",
                    data: block.data || {}
                };
            } else if (block.type === "IMAGES") {
                // Handle IMAGES blocks
                return {
                    id: block.id || `images-${Math.random()}`,
                    type: "images",
                    data: block.data || {}
                };
            } else {
                // Default to text
                return {
                    id: block.id || `block-${Math.random()}`,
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
                                id: b.id || `text-${Math.random()}`,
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
                                id: b.id || `table-${Math.random()}`,
                                type: "table",
                                data: blockData
                            };
                        } else if (b.type === "IMAGES") {
                            return {
                                id: b.id || `images-${Math.random()}`,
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
                            id: b.id || `text-${Math.random()}`,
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
                            alt: img.alt || `Image ${imgIdx + 1}`,
                            id: img.id || `img-${Date.now()}-${imgIdx}`
                        };
                    }
                    if (typeof img === "string" && img.trim()) {
                        // String URL - convert to object
                        return {
                            url: img,
                            alt: `Image ${imgIdx + 1}`,
                            id: `img-${Date.now()}-${imgIdx}`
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
                id: block.id || `block-${Date.now()}-${index}`,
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
            const system = backendQuestion.system?.name || backendQuestion.system || "";
            const topicId = backendQuestion.topicId || backendQuestion.topic?.id || "";
            if (!system && !topicId) {
                return null;
            }
            // Get abbreviations from names
            const systemAbbr = system ? system.split(" ").map((word)=>word.charAt(0).toUpperCase()).join("").substring(0, 4) : "SYS";
            // Use last 4 characters of topic ID as unique identifier
            const topicAbbr = topicId ? topicId.slice(-4).toUpperCase() : "TOP";
            return `Q-${systemAbbr}-${topicAbbr}`;
        };
        return {
            id: backendQuestion.id,
            questionId: storedQuestionId || generateQuestionId(),
            stem: backendQuestion.question || "",
            questionStemBlocks,
            system: backendQuestion.system?.name || backendQuestion.system || "",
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
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (questions.length > 0 && currentQuestionIndex < questions.length) {
            const currentQuestion = questions[currentQuestionIndex];
            if (currentQuestion) {
                const savedAnswer = answers[currentQuestion.id];
                setSelectedAnswer(savedAnswer || null);
                setAnswered(!!savedAnswer);
                // Track start time for current question
                const now = Date.now();
                setQuestionStartTimes((prev)=>{
                    // If this question hasn't been viewed before, record the start time
                    if (!prev[currentQuestion.id]) {
                        return {
                            ...prev,
                            [currentQuestion.id]: now
                        };
                    }
                    return prev;
                });
            }
        }
    }, [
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
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        void loadQuestions().catch(()=>{});
    }, []);
    const loadQuestions = async ()=>{
        try {
            setLoading(true);
            setError(null);
            setAccessBlocked(false);
            // Check if auth token exists
            const token = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : null;
            if ("TURBOPACK compile-time truthy", 1) {
                console.warn("⚠️ No auth token found. Questions endpoint requires authentication.");
                setError("Authentication required. Please log in to view questions.");
                setQuestions([]);
                setLoading(false);
                return;
            }
            //TURBOPACK unreachable
            ;
            // Check for filter parameters in URL
            const searchParams = undefined;
            const questionPaperIdParam = undefined;
            const tagIdsParam = undefined;
            const systemIdsParam = undefined;
            const subjectIdsParam = undefined; // Deprecated, but keep for fallback if needed during transition
            const topicIdsParam = undefined;
            const subtopicIdsParam = undefined;
            const poolParam = undefined;
            const markedParam = undefined;
            const limitParam = undefined;
            let allQuestions;
            const transformedQuestions = undefined;
        } catch (err) {
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["isSubscriptionUpgradeRequiredError"])(err)) {
                blockForMissingQbankAccess(err);
                return;
            }
            console.error("❌ Failed to load questions:", err);
            let errorMessage = err.message || "Failed to load questions";
            if (err.message?.includes("401") || err.message?.includes("Unauthorized")) {
                errorMessage = "Authentication required. Please log in to view questions.";
            } else if (err.message?.includes("403") || err.message?.includes("Forbidden")) {
                errorMessage = "You don't have permission to view questions.";
            } else if (err.message?.includes("Network") || err.message?.includes("fetch")) {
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
            const isCorrect = answer === correctOption?.value ? true : false;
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
            const params = getSearchParams();
            const questionPaperId = params.get("questionPaperId");
            if (!questionPaperId) return;
            const qpqId = questionPaperQuestionIds[questionId];
            if (!qpqId) {
                // If question paper question doesn't exist yet, create it
                try {
                    const created = await questionPaperQuestionsService.createQuestionPaperQuestion({
                        questionPaperId,
                        questionId,
                        order: currentQuestionIndex,
                        markedForReview: marked
                    });
                    const id = created?.id || created?.data?.id || created?.id;
                    if (id) {
                        setQuestionPaperQuestionIds((prev)=>({
                                ...prev,
                                [questionId]: id
                            }));
                    }
                } catch (error) {
                    // If it already exists, try to update it
                    if (error.message?.includes("already exists")) {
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
            const correctOption = question?.options.find((o)=>o.correct);
            const isCorrect = userAnswer === correctOption?.value ? true : userAnswer ? false : null;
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
            // Check the returned value from the update
            const returnedMarked = updated?.markedForReview ?? updated?.data?.markedForReview;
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
                // Wait a bit for the database to commit the transaction
                await new Promise((resolve)=>setTimeout(resolve, 100));
                const verify = await questionPaperQuestionsService.getQuestionPaperQuestions({
                    questionPaperId,
                    questionId
                });
                const verifyArray = Array.isArray(verify) ? verify : verify?.data || [];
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
                const params = getSearchParams();
                const questionPaperIdForRevert = params.get("questionPaperId");
                if (!questionPaperIdForRevert) return;
                const current = await questionPaperQuestionsService.getQuestionPaperQuestions({
                    questionPaperId: questionPaperIdForRevert,
                    questionId
                });
                const currentArray = Array.isArray(current) ? current : current?.data || [];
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
            // Record time spent on current question before ending test
            const currentQuestion = questions[currentQuestionIndex];
            if (currentQuestion) {
                recordTimeSpent(currentQuestion.id);
            }
            const user = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["authService"].getCurrentUser();
            if (!user || !user.id) {
                throw new Error("User not authenticated");
            }
            // Get URL params for test metadata
            const params = getSearchParams();
            const existingQuestionPaperId = params.get("questionPaperId");
            const tagIds = params.get("tagIds")?.split(",").filter(Boolean) || [];
            const systemIds = params.get("systemIds")?.split(",").filter(Boolean) || [];
            const subjectIds = params.get("subjectIds")?.split(",").filter(Boolean) || [];
            const topicIds = params.get("topicIds")?.split(",").filter(Boolean) || [];
            const mode = params.get("mode") || "tutor";
            const isTimed = params.get("timed") === "true";
            let questionPaperId;
            // Check if we're resuming an existing test
            if (existingQuestionPaperId) {
                questionPaperId = existingQuestionPaperId;
                // Fetch existing question paper questions to get their IDs
                let existingQuestionPaperQuestions = await questionPaperQuestionsService.getQuestionPaperQuestions({
                    questionPaperId: existingQuestionPaperId
                });
                // Handle pagination if needed
                if (!Array.isArray(existingQuestionPaperQuestions)) {
                    existingQuestionPaperQuestions = existingQuestionPaperQuestions?.data || [];
                }
                // Fetch all pages if paginated
                const existingArray = Array.isArray(existingQuestionPaperQuestions) ? existingQuestionPaperQuestions : existingQuestionPaperQuestions?.data || [];
                const pagination = !Array.isArray(existingQuestionPaperQuestions) && existingQuestionPaperQuestions?.pagination;
                if (pagination && pagination.totalPages > 1) {
                    let allQuestions = [
                        ...existingArray
                    ];
                    let page = 2;
                    while(page <= pagination.totalPages){
                        const nextPage = await questionPaperQuestionsService.getQuestionPaperQuestions({
                            questionPaperId: existingQuestionPaperId,
                            page
                        });
                        const nextPageArray = Array.isArray(nextPage) ? nextPage : nextPage?.data || [];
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
                const existingQPQArray = Array.isArray(existingQuestionPaperQuestions) ? existingQuestionPaperQuestions : existingQuestionPaperQuestions?.data || [];
                const existingQPQMap = new Map(existingQPQArray.filter((qpq)=>qpq && (qpq.questionId || qpq.question?.id)).map((qpq)=>[
                        qpq.questionId || qpq.question?.id,
                        qpq
                    ]));
                const questionIdsInMap = Array.from(existingQPQMap.keys());
                const questionIdsToProcess = questions.map((q)=>q.id);
                const missingFromMap = questionIdsToProcess.filter((id)=>!questionIdsInMap.includes(id));
                if (missingFromMap.length > 0) {
                    console.warn(`⚠️ Questions not found in map: ${missingFromMap.join(', ')}`);
                }
                // Update or create question paper questions
                const questionUpdates = await Promise.all(questions.map(async (question, index)=>{
                    const existingQPQ = existingQPQMap.get(question.id);
                    if (existingQPQ) {
                        // Update existing question paper question
                        const userAnswer = answers[question.id] || null;
                        const correctOption = question.options.find((o)=>o.correct);
                        const isCorrect = userAnswer === correctOption?.value ? true : userAnswer ? false : null;
                        // Explicitly set markedForReview to true or false (not undefined)
                        const isMarked = markedQuestions.has(question.id);
                        // Get time spent for this question
                        const timeSpent = questionTimeSpent[question.id] || 0;
                        await questionPaperQuestionsService.updateQuestionPaperQuestion(existingQPQ.id, {
                            userAnswer: userAnswer || undefined,
                            isCorrect: isCorrect ?? undefined,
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
                            const doubleCheck = await questionPaperQuestionsService.getQuestionPaperQuestions({
                                questionPaperId,
                                questionId: question.id,
                                limit: 1
                            });
                            const doubleCheckArray = Array.isArray(doubleCheck) ? doubleCheck : doubleCheck?.data || [];
                            const existingQPQFromCheck = doubleCheckArray.find((qpq)=>(qpq.questionId === question.id || qpq.question?.id === question.id) && qpq.questionPaperId === questionPaperId) || doubleCheckArray[0];
                            if (existingQPQFromCheck && existingQPQFromCheck.id) {
                                // It actually exists, update it instead
                                const userAnswer = answers[question.id] || null;
                                const correctOption = question.options.find((o)=>o.correct);
                                const isCorrect = userAnswer === correctOption?.value ? true : userAnswer ? false : null;
                                const isMarked = markedQuestions.has(question.id);
                                const timeSpent = questionTimeSpent[question.id] || 0;
                                await questionPaperQuestionsService.updateQuestionPaperQuestion(existingQPQFromCheck.id, {
                                    userAnswer: userAnswer || undefined,
                                    isCorrect: isCorrect ?? undefined,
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
                            console.warn(`⚠️ Double-check failed for question ${question.id}, proceeding with create:`, checkError);
                        }
                        try {
                            const created = await questionPaperQuestionsService.createQuestionPaperQuestion({
                                questionPaperId,
                                questionId: question.id,
                                order: index
                            });
                            const id = created?.id || created?.data?.id || created?.id;
                            const userAnswer = answers[question.id] || null;
                            const correctOption = question.options.find((o)=>o.correct);
                            const isCorrect = userAnswer === correctOption?.value ? true : userAnswer ? false : null;
                            // Explicitly set markedForReview to true or false (not undefined)
                            const isMarked = markedQuestions.has(question.id);
                            // Get time spent for this question
                            const timeSpent = questionTimeSpent[question.id] || 0;
                            await questionPaperQuestionsService.updateQuestionPaperQuestion(id, {
                                userAnswer: userAnswer || undefined,
                                isCorrect: isCorrect ?? undefined,
                                timeSpent: timeSpent,
                                markedForReview: isMarked
                            });
                            return {
                                id,
                                question,
                                success: true
                            };
                        } catch (error) {
                            // If question already exists, try to fetch it and update it instead
                            if (error.message?.includes("already in the question paper") || error.message?.includes("already exists")) {
                                console.warn(`⚠️ Question ${question.id} already exists in paper, fetching existing record`);
                                try {
                                    // Try to find existing question paper question
                                    const existing = await questionPaperQuestionsService.getQuestionPaperQuestions({
                                        questionPaperId,
                                        questionId: question.id,
                                        limit: 100
                                    });
                                    const existingArray = Array.isArray(existing) ? existing : existing?.data || [];
                                    console.log(`🔍 Fetched ${existingArray.length} existing records for question ${question.id}`);
                                    const existingQPQ = existingArray.find((qpq)=>(qpq.questionId === question.id || qpq.question?.id === question.id) && qpq.questionPaperId === questionPaperId) || existingArray[0];
                                    if (existingQPQ && existingQPQ.id) {
                                        // Update the existing question paper question
                                        const userAnswer = answers[question.id] || null;
                                        const correctOption = question.options.find((o)=>o.correct);
                                        const isCorrect = userAnswer === correctOption?.value ? true : userAnswer ? false : null;
                                        const isMarked = markedQuestions.has(question.id);
                                        const timeSpent = questionTimeSpent[question.id] || 0;
                                        await questionPaperQuestionsService.updateQuestionPaperQuestion(existingQPQ.id, {
                                            userAnswer: userAnswer || undefined,
                                            isCorrect: isCorrect ?? undefined,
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
                                        console.error(`❌ Could not find existing question paper question for ${question.id} in fetched results`);
                                    }
                                } catch (fetchError) {
                                    console.error(`❌ Failed to fetch existing question ${question.id}:`, fetchError?.message || fetchError);
                                }
                            }
                            console.error(`Failed to create question paper question for ${question.id}:`, error);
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
                    name: `Practice Test - ${new Date().toLocaleDateString()}`,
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
                        const created = await questionPaperQuestionsService.createQuestionPaperQuestion({
                            questionPaperId,
                            questionId: question.id,
                            order: index,
                            markedForReview: markedQuestions.has(question.id)
                        });
                        // Extract ID from response - handle different response formats
                        const id = created?.id || created?.data?.id || created?.id;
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
                        // If question already exists, try to fetch it instead
                        if (error.message?.includes("already in the question paper") || error.message?.includes("already exists")) {
                            console.warn(`Question ${question.id} already exists in paper, fetching existing record`);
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
                await Promise.all(createdQuestions.filter((item)=>item.success && item.id).map(async ({ id, question })=>{
                    const userAnswer = answers[question.id] || null;
                    const correctOption = question.options.find((o)=>o.correct);
                    const isCorrect = userAnswer === correctOption?.value ? true : userAnswer ? false : null;
                    // Get time spent for this question
                    const timeSpent = questionTimeSpent[question.id] || 0;
                    await questionPaperQuestionsService.updateQuestionPaperQuestion(id, {
                        userAnswer: userAnswer || undefined,
                        isCorrect: isCorrect ?? undefined,
                        timeSpent: timeSpent,
                        markedForReview: markedQuestions.has(question.id)
                    });
                }));
                // After creating question paper questions, reload them to restore marked status
                console.log("🔄 Reloading question paper questions to restore marked status...");
                try {
                    const reloadedResponse = await questionPaperQuestionsService.getQuestionPaperQuestions({
                        questionPaperId
                    });
                    const reloadedQuestions = Array.isArray(reloadedResponse) ? reloadedResponse : reloadedResponse?.data || [];
                    // Restore marked status from database
                    const reloadedMarked = new Set();
                    reloadedQuestions.forEach((qpq)=>{
                        const isMarked = qpq.markedForReview === true || qpq.markedForReview === "true" || qpq.markedForReview === 1;
                        if (isMarked) {
                            reloadedMarked.add(qpq.questionId);
                        }
                    });
                    console.log(`📌 Restored ${reloadedMarked.size} marked questions after creation:`, Array.from(reloadedMarked));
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
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "h-full flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-background dark:bg-gray-900",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
                    className: "p-8 sm:p-12 text-center w-full max-w-md bg-card/50 dark:bg-gray-800/50 backdrop-blur-sm border-border dark:border-gray-700",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                            className: "text-lg font-semibold text-foreground dark:text-slate-100",
                            children: "Question bank access required"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                            lineNumber: 1657,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                            className: "mt-2 text-sm text-muted-foreground dark:text-slate-400",
                            children: "Your current plan doesn't include the question bank. Upgrade to start practicing."
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                            lineNumber: 1660,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    onClick: ()=>openUpgrade(),
                                    children: "View plans"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                    lineNumber: 1664,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
                                    variant: "outline",
                                    asChild: true,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$link$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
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
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "h-full flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-background dark:bg-gray-900",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
                className: "p-8 sm:p-12 text-center w-full max-w-md bg-card/50 dark:bg-gray-800/50 backdrop-blur-sm border-border dark:border-gray-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                        className: "text-foreground/70 dark:text-gray-300",
                        children: "Loading questions from database..."
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                        lineNumber: 1679,
                        columnNumber: 11
                    }, this),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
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
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "h-full flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-background dark:bg-gray-900",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
                className: "p-8 sm:p-12 text-center w-full max-w-md bg-card/50 dark:bg-gray-800/50 backdrop-blur-sm border-border dark:border-gray-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                        className: "text-foreground/70 dark:text-gray-300 mb-4",
                        children: error ? "Failed to load questions" : "No questions available"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                        lineNumber: 1692,
                        columnNumber: 11
                    }, this),
                    error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "mt-4 p-4 bg-destructive/10 dark:bg-red-900/20 border border-destructive/20 dark:border-red-800/30 rounded-lg",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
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
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "h-full flex items-center justify-center bg-background dark:bg-gray-900",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
                className: "p-8 text-center bg-card dark:bg-gray-800 border-border dark:border-gray-700",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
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
    const isCorrect = selectedAnswer === correctOption?.value;
    const correctAnswerLabel = correctOption?.label;
    const correctAnswerText = correctOption?.text;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "h-full bg-background dark:bg-gray-900 flex flex-col",
        "data-testid": "student-question-view",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex-shrink-0 px-4 sm:px-6 lg:px-8 py-2 border-b border-border/40 dark:border-gray-700/50 bg-card/20 dark:bg-gray-800/50 backdrop-blur-sm",
                "data-testid": "student-question-header",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "max-w-full",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-3 flex-wrap flex-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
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
                                    currentQuestion.questionId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                        className: "text-sm font-mono font-bold text-foreground dark:text-gray-100 bg-card dark:bg-gray-700 px-3 py-1.5 rounded border border-border dark:border-gray-600",
                                        children: currentQuestion.questionId
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                        lineNumber: 1732,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                        onClick: handleToggleMark,
                                        className: `px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors flex items-center gap-1.5 ${markedQuestions.has(currentQuestion.id) ? "text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20 border-yellow-300 dark:border-yellow-700" : "text-foreground/70 dark:text-gray-300 hover:text-foreground dark:hover:text-gray-100 bg-secondary/10 dark:bg-gray-700/30 hover:bg-secondary/20 dark:hover:bg-gray-700/50 border-border/40 dark:border-gray-600"}`,
                                        title: markedQuestions.has(currentQuestion.id) ? "Unmark question" : "Mark question for review",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("svg", {
                                                className: `w-4 h-4 ${markedQuestions.has(currentQuestion.id) ? "fill-current" : ""}`,
                                                fill: "none",
                                                stroke: "currentColor",
                                                viewBox: "0 0 24 24",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-2 flex-shrink-0",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                        onClick: handlePrevious,
                                        disabled: currentQuestionIndex === 0,
                                        className: "px-3 py-2 rounded-lg border border-border/50 dark:border-gray-600 text-foreground/80 dark:text-gray-300 hover:text-primary dark:hover:text-blue-400 hover:border-primary/30 dark:hover:border-blue-500/30 hover:bg-primary/5 dark:hover:bg-blue-500/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 font-semibold text-sm whitespace-nowrap",
                                        children: "← Previous"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                        lineNumber: 1779,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                        onClick: handleNext,
                                        disabled: currentQuestionIndex === questions.length - 1,
                                        className: "px-3 py-2 rounded-lg border border-border/50 dark:border-gray-600 text-foreground/80 dark:text-gray-300 hover:text-primary dark:hover:text-blue-400 hover:border-primary/30 dark:hover:border-blue-500/30 hover:bg-primary/5 dark:hover:bg-blue-500/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200 font-semibold text-sm whitespace-nowrap",
                                        children: "Next →"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                        lineNumber: 1786,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialog"], {
                open: showEndTestDialog,
                onOpenChange: setShowEndTestDialog,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogContent"], {
                    className: "bg-card dark:bg-gray-800 border-border dark:border-gray-700",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogHeader"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogTitle"], {
                                    className: "text-orange-600 dark:text-orange-400",
                                    children: "End Test"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                    lineNumber: 1810,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogDescription"], {
                                    className: "text-foreground dark:text-gray-300",
                                    children: [
                                        "Do you want to end this exam?",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("br", {}, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                            lineNumber: 1815,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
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
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogFooter"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogCancel"], {
                                    disabled: isEndingTest,
                                    className: "dark:bg-gray-700 dark:text-gray-200 dark:border-gray-600 dark:hover:bg-gray-600 dark:hover:text-gray-100",
                                    children: "No"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                    lineNumber: 1822,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$alert$2d$dialog$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["AlertDialogAction"], {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex-1 min-h-0 overflow-hidden",
                "data-testid": "student-question-content",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "h-full min-h-0 grid grid-cols-1 lg:grid-cols-5 gap-2 p-2 lg:p-3",
                    "data-testid": "student-question-grid",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-2 flex flex-col overflow-hidden min-h-0",
                            "data-testid": "student-question-left",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "flex-1 min-h-0 overflow-y-auto pr-2",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "space-y-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "animate-fade-in",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$question$2d$panel$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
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
                                        answered && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "animate-slide-in-up",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: `p-3 rounded-xl border-l-4 backdrop-blur-sm shadow-md transition-all ${isCorrect ? "border-success/70 bg-success/12 dark:bg-success/8" : "border-destructive/70 bg-destructive/12 dark:bg-destructive/8"}`,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: "flex items-start gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                            className: `text-xl flex-shrink-0 ${isCorrect ? "text-success" : "text-destructive"}`,
                                                            children: isCorrect ? "✓" : "✕"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                                            lineNumber: 1865,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                            className: "flex flex-col gap-1",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                                    className: `font-bold text-sm ${isCorrect ? "text-success" : "text-destructive"}`,
                                                                    children: isCorrect ? "Correct!" : "Incorrect"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx",
                                                                    lineNumber: 1869,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                                    className: "text-foreground/70 dark:text-gray-300 text-xs",
                                                                    children: [
                                                                        "Correct Answer:",
                                                                        " ",
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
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
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-3 flex flex-col overflow-hidden min-h-0",
                            children: answered ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "flex-1 min-h-0 pr-2",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$explanation$2d$panel$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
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
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "flex-1 flex items-center justify-center px-4",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$card$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Card"], {
                                    className: "p-8 sm:p-12 text-center w-full bg-gradient-to-br from-primary/8 dark:from-primary/10 to-secondary/8 dark:to-secondary/10 backdrop-blur-sm border border-border/40 dark:border-gray-700/50 animate-fade-in shadow-sm hover:shadow-md transition-shadow",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col items-center gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 dark:from-primary/30 to-secondary/20 dark:to-secondary/30 flex items-center justify-center animate-pulse border border-primary/30 dark:border-primary/40",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("svg", {
                                                    className: "w-7 h-7 text-primary dark:text-blue-400",
                                                    fill: "none",
                                                    stroke: "currentColor",
                                                    viewBox: "0 0 24 24",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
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
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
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
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/theme-toggle.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "ThemeToggle",
    ()=>ThemeToggle
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useTheme$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/hooks/useTheme.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/sun.js [ssr] (ecmascript) <export default as Sun>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/moon.js [ssr] (ecmascript) <export default as Moon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/cn.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
;
;
;
function ThemeToggle({ className }) {
    const { config, setTheme } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useTheme$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["useTheme"])();
    const [mounted, setMounted] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const isDark = config.theme === "dark";
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        setMounted(true);
    }, []);
    if (!mounted) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["Button"], {
        type: "button",
        variant: "ghost",
        size: "icon",
        onClick: ()=>setTheme(isDark ? "light" : "dark"),
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])("mkt-theme-toggle h-9 w-9 border border-[color:var(--mkt-border)]", className),
        "aria-label": isDark ? "Switch to light mode" : "Switch to dark mode",
        children: isDark ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sun$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sun$3e$__["Sun"], {
            className: "h-5 w-5"
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/theme-toggle.tsx",
            lineNumber: 29,
            columnNumber: 17
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$moon$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Moon$3e$__["Moon"], {
            className: "h-5 w-5"
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/question-generator/theme-toggle.tsx",
            lineNumber: 29,
            columnNumber: 47
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/theme-toggle.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorStudent.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>QuestionGeneratorStudent
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/router.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$student$2d$question$2d$view$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/student-question-view.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$theme$2d$toggle$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/theme-toggle.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$student$2d$question$2d$view$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$theme$2d$toggle$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$student$2d$question$2d$view$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$theme$2d$toggle$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
;
function QuestionGeneratorStudent() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const handleBackClick = ()=>{
        const from = router.query.from;
        if (from === "mock-exam") {
            void router.push("/mock-exams");
            return;
        }
        if (from === "create-test") {
            void router.push("/test-creation/study-create");
            return;
        }
        if (from === "question-bank") {
            void router.push("/study/question-bank");
            return;
        }
        void router.push("/dashboard");
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "flex flex-col h-screen overflow-hidden bg-gradient-to-br from-background dark:from-gray-900 via-background dark:via-gray-900 to-background/95 dark:to-gray-900/95",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex-shrink-0 bg-card/40 dark:bg-gray-800/40 backdrop-blur-xl border-b border-border/40 dark:border-gray-700/50 shadow-sm",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                            onClick: handleBackClick,
                            className: "font-semibold text-foreground/75 dark:text-gray-300 hover:text-primary dark:hover:text-blue-400 transition-all duration-200 text-sm sm:text-base flex items-center gap-2 group",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("svg", {
                                    className: "w-4 h-4 group-hover:translate-x-[-2px] transition-transform",
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeWidth: 2,
                                        d: "M15 19l-7-7 7-7"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorStudent.tsx",
                                        lineNumber: 40,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorStudent.tsx",
                                    lineNumber: 34,
                                    columnNumber: 13
                                }, this),
                                "Back to Home"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorStudent.tsx",
                            lineNumber: 30,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "text-xs sm:text-sm text-foreground/50 dark:text-gray-400 font-medium tracking-wide uppercase",
                                    children: "Question Bank"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorStudent.tsx",
                                    lineNumber: 45,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$theme$2d$toggle$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["ThemeToggle"], {}, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorStudent.tsx",
                                    lineNumber: 48,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorStudent.tsx",
                            lineNumber: 44,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorStudent.tsx",
                    lineNumber: 29,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorStudent.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex-1 min-h-0 overflow-hidden",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$student$2d$question$2d$view$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorStudent.tsx",
                    lineNumber: 54,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorStudent.tsx",
                lineNumber: 53,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorStudent.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=frontent-next_src_app_components_question-generator_df90e376._.js.map