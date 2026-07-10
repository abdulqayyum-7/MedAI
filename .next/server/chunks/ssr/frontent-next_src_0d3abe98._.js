module.exports = [
"[project]/frontent-next/src/hooks/useBilling.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useBilling",
    ()=>useBilling,
    "useBillingPlans",
    ()=>useBillingPlans
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/billing/billing.service.ts [ssr] (ecmascript)");
;
;
function useBilling() {
    const [summary, setSummary] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const refresh = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
        setLoading(true);
        setError(null);
        try {
            const data = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["billingService"].getMyBilling();
            setSummary(data);
        } catch (e) {
            setError(e?.message ?? "Failed to load billing");
        } finally{
            setLoading(false);
        }
    }, []);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        refresh();
    }, [
        refresh
    ]);
    return {
        summary,
        loading,
        error,
        refresh
    };
}
function useBillingPlans(publicOnly = true) {
    const [plans, setPlans] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const load = async ()=>{
            setLoading(true);
            try {
                const data = publicOnly ? await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["billingService"].getPublicPlans() : await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["billingService"].getAdminPlans();
                setPlans(data);
            } finally{
                setLoading(false);
            }
        };
        load();
    }, [
        publicOnly
    ]);
    return {
        plans,
        loading
    };
}
}),
"[project]/frontent-next/src/hooks/useConfirm.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useConfirm",
    ()=>useConfirm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$ConfirmContext$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/contexts/ConfirmContext.tsx [ssr] (ecmascript)");
;
const useConfirm = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$ConfirmContext$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["useConfirm"];
}),
"[project]/frontent-next/src/hooks/useUsers.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$users$2f$users$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/users/users.service.ts [ssr] (ecmascript)");
;
;
const useUsers = (initialFilters = {})=>{
    const [users, setUsers] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "createdAt",
        sortOrder: "desc",
        ...initialFilters
    });
    const usersService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$users$2f$users$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["UsersService"](), []);
    const fetchUsers = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        usersService,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchUsers();
    }, [
        fetchUsers
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((newFilters)=>{
        setFilters((prev)=>({
                ...prev,
                ...newFilters
            }));
    }, []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        fetchUsers();
    }, [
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
const __TURBOPACK__default__export__ = useUsers;
}),
"[project]/frontent-next/src/hooks/useUserStats.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$users$2f$users$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/users/users.service.ts [ssr] (ecmascript)");
;
;
const useUserStats = ()=>{
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const usersService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$users$2f$users$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["UsersService"](), []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        usersService
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchStats();
    }, [
        fetchStats
    ]);
    const refetch = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        fetchStats();
    }, [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch
    };
};
const __TURBOPACK__default__export__ = useUserStats;
}),
"[project]/frontent-next/src/hooks/useActivityLogs.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$admin$2f$activity$2d$logs$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/admin/activity-logs.service.ts [ssr] (ecmascript)");
;
;
const useActivityLogs = (initialFilters = {})=>{
    const [logs, setLogs] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [exporting, setExporting] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [filterOptions, setFilterOptions] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({
        page: 1,
        limit: 25,
        sortBy: "createdAt",
        sortOrder: "desc",
        ...initialFilters
    });
    const service = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$admin$2f$activity$2d$logs$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["ActivityLogsService"](), []);
    const fetchLogs = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        service,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchLogs();
    }, [
        fetchLogs
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        service.getFilterOptions().then(setFilterOptions).catch(()=>undefined);
    }, [
        service
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((newFilters)=>{
        setFilters((prev)=>({
                ...prev,
                ...newFilters
            }));
    }, []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        fetchLogs();
    }, [
        fetchLogs
    ]);
    const exportCsv = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
        try {
            setExporting(true);
            const blob = await service.exportCsv(filters);
            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `activity-logs-${new Date().toISOString().slice(0, 10)}.csv`;
            document.body.appendChild(link);
            link.click();
            link.remove();
            URL.revokeObjectURL(url);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to export logs");
        } finally{
            setExporting(false);
        }
    }, [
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
const __TURBOPACK__default__export__ = useActivityLogs;
}),
"[project]/frontent-next/src/hooks/useActivityLogStats.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>useActivityLogStats
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$admin$2f$activity$2d$logs$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/admin/activity-logs.service.ts [ssr] (ecmascript)");
;
;
function useActivityLogStats() {
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const service = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$admin$2f$activity$2d$logs$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["ActivityLogsService"](), []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        service
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchStats();
    }, [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
}
}),
"[project]/frontent-next/src/hooks/useRoles.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$roles$2f$roles$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/roles/roles.service.ts [ssr] (ecmascript)");
;
;
const useRoles = (initialFilters = {})=>{
    const [roles, setRoles] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "createdAt",
        sortOrder: "desc",
        ...initialFilters
    });
    const rolesService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$roles$2f$roles$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["RolesService"](), []);
    const fetchRoles = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        rolesService,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchRoles();
    }, [
        fetchRoles
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((newFilters)=>{
        setFilters((prev)=>({
                ...prev,
                ...newFilters
            }));
    }, []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        fetchRoles();
    }, [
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
const __TURBOPACK__default__export__ = useRoles;
}),
"[project]/frontent-next/src/hooks/useRoleStats.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$roles$2f$roles$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/roles/roles.service.ts [ssr] (ecmascript)");
;
;
const useRoleStats = ()=>{
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const rolesService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$roles$2f$roles$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["RolesService"](), []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        rolesService
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchStats();
    }, [
        fetchStats
    ]);
    const refetch = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        fetchStats();
    }, [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch
    };
};
const __TURBOPACK__default__export__ = useRoleStats;
}),
"[project]/frontent-next/src/hooks/useCategories.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$categories$2f$categories$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/categories/categories.service.ts [ssr] (ecmascript)");
;
;
const useCategories = (initialFilters = {})=>{
    const [categories, setCategories] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "order",
        sortOrder: "asc",
        ...initialFilters
    });
    const service = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$categories$2f$categories$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["CategoriesService"](), []);
    const fetchCategories = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        service,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchCategories();
    }, [
        fetchCategories
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((newFilters)=>{
        setFilters((prev)=>({
                ...prev,
                ...newFilters
            }));
    }, []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        fetchCategories();
    }, [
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
const __TURBOPACK__default__export__ = useCategories;
}),
"[project]/frontent-next/src/hooks/useCategoryStats.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$categories$2f$categories$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/categories/categories.service.ts [ssr] (ecmascript)");
;
;
const useCategoryStats = ()=>{
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const categoriesService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$categories$2f$categories$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["CategoriesService"](), []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        categoriesService
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchStats();
    }, [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
};
const __TURBOPACK__default__export__ = useCategoryStats;
}),
"[project]/frontent-next/src/hooks/useContentManagementDestructiveActions.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useContentManagementDestructiveActions",
    ()=>useContentManagementDestructiveActions
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useConfirm$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/hooks/useConfirm.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/use-toast.ts [ssr] (ecmascript)");
;
;
;
function useContentManagementDestructiveActions(options) {
    const { confirm } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useConfirm$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["useConfirm"])();
    const { toast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["useToast"])();
    const { entitySingular, entityPlural, deletePermanent, refetch, refetchStats } = options;
    const onDeletePermanent = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async (item)=>{
        const ok = await confirm({
            title: `Permanently delete ${entitySingular}?`,
            message: `This cannot be undone. The ${entitySingular} and any dependent data allowed by the server will be removed permanently.`,
            confirmText: "Delete permanently",
            variant: "danger"
        });
        if (!ok) return;
        try {
            await deletePermanent(item.id);
            toast({
                title: "Deleted",
                description: `The ${entitySingular} was permanently removed.`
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
    }, [
        confirm,
        toast,
        deletePermanent,
        refetch,
        refetchStats,
        entitySingular
    ]);
    const onBulkDeletePermanent = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async (ids)=>{
        if (ids.length === 0) return;
        const ok = await confirm({
            title: `Delete ${ids.length} ${ids.length === 1 ? entitySingular : entityPlural}?`,
            message: `Permanently remove ${ids.length} selected item(s). This cannot be undone.`,
            confirmText: "Delete all",
            variant: "danger"
        });
        if (!ok) return;
        let failed = 0;
        for (const id of ids){
            try {
                await deletePermanent(id);
            } catch  {
                failed += 1;
            }
        }
        if (failed === 0) {
            toast({
                title: "Deleted",
                description: `Removed ${ids.length} ${ids.length === 1 ? entitySingular : entityPlural}.`
            });
        } else {
            toast({
                variant: "destructive",
                title: "Some deletes failed",
                description: `${ids.length - failed} removed, ${failed} failed. Check dependencies or try again.`
            });
        }
        await refetch();
        if (refetchStats) await refetchStats();
    }, [
        confirm,
        toast,
        deletePermanent,
        refetch,
        refetchStats,
        entitySingular,
        entityPlural
    ]);
    return (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>({
            onDeletePermanent,
            onBulkDeletePermanent
        }), [
        onDeletePermanent,
        onBulkDeletePermanent
    ]);
}
}),
"[project]/frontent-next/src/hooks/useProducts.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$products$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/products/products.service.ts [ssr] (ecmascript)");
;
;
const useProducts = (initialFilters = {})=>{
    const [products, setProducts] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "createdAt",
        sortOrder: "desc",
        ...initialFilters
    });
    const productsService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$products$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["ProductsService"](), []);
    const fetchProducts = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        productsService,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchProducts();
    }, [
        fetchProducts
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((newFilters)=>{
        setFilters((prev)=>({
                ...prev,
                ...newFilters
            }));
    }, []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        fetchProducts();
    }, [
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
const __TURBOPACK__default__export__ = useProducts;
}),
"[project]/frontent-next/src/hooks/useProductStats.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$products$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/products/products.service.ts [ssr] (ecmascript)");
;
;
const useProductStats = ()=>{
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const productsService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$products$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["ProductsService"](), []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        productsService
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchStats();
    }, [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
};
const __TURBOPACK__default__export__ = useProductStats;
}),
"[project]/frontent-next/src/hooks/useSystems.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/systems/systems.service.ts [ssr] (ecmascript)");
;
;
const useSystems = (initialFilters = {})=>{
    const [systems, setSystems] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "order",
        sortOrder: "asc",
        ...initialFilters
    });
    const service = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["SystemsService"](), []);
    const fetchSystems = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        service,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchSystems();
    }, [
        fetchSystems
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((newFilters)=>{
        setFilters((prev)=>({
                ...prev,
                ...newFilters
            }));
    }, []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        fetchSystems();
    }, [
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
const __TURBOPACK__default__export__ = useSystems;
}),
"[project]/frontent-next/src/hooks/useSystemStats.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/systems/systems.service.ts [ssr] (ecmascript)");
;
;
const useSystemStats = ()=>{
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const systemsService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$systems$2f$systems$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["SystemsService"](), []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        systemsService
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchStats();
    }, [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
};
const __TURBOPACK__default__export__ = useSystemStats;
}),
"[project]/frontent-next/src/hooks/useProductSubtypes.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$product$2d$subtypes$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/products/product-subtypes.service.ts [ssr] (ecmascript)");
;
;
const useProductSubtypes = (initialFilters = {})=>{
    const [subtypes, setSubtypes] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "createdAt",
        sortOrder: "desc",
        ...initialFilters
    });
    const subtypesService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$product$2d$subtypes$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["ProductSubtypesService"](), []);
    const fetchSubtypes = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        subtypesService,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchSubtypes();
    }, [
        fetchSubtypes
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((newFilters)=>{
        setFilters((prev)=>({
                ...prev,
                ...newFilters
            }));
    }, []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        fetchSubtypes();
    }, [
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
const __TURBOPACK__default__export__ = useProductSubtypes;
}),
"[project]/frontent-next/src/hooks/useProductSubtypeStats.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$product$2d$subtypes$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/products/product-subtypes.service.ts [ssr] (ecmascript)");
;
;
const useProductSubtypeStats = ()=>{
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const subtypesService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$products$2f$product$2d$subtypes$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["ProductSubtypesService"](), []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        subtypesService
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchStats();
    }, [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
};
const __TURBOPACK__default__export__ = useProductSubtypeStats;
}),
"[project]/frontent-next/src/hooks/useTopics.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$topics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/content/topics.service.ts [ssr] (ecmascript)");
;
;
const useTopics = (initialFilters = {})=>{
    const [topics, setTopics] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "order",
        sortOrder: "asc",
        ...initialFilters
    });
    const topicsService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$topics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["TopicsService"](), []);
    const fetchTopics = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        topicsService,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchTopics();
    }, [
        fetchTopics
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((newFilters)=>{
        setFilters((prev)=>({
                ...prev,
                ...newFilters
            }));
    }, []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        fetchTopics();
    }, [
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
const __TURBOPACK__default__export__ = useTopics;
}),
"[project]/frontent-next/src/hooks/useTopicStats.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$topics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/content/topics.service.ts [ssr] (ecmascript)");
;
;
const useTopicStats = ()=>{
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const topicsService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$topics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["TopicsService"](), []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        topicsService
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchStats();
    }, [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
};
const __TURBOPACK__default__export__ = useTopicStats;
}),
"[project]/frontent-next/src/hooks/useSubtopics.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$subtopics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/content/subtopics.service.ts [ssr] (ecmascript)");
;
;
const useSubtopics = (initialFilters = {})=>{
    const [subtopics, setSubtopics] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "order",
        sortOrder: "asc",
        ...initialFilters
    });
    const service = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$subtopics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["SubtopicsService"](), []);
    const fetchSubtopics = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        service,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchSubtopics();
    }, [
        fetchSubtopics
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((newFilters)=>{
        setFilters((prev)=>({
                ...prev,
                ...newFilters
            }));
    }, []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        fetchSubtopics();
    }, [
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
const __TURBOPACK__default__export__ = useSubtopics;
}),
"[project]/frontent-next/src/hooks/useSubtopicStats.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$subtopics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/content/subtopics.service.ts [ssr] (ecmascript)");
;
;
const useSubtopicStats = ()=>{
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const subtopicsService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$content$2f$subtopics$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["SubtopicsService"](), []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        subtopicsService
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchStats();
    }, [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
};
const __TURBOPACK__default__export__ = useSubtopicStats;
}),
"[project]/frontent-next/src/hooks/useQuestionPapers.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$papers$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/assessments/question-papers.service.ts [ssr] (ecmascript)");
;
;
const useQuestionPapers = (initialFilters = {})=>{
    const [questionPapers, setQuestionPapers] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "createdAt",
        sortOrder: "desc",
        ...initialFilters
    });
    const questionPapersService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$papers$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["QuestionPapersService"](), []);
    const fetchQuestionPapers = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        questionPapersService,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchQuestionPapers();
    }, [
        fetchQuestionPapers
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((newFilters)=>{
        setFilters((prev)=>({
                ...prev,
                ...newFilters
            }));
    }, []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        fetchQuestionPapers();
    }, [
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
const __TURBOPACK__default__export__ = useQuestionPapers;
}),
"[project]/frontent-next/src/hooks/useQuestionPaperStats.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$papers$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/assessments/question-papers.service.ts [ssr] (ecmascript)");
;
;
const useQuestionPaperStats = ()=>{
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const questionPapersService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$papers$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["QuestionPapersService"](), []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        questionPapersService
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchStats();
    }, [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
};
const __TURBOPACK__default__export__ = useQuestionPaperStats;
}),
"[project]/frontent-next/src/hooks/useQuestionPaperQuestions.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$paper$2d$questions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/assessments/question-paper-questions.service.ts [ssr] (ecmascript)");
;
;
const useQuestionPaperQuestions = (initialFilters = {})=>{
    const [questionPaperQuestions, setQuestionPaperQuestions] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "order",
        sortOrder: "asc",
        ...initialFilters
    });
    const questionPaperQuestionsService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$paper$2d$questions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["QuestionPaperQuestionsService"](), []);
    const fetchQuestionPaperQuestions = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        questionPaperQuestionsService,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchQuestionPaperQuestions();
    }, [
        fetchQuestionPaperQuestions
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((newFilters)=>{
        setFilters((prev)=>({
                ...prev,
                ...newFilters
            }));
    }, []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        fetchQuestionPaperQuestions();
    }, [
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
const __TURBOPACK__default__export__ = useQuestionPaperQuestions;
}),
"[project]/frontent-next/src/hooks/useQuestionPaperQuestionStats.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$paper$2d$questions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/assessments/question-paper-questions.service.ts [ssr] (ecmascript)");
;
;
const useQuestionPaperQuestionStats = ()=>{
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const questionPaperQuestionsService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$assessments$2f$question$2d$paper$2d$questions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["QuestionPaperQuestionsService"](), []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        questionPaperQuestionsService
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchStats();
    }, [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
};
const __TURBOPACK__default__export__ = useQuestionPaperQuestionStats;
}),
"[project]/frontent-next/src/hooks/useQuestions.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/questions/questions.service.ts [ssr] (ecmascript)");
;
;
const useQuestions = (initialFilters = {})=>{
    const [questions, setQuestions] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "createdAt",
        sortOrder: "asc",
        ...initialFilters
    });
    const questionsService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["QuestionsService"](), []);
    const fetchQuestions = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        questionsService,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchQuestions();
    }, [
        fetchQuestions
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((newFilters)=>{
        setFilters((prev)=>({
                ...prev,
                ...newFilters
            }));
    }, []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        fetchQuestions();
    }, [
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
const __TURBOPACK__default__export__ = useQuestions;
}),
"[project]/frontent-next/src/hooks/useQuestionStats.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/questions/questions.service.ts [ssr] (ecmascript)");
;
;
const useQuestionStats = ()=>{
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const questionsService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$questions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["QuestionsService"](), []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        questionsService
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchStats();
    }, [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
};
const __TURBOPACK__default__export__ = useQuestionStats;
}),
"[project]/frontent-next/src/hooks/useQuestionChoices.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$question$2d$choices$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/questions/question-choices.service.ts [ssr] (ecmascript)");
;
;
const useQuestionChoices = (initialFilters = {})=>{
    const [questionChoices, setQuestionChoices] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [pagination, setPagination] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [filters, setFilters] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({
        page: 1,
        limit: 10,
        sortBy: "order",
        sortOrder: "asc",
        ...initialFilters
    });
    const questionChoicesService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$question$2d$choices$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["QuestionChoicesService"](), []);
    const fetchQuestionChoices = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        questionChoicesService,
        filters
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchQuestionChoices();
    }, [
        fetchQuestionChoices
    ]);
    const updateFilters = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((newFilters)=>{
        setFilters((prev)=>({
                ...prev,
                ...newFilters
            }));
    }, []);
    const refetch = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        fetchQuestionChoices();
    }, [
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
const __TURBOPACK__default__export__ = useQuestionChoices;
}),
"[project]/frontent-next/src/hooks/useQuestionChoiceStats.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$question$2d$choices$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/questions/question-choices.service.ts [ssr] (ecmascript)");
;
;
const useQuestionChoiceStats = ()=>{
    const [stats, setStats] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const questionChoicesService = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$questions$2f$question$2d$choices$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["QuestionChoicesService"](), []);
    const fetchStats = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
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
    }, [
        questionChoicesService
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchStats();
    }, [
        fetchStats
    ]);
    return {
        stats,
        loading,
        error,
        refetch: fetchStats
    };
};
const __TURBOPACK__default__export__ = useQuestionChoiceStats;
}),
"[project]/frontent-next/src/hooks/useAccessControl.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "useAccessControl",
    ()=>useAccessControl
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/billing/billing.service.ts [ssr] (ecmascript)");
;
;
;
function useAccessControl() {
    const [accessInfo, setAccessInfo] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({
        roles: [],
        permissions: [],
        features: [],
        hasActiveSubscription: false,
        subscription: null
    });
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    const loadAccessInfo = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(async ()=>{
        if (!__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["authService"].isAuthenticated()) {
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
            const profile = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["authService"].getProfile();
            const roles = profile?.roles?.map((ur)=>typeof ur === 'string' ? ur : ur.role?.name || ur.name).filter(Boolean) || [];
            const permissions = profile?.permissions?.map((up)=>typeof up === 'string' ? up : up.permission?.name || up.name).filter(Boolean) || [];
            let hasActiveSubscription = false;
            let subscription = null;
            const features = [];
            if (profile?.id) {
                try {
                    const billing = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["billingService"].getMyBilling();
                    subscription = billing.subscription;
                    hasActiveSubscription = !!subscription;
                    features.push(...await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["billingService"].getMyFeatures());
                } catch  {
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
        } catch  {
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
    }, []);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        loadAccessInfo();
    }, [
        loadAccessInfo
    ]);
    const hasAccess = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((requirements)=>{
        if (requirements.role) {
            const required = Array.isArray(requirements.role) ? requirements.role : [
                requirements.role
            ];
            if (!required.some((r)=>accessInfo.roles.includes(r))) return false;
        }
        if (requirements.permission) {
            const required = Array.isArray(requirements.permission) ? requirements.permission : [
                requirements.permission
            ];
            if (!required.some((p)=>accessInfo.permissions.includes(p))) return false;
        }
        if (requirements.feature) {
            const required = Array.isArray(requirements.feature) ? requirements.feature : [
                requirements.feature
            ];
            if (!required.some((f)=>accessInfo.features.includes(f))) return false;
        }
        if (requirements.requireSubscription && !accessInfo.hasActiveSubscription) return false;
        return true;
    }, [
        accessInfo
    ]);
    return {
        ...accessInfo,
        loading,
        hasAccess,
        refresh: loadAccessInfo
    };
}
const __TURBOPACK__default__export__ = useAccessControl;
}),
"[project]/frontent-next/src/hooks/useSubscriptionUpgradeModal.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "STUDY_FEATURE_KEYS",
    ()=>STUDY_FEATURE_KEYS,
    "useStudyFeatureGate",
    ()=>useStudyFeatureGate,
    "useSubscriptionUpgradeModal",
    ()=>useSubscriptionUpgradeModal
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$SubscriptionUpgradeModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/SubscriptionUpgradeModal.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/api-http-error.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useAccessControl$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/hooks/useAccessControl.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$SubscriptionUpgradeModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$SubscriptionUpgradeModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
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
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [featureLabel, setFeatureLabel] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(defaultFeatureLabel);
    const openUpgrade = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((label)=>{
        setFeatureLabel(label ?? defaultFeatureLabel);
        setOpen(true);
    }, [
        defaultFeatureLabel
    ]);
    const handleSubscriptionError = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((error, label)=>{
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["isSubscriptionUpgradeRequiredError"])(error)) {
            openUpgrade(label);
            return true;
        }
        return false;
    }, [
        openUpgrade
    ]);
    const UpgradeModal = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$SubscriptionUpgradeModal$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["SubscriptionUpgradeModal"], {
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
function useStudyFeatureGate(featureKey, featureLabel) {
    const { hasAccess, loading, hasActiveSubscription } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useAccessControl$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["default"])();
    const upgrade = useSubscriptionUpgradeModal(featureLabel);
    const ensureAccess = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((options)=>{
        if (loading) return false;
        if (!hasAccess({
            feature: featureKey
        })) {
            upgrade.openUpgrade();
            return false;
        }
        if (options?.requireSubscription && !hasActiveSubscription) {
            upgrade.openUpgrade();
            return false;
        }
        return true;
    }, [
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
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/hooks/useBillingFeatures.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "useBillingFeatures",
    ()=>useBillingFeatures
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/billing/billing.service.ts [ssr] (ecmascript)");
;
;
function useBillingFeatures() {
    const [features, setFeatures] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        let cancelled = false;
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$billing$2f$billing$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["billingService"].getMyFeatures().then((f)=>{
            if (!cancelled) setFeatures(f);
        }).catch(()=>{
            if (!cancelled) setFeatures([]);
        }).finally(()=>{
            if (!cancelled) setLoading(false);
        });
        return ()=>{
            cancelled = true;
        };
    }, []);
    const entitlements = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>{
        const map = {};
        for (const key of features){
            map[key] = {
                enabled: true
            };
        }
        return map;
    }, [
        features
    ]);
    return {
        features,
        entitlements,
        loading
    };
}
const __TURBOPACK__default__export__ = useBillingFeatures;
}),
"[project]/frontent-next/src/data/mockData.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Mock data for development and testing
__turbopack_context__.s([
    "MOCK_ALERTS",
    ()=>MOCK_ALERTS,
    "MOCK_CHAT_ROOMS",
    ()=>MOCK_CHAT_ROOMS,
    "MOCK_MESSAGES",
    ()=>MOCK_MESSAGES,
    "MOCK_NOTIFICATIONS",
    ()=>MOCK_NOTIFICATIONS,
    "MOCK_PAYMENT_METHODS",
    ()=>MOCK_PAYMENT_METHODS,
    "MOCK_STATS",
    ()=>MOCK_STATS,
    "MOCK_USERS",
    ()=>MOCK_USERS,
    "getMockUser",
    ()=>getMockUser,
    "validateMockCredentials",
    ()=>validateMockCredentials
]);
// import { LocationData } from "../app/types/location";
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$car$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Car$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/car.js [ssr] (ecmascript) <export default as Car>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [ssr] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/credit-card.js [ssr] (ecmascript) <export default as CreditCard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/users.js [ssr] (ecmascript) <export default as Users>");
;
const MOCK_USERS = {
    "student@clinicallab.test": {
        password: "password123",
        user: {
            id: "1",
            email: "student@clinicallab.test",
            name: "Alex Student",
            firstName: "Alex",
            lastName: "Student",
            roles: [
                "STUDENT"
            ],
            avatar: undefined,
            isActive: true
        }
    },
    "faculty@clinicallab.test": {
        password: "password123",
        user: {
            id: "2",
            email: "faculty@clinicallab.test",
            name: "Faculty Member",
            firstName: "Faculty",
            lastName: "Member",
            roles: [
                "FACULTY"
            ],
            avatar: undefined,
            isActive: true
        }
    },
    "admin@clinicallab.test": {
        password: "password123",
        user: {
            id: "3",
            email: "admin@clinicallab.test",
            name: "Org Admin",
            firstName: "Org",
            lastName: "Admin",
            roles: [
                "ADMIN"
            ],
            avatar: undefined,
            isActive: true
        }
    },
    "superadmin@clinicallab.test": {
        password: "password123",
        user: {
            id: "4",
            email: "superadmin@clinicallab.test",
            name: "Super Admin",
            firstName: "Super",
            lastName: "Admin",
            roles: [
                "SUPERADMIN"
            ],
            avatar: undefined,
            isActive: true
        }
    },
    "institution@clinicallab.test": {
        password: "password123",
        user: {
            id: "5",
            email: "institution@clinicallab.test",
            name: "Institution Manager",
            firstName: "Institution",
            lastName: "Manager",
            roles: [
                "INSTITUTION_MANAGER"
            ],
            avatar: undefined,
            isActive: true
        }
    }
};
const MOCK_STATS = [
    {
        id: "active-rides",
        label: "Active Rides",
        value: 127,
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$car$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Car$3e$__["Car"],
        color: "text-blue-600",
        bgColor: "bg-white",
        textColor: "text-gray-900"
    },
    {
        id: "pending-requests",
        label: "Pending Requests",
        value: 8,
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"],
        color: "text-red-600",
        bgColor: "bg-white",
        textColor: "text-red-600"
    },
    {
        id: "todays-earnings",
        label: "Today's Earnings",
        value: "$1,234",
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__["CreditCard"],
        color: "text-green-600",
        bgColor: "bg-white",
        textColor: "text-green-600"
    },
    {
        id: "online-drivers",
        label: "Online Drivers",
        value: 45,
        icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
        color: "text-purple-600",
        bgColor: "bg-white",
        textColor: "text-purple-600"
    }
];
const MOCK_ALERTS = [
    {
        id: "1",
        passenger: "John Smith",
        type: "Ride Issue",
        message: "Driver reported passenger issue",
        time: "10 minutes ago",
        severity: "high"
    },
    {
        id: "2",
        passenger: "Sarah Wilson",
        type: "Payment Failed",
        message: "Payment method declined",
        time: "30 minutes ago",
        severity: "medium"
    },
    {
        id: "3",
        passenger: "Robert Davis",
        type: "Vehicle Issue",
        message: "Driver reported vehicle problem",
        time: "1 hour ago",
        severity: "low"
    }
];
const getMockUser = (email)=>{
    const mockUserData = MOCK_USERS[email];
    return mockUserData ? mockUserData.user : null;
};
const MOCK_CHAT_ROOMS = [
    {
        id: "1",
        type: "RIDE",
        participants: [
            "1",
            "2"
        ],
        rideId: "1",
        title: "Ride to Airport",
        unreadCount: 2,
        isActive: true,
        createdAt: new Date(Date.now() - 3600000).toISOString(),
        updatedAt: new Date(Date.now() - 300000).toISOString(),
        lastMessage: {
            id: "msg6",
            chatRoomId: "1",
            senderId: "2",
            type: "LOCATION",
            content: "Current location",
            metadata: {
                location: {
                    latitude: 37.7749,
                    longitude: -122.4194,
                    address: "123 Market St, San Francisco, CA 94102"
                }
            },
            isRead: false,
            createdAt: new Date(Date.now() - 30000).toISOString(),
            updatedAt: new Date(Date.now() - 30000).toISOString(),
            sender: {
                id: "2",
                firstName: "Faculty",
                lastName: "Member",
                email: "faculty@clinicallab.test",
                phone: "+10000000003",
                isActive: true,
                createdAt: new Date(Date.now() - 1800000).toISOString(),
                updatedAt: new Date(Date.now() - 1800000).toISOString()
            }
        }
    },
    {
        id: "2",
        type: "SUPPORT",
        participants: [
            "1",
            "2"
        ],
        title: "Payment Issue Support",
        unreadCount: 0,
        isActive: true,
        createdAt: new Date(Date.now() - 7200000).toISOString(),
        updatedAt: new Date(Date.now() - 1800000).toISOString(),
        lastMessage: {
            id: "msg2",
            chatRoomId: "2",
            senderId: "2",
            type: "TEXT",
            content: "Your payment has been processed successfully",
            isRead: true,
            createdAt: new Date(Date.now() - 1800000).toISOString(),
            updatedAt: new Date(Date.now() - 1800000).toISOString(),
            sender: {
                id: "2",
                firstName: "Faculty",
                lastName: "Member",
                email: "faculty@clinicallab.test",
                phone: "+10000000003",
                isActive: true,
                createdAt: new Date(Date.now() - 1800000).toISOString(),
                updatedAt: new Date(Date.now() - 1800000).toISOString()
            }
        }
    },
    {
        id: "3",
        type: "GENERAL",
        participants: [
            "1",
            "3"
        ],
        title: "General Inquiry",
        unreadCount: 1,
        isActive: true,
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        updatedAt: new Date(Date.now() - 600000).toISOString(),
        lastMessage: {
            id: "msg7",
            chatRoomId: "3",
            senderId: "3",
            type: "FILE",
            content: "https://example.com/receipt.pdf",
            metadata: {
                fileName: "course_outline.pdf",
                fileSize: 245760
            },
            isRead: true,
            createdAt: new Date(Date.now() - 900000).toISOString(),
            updatedAt: new Date(Date.now() - 900000).toISOString(),
            sender: {
                id: "3",
                firstName: "Org",
                lastName: "Admin",
                email: "admin@clinicallab.test",
                phone: "+10000000002",
                isActive: true,
                createdAt: new Date(Date.now() - 1800000).toISOString(),
                updatedAt: new Date(Date.now() - 1800000).toISOString()
            }
        }
    }
];
const MOCK_MESSAGES = [
    {
        id: "msg1",
        chatRoomId: "1",
        senderId: "2",
        type: "TEXT",
        content: "I'm 5 minutes away from your pickup location",
        isRead: false,
        createdAt: new Date(Date.now() - 300000).toISOString(),
        updatedAt: new Date(Date.now() - 300000).toISOString(),
        sender: {
            id: "2",
            firstName: "Faculty",
            lastName: "Member",
            email: "faculty@clinicallab.test",
            phone: "+10000000003",
            isActive: true,
            createdAt: new Date(Date.now() - 1800000).toISOString(),
            updatedAt: new Date(Date.now() - 1800000).toISOString()
        }
    },
    {
        id: "msg2",
        chatRoomId: "1",
        senderId: "1",
        type: "TEXT",
        content: "Perfect, I'll be waiting outside the main entrance",
        isRead: true,
        createdAt: new Date(Date.now() - 240000).toISOString(),
        updatedAt: new Date(Date.now() - 240000).toISOString(),
        sender: {
            id: "1",
            firstName: "Alex",
            lastName: "Student",
            email: "student@clinicallab.test",
            phone: "+10000000004",
            isActive: true,
            createdAt: new Date(Date.now() - 1800000).toISOString(),
            updatedAt: new Date(Date.now() - 1800000).toISOString()
        }
    },
    {
        id: "msg3",
        chatRoomId: "1",
        senderId: "2",
        type: "TEXT",
        content: "I've arrived! Look for the blue Toyota Camry",
        isRead: false,
        createdAt: new Date(Date.now() - 120000).toISOString(),
        updatedAt: new Date(Date.now() - 120000).toISOString(),
        sender: {
            id: "2",
            firstName: "Faculty",
            lastName: "Member",
            email: "faculty@clinicallab.test",
            phone: "+10000000003",
            isActive: true,
            createdAt: new Date(Date.now() - 1800000).toISOString(),
            updatedAt: new Date(Date.now() - 1800000).toISOString()
        }
    },
    {
        id: "msg4",
        chatRoomId: "2",
        senderId: "2",
        type: "TEXT",
        content: "Your payment has been processed successfully",
        isRead: true,
        createdAt: new Date(Date.now() - 1800000).toISOString(),
        updatedAt: new Date(Date.now() - 1800000).toISOString(),
        sender: {
            id: "2",
            firstName: "Faculty",
            lastName: "Member",
            email: "faculty@clinicallab.test",
            phone: "+10000000003",
            isActive: true,
            createdAt: new Date(Date.now() - 1800000).toISOString(),
            updatedAt: new Date(Date.now() - 1800000).toISOString()
        }
    },
    {
        id: "msg5",
        chatRoomId: "1",
        senderId: "2",
        type: "IMAGE",
        content: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop",
        metadata: {
            fileName: "car_photo.jpg"
        },
        isRead: false,
        createdAt: new Date(Date.now() - 60000).toISOString(),
        updatedAt: new Date(Date.now() - 60000).toISOString(),
        sender: {
            id: "2",
            firstName: "Faculty",
            lastName: "Member",
            email: "faculty@clinicallab.test",
            phone: "+10000000003",
            isActive: true,
            createdAt: new Date(Date.now() - 1800000).toISOString(),
            updatedAt: new Date(Date.now() - 1800000).toISOString()
        }
    }
];
const MOCK_NOTIFICATIONS = [
    {
        id: "1",
        userId: "1",
        type: "RIDE_UPDATE",
        title: "Session reminder",
        message: "Your study group session starts in 5 minutes",
        data: {
            sessionId: "1"
        },
        isRead: false,
        createdAt: new Date(Date.now() - 300000).toISOString(),
        user: {
            id: "1",
            firstName: "Alex",
            lastName: "Student",
            email: "student@clinicallab.test",
            phone: "+10000000004",
            isActive: true,
            createdAt: new Date(Date.now() - 1800000).toISOString(),
            updatedAt: new Date(Date.now() - 1800000).toISOString()
        }
    },
    {
        id: "2",
        userId: "1",
        type: "PAYMENT_SUCCESS",
        title: "Payment Successful",
        message: "Your payment of $25.50 has been processed",
        data: {
            amount: 25.5,
            orderId: "1"
        },
        isRead: false,
        createdAt: new Date(Date.now() - 1800000).toISOString(),
        user: {
            id: "1",
            firstName: "Alex",
            lastName: "Student",
            email: "student@clinicallab.test",
            phone: "+10000000004",
            isActive: true,
            createdAt: new Date(Date.now() - 1800000).toISOString(),
            updatedAt: new Date(Date.now() - 1800000).toISOString()
        }
    }
];
const MOCK_PAYMENT_METHODS = [
    {
        id: "pm_1",
        userId: "user_1",
        type: "CARD",
        provider: "Visa",
        providerId: "vis_123456789",
        isDefault: true,
        isActive: true,
        metadata: {
            last4: "4242",
            brand: "Visa",
            expiryMonth: 12,
            expiryYear: 2025,
            holderName: "Alex Student"
        },
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        updatedAt: new Date(Date.now() - 86400000).toISOString()
    },
    {
        id: "pm_2",
        userId: "user_1",
        type: "CARD",
        provider: "Mastercard",
        providerId: "mc_987654321",
        isDefault: false,
        isActive: true,
        metadata: {
            last4: "5555",
            brand: "Mastercard",
            expiryMonth: 8,
            expiryYear: 2026,
            holderName: "Alex Student"
        },
        createdAt: new Date(Date.now() - 172800000).toISOString(),
        updatedAt: new Date(Date.now() - 172800000).toISOString()
    },
    {
        id: "pm_3",
        userId: "user_1",
        type: "WALLET",
        provider: "PayPal",
        providerId: "pp_456789123",
        isDefault: false,
        isActive: true,
        metadata: {
            holderName: "student@clinicallab.test"
        },
        createdAt: new Date(Date.now() - 259200000).toISOString(),
        updatedAt: new Date(Date.now() - 259200000).toISOString()
    },
    {
        id: "pm_4",
        userId: "user_2",
        type: "CARD",
        provider: "American Express",
        providerId: "amex_111222333",
        isDefault: true,
        isActive: true,
        metadata: {
            last4: "1234",
            brand: "American Express",
            expiryMonth: 6,
            expiryYear: 2027,
            holderName: "Sarah Johnson"
        },
        createdAt: new Date(Date.now() - 345600000).toISOString(),
        updatedAt: new Date(Date.now() - 345600000).toISOString()
    },
    {
        id: "pm_5",
        userId: "user_3",
        type: "BANK_TRANSFER",
        provider: "Chase Bank",
        providerId: "chase_444555666",
        isDefault: true,
        isActive: true,
        metadata: {
            last4: "7890",
            bankName: "Chase Bank",
            accountType: "Checking",
            holderName: "Mike Wilson"
        },
        createdAt: new Date(Date.now() - 432000000).toISOString(),
        updatedAt: new Date(Date.now() - 432000000).toISOString()
    }
];
const validateMockCredentials = (email, password)=>{
    const mockUserData = MOCK_USERS[email];
    return mockUserData ? mockUserData.password === password : false;
};
}),
];

//# sourceMappingURL=frontent-next_src_0d3abe98._.js.map