(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/frontent-next/src/hooks/useBilling.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useBilling",
    ()=>useBilling,
    "useBillingPlans",
    ()=>useBillingPlans
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/billing/billing.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
;
;
function useBilling() {
    _s();
    const [summary, setSummary] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const refresh = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useBilling.useCallback[refresh]": async ()=>{
            setLoading(true);
            setError(null);
            try {
                const data = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["billingService"].getMyBilling();
                setSummary(data);
            } catch (e) {
                var _e_message;
                setError((_e_message = e === null || e === void 0 ? void 0 : e.message) !== null && _e_message !== void 0 ? _e_message : "Failed to load billing");
            } finally{
                setLoading(false);
            }
        }
    }["useBilling.useCallback[refresh]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useBilling.useEffect": ()=>{
            refresh();
        }
    }["useBilling.useEffect"], [
        refresh
    ]);
    return {
        summary,
        loading,
        error,
        refresh
    };
}
_s(useBilling, "Fs1bHx02Zb634aulvLKtLEeyV4s=");
function useBillingPlans() {
    let publicOnly = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : true;
    _s1();
    const [plans, setPlans] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useBillingPlans.useEffect": ()=>{
            const load = {
                "useBillingPlans.useEffect.load": async ()=>{
                    setLoading(true);
                    try {
                        const data = publicOnly ? await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["billingService"].getPublicPlans() : await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["billingService"].getAdminPlans();
                        setPlans(data);
                    } finally{
                        setLoading(false);
                    }
                }
            }["useBillingPlans.useEffect.load"];
            load();
        }
    }["useBillingPlans.useEffect"], [
        publicOnly
    ]);
    return {
        plans,
        loading
    };
}
_s1(useBillingPlans, "jExqL+8cTJ5UkLJUMEsUXIbywus=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useConfirm.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useConfirm",
    ()=>useConfirm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$ConfirmContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/contexts/ConfirmContext.tsx [client] (ecmascript)");
;
const useConfirm = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$ConfirmContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["useConfirm"];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useUsers.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$users$2f$users$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/users/users.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useUsers = function() {
    let initialFilters = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    _s();
    const [users, setUsers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "createdAt",
        sortOrder: "desc",
        ...initialFilters
    });
    const usersService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useUsers.useMemo[usersService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$users$2f$users$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["UsersService"]()
    }["useUsers.useMemo[usersService]"], []);
    const fetchUsers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useUsers.useCallback[fetchUsers]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await usersService.getUsers(filters);
                // Handle both PaginatedResponse and User[] return types
                if (Array.isArray(response)) {
                    setUsers(response);
                    setPagination(null);
                } else {
                    setUsers(response.data);
                    setPagination(response.pagination);
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch users");
                setUsers([]);
            } finally{
                setLoading(false);
            }
        }
    }["useUsers.useCallback[fetchUsers]"], [
        usersService,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useUsers.useEffect": ()=>{
            fetchUsers();
        }
    }["useUsers.useEffect"], [
        fetchUsers
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useUsers.useCallback[updateFilters]": (newFilters)=>{
            setFilters({
                "useUsers.useCallback[updateFilters]": (prev)=>({
                        ...prev,
                        ...newFilters
                    })
            }["useUsers.useCallback[updateFilters]"]);
        }
    }["useUsers.useCallback[updateFilters]"], []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useUsers.useCallback[refetch]": ()=>{
            fetchUsers();
        }
    }["useUsers.useCallback[refetch]"], [
        fetchUsers
    ]);
    return {
        users,
        loading,
        error,
        pagination,
        refetch,
        updateFilters,
        filters
    };
};
_s(useUsers, "I6iqs5oI2Wp6BkDbkHHcSZGZTfY=");
const __TURBOPACK__default__export__ = useUsers;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useUserStats.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$users$2f$users$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/users/users.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useUserStats = ()=>{
    _s();
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const usersService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useUserStats.useMemo[usersService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$users$2f$users$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["UsersService"]()
    }["useUserStats.useMemo[usersService]"], []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useUserStats.useCallback[fetchStats]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await usersService.getUserStats();
                setStats(response);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch user stats");
                setStats(null);
            } finally{
                setLoading(false);
            }
        }
    }["useUserStats.useCallback[fetchStats]"], [
        usersService
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useUserStats.useEffect": ()=>{
            fetchStats();
        }
    }["useUserStats.useEffect"], [
        fetchStats
    ]);
    const refetch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useUserStats.useCallback[refetch]": ()=>{
            fetchStats();
        }
    }["useUserStats.useCallback[refetch]"], [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch
    };
};
_s(useUserStats, "E1qxBMTpJxijtxv6frZn9Apq93w=");
const __TURBOPACK__default__export__ = useUserStats;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useActivityLogs.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$admin$2f$activity$2d$logs$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/admin/activity-logs.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useActivityLogs = function() {
    let initialFilters = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    _s();
    const [logs, setLogs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [exporting, setExporting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [filterOptions, setFilterOptions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        page: 1,
        limit: 25,
        sortBy: "createdAt",
        sortOrder: "desc",
        ...initialFilters
    });
    const service = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useActivityLogs.useMemo[service]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$admin$2f$activity$2d$logs$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ActivityLogsService"]()
    }["useActivityLogs.useMemo[service]"], []);
    const fetchLogs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useActivityLogs.useCallback[fetchLogs]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await service.getLogs(filters);
                setLogs(response.data);
                setPagination(response.pagination);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch activity logs");
                setLogs([]);
            } finally{
                setLoading(false);
            }
        }
    }["useActivityLogs.useCallback[fetchLogs]"], [
        service,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useActivityLogs.useEffect": ()=>{
            fetchLogs();
        }
    }["useActivityLogs.useEffect"], [
        fetchLogs
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useActivityLogs.useEffect": ()=>{
            service.getFilterOptions().then(setFilterOptions).catch({
                "useActivityLogs.useEffect": ()=>undefined
            }["useActivityLogs.useEffect"]);
        }
    }["useActivityLogs.useEffect"], [
        service
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useActivityLogs.useCallback[updateFilters]": (newFilters)=>{
            setFilters({
                "useActivityLogs.useCallback[updateFilters]": (prev)=>({
                        ...prev,
                        ...newFilters
                    })
            }["useActivityLogs.useCallback[updateFilters]"]);
        }
    }["useActivityLogs.useCallback[updateFilters]"], []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useActivityLogs.useCallback[refetch]": ()=>{
            fetchLogs();
        }
    }["useActivityLogs.useCallback[refetch]"], [
        fetchLogs
    ]);
    const exportCsv = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useActivityLogs.useCallback[exportCsv]": async ()=>{
            try {
                setExporting(true);
                const blob = await service.exportCsv(filters);
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = "activity-logs-".concat(new Date().toISOString().slice(0, 10), ".csv");
                document.body.appendChild(link);
                link.click();
                link.remove();
                URL.revokeObjectURL(url);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to export logs");
            } finally{
                setExporting(false);
            }
        }
    }["useActivityLogs.useCallback[exportCsv]"], [
        service,
        filters
    ]);
    return {
        logs,
        loading,
        error,
        pagination,
        filterOptions,
        refetch,
        updateFilters,
        filters,
        exportCsv,
        exporting
    };
};
_s(useActivityLogs, "QRkk/136uRAEDScfHQsVOVQdVS0=");
const __TURBOPACK__default__export__ = useActivityLogs;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useActivityLogStats.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>useActivityLogStats
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$admin$2f$activity$2d$logs$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/admin/activity-logs.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
function useActivityLogStats() {
    _s();
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const service = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useActivityLogStats.useMemo[service]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$admin$2f$activity$2d$logs$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ActivityLogsService"]()
    }["useActivityLogStats.useMemo[service]"], []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useActivityLogStats.useCallback[fetchStats]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const data = await service.getStats();
                setStats(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to load stats");
            } finally{
                setLoading(false);
            }
        }
    }["useActivityLogStats.useCallback[fetchStats]"], [
        service
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useActivityLogStats.useEffect": ()=>{
            fetchStats();
        }
    }["useActivityLogStats.useEffect"], [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
}
_s(useActivityLogStats, "GZTRAO8VGexMxpHYteW54hLLUO4=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useRoles.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$roles$2f$roles$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/roles/roles.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useRoles = function() {
    let initialFilters = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    _s();
    const [roles, setRoles] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "createdAt",
        sortOrder: "desc",
        ...initialFilters
    });
    const rolesService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useRoles.useMemo[rolesService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$roles$2f$roles$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["RolesService"]()
    }["useRoles.useMemo[rolesService]"], []);
    const fetchRoles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useRoles.useCallback[fetchRoles]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await rolesService.getRoles(filters);
                // Handle both PaginatedResponse and Role[] return types
                if (Array.isArray(response)) {
                    setRoles(response);
                    setPagination(null);
                } else {
                    setRoles(response.data);
                    setPagination(response.pagination);
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch roles");
                setRoles([]);
            } finally{
                setLoading(false);
            }
        }
    }["useRoles.useCallback[fetchRoles]"], [
        rolesService,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useRoles.useEffect": ()=>{
            fetchRoles();
        }
    }["useRoles.useEffect"], [
        fetchRoles
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useRoles.useCallback[updateFilters]": (newFilters)=>{
            setFilters({
                "useRoles.useCallback[updateFilters]": (prev)=>({
                        ...prev,
                        ...newFilters
                    })
            }["useRoles.useCallback[updateFilters]"]);
        }
    }["useRoles.useCallback[updateFilters]"], []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useRoles.useCallback[refetch]": ()=>{
            fetchRoles();
        }
    }["useRoles.useCallback[refetch]"], [
        fetchRoles
    ]);
    return {
        roles,
        loading,
        error,
        pagination,
        refetch,
        updateFilters,
        filters
    };
};
_s(useRoles, "Rt7FD0DrnyqAtsDBATx17WIXvNM=");
const __TURBOPACK__default__export__ = useRoles;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useRoleStats.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$roles$2f$roles$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/roles/roles.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useRoleStats = ()=>{
    _s();
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const rolesService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useRoleStats.useMemo[rolesService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$roles$2f$roles$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["RolesService"]()
    }["useRoleStats.useMemo[rolesService]"], []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useRoleStats.useCallback[fetchStats]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await rolesService.getRoleStats();
                setStats(response);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch role stats");
                setStats(null);
            } finally{
                setLoading(false);
            }
        }
    }["useRoleStats.useCallback[fetchStats]"], [
        rolesService
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useRoleStats.useEffect": ()=>{
            fetchStats();
        }
    }["useRoleStats.useEffect"], [
        fetchStats
    ]);
    const refetch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useRoleStats.useCallback[refetch]": ()=>{
            fetchStats();
        }
    }["useRoleStats.useCallback[refetch]"], [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch
    };
};
_s(useRoleStats, "F7+DNjo8Y9ahtLHlMLTnk6MQmB4=");
const __TURBOPACK__default__export__ = useRoleStats;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useCategories.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$categories$2f$categories$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/categories/categories.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useCategories = function() {
    let initialFilters = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    _s();
    const [categories, setCategories] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "order",
        sortOrder: "asc",
        ...initialFilters
    });
    const service = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useCategories.useMemo[service]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$categories$2f$categories$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["CategoriesService"]()
    }["useCategories.useMemo[service]"], []);
    const fetchCategories = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useCategories.useCallback[fetchCategories]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await service.getCategories(filters);
                if (Array.isArray(response)) {
                    setCategories(response);
                    setPagination(null);
                } else {
                    setCategories(response.data);
                    setPagination(response.pagination);
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch categories");
                setCategories([]);
            } finally{
                setLoading(false);
            }
        }
    }["useCategories.useCallback[fetchCategories]"], [
        service,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useCategories.useEffect": ()=>{
            fetchCategories();
        }
    }["useCategories.useEffect"], [
        fetchCategories
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useCategories.useCallback[updateFilters]": (newFilters)=>{
            setFilters({
                "useCategories.useCallback[updateFilters]": (prev)=>({
                        ...prev,
                        ...newFilters
                    })
            }["useCategories.useCallback[updateFilters]"]);
        }
    }["useCategories.useCallback[updateFilters]"], []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useCategories.useCallback[refetch]": ()=>{
            fetchCategories();
        }
    }["useCategories.useCallback[refetch]"], [
        fetchCategories
    ]);
    return {
        categories,
        loading,
        error,
        pagination,
        refetch,
        updateFilters,
        filters
    };
};
_s(useCategories, "bMwLnfxr7zOGCZfcQwff/pBej68=");
const __TURBOPACK__default__export__ = useCategories;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useCategoryStats.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$categories$2f$categories$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/categories/categories.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useCategoryStats = ()=>{
    _s();
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const categoriesService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useCategoryStats.useMemo[categoriesService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$categories$2f$categories$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["CategoriesService"]()
    }["useCategoryStats.useMemo[categoriesService]"], []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useCategoryStats.useCallback[fetchStats]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await categoriesService.getCategoryStats();
                setStats(response);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch category stats");
            } finally{
                setLoading(false);
            }
        }
    }["useCategoryStats.useCallback[fetchStats]"], [
        categoriesService
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useCategoryStats.useEffect": ()=>{
            fetchStats();
        }
    }["useCategoryStats.useEffect"], [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
};
_s(useCategoryStats, "t4UixArSL4XTJC/RpM+fYOxvzfE=");
const __TURBOPACK__default__export__ = useCategoryStats;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useContentManagementDestructiveActions.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useContentManagementDestructiveActions",
    ()=>useContentManagementDestructiveActions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useConfirm$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/hooks/useConfirm.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/use-toast.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
;
function useContentManagementDestructiveActions(options) {
    _s();
    const { confirm } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useConfirm$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useConfirm"])();
    const { toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useToast"])();
    const { entitySingular, entityPlural, deletePermanent, refetch, refetchStats } = options;
    const onDeletePermanent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useContentManagementDestructiveActions.useCallback[onDeletePermanent]": async (item)=>{
            const ok = await confirm({
                title: "Permanently delete ".concat(entitySingular, "?"),
                message: "This cannot be undone. The ".concat(entitySingular, " and any dependent data allowed by the server will be removed permanently."),
                confirmText: "Delete permanently",
                variant: "danger"
            });
            if (!ok) return;
            try {
                await deletePermanent(item.id);
                toast({
                    title: "Deleted",
                    description: "The ".concat(entitySingular, " was permanently removed.")
                });
                await refetch();
                if (refetchStats) await refetchStats();
            } catch (e) {
                toast({
                    variant: "destructive",
                    title: "Could not delete",
                    description: e instanceof Error ? e.message : "Request failed"
                });
            }
        }
    }["useContentManagementDestructiveActions.useCallback[onDeletePermanent]"], [
        confirm,
        toast,
        deletePermanent,
        refetch,
        refetchStats,
        entitySingular
    ]);
    const onBulkDeletePermanent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useContentManagementDestructiveActions.useCallback[onBulkDeletePermanent]": async (ids)=>{
            if (ids.length === 0) return;
            const ok = await confirm({
                title: "Delete ".concat(ids.length, " ").concat(ids.length === 1 ? entitySingular : entityPlural, "?"),
                message: "Permanently remove ".concat(ids.length, " selected item(s). This cannot be undone."),
                confirmText: "Delete all",
                variant: "danger"
            });
            if (!ok) return;
            let failed = 0;
            for (const id of ids){
                try {
                    await deletePermanent(id);
                } catch (e) {
                    failed += 1;
                }
            }
            if (failed === 0) {
                toast({
                    title: "Deleted",
                    description: "Removed ".concat(ids.length, " ").concat(ids.length === 1 ? entitySingular : entityPlural, ".")
                });
            } else {
                toast({
                    variant: "destructive",
                    title: "Some deletes failed",
                    description: "".concat(ids.length - failed, " removed, ").concat(failed, " failed. Check dependencies or try again.")
                });
            }
            await refetch();
            if (refetchStats) await refetchStats();
        }
    }["useContentManagementDestructiveActions.useCallback[onBulkDeletePermanent]"], [
        confirm,
        toast,
        deletePermanent,
        refetch,
        refetchStats,
        entitySingular,
        entityPlural
    ]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useContentManagementDestructiveActions.useMemo": ()=>({
                onDeletePermanent,
                onBulkDeletePermanent
            })
    }["useContentManagementDestructiveActions.useMemo"], [
        onDeletePermanent,
        onBulkDeletePermanent
    ]);
}
_s(useContentManagementDestructiveActions, "67qerPJXE75JoEeJzfGGiSquFoU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useConfirm$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useConfirm"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useToast"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useProducts.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$products$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/products/products.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useProducts = function() {
    let initialFilters = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    _s();
    const [products, setProducts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "createdAt",
        sortOrder: "desc",
        ...initialFilters
    });
    const productsService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useProducts.useMemo[productsService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$products$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ProductsService"]()
    }["useProducts.useMemo[productsService]"], []);
    const fetchProducts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useProducts.useCallback[fetchProducts]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await productsService.getProducts(filters);
                // Handle both PaginatedResponse and Product[] return types
                if (Array.isArray(response)) {
                    setProducts(response);
                    setPagination(null);
                } else {
                    setProducts(response.data);
                    setPagination(response.pagination);
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch products");
                setProducts([]);
            } finally{
                setLoading(false);
            }
        }
    }["useProducts.useCallback[fetchProducts]"], [
        productsService,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useProducts.useEffect": ()=>{
            fetchProducts();
        }
    }["useProducts.useEffect"], [
        fetchProducts
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useProducts.useCallback[updateFilters]": (newFilters)=>{
            setFilters({
                "useProducts.useCallback[updateFilters]": (prev)=>({
                        ...prev,
                        ...newFilters
                    })
            }["useProducts.useCallback[updateFilters]"]);
        }
    }["useProducts.useCallback[updateFilters]"], []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useProducts.useCallback[refetch]": ()=>{
            fetchProducts();
        }
    }["useProducts.useCallback[refetch]"], [
        fetchProducts
    ]);
    return {
        products,
        loading,
        error,
        pagination,
        refetch,
        updateFilters,
        filters
    };
};
_s(useProducts, "eFCFrD+EdOYXBPDTdrowcJ7nmjw=");
const __TURBOPACK__default__export__ = useProducts;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useProductStats.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$products$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/products/products.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useProductStats = ()=>{
    _s();
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const productsService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useProductStats.useMemo[productsService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$products$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ProductsService"]()
    }["useProductStats.useMemo[productsService]"], []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useProductStats.useCallback[fetchStats]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await productsService.getProductStats();
                setStats(response);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch product stats");
            } finally{
                setLoading(false);
            }
        }
    }["useProductStats.useCallback[fetchStats]"], [
        productsService
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useProductStats.useEffect": ()=>{
            fetchStats();
        }
    }["useProductStats.useEffect"], [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
};
_s(useProductStats, "sIo7p6HYuWIsCzEgLjefyxdsPy8=");
const __TURBOPACK__default__export__ = useProductStats;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useSystems.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/systems/systems.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useSystems = function() {
    let initialFilters = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    _s();
    const [systems, setSystems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "order",
        sortOrder: "asc",
        ...initialFilters
    });
    const service = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useSystems.useMemo[service]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SystemsService"]()
    }["useSystems.useMemo[service]"], []);
    const fetchSystems = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSystems.useCallback[fetchSystems]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await service.getSystems(filters);
                if (Array.isArray(response)) {
                    setSystems(response);
                    setPagination(null);
                } else {
                    setSystems(response.data);
                    setPagination(response.pagination);
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch systems");
                setSystems([]);
            } finally{
                setLoading(false);
            }
        }
    }["useSystems.useCallback[fetchSystems]"], [
        service,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useSystems.useEffect": ()=>{
            fetchSystems();
        }
    }["useSystems.useEffect"], [
        fetchSystems
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSystems.useCallback[updateFilters]": (newFilters)=>{
            setFilters({
                "useSystems.useCallback[updateFilters]": (prev)=>({
                        ...prev,
                        ...newFilters
                    })
            }["useSystems.useCallback[updateFilters]"]);
        }
    }["useSystems.useCallback[updateFilters]"], []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSystems.useCallback[refetch]": ()=>{
            fetchSystems();
        }
    }["useSystems.useCallback[refetch]"], [
        fetchSystems
    ]);
    return {
        systems,
        loading,
        error,
        pagination,
        refetch,
        updateFilters,
        filters
    };
};
_s(useSystems, "3Q0jFMAcye/aV+4QbuL0caddBPU=");
const __TURBOPACK__default__export__ = useSystems;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useSystemStats.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/systems/systems.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useSystemStats = ()=>{
    _s();
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const systemsService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useSystemStats.useMemo[systemsService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SystemsService"]()
    }["useSystemStats.useMemo[systemsService]"], []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSystemStats.useCallback[fetchStats]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await systemsService.getSystemStats();
                setStats(response);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch system stats");
            } finally{
                setLoading(false);
            }
        }
    }["useSystemStats.useCallback[fetchStats]"], [
        systemsService
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useSystemStats.useEffect": ()=>{
            fetchStats();
        }
    }["useSystemStats.useEffect"], [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
};
_s(useSystemStats, "xvdeH5+/QQ7BpLxyhIfTSv5ikiA=");
const __TURBOPACK__default__export__ = useSystemStats;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useProductSubtypes.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$product$2d$subtypes$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/products/product-subtypes.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useProductSubtypes = function() {
    let initialFilters = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    _s();
    const [subtypes, setSubtypes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "createdAt",
        sortOrder: "desc",
        ...initialFilters
    });
    const subtypesService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useProductSubtypes.useMemo[subtypesService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$product$2d$subtypes$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ProductSubtypesService"]()
    }["useProductSubtypes.useMemo[subtypesService]"], []);
    const fetchSubtypes = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useProductSubtypes.useCallback[fetchSubtypes]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await subtypesService.getSubtypes(filters);
                // Handle both PaginatedResponse and ProductSubtype[] return types
                if (Array.isArray(response)) {
                    setSubtypes(response);
                    setPagination(null);
                } else {
                    setSubtypes(response.data);
                    setPagination(response.pagination);
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch product subtypes");
                setSubtypes([]);
            } finally{
                setLoading(false);
            }
        }
    }["useProductSubtypes.useCallback[fetchSubtypes]"], [
        subtypesService,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useProductSubtypes.useEffect": ()=>{
            fetchSubtypes();
        }
    }["useProductSubtypes.useEffect"], [
        fetchSubtypes
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useProductSubtypes.useCallback[updateFilters]": (newFilters)=>{
            setFilters({
                "useProductSubtypes.useCallback[updateFilters]": (prev)=>({
                        ...prev,
                        ...newFilters
                    })
            }["useProductSubtypes.useCallback[updateFilters]"]);
        }
    }["useProductSubtypes.useCallback[updateFilters]"], []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useProductSubtypes.useCallback[refetch]": ()=>{
            fetchSubtypes();
        }
    }["useProductSubtypes.useCallback[refetch]"], [
        fetchSubtypes
    ]);
    return {
        subtypes,
        loading,
        error,
        pagination,
        refetch,
        updateFilters,
        filters
    };
};
_s(useProductSubtypes, "4a3DhOQAKqAu8ZcpLegeldFWwWU=");
const __TURBOPACK__default__export__ = useProductSubtypes;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useProductSubtypeStats.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$product$2d$subtypes$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/products/product-subtypes.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useProductSubtypeStats = ()=>{
    _s();
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const subtypesService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useProductSubtypeStats.useMemo[subtypesService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$product$2d$subtypes$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ProductSubtypesService"]()
    }["useProductSubtypeStats.useMemo[subtypesService]"], []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useProductSubtypeStats.useCallback[fetchStats]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await subtypesService.getSubtypeStats();
                setStats(response);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch subtype stats");
            } finally{
                setLoading(false);
            }
        }
    }["useProductSubtypeStats.useCallback[fetchStats]"], [
        subtypesService
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useProductSubtypeStats.useEffect": ()=>{
            fetchStats();
        }
    }["useProductSubtypeStats.useEffect"], [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
};
_s(useProductSubtypeStats, "/9bjhGg0tnWGw8U4P2zK/B8Wejw=");
const __TURBOPACK__default__export__ = useProductSubtypeStats;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useTopics.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$topics$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/content/topics.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useTopics = function() {
    let initialFilters = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    _s();
    const [topics, setTopics] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "order",
        sortOrder: "asc",
        ...initialFilters
    });
    const topicsService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useTopics.useMemo[topicsService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$topics$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["TopicsService"]()
    }["useTopics.useMemo[topicsService]"], []);
    const fetchTopics = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useTopics.useCallback[fetchTopics]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await topicsService.getTopics(filters);
                if (Array.isArray(response)) {
                    setTopics(response);
                    setPagination(null);
                } else {
                    setTopics(response.data);
                    setPagination(response.pagination);
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch topics");
                setTopics([]);
            } finally{
                setLoading(false);
            }
        }
    }["useTopics.useCallback[fetchTopics]"], [
        topicsService,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useTopics.useEffect": ()=>{
            fetchTopics();
        }
    }["useTopics.useEffect"], [
        fetchTopics
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useTopics.useCallback[updateFilters]": (newFilters)=>{
            setFilters({
                "useTopics.useCallback[updateFilters]": (prev)=>({
                        ...prev,
                        ...newFilters
                    })
            }["useTopics.useCallback[updateFilters]"]);
        }
    }["useTopics.useCallback[updateFilters]"], []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useTopics.useCallback[refetch]": ()=>{
            fetchTopics();
        }
    }["useTopics.useCallback[refetch]"], [
        fetchTopics
    ]);
    return {
        topics,
        loading,
        error,
        pagination,
        refetch,
        updateFilters,
        filters
    };
};
_s(useTopics, "Pikci3mZXALLgZvhi1aUwWHSQTM=");
const __TURBOPACK__default__export__ = useTopics;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useTopicStats.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$topics$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/content/topics.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useTopicStats = ()=>{
    _s();
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const topicsService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useTopicStats.useMemo[topicsService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$topics$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["TopicsService"]()
    }["useTopicStats.useMemo[topicsService]"], []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useTopicStats.useCallback[fetchStats]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await topicsService.getTopicStats();
                setStats(response);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch topic stats");
            } finally{
                setLoading(false);
            }
        }
    }["useTopicStats.useCallback[fetchStats]"], [
        topicsService
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useTopicStats.useEffect": ()=>{
            fetchStats();
        }
    }["useTopicStats.useEffect"], [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
};
_s(useTopicStats, "qYcEkVnEP3RBSZ0II1ARuwGPQuo=");
const __TURBOPACK__default__export__ = useTopicStats;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useSubtopics.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$subtopics$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/content/subtopics.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useSubtopics = function() {
    let initialFilters = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    _s();
    const [subtopics, setSubtopics] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "order",
        sortOrder: "asc",
        ...initialFilters
    });
    const service = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useSubtopics.useMemo[service]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$subtopics$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SubtopicsService"]()
    }["useSubtopics.useMemo[service]"], []);
    const fetchSubtopics = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSubtopics.useCallback[fetchSubtopics]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await service.getSubtopics(filters);
                if (Array.isArray(response)) {
                    setSubtopics(response);
                    setPagination(null);
                } else {
                    setSubtopics(response.data);
                    setPagination(response.pagination);
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch subtopics");
                setSubtopics([]);
            } finally{
                setLoading(false);
            }
        }
    }["useSubtopics.useCallback[fetchSubtopics]"], [
        service,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useSubtopics.useEffect": ()=>{
            fetchSubtopics();
        }
    }["useSubtopics.useEffect"], [
        fetchSubtopics
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSubtopics.useCallback[updateFilters]": (newFilters)=>{
            setFilters({
                "useSubtopics.useCallback[updateFilters]": (prev)=>({
                        ...prev,
                        ...newFilters
                    })
            }["useSubtopics.useCallback[updateFilters]"]);
        }
    }["useSubtopics.useCallback[updateFilters]"], []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSubtopics.useCallback[refetch]": ()=>{
            fetchSubtopics();
        }
    }["useSubtopics.useCallback[refetch]"], [
        fetchSubtopics
    ]);
    return {
        subtopics,
        loading,
        error,
        pagination,
        refetch,
        updateFilters,
        filters
    };
};
_s(useSubtopics, "mvCoSStRuGtd5L6dp1YgFxk9l74=");
const __TURBOPACK__default__export__ = useSubtopics;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useSubtopicStats.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$subtopics$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/content/subtopics.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useSubtopicStats = ()=>{
    _s();
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const subtopicsService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useSubtopicStats.useMemo[subtopicsService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$subtopics$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["SubtopicsService"]()
    }["useSubtopicStats.useMemo[subtopicsService]"], []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSubtopicStats.useCallback[fetchStats]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await subtopicsService.getSubtopicStats();
                setStats(response);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch subtopic stats");
            } finally{
                setLoading(false);
            }
        }
    }["useSubtopicStats.useCallback[fetchStats]"], [
        subtopicsService
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useSubtopicStats.useEffect": ()=>{
            fetchStats();
        }
    }["useSubtopicStats.useEffect"], [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
};
_s(useSubtopicStats, "mBkzxQ9DxggAQu20WhnxxhDenVs=");
const __TURBOPACK__default__export__ = useSubtopicStats;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useQuestionPapers.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$papers$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/assessments/question-papers.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useQuestionPapers = function() {
    let initialFilters = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    _s();
    const [questionPapers, setQuestionPapers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "createdAt",
        sortOrder: "desc",
        ...initialFilters
    });
    const questionPapersService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useQuestionPapers.useMemo[questionPapersService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$papers$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["QuestionPapersService"]()
    }["useQuestionPapers.useMemo[questionPapersService]"], []);
    const fetchQuestionPapers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuestionPapers.useCallback[fetchQuestionPapers]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await questionPapersService.getQuestionPapers(filters);
                if (Array.isArray(response)) {
                    setQuestionPapers(response);
                    setPagination(null);
                } else {
                    setQuestionPapers(response.data);
                    setPagination(response.pagination);
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch question papers");
                setQuestionPapers([]);
            } finally{
                setLoading(false);
            }
        }
    }["useQuestionPapers.useCallback[fetchQuestionPapers]"], [
        questionPapersService,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useQuestionPapers.useEffect": ()=>{
            fetchQuestionPapers();
        }
    }["useQuestionPapers.useEffect"], [
        fetchQuestionPapers
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuestionPapers.useCallback[updateFilters]": (newFilters)=>{
            setFilters({
                "useQuestionPapers.useCallback[updateFilters]": (prev)=>({
                        ...prev,
                        ...newFilters
                    })
            }["useQuestionPapers.useCallback[updateFilters]"]);
        }
    }["useQuestionPapers.useCallback[updateFilters]"], []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuestionPapers.useCallback[refetch]": ()=>{
            fetchQuestionPapers();
        }
    }["useQuestionPapers.useCallback[refetch]"], [
        fetchQuestionPapers
    ]);
    return {
        questionPapers,
        loading,
        error,
        pagination,
        refetch,
        updateFilters,
        filters
    };
};
_s(useQuestionPapers, "kdz5E1XxvJbHJT6/M40usyDIRbE=");
const __TURBOPACK__default__export__ = useQuestionPapers;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useQuestionPaperStats.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$papers$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/assessments/question-papers.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useQuestionPaperStats = ()=>{
    _s();
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const questionPapersService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useQuestionPaperStats.useMemo[questionPapersService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$papers$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["QuestionPapersService"]()
    }["useQuestionPaperStats.useMemo[questionPapersService]"], []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuestionPaperStats.useCallback[fetchStats]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await questionPapersService.getQuestionPaperStats();
                setStats(response);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch question paper stats");
            } finally{
                setLoading(false);
            }
        }
    }["useQuestionPaperStats.useCallback[fetchStats]"], [
        questionPapersService
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useQuestionPaperStats.useEffect": ()=>{
            fetchStats();
        }
    }["useQuestionPaperStats.useEffect"], [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
};
_s(useQuestionPaperStats, "CfYEYP9prB09PVeC3nRTJi/3JoU=");
const __TURBOPACK__default__export__ = useQuestionPaperStats;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useQuestionPaperQuestions.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$paper$2d$questions$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/assessments/question-paper-questions.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useQuestionPaperQuestions = function() {
    let initialFilters = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    _s();
    const [questionPaperQuestions, setQuestionPaperQuestions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "order",
        sortOrder: "asc",
        ...initialFilters
    });
    const questionPaperQuestionsService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useQuestionPaperQuestions.useMemo[questionPaperQuestionsService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$paper$2d$questions$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["QuestionPaperQuestionsService"]()
    }["useQuestionPaperQuestions.useMemo[questionPaperQuestionsService]"], []);
    const fetchQuestionPaperQuestions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuestionPaperQuestions.useCallback[fetchQuestionPaperQuestions]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await questionPaperQuestionsService.getQuestionPaperQuestions(filters);
                if (Array.isArray(response)) {
                    setQuestionPaperQuestions(response);
                    setPagination(null);
                } else {
                    setQuestionPaperQuestions(response.data);
                    setPagination(response.pagination);
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch question paper questions");
                setQuestionPaperQuestions([]);
            } finally{
                setLoading(false);
            }
        }
    }["useQuestionPaperQuestions.useCallback[fetchQuestionPaperQuestions]"], [
        questionPaperQuestionsService,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useQuestionPaperQuestions.useEffect": ()=>{
            fetchQuestionPaperQuestions();
        }
    }["useQuestionPaperQuestions.useEffect"], [
        fetchQuestionPaperQuestions
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuestionPaperQuestions.useCallback[updateFilters]": (newFilters)=>{
            setFilters({
                "useQuestionPaperQuestions.useCallback[updateFilters]": (prev)=>({
                        ...prev,
                        ...newFilters
                    })
            }["useQuestionPaperQuestions.useCallback[updateFilters]"]);
        }
    }["useQuestionPaperQuestions.useCallback[updateFilters]"], []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuestionPaperQuestions.useCallback[refetch]": ()=>{
            fetchQuestionPaperQuestions();
        }
    }["useQuestionPaperQuestions.useCallback[refetch]"], [
        fetchQuestionPaperQuestions
    ]);
    return {
        questionPaperQuestions,
        loading,
        error,
        pagination,
        refetch,
        updateFilters,
        filters
    };
};
_s(useQuestionPaperQuestions, "ye0iKivo9uQ2fEmzQaxicMPiFDk=");
const __TURBOPACK__default__export__ = useQuestionPaperQuestions;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useQuestionPaperQuestionStats.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$paper$2d$questions$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/assessments/question-paper-questions.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useQuestionPaperQuestionStats = ()=>{
    _s();
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const questionPaperQuestionsService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useQuestionPaperQuestionStats.useMemo[questionPaperQuestionsService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$paper$2d$questions$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["QuestionPaperQuestionsService"]()
    }["useQuestionPaperQuestionStats.useMemo[questionPaperQuestionsService]"], []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuestionPaperQuestionStats.useCallback[fetchStats]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await questionPaperQuestionsService.getQuestionPaperQuestionStats();
                setStats(response);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch question paper question stats");
            } finally{
                setLoading(false);
            }
        }
    }["useQuestionPaperQuestionStats.useCallback[fetchStats]"], [
        questionPaperQuestionsService
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useQuestionPaperQuestionStats.useEffect": ()=>{
            fetchStats();
        }
    }["useQuestionPaperQuestionStats.useEffect"], [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
};
_s(useQuestionPaperQuestionStats, "84tKmYntFNygM11hwLWklEMUYV0=");
const __TURBOPACK__default__export__ = useQuestionPaperQuestionStats;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useQuestions.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/questions/questions.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useQuestions = function() {
    let initialFilters = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    _s();
    const [questions, setQuestions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "createdAt",
        sortOrder: "asc",
        ...initialFilters
    });
    const questionsService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useQuestions.useMemo[questionsService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["QuestionsService"]()
    }["useQuestions.useMemo[questionsService]"], []);
    const fetchQuestions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuestions.useCallback[fetchQuestions]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await questionsService.getQuestions(filters);
                if (Array.isArray(response)) {
                    setQuestions(response);
                    setPagination(null);
                } else {
                    setQuestions(response.data);
                    setPagination(response.pagination);
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch questions");
                setQuestions([]);
            } finally{
                setLoading(false);
            }
        }
    }["useQuestions.useCallback[fetchQuestions]"], [
        questionsService,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useQuestions.useEffect": ()=>{
            fetchQuestions();
        }
    }["useQuestions.useEffect"], [
        fetchQuestions
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuestions.useCallback[updateFilters]": (newFilters)=>{
            setFilters({
                "useQuestions.useCallback[updateFilters]": (prev)=>({
                        ...prev,
                        ...newFilters
                    })
            }["useQuestions.useCallback[updateFilters]"]);
        }
    }["useQuestions.useCallback[updateFilters]"], []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuestions.useCallback[refetch]": ()=>{
            fetchQuestions();
        }
    }["useQuestions.useCallback[refetch]"], [
        fetchQuestions
    ]);
    return {
        questions,
        loading,
        error,
        pagination,
        refetch,
        updateFilters,
        filters
    };
};
_s(useQuestions, "ExZ0P6jIpo9omPqrxWA7OAYKcTk=");
const __TURBOPACK__default__export__ = useQuestions;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useQuestionStats.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/questions/questions.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useQuestionStats = ()=>{
    _s();
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const questionsService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useQuestionStats.useMemo[questionsService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["QuestionsService"]()
    }["useQuestionStats.useMemo[questionsService]"], []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuestionStats.useCallback[fetchStats]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await questionsService.getQuestionStats();
                setStats(response);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch question stats");
            } finally{
                setLoading(false);
            }
        }
    }["useQuestionStats.useCallback[fetchStats]"], [
        questionsService
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useQuestionStats.useEffect": ()=>{
            fetchStats();
        }
    }["useQuestionStats.useEffect"], [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
};
_s(useQuestionStats, "HiuUgE4dyGLHSK7yUmoyHmNRoXs=");
const __TURBOPACK__default__export__ = useQuestionStats;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useQuestionChoices.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$question$2d$choices$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/questions/question-choices.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useQuestionChoices = function() {
    let initialFilters = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    _s();
    const [questionChoices, setQuestionChoices] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "order",
        sortOrder: "asc",
        ...initialFilters
    });
    const questionChoicesService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useQuestionChoices.useMemo[questionChoicesService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$question$2d$choices$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["QuestionChoicesService"]()
    }["useQuestionChoices.useMemo[questionChoicesService]"], []);
    const fetchQuestionChoices = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuestionChoices.useCallback[fetchQuestionChoices]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await questionChoicesService.getQuestionChoices(filters);
                if (Array.isArray(response)) {
                    setQuestionChoices(response);
                    setPagination(null);
                } else {
                    setQuestionChoices(response.data);
                    setPagination(response.pagination);
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch question choices");
                setQuestionChoices([]);
            } finally{
                setLoading(false);
            }
        }
    }["useQuestionChoices.useCallback[fetchQuestionChoices]"], [
        questionChoicesService,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useQuestionChoices.useEffect": ()=>{
            fetchQuestionChoices();
        }
    }["useQuestionChoices.useEffect"], [
        fetchQuestionChoices
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuestionChoices.useCallback[updateFilters]": (newFilters)=>{
            setFilters({
                "useQuestionChoices.useCallback[updateFilters]": (prev)=>({
                        ...prev,
                        ...newFilters
                    })
            }["useQuestionChoices.useCallback[updateFilters]"]);
        }
    }["useQuestionChoices.useCallback[updateFilters]"], []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuestionChoices.useCallback[refetch]": ()=>{
            fetchQuestionChoices();
        }
    }["useQuestionChoices.useCallback[refetch]"], [
        fetchQuestionChoices
    ]);
    return {
        questionChoices,
        loading,
        error,
        pagination,
        refetch,
        updateFilters,
        filters
    };
};
_s(useQuestionChoices, "L3dSqnfyXXs29EZQCWdel5xKG2M=");
const __TURBOPACK__default__export__ = useQuestionChoices;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useQuestionChoiceStats.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$question$2d$choices$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/questions/question-choices.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useQuestionChoiceStats = ()=>{
    _s();
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const questionChoicesService = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useQuestionChoiceStats.useMemo[questionChoicesService]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$question$2d$choices$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["QuestionChoicesService"]()
    }["useQuestionChoiceStats.useMemo[questionChoicesService]"], []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useQuestionChoiceStats.useCallback[fetchStats]": async ()=>{
            try {
                setLoading(true);
                setError(null);
                const response = await questionChoicesService.getQuestionChoiceStats();
                setStats(response);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to fetch question choice stats");
            } finally{
                setLoading(false);
            }
        }
    }["useQuestionChoiceStats.useCallback[fetchStats]"], [
        questionChoicesService
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useQuestionChoiceStats.useEffect": ()=>{
            fetchStats();
        }
    }["useQuestionChoiceStats.useEffect"], [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
};
_s(useQuestionChoiceStats, "R8LnI8zZmb/S/UW+ciaYIUtenMs=");
const __TURBOPACK__default__export__ = useQuestionChoiceStats;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useAccessControl.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "useAccessControl",
    ()=>useAccessControl
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/billing/billing.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
;
function useAccessControl() {
    _s();
    const [accessInfo, setAccessInfo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        roles: [],
        permissions: [],
        features: [],
        hasActiveSubscription: false,
        subscription: null
    });
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const loadAccessInfo = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useAccessControl.useCallback[loadAccessInfo]": async ()=>{
            if (!__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].isAuthenticated()) {
                setAccessInfo({
                    roles: [],
                    permissions: [],
                    features: [],
                    hasActiveSubscription: false,
                    subscription: null
                });
                setLoading(false);
                return;
            }
            try {
                var _profile_roles, _profile_permissions;
                const profile = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getProfile();
                const roles = (profile === null || profile === void 0 ? void 0 : (_profile_roles = profile.roles) === null || _profile_roles === void 0 ? void 0 : _profile_roles.map({
                    "useAccessControl.useCallback[loadAccessInfo]": (ur)=>{
                        var _ur_role;
                        return typeof ur === 'string' ? ur : ((_ur_role = ur.role) === null || _ur_role === void 0 ? void 0 : _ur_role.name) || ur.name;
                    }
                }["useAccessControl.useCallback[loadAccessInfo]"]).filter(Boolean)) || [];
                const permissions = (profile === null || profile === void 0 ? void 0 : (_profile_permissions = profile.permissions) === null || _profile_permissions === void 0 ? void 0 : _profile_permissions.map({
                    "useAccessControl.useCallback[loadAccessInfo]": (up)=>{
                        var _up_permission;
                        return typeof up === 'string' ? up : ((_up_permission = up.permission) === null || _up_permission === void 0 ? void 0 : _up_permission.name) || up.name;
                    }
                }["useAccessControl.useCallback[loadAccessInfo]"]).filter(Boolean)) || [];
                let hasActiveSubscription = false;
                let subscription = null;
                const features = [];
                if (profile === null || profile === void 0 ? void 0 : profile.id) {
                    try {
                        const billing = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["billingService"].getMyBilling();
                        subscription = billing.subscription;
                        hasActiveSubscription = !!subscription;
                        features.push(...await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["billingService"].getMyFeatures());
                    } catch (e) {
                        hasActiveSubscription = false;
                    }
                }
                setAccessInfo({
                    roles,
                    permissions,
                    features,
                    hasActiveSubscription,
                    subscription
                });
            } catch (e) {
                setAccessInfo({
                    roles: [],
                    permissions: [],
                    features: [],
                    hasActiveSubscription: false,
                    subscription: null
                });
            } finally{
                setLoading(false);
            }
        }
    }["useAccessControl.useCallback[loadAccessInfo]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useAccessControl.useEffect": ()=>{
            loadAccessInfo();
        }
    }["useAccessControl.useEffect"], [
        loadAccessInfo
    ]);
    const hasAccess = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useAccessControl.useCallback[hasAccess]": (requirements)=>{
            if (requirements.role) {
                const required = Array.isArray(requirements.role) ? requirements.role : [
                    requirements.role
                ];
                if (!required.some({
                    "useAccessControl.useCallback[hasAccess]": (r)=>accessInfo.roles.includes(r)
                }["useAccessControl.useCallback[hasAccess]"])) return false;
            }
            if (requirements.permission) {
                const required = Array.isArray(requirements.permission) ? requirements.permission : [
                    requirements.permission
                ];
                if (!required.some({
                    "useAccessControl.useCallback[hasAccess]": (p)=>accessInfo.permissions.includes(p)
                }["useAccessControl.useCallback[hasAccess]"])) return false;
            }
            if (requirements.feature) {
                const required = Array.isArray(requirements.feature) ? requirements.feature : [
                    requirements.feature
                ];
                if (!required.some({
                    "useAccessControl.useCallback[hasAccess]": (f)=>accessInfo.features.includes(f)
                }["useAccessControl.useCallback[hasAccess]"])) return false;
            }
            if (requirements.requireSubscription && !accessInfo.hasActiveSubscription) return false;
            return true;
        }
    }["useAccessControl.useCallback[hasAccess]"], [
        accessInfo
    ]);
    return {
        ...accessInfo,
        loading,
        hasAccess,
        refresh: loadAccessInfo
    };
}
_s(useAccessControl, "hC0vAJykrQb0f+wg5L8kq/MgCHY=");
const __TURBOPACK__default__export__ = useAccessControl;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useSubscriptionUpgradeModal.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "STUDY_FEATURE_KEYS",
    ()=>STUDY_FEATURE_KEYS,
    "useStudyFeatureGate",
    ()=>useStudyFeatureGate,
    "useSubscriptionUpgradeModal",
    ()=>useSubscriptionUpgradeModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$SubscriptionUpgradeModal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/SubscriptionUpgradeModal.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/api-http-error.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useAccessControl$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/hooks/useAccessControl.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const STUDY_FEATURE_KEYS = {
    questionBank: "qbank.access",
    flashcards: "study.flashcards",
    notes: "study.notes",
    planner: "study.planner",
    createTest: "qbank.access"
};
function useSubscriptionUpgradeModal(defaultFeatureLabel) {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [featureLabel, setFeatureLabel] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(defaultFeatureLabel);
    const openUpgrade = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSubscriptionUpgradeModal.useCallback[openUpgrade]": (label)=>{
            setFeatureLabel(label !== null && label !== void 0 ? label : defaultFeatureLabel);
            setOpen(true);
        }
    }["useSubscriptionUpgradeModal.useCallback[openUpgrade]"], [
        defaultFeatureLabel
    ]);
    const handleSubscriptionError = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useSubscriptionUpgradeModal.useCallback[handleSubscriptionError]": (error, label)=>{
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["isSubscriptionUpgradeRequiredError"])(error)) {
                openUpgrade(label);
                return true;
            }
            return false;
        }
    }["useSubscriptionUpgradeModal.useCallback[handleSubscriptionError]"], [
        openUpgrade
    ]);
    const UpgradeModal = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$SubscriptionUpgradeModal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["SubscriptionUpgradeModal"], {
        open: open,
        onOpenChange: setOpen,
        featureLabel: featureLabel
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/hooks/useSubscriptionUpgradeModal.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
    return {
        openUpgrade,
        handleSubscriptionError,
        UpgradeModal,
        isOpen: open,
        setOpen
    };
}
_s(useSubscriptionUpgradeModal, "JyGM9x+z8TvdE7cBgaH61QYys9s=");
function useStudyFeatureGate(featureKey, featureLabel) {
    _s1();
    const { hasAccess, loading, hasActiveSubscription } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useAccessControl$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["default"])();
    const upgrade = useSubscriptionUpgradeModal(featureLabel);
    const ensureAccess = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useStudyFeatureGate.useCallback[ensureAccess]": (options)=>{
            if (loading) return false;
            if (!hasAccess({
                feature: featureKey
            })) {
                upgrade.openUpgrade();
                return false;
            }
            if ((options === null || options === void 0 ? void 0 : options.requireSubscription) && !hasActiveSubscription) {
                upgrade.openUpgrade();
                return false;
            }
            return true;
        }
    }["useStudyFeatureGate.useCallback[ensureAccess]"], [
        hasAccess,
        featureKey,
        loading,
        hasActiveSubscription,
        upgrade
    ]);
    return {
        ...upgrade,
        ensureAccess,
        loading,
        hasAccess: hasAccess({
            feature: featureKey
        }),
        hasActiveSubscription
    };
}
_s1(useStudyFeatureGate, "fsr8ZhjOngAFZ/a/ZdiRt2SwhBM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useAccessControl$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["default"],
        useSubscriptionUpgradeModal
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/hooks/useBillingFeatures.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "useBillingFeatures",
    ()=>useBillingFeatures
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/billing/billing.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
function useBillingFeatures() {
    _s();
    const [features, setFeatures] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useBillingFeatures.useEffect": ()=>{
            let cancelled = false;
            __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["billingService"].getMyFeatures().then({
                "useBillingFeatures.useEffect": (f)=>{
                    if (!cancelled) setFeatures(f);
                }
            }["useBillingFeatures.useEffect"]).catch({
                "useBillingFeatures.useEffect": ()=>{
                    if (!cancelled) setFeatures([]);
                }
            }["useBillingFeatures.useEffect"]).finally({
                "useBillingFeatures.useEffect": ()=>{
                    if (!cancelled) setLoading(false);
                }
            }["useBillingFeatures.useEffect"]);
            return ({
                "useBillingFeatures.useEffect": ()=>{
                    cancelled = true;
                }
            })["useBillingFeatures.useEffect"];
        }
    }["useBillingFeatures.useEffect"], []);
    const entitlements = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useBillingFeatures.useMemo[entitlements]": ()=>{
            const map = {};
            for (const key of features){
                map[key] = {
                    enabled: true
                };
            }
            return map;
        }
    }["useBillingFeatures.useMemo[entitlements]"], [
        features
    ]);
    return {
        features,
        entitlements,
        loading
    };
}
_s(useBillingFeatures, "oXMrvBwWSutXuvNOGqla0zkYHCo=");
const __TURBOPACK__default__export__ = useBillingFeatures;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=frontent-next_src_hooks_339d733d._.js.map