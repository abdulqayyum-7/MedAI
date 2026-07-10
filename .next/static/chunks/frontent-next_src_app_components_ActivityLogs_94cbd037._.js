(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogStatsBar.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ActivityLogStatsBar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/activity.js [client] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/clock.js [client] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/trending-up.js [client] (ecmascript) <export default as TrendingUp>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/users.js [client] (ecmascript) <export default as Users>");
;
;
function ActivityLogStatsBar(param) {
    let { stats, loading, onFilterToday, onFilterComponent } = param;
    var _stats_topComponents_, _stats_topComponents, _stats_topComponents1, _stats_topComponents2;
    var _stats_total, _stats_today, _stats_uniqueUsersToday, _stats_topComponents__label;
    const cards = [
        {
            key: "total",
            label: "All-time events",
            value: (_stats_total = stats === null || stats === void 0 ? void 0 : stats.total) !== null && _stats_total !== void 0 ? _stats_total : 0,
            hint: "Complete audit history",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"],
            onClick: undefined
        },
        {
            key: "today",
            label: "Today",
            value: (_stats_today = stats === null || stats === void 0 ? void 0 : stats.today) !== null && _stats_today !== void 0 ? _stats_today : 0,
            hint: "Click to filter today",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"],
            onClick: onFilterToday
        },
        {
            key: "users",
            label: "Active users today",
            value: (_stats_uniqueUsersToday = stats === null || stats === void 0 ? void 0 : stats.uniqueUsersToday) !== null && _stats_uniqueUsersToday !== void 0 ? _stats_uniqueUsersToday : 0,
            hint: "Unique people with activity",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
            onClick: undefined
        },
        {
            key: "top",
            label: "Most active area",
            value: (_stats_topComponents__label = stats === null || stats === void 0 ? void 0 : (_stats_topComponents = stats.topComponents) === null || _stats_topComponents === void 0 ? void 0 : (_stats_topComponents_ = _stats_topComponents[0]) === null || _stats_topComponents_ === void 0 ? void 0 : _stats_topComponents_.label) !== null && _stats_topComponents__label !== void 0 ? _stats_topComponents__label : "—",
            hint: (stats === null || stats === void 0 ? void 0 : (_stats_topComponents1 = stats.topComponents) === null || _stats_topComponents1 === void 0 ? void 0 : _stats_topComponents1[0]) ? "".concat(stats.topComponents[0].count, " events") : "No data yet",
            icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"],
            onClick: (stats === null || stats === void 0 ? void 0 : (_stats_topComponents2 = stats.topComponents) === null || _stats_topComponents2 === void 0 ? void 0 : _stats_topComponents2[0]) ? ()=>onFilterComponent === null || onFilterComponent === void 0 ? void 0 : onFilterComponent(stats.topComponents[0].component) : undefined,
            isText: true
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4",
        children: cards.map((card)=>{
            const Icon = card.icon;
            const clickable = Boolean(card.onClick);
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: card.onClick,
                disabled: !clickable,
                className: "text-left rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all ".concat(clickable ? "hover:border-primary/40 hover:shadow-md cursor-pointer" : "cursor-default"),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start justify-between gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "min-w-0 flex-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm font-medium text-gray-500",
                                    children: card.label
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogStatsBar.tsx",
                                    lineNumber: 77,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 font-semibold text-gray-900 truncate ".concat(card.isText ? "text-lg" : "text-2xl"),
                                    children: loading ? "…" : card.value
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogStatsBar.tsx",
                                    lineNumber: 78,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 text-xs text-gray-400",
                                    children: card.hint
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogStatsBar.tsx",
                                    lineNumber: 85,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogStatsBar.tsx",
                            lineNumber: 76,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-lg bg-primary/10 p-2.5 text-primary shrink-0",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                className: "h-5 w-5"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogStatsBar.tsx",
                                lineNumber: 88,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogStatsBar.tsx",
                            lineNumber: 87,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogStatsBar.tsx",
                    lineNumber: 75,
                    columnNumber: 13
                }, this)
            }, card.key, false, {
                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogStatsBar.tsx",
                lineNumber: 64,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogStatsBar.tsx",
        lineNumber: 59,
        columnNumber: 5
    }, this);
}
_c = ActivityLogStatsBar;
var _c;
__turbopack_context__.k.register(_c, "ActivityLogStatsBar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/ActivityLogs/activity-log.utils.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "buildActivityNarrative",
    ()=>buildActivityNarrative,
    "buildActivitySubtext",
    ()=>buildActivitySubtext,
    "detectActivePreset",
    ()=>detectActivePreset,
    "formatFullDateTime",
    ()=>formatFullDateTime,
    "formatIpAddress",
    ()=>formatIpAddress,
    "formatRelativeTime",
    ()=>formatRelativeTime,
    "getComponentMeta",
    ()=>getComponentMeta,
    "getDateRangeForPreset",
    ()=>getDateRangeForPreset,
    "getInitials",
    ()=>getInitials,
    "parseUserAgent",
    ()=>parseUserAgent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/activity.js [client] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/book-open.js [client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/clipboard-list.js [client] (ecmascript) <export default as ClipboardList>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/credit-card.js [client] (ecmascript) <export default as CreditCard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$question$2d$mark$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileQuestion$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/file-question-mark.js [client] (ecmascript) <export default as FileQuestion>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flag$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Flag$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/flag.js [client] (ecmascript) <export default as Flag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/graduation-cap.js [client] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$key$2d$round$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__KeyRound$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/key-round.js [client] (ecmascript) <export default as KeyRound>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/layers.js [client] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/shield.js [client] (ecmascript) <export default as Shield>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$cog$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserCog$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/user-cog.js [client] (ecmascript) <export default as UserCog>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/users.js [client] (ecmascript) <export default as Users>");
;
const COMPONENT_META = {
    auth: {
        label: "Authentication",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$key$2d$round$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__KeyRound$3e$__["KeyRound"],
        badgeClass: "bg-sky-100 text-sky-800 border-sky-200",
        dotClass: "bg-sky-500"
    },
    assessment: {
        label: "Assessment",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clipboard$2d$list$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ClipboardList$3e$__["ClipboardList"],
        badgeClass: "bg-violet-100 text-violet-800 border-violet-200",
        dotClass: "bg-violet-500"
    },
    qbank: {
        label: "Question Bank",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"],
        badgeClass: "bg-primary/10 text-primary border-primary/20",
        dotClass: "bg-primary"
    },
    subscription: {
        label: "Subscription",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__["CreditCard"],
        badgeClass: "bg-amber-100 text-amber-900 border-amber-200",
        dotClass: "bg-amber-500"
    },
    payment: {
        label: "Payment",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__["CreditCard"],
        badgeClass: "bg-emerald-100 text-emerald-900 border-emerald-200",
        dotClass: "bg-emerald-500"
    },
    user: {
        label: "User Management",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
        badgeClass: "bg-indigo-100 text-indigo-900 border-indigo-200",
        dotClass: "bg-indigo-500"
    },
    role: {
        label: "Roles",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"],
        badgeClass: "bg-purple-100 text-purple-900 border-purple-200",
        dotClass: "bg-purple-500"
    },
    content: {
        label: "Content",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"],
        badgeClass: "bg-teal-100 text-teal-900 border-teal-200",
        dotClass: "bg-teal-500"
    },
    medprep: {
        label: "MedPrep AI",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"],
        badgeClass: "bg-rose-100 text-rose-900 border-rose-200",
        dotClass: "bg-rose-500"
    },
    mock_exam: {
        label: "Mock Exam",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$question$2d$mark$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileQuestion$3e$__["FileQuestion"],
        badgeClass: "bg-orange-100 text-orange-900 border-orange-200",
        dotClass: "bg-orange-500"
    },
    question_report: {
        label: "Question Report",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flag$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Flag$3e$__["Flag"],
        badgeClass: "bg-yellow-100 text-yellow-900 border-yellow-200",
        dotClass: "bg-yellow-500"
    },
    admin: {
        label: "Administration",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$cog$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserCog$3e$__["UserCog"],
        badgeClass: "bg-gray-100 text-gray-800 border-gray-200",
        dotClass: "bg-gray-500"
    }
};
function getComponentMeta(component) {
    var _COMPONENT_META_component;
    return (_COMPONENT_META_component = COMPONENT_META[component]) !== null && _COMPONENT_META_component !== void 0 ? _COMPONENT_META_component : {
        label: component,
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"],
        badgeClass: "bg-gray-100 text-gray-700 border-gray-200",
        dotClass: "bg-gray-400"
    };
}
function getInitials(name) {
    if (!(name === null || name === void 0 ? void 0 : name.trim())) return "?";
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    var _parts__, _parts__1;
    return "".concat((_parts__ = parts[0][0]) !== null && _parts__ !== void 0 ? _parts__ : "").concat((_parts__1 = parts[parts.length - 1][0]) !== null && _parts__1 !== void 0 ? _parts__1 : "").toUpperCase();
}
function formatRelativeTime(iso) {
    const date = new Date(iso);
    const now = Date.now();
    const diffMs = now - date.getTime();
    const diffSec = Math.floor(diffMs / 1000);
    if (diffSec < 45) return "Just now";
    if (diffSec < 3600) {
        const mins = Math.floor(diffSec / 60);
        return "".concat(mins, " min").concat(mins === 1 ? "" : "s", " ago");
    }
    if (diffSec < 86400) {
        const hours = Math.floor(diffSec / 3600);
        return "".concat(hours, " hour").concat(hours === 1 ? "" : "s", " ago");
    }
    if (diffSec < 604800) {
        const days = Math.floor(diffSec / 86400);
        return "".concat(days, " day").concat(days === 1 ? "" : "s", " ago");
    }
    return new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: date.getFullYear() !== new Date().getFullYear() ? "numeric" : undefined,
        hour: "numeric",
        minute: "2-digit"
    }).format(date);
}
function formatFullDateTime(iso) {
    return new Intl.DateTimeFormat("en-US", {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    }).format(new Date(iso));
}
function formatIpAddress(ip, raw, forwarded) {
    const primary = (ip === null || ip === void 0 ? void 0 : ip.trim()) || (raw === null || raw === void 0 ? void 0 : raw.trim());
    if (!primary && !(forwarded === null || forwarded === void 0 ? void 0 : forwarded.trim())) return null;
    const normalize = (value)=>{
        const v = value.replace(/^::ffff:/i, "");
        if (v === "::1" || v === "0:0:0:0:0:0:0:1") {
            return "127.0.0.1 (localhost · IPv6 ::1)";
        }
        return v;
    };
    const parts = [];
    if (primary) parts.push(normalize(primary));
    if ((raw === null || raw === void 0 ? void 0 : raw.trim()) && raw.trim() !== primary) {
        parts.push("Raw: ".concat(normalize(raw.trim())));
    }
    if (forwarded === null || forwarded === void 0 ? void 0 : forwarded.trim()) {
        parts.push("Forwarded: ".concat(forwarded.trim()));
    }
    return parts.join(" · ") || null;
}
function parseUserAgent(ua) {
    if (!ua) {
        return {
            browser: "Unknown",
            device: "Unknown device",
            summary: "Unknown device"
        };
    }
    let browser = "Browser";
    if (ua.includes("Edg/")) browser = "Microsoft Edge";
    else if (ua.includes("Chrome/") && !ua.includes("Edg/")) browser = "Chrome";
    else if (ua.includes("Firefox/")) browser = "Firefox";
    else if (ua.includes("Safari/") && !ua.includes("Chrome/")) browser = "Safari";
    else if (ua.includes("curl/")) browser = "API / curl";
    let device = "Desktop";
    if (/Mobile|Android|iPhone|iPad/i.test(ua)) {
        device = ua.includes("iPad") ? "Tablet" : "Mobile";
    } else if (/Macintosh|Mac OS X/i.test(ua)) {
        device = "macOS";
    } else if (/Windows/i.test(ua)) {
        device = "Windows";
    } else if (/Linux/i.test(ua)) {
        device = "Linux";
    }
    return {
        browser,
        device,
        summary: "".concat(browser, " on ").concat(device)
    };
}
function contextPhrase(log) {
    var _log_contextLabel;
    const ctx = (_log_contextLabel = log.contextLabel) !== null && _log_contextLabel !== void 0 ? _log_contextLabel : log.contextId;
    if (!ctx) return null;
    return '"'.concat(ctx, '"');
}
function buildActivityNarrative(log) {
    var _log_userFullName;
    const actor = (_log_userFullName = log.userFullName) !== null && _log_userFullName !== void 0 ? _log_userFullName : "Someone";
    const affected = log.affectedUserFullName;
    const ctx = contextPhrase(log);
    switch(log.eventName){
        case "user_logged_in":
            return "".concat(actor, " signed in");
        case "user_logged_out":
            return "".concat(actor, " signed out");
        case "user_registered":
            return "".concat(actor, " created an account");
        case "profile_updated":
            return "".concat(actor, " updated their profile");
        case "quiz_created":
            return ctx ? "".concat(actor, " created a test ").concat(ctx) : "".concat(actor, " created a new test");
        case "quiz_started":
            return ctx ? "".concat(actor, " started a test ").concat(ctx) : "".concat(actor, " started a test");
        case "quiz_submitted":
            return ctx ? "".concat(actor, " submitted a test ").concat(ctx) : "".concat(actor, " submitted a test");
        case "quiz_viewed":
            return ctx ? "".concat(actor, " viewed results for ").concat(ctx) : "".concat(actor, " viewed test results");
        case "question_created":
            return ctx ? "".concat(actor, " added a question ").concat(ctx) : "".concat(actor, " added a new question");
        case "question_updated":
            return ctx ? "".concat(actor, " updated a question ").concat(ctx) : "".concat(actor, " updated a question");
        case "question_deleted":
            return ctx ? "".concat(actor, " removed a question ").concat(ctx) : "".concat(actor, " removed a question");
        case "question_imported":
            return "".concat(actor, " imported questions from DOCX");
        case "subscription_created":
            return affected && affected !== actor ? "".concat(actor, " assigned a subscription to ").concat(affected) : ctx ? "".concat(actor, " subscribed to ").concat(ctx) : "".concat(actor, " started a subscription");
        case "subscription_updated":
            return ctx ? "".concat(actor, " updated subscription ").concat(ctx) : "".concat(actor, " updated a subscription");
        case "subscription_cancelled":
            return ctx ? "".concat(actor, " cancelled subscription ").concat(ctx) : "".concat(actor, " cancelled a subscription");
        case "payment_processed":
            return "".concat(actor, " completed a payment");
        case "payment_failed":
            return "".concat(actor, "'s payment failed");
        case "user_created":
            return affected ? "".concat(actor, " created user ").concat(affected) : "".concat(actor, " created a user");
        case "user_updated":
            return affected ? "".concat(actor, " updated user ").concat(affected) : "".concat(actor, " updated a user account");
        case "user_deactivated":
            return affected ? "".concat(actor, " deactivated ").concat(affected) : "".concat(actor, " deactivated a user");
        case "topic_created":
            return ctx ? "".concat(actor, " created topic ").concat(ctx) : "".concat(actor, " created a topic");
        case "subtopic_created":
            return ctx ? "".concat(actor, " created subtopic ").concat(ctx) : "".concat(actor, " created a subtopic");
        case "question_report_created":
            return ctx ? "".concat(actor, " reported a question (").concat(ctx, ")") : "".concat(actor, " submitted a question report");
        case "mock_exam_completed":
            return ctx ? "".concat(actor, " completed mock exam ").concat(ctx) : "".concat(actor, " completed a mock exam");
        default:
            return log.eventLabel || "".concat(actor, " performed an action");
    }
}
function buildActivitySubtext(log) {
    if (log.affectedUserFullName && log.affectedUserId && log.affectedUserId !== log.userId) {
        return "Affected user: ".concat(log.affectedUserFullName);
    }
    const meta = log.metadata;
    if ((meta === null || meta === void 0 ? void 0 : meta.score) != null && (meta === null || meta === void 0 ? void 0 : meta.totalQuestions) != null) {
        var _meta_correctAnswers;
        return "Score: ".concat(meta.score, "% · ").concat((_meta_correctAnswers = meta.correctAnswers) !== null && _meta_correctAnswers !== void 0 ? _meta_correctAnswers : "—", "/").concat(meta.totalQuestions, " correct");
    }
    if ((meta === null || meta === void 0 ? void 0 : meta.succeeded) != null && (meta === null || meta === void 0 ? void 0 : meta.total) != null) {
        return "".concat(meta.succeeded, " of ").concat(meta.total, " files imported successfully");
    }
    return null;
}
function getDateRangeForPreset(preset) {
    const today = new Date();
    const toIsoDate = (d)=>d.toISOString().slice(0, 10);
    switch(preset){
        case "today":
            return {
                dateFrom: toIsoDate(today),
                dateTo: toIsoDate(today)
            };
        case "week":
            {
                const weekAgo = new Date(today);
                weekAgo.setDate(weekAgo.getDate() - 7);
                return {
                    dateFrom: toIsoDate(weekAgo),
                    dateTo: toIsoDate(today)
                };
            }
        case "auth":
            return {
                component: "auth"
            };
        case "assessment":
            return {
                component: "assessment"
            };
        case "qbank":
            return {
                component: "qbank"
            };
        default:
            return {};
    }
}
function detectActivePreset(filters) {
    const today = new Date().toISOString().slice(0, 10);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weekStart = weekAgo.toISOString().slice(0, 10);
    if (filters.component === "auth") return "auth";
    if (filters.component === "assessment") return "assessment";
    if (filters.component === "qbank") return "qbank";
    if (filters.dateFrom === today && filters.dateTo === today) return "today";
    if (filters.dateFrom === weekStart && filters.dateTo === today) return "week";
    return "all";
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogQuickFilters.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ActivityLogQuickFilters
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/ActivityLogs/activity-log.utils.ts [client] (ecmascript)");
;
;
const PRESETS = [
    {
        id: "all",
        label: "All activity"
    },
    {
        id: "today",
        label: "Today"
    },
    {
        id: "week",
        label: "Last 7 days"
    },
    {
        id: "auth",
        label: "Sign-ins"
    },
    {
        id: "assessment",
        label: "Tests & quizzes"
    },
    {
        id: "qbank",
        label: "Question bank"
    }
];
function ActivityLogQuickFilters(param) {
    let { filters, onApply } = param;
    const active = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["detectActivePreset"])(filters);
    const applyPreset = (preset)=>{
        if (preset === "all") {
            onApply({
                component: undefined,
                eventName: undefined,
                dateFrom: undefined,
                dateTo: undefined,
                page: 1
            });
            return;
        }
        const range = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getDateRangeForPreset"])(preset);
        onApply({
            component: range.component,
            eventName: undefined,
            dateFrom: range.dateFrom,
            dateTo: range.dateTo,
            page: 1
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-wrap gap-2",
        children: PRESETS.map((preset)=>{
            const isActive = active === preset.id;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>applyPreset(preset.id),
                className: "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ".concat(isActive ? "bg-primary text-primary-foreground shadow-sm" : "bg-gray-100 text-gray-700 hover:bg-gray-200"),
                children: preset.label
            }, preset.id, false, {
                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogQuickFilters.tsx",
                lineNumber: 56,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogQuickFilters.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
_c = ActivityLogQuickFilters;
var _c;
__turbopack_context__.k.register(_c, "ActivityLogQuickFilters");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeedItem.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ActivityLogFeedItem
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/chevron-right.js [client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/globe.js [client] (ecmascript) <export default as Globe>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/monitor.js [client] (ecmascript) <export default as Monitor>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/ActivityLogs/activity-log.utils.ts [client] (ecmascript)");
;
;
;
function ActivityLogFeedItem(param) {
    let { log, onClick } = param;
    const meta = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getComponentMeta"])(log.component);
    const Icon = meta.icon;
    const narrative = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["buildActivityNarrative"])(log);
    const subtext = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["buildActivitySubtext"])(log);
    const origin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["parseUserAgent"])(log.userAgent);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: ()=>onClick(log),
        className: "group w-full text-left rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-all hover:border-primary/30 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex gap-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative shrink-0",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary",
                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getInitials"])(log.userFullName)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeedItem.tsx",
                            lineNumber: 37,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white ".concat(meta.dotClass),
                            title: meta.label
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeedItem.tsx",
                            lineNumber: 40,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeedItem.tsx",
                    lineNumber: 36,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "min-w-0 flex-1",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap items-start justify-between gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm font-medium text-gray-900 leading-snug pr-2",
                                    children: narrative
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeedItem.tsx",
                                    lineNumber: 48,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("time", {
                                    className: "shrink-0 text-xs text-gray-500",
                                    title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatFullDateTime"])(log.time),
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatRelativeTime"])(log.time)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeedItem.tsx",
                                    lineNumber: 51,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeedItem.tsx",
                            lineNumber: 47,
                            columnNumber: 11
                        }, this),
                        subtext && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "mt-1 text-sm text-gray-600",
                            children: subtext
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeedItem.tsx",
                            lineNumber: 60,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mt-3 flex flex-wrap items-center gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium ".concat(meta.badgeClass),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                            className: "h-3 w-3"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeedItem.tsx",
                                            lineNumber: 67,
                                            columnNumber: 15
                                        }, this),
                                        meta.label
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeedItem.tsx",
                                    lineNumber: 64,
                                    columnNumber: 13
                                }, this),
                                log.ipAddress && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "inline-flex items-center gap-1 text-xs text-gray-500",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__["Globe"], {
                                            className: "h-3 w-3"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeedItem.tsx",
                                            lineNumber: 73,
                                            columnNumber: 17
                                        }, this),
                                        log.ipAddress
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeedItem.tsx",
                                    lineNumber: 72,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "inline-flex items-center gap-1 text-xs text-gray-500",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__["Monitor"], {
                                            className: "h-3 w-3"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeedItem.tsx",
                                            lineNumber: 79,
                                            columnNumber: 15
                                        }, this),
                                        origin.summary
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeedItem.tsx",
                                    lineNumber: 78,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeedItem.tsx",
                            lineNumber: 63,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeedItem.tsx",
                    lineNumber: 46,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                    className: "h-5 w-5 shrink-0 self-center text-gray-300 transition-colors group-hover:text-primary"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeedItem.tsx",
                    lineNumber: 85,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeedItem.tsx",
            lineNumber: 35,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeedItem.tsx",
        lineNumber: 30,
        columnNumber: 5
    }, this);
}
_c = ActivityLogFeedItem;
var _c;
__turbopack_context__.k.register(_c, "ActivityLogFeedItem");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeed.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ActivityLogFeed
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$ActivityLogFeedItem$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeedItem.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/activity.js [client] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/loader-circle.js [client] (ecmascript) <export default as Loader2>");
;
;
;
function ActivityLogFeed(param) {
    let { logs, loading, onSelect } = param;
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 bg-white py-16 text-gray-500",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                    className: "h-8 w-8 animate-spin text-primary mb-3"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeed.tsx",
                    lineNumber: 20,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-sm",
                    children: "Loading activity…"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeed.tsx",
                    lineNumber: 21,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeed.tsx",
            lineNumber: 19,
            columnNumber: 7
        }, this);
    }
    if (logs.length === 0) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 bg-white py-16 px-6 text-center",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"], {
                    className: "h-12 w-12 text-gray-300 mb-4"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeed.tsx",
                    lineNumber: 29,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                    className: "text-lg font-semibold text-gray-900",
                    children: "No activity yet"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeed.tsx",
                    lineNumber: 30,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "mt-2 max-w-md text-sm text-gray-500",
                    children: "When users sign in, take tests, or admins make changes, those events will show up here. Try clearing filters or choosing a wider date range."
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeed.tsx",
                    lineNumber: 31,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeed.tsx",
            lineNumber: 28,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-3",
        children: logs.map((log)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$ActivityLogFeedItem$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                log: log,
                onClick: onSelect
            }, log.id, false, {
                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeed.tsx",
                lineNumber: 42,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFeed.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
_c = ActivityLogFeed;
var _c;
__turbopack_context__.k.register(_c, "ActivityLogFeed");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ActivityLogTableView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/ActivityLogs/activity-log.utils.ts [client] (ecmascript)");
;
;
function ActivityLogTableView(param) {
    let { logs, onSelect } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "overflow-x-auto",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                className: "min-w-full divide-y divide-gray-200",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                        className: "bg-gray-50",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                    className: "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500",
                                    children: "When"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx",
                                    lineNumber: 26,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                    className: "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500",
                                    children: "What happened"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx",
                                    lineNumber: 29,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                    className: "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500",
                                    children: "Area"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx",
                                    lineNumber: 32,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                    className: "px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500",
                                    children: "Origin"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx",
                                    lineNumber: 35,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx",
                            lineNumber: 25,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx",
                        lineNumber: 24,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                        className: "divide-y divide-gray-100",
                        children: logs.map((log)=>{
                            const meta = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getComponentMeta"])(log.component);
                            const Icon = meta.icon;
                            const origin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["parseUserAgent"])(log.userAgent);
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                onClick: ()=>onSelect(log),
                                className: "cursor-pointer transition-colors hover:bg-primary/5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        className: "px-4 py-3 whitespace-nowrap text-sm text-gray-600",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            title: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatFullDateTime"])(log.time),
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatRelativeTime"])(log.time)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx",
                                            lineNumber: 52,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx",
                                        lineNumber: 51,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        className: "px-4 py-3 text-sm text-gray-900 max-w-md",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "font-medium",
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["buildActivityNarrative"])(log)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx",
                                                lineNumber: 57,
                                                columnNumber: 21
                                            }, this),
                                            log.userEmail && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-xs text-gray-500 mt-0.5",
                                                children: log.userEmail
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx",
                                                lineNumber: 59,
                                                columnNumber: 23
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx",
                                        lineNumber: 56,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        className: "px-4 py-3 whitespace-nowrap",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium ".concat(meta.badgeClass),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                                                    className: "h-3 w-3"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx",
                                                    lineNumber: 66,
                                                    columnNumber: 23
                                                }, this),
                                                meta.label
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx",
                                            lineNumber: 63,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx",
                                        lineNumber: 62,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        className: "px-4 py-3 text-xs text-gray-500 max-w-[200px]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: origin.summary
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx",
                                                lineNumber: 71,
                                                columnNumber: 21
                                            }, this),
                                            log.ipAddress && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "truncate",
                                                children: log.ipAddress
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx",
                                                lineNumber: 72,
                                                columnNumber: 39
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx",
                                        lineNumber: 70,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, log.id, true, {
                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx",
                                lineNumber: 46,
                                columnNumber: 17
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx",
                        lineNumber: 40,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx",
                lineNumber: 23,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx",
            lineNumber: 22,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogTableView.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
_c = ActivityLogTableView;
var _c;
__turbopack_context__.k.register(_c, "ActivityLogTableView");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ActivityLogFullDetailModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-check.js [client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/loader-circle.js [client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-x.js [client] (ecmascript) <export default as XCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bookmark$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bookmark$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/bookmark.js [client] (ecmascript) <export default as Bookmark>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-alert.js [client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Modal$2f$Modal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/Modal/Modal.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$admin$2f$activity$2d$logs$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/admin/activity-logs.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/api-http-error.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
function FieldGrid(param) {
    let { fields } = param;
    if (!(fields === null || fields === void 0 ? void 0 : fields.length)) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
        className: "grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3",
        children: fields.map((field)=>{
            if (field.value == null || field.value === "") return null;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                        className: "text-xs font-medium uppercase tracking-wide text-gray-500",
                        children: field.label
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                        lineNumber: 30,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                        className: "mt-1 text-sm text-gray-900 break-words whitespace-pre-wrap",
                        children: String(field.value)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                        lineNumber: 33,
                        columnNumber: 13
                    }, this)
                ]
            }, field.label, true, {
                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                lineNumber: 29,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
_c = FieldGrid;
function formatTimeSpent(seconds) {
    if (seconds == null || seconds <= 0) return "—";
    if (seconds < 60) return "".concat(seconds, "s");
    const minutes = Math.floor(seconds / 60);
    const remainder = seconds % 60;
    return remainder ? "".concat(minutes, "m ").concat(remainder, "s") : "".concat(minutes, "m");
}
function resolveUserAnswerDisplay(q) {
    var _q_options;
    if (q.userAnswerDisplay) return q.userAnswerDisplay;
    if (!q.userAnswer) return null;
    const selected = (_q_options = q.options) === null || _q_options === void 0 ? void 0 : _q_options.find((o)=>{
        var _q_userAnswer;
        return o.label.toUpperCase() === ((_q_userAnswer = q.userAnswer) === null || _q_userAnswer === void 0 ? void 0 : _q_userAnswer.trim().toUpperCase());
    });
    if (selected) return "".concat(selected.label, ". ").concat(selected.text);
    return q.userAnswer;
}
function resolveCorrectAnswerDisplay(q) {
    var _q_options;
    if (q.correctAnswerDisplay) return q.correctAnswerDisplay;
    const correct = (_q_options = q.options) === null || _q_options === void 0 ? void 0 : _q_options.find((o)=>o.isCorrect);
    if (correct) return "".concat(correct.label, ". ").concat(correct.text);
    return q.correctAnswer;
}
function isOptionSelected(q, option) {
    if (q.userAnswerLabel) return q.userAnswerLabel === option.label;
    if (!q.userAnswer) return false;
    const trimmed = q.userAnswer.trim();
    return trimmed.toUpperCase() === option.label.toUpperCase() || trimmed === option.text;
}
function TestHistoryQuestions(param) {
    let { questions } = param;
    if (!questions.length) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "text-sm text-gray-500 py-4",
            children: "No questions recorded for this test."
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
            lineNumber: 88,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4",
        children: questions.map((q)=>{
            var _q_stem, _ref;
            const stem = (_ref = (_q_stem = q.stem) !== null && _q_stem !== void 0 ? _q_stem : q.stemPreview) !== null && _ref !== void 0 ? _ref : "";
            const userDisplay = resolveUserAnswerDisplay(q);
            const correctDisplay = resolveCorrectAnswerDisplay(q);
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                className: "rounded-lg border border-gray-200 bg-white overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        className: "flex flex-wrap items-start justify-between gap-3 border-b border-gray-100 bg-gray-50 px-4 py-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "min-w-0 flex-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-gray-200 px-2 text-xs font-semibold text-gray-700",
                                                children: q.order
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                                lineNumber: 107,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: "text-sm font-semibold text-gray-900 leading-snug",
                                                children: q.title || q.questionId
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                                lineNumber: 110,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                        lineNumber: 106,
                                        columnNumber: 17
                                    }, this),
                                    (q.system || q.topic) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-gray-500 mt-1 ml-8",
                                        children: [
                                            q.system,
                                            q.topic
                                        ].filter(Boolean).join(" · ")
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                        lineNumber: 115,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                lineNumber: 105,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-wrap items-center gap-2 shrink-0",
                                children: [
                                    q.isCorrect === true && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
                                                className: "h-3.5 w-3.5"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                                lineNumber: 123,
                                                columnNumber: 21
                                            }, this),
                                            " Correct"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                        lineNumber: 122,
                                        columnNumber: 19
                                    }, this),
                                    q.isCorrect === false && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                                                className: "h-3.5 w-3.5"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                                lineNumber: 128,
                                                columnNumber: 21
                                            }, this),
                                            " Incorrect"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                        lineNumber: 127,
                                        columnNumber: 19
                                    }, this),
                                    q.isCorrect == null && q.userAnswer && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-600",
                                        children: "Pending"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                        lineNumber: 132,
                                        columnNumber: 19
                                    }, this),
                                    q.markedForReview && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bookmark$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bookmark$3e$__["Bookmark"], {
                                                className: "h-3.5 w-3.5 fill-current"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                                lineNumber: 138,
                                                columnNumber: 21
                                            }, this),
                                            " Marked"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                        lineNumber: 137,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs text-gray-500",
                                        children: formatTimeSpent(q.timeSpentSeconds)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                        lineNumber: 141,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                lineNumber: 120,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                        lineNumber: 104,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "px-4 py-3 space-y-4",
                        children: [
                            stem && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-gray-800 leading-relaxed whitespace-pre-wrap",
                                children: stem
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                lineNumber: 149,
                                columnNumber: 17
                            }, this),
                            q.options && q.options.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "space-y-2",
                                children: q.options.map((option)=>{
                                    const selected = isOptionSelected(q, option);
                                    const isCorrectOption = option.isCorrect;
                                    const isWrongSelection = selected && !isCorrectOption;
                                    let optionClass = "rounded-lg border px-3 py-2.5 text-sm flex gap-2";
                                    if (isCorrectOption) {
                                        optionClass += " border-green-300 bg-green-50";
                                    } else if (isWrongSelection) {
                                        optionClass += " border-red-300 bg-red-50";
                                    } else if (selected) {
                                        optionClass += " border-blue-300 bg-blue-50";
                                    } else {
                                        optionClass += " border-gray-200 bg-gray-50/50";
                                    }
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: optionClass,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-semibold text-gray-700 shrink-0",
                                                children: [
                                                    option.label,
                                                    "."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                                lineNumber: 175,
                                                columnNumber: 25
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-gray-800 flex-1",
                                                children: option.text
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                                lineNumber: 178,
                                                columnNumber: 25
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "flex shrink-0 items-center gap-1.5",
                                                children: [
                                                    selected && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs font-medium text-blue-700",
                                                        children: "Student"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                                        lineNumber: 181,
                                                        columnNumber: 29
                                                    }, this),
                                                    isCorrectOption && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs font-medium text-green-700",
                                                        children: "Correct"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                                        lineNumber: 186,
                                                        columnNumber: 29
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                                lineNumber: 179,
                                                columnNumber: 25
                                            }, this)
                                        ]
                                    }, option.label, true, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                        lineNumber: 174,
                                        columnNumber: 23
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                lineNumber: 155,
                                columnNumber: 17
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                className: "grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                className: "text-xs font-medium uppercase tracking-wide text-gray-500",
                                                children: "Student answer"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                                lineNumber: 198,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                className: "mt-1 text-gray-900",
                                                children: userDisplay !== null && userDisplay !== void 0 ? userDisplay : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-gray-400 italic",
                                                    children: "Not answered"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                                    lineNumber: 203,
                                                    columnNumber: 25
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                                lineNumber: 201,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                        lineNumber: 197,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                className: "text-xs font-medium uppercase tracking-wide text-gray-500",
                                                children: "Correct answer"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                                lineNumber: 208,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                className: "mt-1 text-gray-900",
                                                children: correctDisplay !== null && correctDisplay !== void 0 ? correctDisplay : "—"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                                lineNumber: 211,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                        lineNumber: 207,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                lineNumber: 196,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                        lineNumber: 147,
                        columnNumber: 13
                    }, this)
                ]
            }, "".concat(q.questionId, "-").concat(q.order), true, {
                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                lineNumber: 100,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
        lineNumber: 93,
        columnNumber: 5
    }, this);
}
_c1 = TestHistoryQuestions;
function SectionBlock(param) {
    let { section } = param;
    var _section_testHistory_questionPaper_name, _section_testHistory_questionPaper_type, _email, _ref;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "rounded-xl border border-gray-200 bg-white overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-b border-gray-100 bg-gray-50 px-4 py-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                    className: "text-sm font-semibold text-gray-900",
                    children: section.title
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                    lineNumber: 227,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                lineNumber: 226,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-4 space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FieldGrid, {
                        fields: section.fields
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                        lineNumber: 230,
                        columnNumber: 9
                    }, this),
                    section.testHistory && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(FieldGrid, {
                                fields: [
                                    {
                                        label: "Test name",
                                        value: String((_section_testHistory_questionPaper_name = section.testHistory.questionPaper.name) !== null && _section_testHistory_questionPaper_name !== void 0 ? _section_testHistory_questionPaper_name : "—")
                                    },
                                    {
                                        label: "Test type",
                                        value: String((_section_testHistory_questionPaper_type = section.testHistory.questionPaper.type) !== null && _section_testHistory_questionPaper_type !== void 0 ? _section_testHistory_questionPaper_type : "—")
                                    },
                                    {
                                        label: "Time limit",
                                        value: section.testHistory.questionPaper.timeLimitMinutes ? "".concat(section.testHistory.questionPaper.timeLimitMinutes, " min") : null
                                    },
                                    {
                                        label: "Student",
                                        value: section.testHistory.student ? String((_ref = (_email = section.testHistory.student.email) !== null && _email !== void 0 ? _email : section.testHistory.student.name) !== null && _ref !== void 0 ? _ref : "") : null
                                    },
                                    {
                                        label: "Answered",
                                        value: section.testHistory.summary.answered
                                    },
                                    {
                                        label: "Correct",
                                        value: section.testHistory.summary.correct
                                    },
                                    {
                                        label: "Marked for review",
                                        value: section.testHistory.summary.marked
                                    }
                                ]
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                lineNumber: 234,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TestHistoryQuestions, {
                                questions: section.testHistory.questions
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                lineNumber: 274,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                        lineNumber: 233,
                        columnNumber: 11
                    }, this),
                    section.items && section.items.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: "space-y-2",
                        children: section.items.map((item, idx)=>{
                            var _item_text;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                className: "rounded-lg border border-gray-100 bg-gray-50 px-3 py-2 text-sm",
                                children: [
                                    item.label != null && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-semibold mr-2",
                                        children: [
                                            String(item.label),
                                            "."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                        lineNumber: 286,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: String((_item_text = item.text) !== null && _item_text !== void 0 ? _item_text : JSON.stringify(item))
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                        lineNumber: 288,
                                        columnNumber: 17
                                    }, this),
                                    item.isCorrect === true && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "ml-2 text-green-700 text-xs",
                                        children: "(correct)"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                        lineNumber: 290,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, idx, true, {
                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                lineNumber: 281,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                        lineNumber: 279,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                lineNumber: 229,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
        lineNumber: 225,
        columnNumber: 5
    }, this);
}
_c2 = SectionBlock;
function ActivityLogFullDetailModal(param) {
    let { log, isOpen, onClose } = param;
    _s();
    const [details, setDetails] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const service = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ActivityLogFullDetailModal.useMemo[service]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$admin$2f$activity$2d$logs$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ActivityLogsService"]()
    }["ActivityLogFullDetailModal.useMemo[service]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ActivityLogFullDetailModal.useEffect": ()=>{
            if (!isOpen || !(log === null || log === void 0 ? void 0 : log.id)) {
                setDetails(null);
                setError(null);
                return;
            }
            let cancelled = false;
            setLoading(true);
            setError(null);
            service.getLogDetails(log.id).then({
                "ActivityLogFullDetailModal.useEffect": (data)=>{
                    if (!cancelled) setDetails(data);
                }
            }["ActivityLogFullDetailModal.useEffect"]).catch({
                "ActivityLogFullDetailModal.useEffect": (err)=>{
                    if (!cancelled) {
                        setError((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getApiErrorMessage"])(err, "Failed to load full log details"));
                    }
                }
            }["ActivityLogFullDetailModal.useEffect"]).finally({
                "ActivityLogFullDetailModal.useEffect": ()=>{
                    if (!cancelled) setLoading(false);
                }
            }["ActivityLogFullDetailModal.useEffect"]);
            return ({
                "ActivityLogFullDetailModal.useEffect": ()=>{
                    cancelled = true;
                }
            })["ActivityLogFullDetailModal.useEffect"];
        }
    }["ActivityLogFullDetailModal.useEffect"], [
        isOpen,
        log === null || log === void 0 ? void 0 : log.id,
        service
    ]);
    if (!log) return null;
    var _details_title;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Modal$2f$Modal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
        isOpen: isOpen,
        onClose: onClose,
        title: (_details_title = details === null || details === void 0 ? void 0 : details.title) !== null && _details_title !== void 0 ? _details_title : "Complete log record",
        size: "full",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-h-[75vh] overflow-y-auto space-y-4 pr-1",
            children: [
                loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col items-center justify-center py-16 text-gray-500",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                            className: "h-8 w-8 animate-spin mb-3 text-primary"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                            lineNumber: 354,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm",
                            children: "Loading complete log details…"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                            lineNumber: 355,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                    lineNumber: 353,
                    columnNumber: 11
                }, this),
                error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-red-800",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
                            className: "h-5 w-5 shrink-0 mt-0.5"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                            lineNumber: 361,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-medium",
                                    children: "Could not load details"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                    lineNumber: 363,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm mt-1",
                                    children: error
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                                    lineNumber: 364,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                            lineNumber: 362,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                    lineNumber: 360,
                    columnNumber: 11
                }, this),
                !loading && !error && (details === null || details === void 0 ? void 0 : details.sections.map((section)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SectionBlock, {
                        section: section
                    }, section.id, false, {
                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                        lineNumber: 370,
                        columnNumber: 11
                    }, this))),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex justify-end pt-2",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                        type: "button",
                        variant: "outline",
                        onClick: onClose,
                        children: "Close"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                        lineNumber: 374,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
                    lineNumber: 373,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
            lineNumber: 351,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx",
        lineNumber: 345,
        columnNumber: 5
    }, this);
}
_s(ActivityLogFullDetailModal, "XCrs8i8IHBRvOf0RJaqfAo6B3+4=");
_c3 = ActivityLogFullDetailModal;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "FieldGrid");
__turbopack_context__.k.register(_c1, "TestHistoryQuestions");
__turbopack_context__.k.register(_c2, "SectionBlock");
__turbopack_context__.k.register(_c3, "ActivityLogFullDetailModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ActivityLogDetailPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/calendar.js [client] (ecmascript) <export default as Calendar>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$search$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileSearch$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/file-search.js [client] (ecmascript) <export default as FileSearch>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/globe.js [client] (ecmascript) <export default as Globe>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hash$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Hash$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/hash.js [client] (ecmascript) <export default as Hash>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/monitor.js [client] (ecmascript) <export default as Monitor>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$tag$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Tag$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/tag.js [client] (ecmascript) <export default as Tag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/user.js [client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/users.js [client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Modal$2f$Modal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/Modal/Modal.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/button.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/ActivityLogs/activity-log.utils.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$ActivityLogFullDetailModal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogFullDetailModal.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
function DetailRow(param) {
    let { icon: Icon, label, value } = param;
    if (value == null || value === "" || value === "—") return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex gap-3 py-3 border-b border-gray-100 last:border-0",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-0.5 text-gray-400",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Icon, {
                    className: "h-4 w-4"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                    lineNumber: 47,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0 flex-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs font-medium uppercase tracking-wide text-gray-500",
                        children: label
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                        lineNumber: 50,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-1 text-sm text-gray-900 break-words",
                        children: value
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                        lineNumber: 53,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                lineNumber: 49,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
        lineNumber: 45,
        columnNumber: 5
    }, this);
}
_c = DetailRow;
function ActivityLogDetailPanel(param) {
    let { log, isOpen, onClose } = param;
    _s();
    const [fullDetailOpen, setFullDetailOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    if (!log) return null;
    const meta = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getComponentMeta"])(log.component);
    const ComponentIcon = meta.icon;
    const origin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["parseUserAgent"])(log.userAgent);
    const subtext = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["buildActivitySubtext"])(log);
    const ipDisplay = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatIpAddress"])(log.ipAddress, log.ipAddressRaw, log.ipForwardedFor);
    var _log_contextLabel;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Modal$2f$Modal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                isOpen: isOpen,
                onClose: onClose,
                title: "Event details",
                size: "lg",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-xl bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/10 p-5",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-start gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex h-12 w-12 items-center justify-center rounded-full bg-white text-base font-semibold text-primary shadow-sm",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getInitials"])(log.userFullName)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                        lineNumber: 89,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "min-w-0 flex-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-base font-semibold text-gray-900 leading-snug",
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["buildActivityNarrative"])(log)
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                                lineNumber: 93,
                                                columnNumber: 15
                                            }, this),
                                            subtext && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-2 text-sm text-gray-600",
                                                children: subtext
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                                lineNumber: 97,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-3 flex flex-wrap gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium ".concat(meta.badgeClass),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ComponentIcon, {
                                                                className: "h-3.5 w-3.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                                                lineNumber: 103,
                                                                columnNumber: 19
                                                            }, this),
                                                            meta.label
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                                        lineNumber: 100,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "inline-flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-1 text-xs text-gray-600",
                                                        children: log.eventLabel
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                                        lineNumber: 106,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                                lineNumber: 99,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                        lineNumber: 92,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                lineNumber: 88,
                                columnNumber: 11
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                            lineNumber: 87,
                            columnNumber: 9
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex justify-end",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                type: "button",
                                size: "sm",
                                className: "gap-2",
                                onClick: ()=>setFullDetailOpen(true),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$search$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileSearch$3e$__["FileSearch"], {
                                        className: "h-4 w-4"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                        lineNumber: 121,
                                        columnNumber: 13
                                    }, this),
                                    "View complete log"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                lineNumber: 115,
                                columnNumber: 11
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                            lineNumber: 114,
                            columnNumber: 9
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-xl border border-gray-200 bg-white p-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DetailRow, {
                                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Calendar$3e$__["Calendar"],
                                    label: "Time",
                                    value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$activity$2d$log$2e$utils$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatFullDateTime"])(log.time)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                    lineNumber: 127,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DetailRow, {
                                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"],
                                    label: "Performed by",
                                    value: log.userFullName ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            log.userFullName,
                                            log.userEmail && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "block text-gray-500 text-xs mt-0.5",
                                                children: log.userEmail
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                                lineNumber: 133,
                                                columnNumber: 19
                                            }, void 0)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                        lineNumber: 130,
                                        columnNumber: 15
                                    }, void 0) : "System"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                    lineNumber: 128,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DetailRow, {
                                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
                                    label: "Affected user",
                                    value: log.affectedUserFullName ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            log.affectedUserFullName,
                                            log.affectedUserEmail && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "block text-gray-500 text-xs mt-0.5",
                                                children: log.affectedUserEmail
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                                lineNumber: 143,
                                                columnNumber: 19
                                            }, void 0)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                        lineNumber: 140,
                                        columnNumber: 15
                                    }, void 0) : null
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                    lineNumber: 138,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DetailRow, {
                                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$tag$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Tag$3e$__["Tag"],
                                    label: "Context",
                                    value: (_log_contextLabel = log.contextLabel) !== null && _log_contextLabel !== void 0 ? _log_contextLabel : log.contextId
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                    lineNumber: 148,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DetailRow, {
                                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hash$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Hash$3e$__["Hash"],
                                    label: "Context type",
                                    value: log.contextType
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                    lineNumber: 149,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DetailRow, {
                                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$globe$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Globe$3e$__["Globe"],
                                    label: "IP address",
                                    value: ipDisplay
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                    lineNumber: 150,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DetailRow, {
                                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__["Monitor"],
                                    label: "Device",
                                    value: origin.summary
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                    lineNumber: 151,
                                    columnNumber: 11
                                }, this),
                                log.userAgent && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DetailRow, {
                                    icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Monitor$3e$__["Monitor"],
                                    label: "Full user agent",
                                    value: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs text-gray-600 font-mono break-all",
                                        children: log.userAgent
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                        lineNumber: 154,
                                        columnNumber: 15
                                    }, void 0)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                    lineNumber: 153,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                            lineNumber: 126,
                            columnNumber: 9
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex justify-end",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$button$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Button"], {
                                type: "button",
                                variant: "outline",
                                onClick: onClose,
                                children: "Close"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                                lineNumber: 160,
                                columnNumber: 11
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                            lineNumber: 159,
                            columnNumber: 9
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                    lineNumber: 86,
                    columnNumber: 7
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                lineNumber: 80,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$ActivityLogs$2f$ActivityLogFullDetailModal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                log: log,
                isOpen: fullDetailOpen,
                onClose: ()=>setFullDetailOpen(false)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/components/ActivityLogs/ActivityLogDetailPanel.tsx",
                lineNumber: 167,
                columnNumber: 5
            }, this)
        ]
    }, void 0, true);
}
_s(ActivityLogDetailPanel, "cbNR165aklnexQbwfcjw0OKlEUY=");
_c1 = ActivityLogDetailPanel;
var _c, _c1;
__turbopack_context__.k.register(_c, "DetailRow");
__turbopack_context__.k.register(_c1, "ActivityLogDetailPanel");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=frontent-next_src_app_components_ActivityLogs_94cbd037._.js.map