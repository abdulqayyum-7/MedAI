module.exports = [
"[project]/frontent-next/src/app/config/app-shell.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Shared page shell + glass surfaces (My Subscription / Achievements pattern).
 * Use with `cn()` from `@/shared/utils/cn`.
 */ /** Full-page vertical gradient — light and dark */ __turbopack_context__.s([
    "APP_GLASS_CARD",
    ()=>APP_GLASS_CARD,
    "APP_PAGE_PADDING",
    ()=>APP_PAGE_PADDING,
    "APP_PAGE_SHELL",
    ()=>APP_PAGE_SHELL
]);
const APP_PAGE_SHELL = "min-h-screen w-full bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950";
const APP_PAGE_PADDING = "w-full px-4 pb-10 pt-6 sm:px-6 lg:px-10";
const APP_GLASS_CARD = "border-slate-200/90 shadow-sm dark:border-white/10 dark:bg-white/5 dark:backdrop-blur-md";
}),
"[project]/frontent-next/src/app/config/tables/user-table.config.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "userTableConfig",
    ()=>userTableConfig
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$image$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/image.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/users.js [ssr] (ecmascript) <export default as Users>");
;
;
;
/**
 * Column definitions for User table
 */ const userColumns = [
    {
        key: "firstName",
        label: "User",
        sortable: true,
        sortKey: "firstName",
        render: (value, row)=>{
            const displayName = `${row.firstName} ${row.lastName}`;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex-shrink-0 h-10 w-10",
                        children: row.avatar ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$image$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                            className: "h-10 w-10 rounded-full",
                            src: row.avatar,
                            alt: displayName,
                            width: 40,
                            height: 40,
                            unoptimized: true
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/config/tables/user-table.config.tsx",
                            lineNumber: 28,
                            columnNumber: 15
                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                                className: "h-5 w-5 text-gray-400"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/config/tables/user-table.config.tsx",
                                lineNumber: 38,
                                columnNumber: 17
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/config/tables/user-table.config.tsx",
                            lineNumber: 37,
                            columnNumber: 15
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/user-table.config.tsx",
                        lineNumber: 26,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "ml-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "text-sm font-medium text-gray-900",
                                children: displayName
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/config/tables/user-table.config.tsx",
                                lineNumber: 43,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "text-sm text-gray-500",
                                children: row.email
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/config/tables/user-table.config.tsx",
                                lineNumber: 46,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/config/tables/user-table.config.tsx",
                        lineNumber: 42,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/user-table.config.tsx",
                lineNumber: 25,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "email",
        label: "Contact",
        sortable: true,
        render: (value, row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "text-sm text-gray-900",
                        children: row.phone || "No phone"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/user-table.config.tsx",
                        lineNumber: 58,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "text-sm text-gray-500",
                        children: row.email
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/user-table.config.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/user-table.config.tsx",
                lineNumber: 57,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "roles",
        label: "Role",
        sortable: true,
        sortKey: "role",
        render: (value)=>{
            const role = value?.[0]?.role?.name || "USER";
            const getRoleColor = (role)=>{
                switch(role){
                    case "SUPERADMIN":
                        return "bg-violet-100 text-violet-900";
                    case "ADMIN":
                        return "bg-purple-100 text-purple-800";
                    case "FACULTY":
                        return "bg-emerald-100 text-emerald-900";
                    case "STUDENT":
                        return "bg-blue-100 text-blue-800";
                    case "INSTITUTION_MANAGER":
                        return "bg-amber-100 text-amber-900";
                    default:
                        return "bg-gray-100 text-gray-800";
                }
            };
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRoleColor(role)}`,
                children: role.replace("_", " ")
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/user-table.config.tsx",
                lineNumber: 87,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "isActive",
        label: "Status",
        sortable: true,
        render: (value)=>{
            const getStatusColor = (isActive)=>{
                return isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800";
            };
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(value)}`,
                children: value ? "Active" : "Inactive"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/user-table.config.tsx",
                lineNumber: 108,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "createdAt",
        label: "Created",
        sortable: true,
        render: (value)=>{
            return new Intl.DateTimeFormat("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            }).format(new Date(value));
        }
    }
];
/**
 * Filter configuration for User table
 */ const userFilterConfig = {
    fields: [
        {
            key: "status",
            label: "Status",
            type: "select",
            options: [
                {
                    value: "ACTIVE",
                    label: "Active"
                },
                {
                    value: "INACTIVE",
                    label: "Inactive"
                }
            ]
        },
        {
            key: "role",
            label: "Role",
            type: "select",
            options: [
                {
                    value: "SUPERADMIN",
                    label: "Super admin"
                },
                {
                    value: "ADMIN",
                    label: "Admin"
                },
                {
                    value: "FACULTY",
                    label: "Faculty"
                },
                {
                    value: "STUDENT",
                    label: "Student"
                },
                {
                    value: "INSTITUTION_MANAGER",
                    label: "Institution manager"
                }
            ]
        },
        {
            key: "dateFrom",
            label: "Date",
            type: "dateRange"
        }
    ],
    layout: "grid",
    showActiveFilters: true
};
/**
 * Stats configuration for User table
 */ const getUserStats = async ()=>{
    const { UsersService } = await __turbopack_context__.A("[project]/frontent-next/src/app/services/users/users.service.ts [ssr] (ecmascript, async loader)");
    const service = new UsersService();
    return service.getUserStats();
};
const userStatsConfig = {
    cards: [
        {
            key: "total",
            label: "Total Users",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/user-table.config.tsx",
                lineNumber: 184,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.total || 0
        },
        {
            key: "active",
            label: "Active Users",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/user-table.config.tsx",
                lineNumber: 190,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.active || 0
        },
        {
            key: "inactive",
            label: "Inactive Users",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/user-table.config.tsx",
                lineNumber: 196,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.inactive || 0
        },
        {
            key: "pending",
            label: "Pending Users",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/user-table.config.tsx",
                lineNumber: 202,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.pending || 0
        }
    ],
    getStats: getUserStats
};
const userTableConfig = {
    title: "User Management",
    description: "Manage system users and their permissions",
    columns: userColumns,
    filterConfig: userFilterConfig,
    stats: userStatsConfig,
    emptyStateIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"], {
        className: "mx-auto h-12 w-12 text-gray-400 mb-4"
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/config/tables/user-table.config.tsx",
        lineNumber: 218,
        columnNumber: 19
    }, ("TURBOPACK compile-time value", void 0)),
    emptyStateMessage: "No users found",
    addButtonLabel: "Add User"
};
}),
"[project]/frontent-next/src/app/config/tables/role-table.config.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "roleTableConfig",
    ()=>roleTableConfig
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/shield.js [ssr] (ecmascript) <export default as Shield>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$key$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Key$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/key.js [ssr] (ecmascript) <export default as Key>");
;
;
/**
 * Column definitions for Role table
 */ const roleColumns = [
    {
        key: "name",
        label: "Role Name",
        sortable: true,
        render: (value, row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex-shrink-0 h-10 w-10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"], {
                                className: "h-5 w-5 text-purple-600"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/config/tables/role-table.config.tsx",
                                lineNumber: 24,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/config/tables/role-table.config.tsx",
                            lineNumber: 23,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/role-table.config.tsx",
                        lineNumber: 22,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "ml-4",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "text-sm font-medium text-gray-900",
                            children: row.name
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/config/tables/role-table.config.tsx",
                            lineNumber: 28,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/role-table.config.tsx",
                        lineNumber: 27,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/role-table.config.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "displayName",
        label: "Display Name",
        sortable: true,
        render: (value)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "text-sm text-gray-900",
                children: value || "-"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/role-table.config.tsx",
                lineNumber: 38,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "description",
        label: "Description",
        sortable: false,
        render: (value)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "text-sm text-gray-900 max-w-xs truncate",
                children: value || "-"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/role-table.config.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "permissions",
        label: "Permissions",
        sortable: false,
        render: (value)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$key$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Key$3e$__["Key"], {
                        className: "h-4 w-4 text-gray-400 mr-1"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/role-table.config.tsx",
                        lineNumber: 57,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: "text-sm text-gray-900",
                        children: Array.isArray(value) ? value.length : 0
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/role-table.config.tsx",
                        lineNumber: 58,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/role-table.config.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "isActive",
        label: "Status",
        sortable: true,
        render: (value)=>{
            const getStatusColor = (isActive)=>{
                return isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800";
            };
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(value)}`,
                children: value ? "Active" : "Inactive"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/role-table.config.tsx",
                lineNumber: 75,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "createdAt",
        label: "Created",
        sortable: true,
        render: (value)=>{
            return new Intl.DateTimeFormat("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            }).format(new Date(value));
        }
    }
];
/**
 * Filter configuration for Role table
 */ const roleFilterConfig = {
    fields: [
        {
            key: "status",
            label: "Status",
            type: "select",
            options: [
                {
                    value: "ACTIVE",
                    label: "Active"
                },
                {
                    value: "INACTIVE",
                    label: "Inactive"
                }
            ]
        },
        {
            key: "dateFrom",
            label: "Date",
            type: "dateRange"
        }
    ],
    layout: "grid",
    showActiveFilters: true
};
/**
 * Stats configuration for Role table
 */ const getRoleStats = async ()=>{
    const { RolesService } = await __turbopack_context__.A("[project]/frontent-next/src/app/services/roles/roles.service.ts [ssr] (ecmascript, async loader)");
    const service = new RolesService();
    return service.getRoleStats();
};
const roleStatsConfig = {
    cards: [
        {
            key: "total",
            label: "Total Roles",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/role-table.config.tsx",
                lineNumber: 139,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.total || 0
        },
        {
            key: "active",
            label: "Active Roles",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/role-table.config.tsx",
                lineNumber: 145,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.active || 0
        },
        {
            key: "inactive",
            label: "Inactive Roles",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/role-table.config.tsx",
                lineNumber: 151,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.inactive || 0
        }
    ],
    getStats: getRoleStats
};
const roleTableConfig = {
    title: "Role Management",
    description: "Define and manage user roles and permissions",
    columns: roleColumns,
    filterConfig: roleFilterConfig,
    stats: roleStatsConfig,
    emptyStateIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"], {
        className: "mx-auto h-12 w-12 text-gray-400 mb-4"
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/config/tables/role-table.config.tsx",
        lineNumber: 167,
        columnNumber: 19
    }, ("TURBOPACK compile-time value", void 0)),
    emptyStateMessage: "No roles found",
    addButtonLabel: "Add Role"
};
}),
"[project]/frontent-next/src/app/config/tables/category-table.config.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "categoryTableConfig",
    ()=>categoryTableConfig
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/graduation-cap.js [ssr] (ecmascript) <export default as GraduationCap>");
;
;
const categoryColumns = [
    {
        key: "name",
        label: "Category",
        sortable: true,
        render: (value, row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex-shrink-0 h-10 w-10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                className: "text-lg",
                                children: row.icon || "📚"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/config/tables/category-table.config.tsx",
                                lineNumber: 20,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/config/tables/category-table.config.tsx",
                            lineNumber: 19,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/category-table.config.tsx",
                        lineNumber: 18,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "ml-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "text-sm font-medium text-gray-900",
                                children: value
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/config/tables/category-table.config.tsx",
                                lineNumber: 24,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            row.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "text-sm text-gray-500 truncate max-w-xs",
                                children: row.description
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/config/tables/category-table.config.tsx",
                                lineNumber: 26,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/config/tables/category-table.config.tsx",
                        lineNumber: 23,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/category-table.config.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "slug",
        label: "Slug",
        sortable: true,
        render: (value)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("code", {
                className: "text-xs bg-gray-100 px-2 py-1 rounded",
                children: value
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/category-table.config.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "_count",
        label: "Products",
        sortable: false,
        render: (value)=>{
            const count = value?.products ?? 0;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: "inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800",
                children: [
                    count,
                    " products"
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/category-table.config.tsx",
                lineNumber: 49,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "order",
        label: "Order",
        sortable: true,
        render: (value)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: "text-sm text-gray-600",
                children: value
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/category-table.config.tsx",
                lineNumber: 60,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "isActive",
        label: "Status",
        sortable: true,
        render: (value)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${value ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`,
                children: value ? "Active" : "Inactive"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/category-table.config.tsx",
                lineNumber: 68,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "createdAt",
        label: "Created",
        sortable: true,
        render: (value)=>new Intl.DateTimeFormat("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric"
            }).format(new Date(value))
    }
];
const categoryFilterConfig = {
    fields: [
        {
            key: "status",
            label: "Status",
            type: "select",
            options: [
                {
                    value: "ACTIVE",
                    label: "Active"
                },
                {
                    value: "INACTIVE",
                    label: "Inactive"
                }
            ]
        },
        {
            key: "dateFrom",
            label: "Date",
            type: "dateRange"
        }
    ],
    layout: "grid",
    showActiveFilters: true
};
const getCategoryStats = async ()=>{
    const { CategoriesService } = await __turbopack_context__.A("[project]/frontent-next/src/app/services/categories/categories.service.ts [ssr] (ecmascript, async loader)");
    const service = new CategoriesService();
    return service.getCategoryStats();
};
const categoryStatsConfig = {
    cards: [
        {
            key: "total",
            label: "Total Categories",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/category-table.config.tsx",
                lineNumber: 126,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.total || 0
        },
        {
            key: "active",
            label: "Active",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/category-table.config.tsx",
                lineNumber: 132,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.active || 0
        },
        {
            key: "inactive",
            label: "Inactive",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/category-table.config.tsx",
                lineNumber: 138,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.inactive || 0
        }
    ],
    getStats: getCategoryStats
};
const categoryTableConfig = {
    title: "Category Management",
    description: "Manage categories (e.g., Medical, Nursing, Legal)",
    columns: categoryColumns,
    filterConfig: categoryFilterConfig,
    stats: categoryStatsConfig,
    emptyStateIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"], {
        className: "mx-auto h-12 w-12 text-gray-400 mb-4"
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/config/tables/category-table.config.tsx",
        lineNumber: 155,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    emptyStateMessage: "No categories found",
    addButtonLabel: "Add Category"
};
}),
"[project]/frontent-next/src/app/config/tables/product-table.config.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "productTableConfig",
    ()=>productTableConfig
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/package.js [ssr] (ecmascript) <export default as Package>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$tag$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Tag$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/tag.js [ssr] (ecmascript) <export default as Tag>");
;
;
const productColumns = [
    {
        key: "name",
        label: "Product Name",
        sortable: true,
        render: (value, row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex-shrink-0 h-10 w-10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"], {
                                className: "h-5 w-5 text-blue-600"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/config/tables/product-table.config.tsx",
                                lineNumber: 20,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/config/tables/product-table.config.tsx",
                            lineNumber: 19,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/product-table.config.tsx",
                        lineNumber: 18,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "ml-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "text-sm font-medium text-gray-900",
                                children: value
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/config/tables/product-table.config.tsx",
                                lineNumber: 24,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            row.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "text-sm text-gray-500 truncate max-w-xs",
                                children: row.description
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/config/tables/product-table.config.tsx",
                                lineNumber: 26,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/config/tables/product-table.config.tsx",
                        lineNumber: 23,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/product-table.config.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "productSubtypes",
        label: "Subtypes",
        sortable: false,
        render: (value)=>{
            const subtypes = Array.isArray(value) ? value : [];
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$tag$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Tag$3e$__["Tag"], {
                        className: "h-4 w-4 text-gray-400 mr-2"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/product-table.config.tsx",
                        lineNumber: 42,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: "text-sm text-gray-900",
                        children: subtypes.length
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/product-table.config.tsx",
                        lineNumber: 43,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/product-table.config.tsx",
                lineNumber: 41,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "isActive",
        label: "Status",
        sortable: true,
        render: (value)=>{
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${value ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`,
                children: value ? "Active" : "Inactive"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/product-table.config.tsx",
                lineNumber: 54,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "createdAt",
        label: "Created",
        sortable: true,
        render: (value)=>{
            return new Intl.DateTimeFormat("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric"
            }).format(new Date(value));
        }
    }
];
const productFilterConfig = {
    fields: [
        {
            key: "status",
            label: "Status",
            type: "select",
            options: [
                {
                    value: "ACTIVE",
                    label: "Active"
                },
                {
                    value: "INACTIVE",
                    label: "Inactive"
                }
            ]
        },
        {
            key: "dateFrom",
            label: "Date",
            type: "dateRange"
        }
    ],
    layout: "grid",
    showActiveFilters: true
};
const getProductStats = async ()=>{
    const { ProductsService } = await __turbopack_context__.A("[project]/frontent-next/src/app/services/products/products.service.ts [ssr] (ecmascript, async loader)");
    const service = new ProductsService();
    return service.getProductStats();
};
const productStatsConfig = {
    cards: [
        {
            key: "total",
            label: "Total Products",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/product-table.config.tsx",
                lineNumber: 112,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.total || 0
        },
        {
            key: "active",
            label: "Active",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/product-table.config.tsx",
                lineNumber: 118,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.active || 0
        },
        {
            key: "inactive",
            label: "Inactive",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/product-table.config.tsx",
                lineNumber: 124,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.inactive || 0
        }
    ],
    getStats: getProductStats
};
const productTableConfig = {
    title: "Product Management",
    description: "Manage products and their configurations",
    columns: productColumns,
    filterConfig: productFilterConfig,
    stats: productStatsConfig,
    emptyStateIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"], {
        className: "mx-auto h-12 w-12 text-gray-400 mb-4"
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/config/tables/product-table.config.tsx",
        lineNumber: 137,
        columnNumber: 19
    }, ("TURBOPACK compile-time value", void 0)),
    emptyStateMessage: "No products found",
    addButtonLabel: "Add Product"
};
}),
"[project]/frontent-next/src/app/config/tables/system-table.config.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "systemTableConfig",
    ()=>systemTableConfig
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/layers.js [ssr] (ecmascript) <export default as Layers>");
;
;
const systemColumns = [
    {
        key: "name",
        label: "System",
        sortable: true,
        render: (value, row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "text-sm font-medium text-gray-900",
                        children: value
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/system-table.config.tsx",
                        lineNumber: 8,
                        columnNumber: 10
                    }, ("TURBOPACK compile-time value", void 0)),
                    row.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "text-sm text-gray-500 truncate max-w-xs",
                        children: row.description
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/system-table.config.tsx",
                        lineNumber: 8,
                        columnNumber: 95
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/system-table.config.tsx",
                lineNumber: 8,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "product",
        label: "Product",
        sortable: false,
        render: (value)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: "text-sm text-gray-600",
                children: value?.name || "—"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/system-table.config.tsx",
                lineNumber: 10,
                columnNumber: 83
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "_count",
        label: "Topics",
        sortable: false,
        render: (value)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: "inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800",
                children: value?.topics ?? 0
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/system-table.config.tsx",
                lineNumber: 11,
                columnNumber: 81
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "order",
        label: "Order",
        sortable: true,
        render: (value)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: "text-sm text-gray-600",
                children: value
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/system-table.config.tsx",
                lineNumber: 12,
                columnNumber: 71
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "isActive",
        label: "Status",
        sortable: true,
        render: (value)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${value ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`,
                children: value ? "Active" : "Inactive"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/system-table.config.tsx",
                lineNumber: 13,
                columnNumber: 75
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "createdAt",
        label: "Created",
        sortable: true,
        render: (value)=>new Intl.DateTimeFormat("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric"
            }).format(new Date(value))
    }
];
const systemFilterConfig = {
    fields: [
        {
            key: "status",
            label: "Status",
            type: "select",
            options: [
                {
                    value: "ACTIVE",
                    label: "Active"
                },
                {
                    value: "INACTIVE",
                    label: "Inactive"
                }
            ]
        },
        {
            key: "dateFrom",
            label: "Date",
            type: "dateRange"
        }
    ],
    layout: "grid",
    showActiveFilters: true
};
const getSystemStats = async ()=>{
    const { SystemsService } = await __turbopack_context__.A("[project]/frontent-next/src/app/services/systems/systems.service.ts [ssr] (ecmascript, async loader)");
    return new SystemsService().getSystemStats();
};
const systemStatsConfig = {
    cards: [
        {
            key: "total",
            label: "Total Systems",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/system-table.config.tsx",
                lineNumber: 33,
                columnNumber: 51
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.total || 0
        },
        {
            key: "active",
            label: "Active",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/system-table.config.tsx",
                lineNumber: 34,
                columnNumber: 45
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.active || 0
        },
        {
            key: "inactive",
            label: "Inactive",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/system-table.config.tsx",
                lineNumber: 35,
                columnNumber: 49
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.inactive || 0
        }
    ],
    getStats: getSystemStats
};
const systemTableConfig = {
    title: "System Management",
    description: "Manage systems (e.g., Cardiovascular, Hematology, Neurology)",
    columns: systemColumns,
    filterConfig: systemFilterConfig,
    stats: systemStatsConfig,
    emptyStateIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
        className: "mx-auto h-12 w-12 text-gray-400 mb-4"
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/config/tables/system-table.config.tsx",
        lineNumber: 46,
        columnNumber: 20
    }, ("TURBOPACK compile-time value", void 0)),
    emptyStateMessage: "No systems found",
    addButtonLabel: "Add System"
};
}),
"[project]/frontent-next/src/app/config/tables/product-subtype-table.config.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "productSubtypeTableConfig",
    ()=>productSubtypeTableConfig
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/layers.js [ssr] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/package.js [ssr] (ecmascript) <export default as Package>");
;
;
const productSubtypeColumns = [
    {
        key: "name",
        label: "Subtype Name",
        sortable: true,
        render: (value, row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex-shrink-0 h-10 w-10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                                className: "h-5 w-5 text-purple-600"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/config/tables/product-subtype-table.config.tsx",
                                lineNumber: 20,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/config/tables/product-subtype-table.config.tsx",
                            lineNumber: 19,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/product-subtype-table.config.tsx",
                        lineNumber: 18,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "ml-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "text-sm font-medium text-gray-900",
                                children: value
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/config/tables/product-subtype-table.config.tsx",
                                lineNumber: 24,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            row.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "text-sm text-gray-500 truncate max-w-xs",
                                children: row.description
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/config/tables/product-subtype-table.config.tsx",
                                lineNumber: 26,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/config/tables/product-subtype-table.config.tsx",
                        lineNumber: 23,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/product-subtype-table.config.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "product",
        label: "Product",
        sortable: false,
        render: (value, row)=>{
            const productName = row.product?.name || "-";
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"], {
                        className: "h-4 w-4 text-gray-400 mr-2"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/product-subtype-table.config.tsx",
                        lineNumber: 42,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: "text-sm text-gray-900",
                        children: productName
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/product-subtype-table.config.tsx",
                        lineNumber: 43,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/product-subtype-table.config.tsx",
                lineNumber: 41,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "subscriptionPackages",
        label: "Packages",
        sortable: false,
        render: (value)=>{
            const packages = Array.isArray(value) ? value : [];
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: "text-sm text-gray-900",
                children: [
                    packages.length,
                    " packages"
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/product-subtype-table.config.tsx",
                lineNumber: 55,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "isActive",
        label: "Status",
        sortable: true,
        render: (value)=>{
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${value ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`,
                children: value ? "Active" : "Inactive"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/product-subtype-table.config.tsx",
                lineNumber: 65,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "createdAt",
        label: "Created",
        sortable: true,
        render: (value)=>{
            return new Intl.DateTimeFormat("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric"
            }).format(new Date(value));
        }
    }
];
const productSubtypeFilterConfig = {
    fields: [
        {
            key: "status",
            label: "Status",
            type: "select",
            options: [
                {
                    value: "ACTIVE",
                    label: "Active"
                },
                {
                    value: "INACTIVE",
                    label: "Inactive"
                }
            ]
        },
        {
            key: "dateFrom",
            label: "Date",
            type: "dateRange"
        }
    ],
    layout: "grid",
    showActiveFilters: true
};
const getProductSubtypeStats = async ()=>{
    const { ProductSubtypesService } = await __turbopack_context__.A("[project]/frontent-next/src/app/services/products/product-subtypes.service.ts [ssr] (ecmascript, async loader)");
    const service = new ProductSubtypesService();
    return service.getSubtypeStats();
};
const productSubtypeStatsConfig = {
    cards: [
        {
            key: "total",
            label: "Total Subtypes",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/product-subtype-table.config.tsx",
                lineNumber: 123,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.total || 0
        },
        {
            key: "active",
            label: "Active",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/product-subtype-table.config.tsx",
                lineNumber: 129,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.active || 0
        },
        {
            key: "inactive",
            label: "Inactive",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/product-subtype-table.config.tsx",
                lineNumber: 135,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.inactive || 0
        }
    ],
    getStats: getProductSubtypeStats
};
const productSubtypeTableConfig = {
    title: "Product Subtype Management",
    description: "Manage product subtypes and variations",
    columns: productSubtypeColumns,
    filterConfig: productSubtypeFilterConfig,
    stats: productSubtypeStatsConfig,
    emptyStateIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
        className: "mx-auto h-12 w-12 text-gray-400 mb-4"
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/config/tables/product-subtype-table.config.tsx",
        lineNumber: 152,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    emptyStateMessage: "No subtypes found",
    addButtonLabel: "Add Subtype"
};
}),
"[project]/frontent-next/src/app/config/tables/topic-table.config.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "topicTableConfig",
    ()=>topicTableConfig
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/file-text.js [ssr] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/book-open.js [ssr] (ecmascript) <export default as BookOpen>");
;
;
const topicColumns = [
    {
        key: "name",
        label: "Topic Name",
        sortable: true,
        render: (value, row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex-shrink-0 h-10 w-10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "h-10 w-10 rounded-full bg-green-100 flex items-center justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                className: "h-5 w-5 text-green-600"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/config/tables/topic-table.config.tsx",
                                lineNumber: 20,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/config/tables/topic-table.config.tsx",
                            lineNumber: 19,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/topic-table.config.tsx",
                        lineNumber: 18,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "ml-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "text-sm font-medium text-gray-900",
                                children: value
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/config/tables/topic-table.config.tsx",
                                lineNumber: 24,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            row.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "text-sm text-gray-500 truncate max-w-xs",
                                children: row.description
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/config/tables/topic-table.config.tsx",
                                lineNumber: 26,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/config/tables/topic-table.config.tsx",
                        lineNumber: 23,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/topic-table.config.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "system",
        label: "System",
        sortable: false,
        render: (value, row)=>{
            const systemName = row.system?.name || "-";
            const productName = row.system?.product?.name;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "text-sm font-medium text-gray-900",
                        children: systemName
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/topic-table.config.tsx",
                        lineNumber: 43,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    productName && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "text-sm text-gray-500",
                        children: productName
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/topic-table.config.tsx",
                        lineNumber: 45,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/topic-table.config.tsx",
                lineNumber: 42,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "order",
        label: "Order",
        sortable: true,
        render: (value)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: "text-sm text-gray-900",
                children: value
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/topic-table.config.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "_count",
        label: "Questions",
        sortable: false,
        render: (value)=>{
            const count = value?.subtopics || 0;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                        className: "h-4 w-4 text-gray-400 mr-1"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/topic-table.config.tsx",
                        lineNumber: 67,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: "text-sm text-gray-900",
                        children: count
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/topic-table.config.tsx",
                        lineNumber: 68,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/topic-table.config.tsx",
                lineNumber: 66,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "isActive",
        label: "Status",
        sortable: true,
        render: (value)=>{
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${value ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`,
                children: value ? "Active" : "Inactive"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/topic-table.config.tsx",
                lineNumber: 79,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "createdAt",
        label: "Created",
        sortable: true,
        render: (value)=>{
            return new Intl.DateTimeFormat("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric"
            }).format(new Date(value));
        }
    }
];
const topicFilterConfig = {
    fields: [
        {
            key: "status",
            label: "Status",
            type: "select",
            options: [
                {
                    value: "ACTIVE",
                    label: "Active"
                },
                {
                    value: "INACTIVE",
                    label: "Inactive"
                }
            ]
        },
        {
            key: "dateFrom",
            label: "Date",
            type: "dateRange"
        }
    ],
    layout: "grid",
    showActiveFilters: true
};
const getTopicStats = async ()=>{
    const { TopicsService } = await __turbopack_context__.A("[project]/frontent-next/src/app/services/content/topics.service.ts [ssr] (ecmascript, async loader)");
    const service = new TopicsService();
    return service.getTopicStats();
};
const topicStatsConfig = {
    cards: [
        {
            key: "total",
            label: "Total Topics",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/topic-table.config.tsx",
                lineNumber: 137,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.total || 0
        },
        {
            key: "active",
            label: "Active",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/topic-table.config.tsx",
                lineNumber: 143,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.active || 0
        },
        {
            key: "inactive",
            label: "Inactive",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/topic-table.config.tsx",
                lineNumber: 149,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.inactive || 0
        }
    ],
    getStats: getTopicStats
};
const topicTableConfig = {
    title: "Topic Management",
    description: "Manage content topics within systems",
    columns: topicColumns,
    filterConfig: topicFilterConfig,
    stats: topicStatsConfig,
    emptyStateIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
        className: "mx-auto h-12 w-12 text-gray-400 mb-4"
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/config/tables/topic-table.config.tsx",
        lineNumber: 163,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    emptyStateMessage: "No topics found",
    addButtonLabel: "Add Topic"
};
}),
"[project]/frontent-next/src/app/config/tables/subtopic-table.config.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "subtopicTableConfig",
    ()=>subtopicTableConfig
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/file-text.js [ssr] (ecmascript) <export default as FileText>");
;
;
const subtopicColumns = [
    {
        key: "name",
        label: "Subtopic",
        sortable: true,
        render: (value, row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "text-sm font-medium text-gray-900",
                        children: value
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/subtopic-table.config.tsx",
                        lineNumber: 8,
                        columnNumber: 10
                    }, ("TURBOPACK compile-time value", void 0)),
                    row.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "text-sm text-gray-500 truncate max-w-xs",
                        children: row.description
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/subtopic-table.config.tsx",
                        lineNumber: 8,
                        columnNumber: 95
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/subtopic-table.config.tsx",
                lineNumber: 8,
                columnNumber: 5
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "topic",
        label: "Topic",
        sortable: false,
        render: (value)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: "text-sm text-gray-600",
                children: value?.name || "—"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/subtopic-table.config.tsx",
                lineNumber: 10,
                columnNumber: 79
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "_count",
        label: "Questions",
        sortable: false,
        render: (value)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: "inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800",
                children: value?.questions ?? 0
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/subtopic-table.config.tsx",
                lineNumber: 11,
                columnNumber: 84
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "order",
        label: "Order",
        sortable: true,
        render: (value)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: "text-sm text-gray-600",
                children: value
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/subtopic-table.config.tsx",
                lineNumber: 12,
                columnNumber: 71
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "isActive",
        label: "Status",
        sortable: true,
        render: (value)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${value ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`,
                children: value ? "Active" : "Inactive"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/subtopic-table.config.tsx",
                lineNumber: 13,
                columnNumber: 75
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "createdAt",
        label: "Created",
        sortable: true,
        render: (value)=>new Intl.DateTimeFormat("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric"
            }).format(new Date(value))
    }
];
const subtopicFilterConfig = {
    fields: [
        {
            key: "status",
            label: "Status",
            type: "select",
            options: [
                {
                    value: "ACTIVE",
                    label: "Active"
                },
                {
                    value: "INACTIVE",
                    label: "Inactive"
                }
            ]
        },
        {
            key: "dateFrom",
            label: "Date",
            type: "dateRange"
        }
    ],
    layout: "grid",
    showActiveFilters: true
};
const getSubtopicStats = async ()=>{
    const { SubtopicsService } = await __turbopack_context__.A("[project]/frontent-next/src/app/services/content/subtopics.service.ts [ssr] (ecmascript, async loader)");
    return new SubtopicsService().getSubtopicStats();
};
const subtopicStatsConfig = {
    cards: [
        {
            key: "total",
            label: "Total Subtopics",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/subtopic-table.config.tsx",
                lineNumber: 33,
                columnNumber: 53
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.total || 0
        },
        {
            key: "active",
            label: "Active",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/subtopic-table.config.tsx",
                lineNumber: 34,
                columnNumber: 45
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.active || 0
        },
        {
            key: "inactive",
            label: "Inactive",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/subtopic-table.config.tsx",
                lineNumber: 35,
                columnNumber: 49
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.inactive || 0
        }
    ],
    getStats: getSubtopicStats
};
const subtopicTableConfig = {
    title: "Subtopic Management",
    description: "Manage subtopics (specific learning aspects under topics)",
    columns: subtopicColumns,
    filterConfig: subtopicFilterConfig,
    stats: subtopicStatsConfig,
    emptyStateIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
        className: "mx-auto h-12 w-12 text-gray-400 mb-4"
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/config/tables/subtopic-table.config.tsx",
        lineNumber: 46,
        columnNumber: 20
    }, ("TURBOPACK compile-time value", void 0)),
    emptyStateMessage: "No subtopics found",
    addButtonLabel: "Add Subtopic"
};
}),
"[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "questionPaperTableConfig",
    ()=>questionPaperTableConfig
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/file-text.js [ssr] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/user.js [ssr] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/clock.js [ssr] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hash$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Hash$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/hash.js [ssr] (ecmascript) <export default as Hash>");
;
;
const questionPaperColumns = [
    {
        key: "name",
        label: "Question Paper Name",
        sortable: true,
        render: (value, row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex-shrink-0 h-10 w-10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                className: "h-5 w-5 text-indigo-600"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
                                lineNumber: 20,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
                            lineNumber: 19,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
                        lineNumber: 18,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "ml-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "text-sm font-medium text-gray-900",
                                children: value
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
                                lineNumber: 24,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            row.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "text-sm text-gray-500 truncate max-w-xs",
                                children: row.description
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
                                lineNumber: 26,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
                        lineNumber: 23,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "user",
        label: "User",
        sortable: false,
        render: (value, row)=>{
            const userName = row.user ? `${row.user.firstName} ${row.user.lastName}` : "-";
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {
                        className: "h-4 w-4 text-gray-400 mr-2"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
                        lineNumber: 44,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: "text-sm text-gray-900",
                        children: userName
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
                        lineNumber: 45,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
                lineNumber: 43,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "type",
        label: "Type",
        sortable: true,
        render: (value)=>{
            const typeColors = {
                practice: "bg-blue-100 text-blue-800",
                mock: "bg-purple-100 text-purple-800",
                assessment: "bg-green-100 text-green-800"
            };
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${typeColors[value] || "bg-gray-100 text-gray-800"}`,
                children: value
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
                lineNumber: 61,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "_count",
        label: "Questions",
        sortable: false,
        render: (value)=>{
            const count = value?.questionPaperQuestions || 0;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hash$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Hash$3e$__["Hash"], {
                        className: "h-4 w-4 text-gray-400 mr-1"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
                        lineNumber: 79,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: "text-sm text-gray-900",
                        children: count
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
                        lineNumber: 80,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
                lineNumber: 78,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "timeLimit",
        label: "Time Limit",
        sortable: false,
        render: (value)=>{
            if (!value) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: "text-sm text-gray-400",
                children: "-"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
                lineNumber: 90,
                columnNumber: 26
            }, ("TURBOPACK compile-time value", void 0));
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                        className: "h-4 w-4 text-gray-400 mr-1"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
                        lineNumber: 93,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: "text-sm text-gray-900",
                        children: [
                            value,
                            " min"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
                        lineNumber: 94,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
                lineNumber: 92,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "isActive",
        label: "Status",
        sortable: true,
        render: (value)=>{
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${value ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`,
                children: value ? "Active" : "Inactive"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
                lineNumber: 105,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "createdAt",
        label: "Created",
        sortable: true,
        render: (value)=>{
            return new Intl.DateTimeFormat("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric"
            }).format(new Date(value));
        }
    }
];
const questionPaperFilterConfig = {
    fields: [
        {
            key: "status",
            label: "Status",
            type: "select",
            options: [
                {
                    value: "ACTIVE",
                    label: "Active"
                },
                {
                    value: "INACTIVE",
                    label: "Inactive"
                }
            ]
        },
        {
            key: "type",
            label: "Type",
            type: "select",
            options: [
                {
                    value: "practice",
                    label: "Practice"
                },
                {
                    value: "mock",
                    label: "Mock"
                },
                {
                    value: "assessment",
                    label: "Assessment"
                }
            ]
        },
        {
            key: "dateFrom",
            label: "Date",
            type: "dateRange"
        }
    ],
    layout: "grid",
    showActiveFilters: true
};
const getQuestionPaperStats = async ()=>{
    const { QuestionPapersService } = await __turbopack_context__.A("[project]/frontent-next/src/app/services/assessments/question-papers.service.ts [ssr] (ecmascript, async loader)");
    const service = new QuestionPapersService();
    return service.getQuestionPaperStats();
};
const questionPaperStatsConfig = {
    cards: [
        {
            key: "total",
            label: "Total Papers",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
                lineNumber: 173,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.total || 0
        },
        {
            key: "active",
            label: "Active",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
                lineNumber: 179,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.active || 0
        },
        {
            key: "inactive",
            label: "Inactive",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
                lineNumber: 185,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.inactive || 0
        }
    ],
    getStats: getQuestionPaperStats
};
const questionPaperTableConfig = {
    title: "Question Paper Management",
    description: "Manage assessment question papers",
    columns: questionPaperColumns,
    filterConfig: questionPaperFilterConfig,
    stats: questionPaperStatsConfig,
    emptyStateIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
        className: "mx-auto h-12 w-12 text-gray-400 mb-4"
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/config/tables/question-paper-table.config.tsx",
        lineNumber: 202,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    emptyStateMessage: "No question papers found",
    addButtonLabel: "Add Question Paper"
};
}),
"[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "questionPaperQuestionTableConfig",
    ()=>questionPaperQuestionTableConfig
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-question-mark.js [ssr] (ecmascript) <export default as HelpCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/file-text.js [ssr] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hash$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Hash$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/hash.js [ssr] (ecmascript) <export default as Hash>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/clock.js [ssr] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [ssr] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-x.js [ssr] (ecmascript) <export default as XCircle>");
;
;
const questionPaperQuestionColumns = [
    {
        key: "order",
        label: "Order",
        sortable: true,
        render: (value)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hash$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Hash$3e$__["Hash"], {
                        className: "h-4 w-4 text-gray-400 mr-1"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                        lineNumber: 21,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: "text-sm font-medium text-gray-900",
                        children: value
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                        lineNumber: 22,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "questionPaper",
        label: "Question Paper",
        sortable: false,
        render: (value, row)=>{
            const paperName = row.questionPaper?.name || "-";
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                        className: "h-4 w-4 text-gray-400 mr-2"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                        lineNumber: 34,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: "text-sm text-gray-900",
                        children: paperName
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                        lineNumber: 35,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                lineNumber: 33,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "question",
        label: "Question",
        sortable: false,
        render: (value, row)=>{
            const questionText = row.question?.text ? row.question.text.substring(0, 80) + (row.question.text.length > 80 ? "..." : "") : "-";
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center max-w-md",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__["HelpCircle"], {
                        className: "h-4 w-4 text-gray-400 mr-2 flex-shrink-0"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                        lineNumber: 51,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: "text-sm text-gray-900 truncate",
                        children: questionText
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                        lineNumber: 52,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                lineNumber: 50,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "userAnswer",
        label: "Answer",
        sortable: false,
        render: (value)=>{
            if (!value) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                    className: "text-sm text-gray-400",
                    children: "Not answered"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                    lineNumber: 63,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            }
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: "text-sm font-medium text-gray-900",
                children: value
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                lineNumber: 66,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "isCorrect",
        label: "Correct",
        sortable: false,
        render: (value)=>{
            if (value === undefined || value === null) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                    className: "text-sm text-gray-400",
                    children: "-"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                    lineNumber: 76,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            }
            return value ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                        className: "h-5 w-5 text-green-500 mr-1"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                        lineNumber: 80,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: "text-sm text-green-700",
                        children: "Correct"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                        lineNumber: 81,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                lineNumber: 79,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                        className: "h-5 w-5 text-red-500 mr-1"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                        lineNumber: 85,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: "text-sm text-red-700",
                        children: "Incorrect"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                        lineNumber: 86,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                lineNumber: 84,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "timeSpent",
        label: "Time Spent",
        sortable: true,
        render: (value)=>{
            if (!value) {
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                    className: "text-sm text-gray-400",
                    children: "-"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                    lineNumber: 97,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            }
            const minutes = Math.floor(value / 60);
            const seconds = value % 60;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                        className: "h-4 w-4 text-gray-400 mr-1"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                        lineNumber: 103,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: "text-sm text-gray-900",
                        children: [
                            minutes > 0 ? `${minutes}m ` : "",
                            seconds,
                            "s"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                        lineNumber: 104,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                lineNumber: 102,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "createdAt",
        label: "Created",
        sortable: true,
        render: (value)=>{
            return new Intl.DateTimeFormat("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric"
            }).format(new Date(value));
        }
    }
];
const questionPaperQuestionFilterConfig = {
    fields: [
        {
            key: "questionPaperId",
            label: "Question Paper",
            type: "text",
            placeholder: "Filter by question paper ID"
        },
        {
            key: "hasAnswer",
            label: "Has Answer",
            type: "select",
            options: [
                {
                    value: "true",
                    label: "Yes"
                },
                {
                    value: "false",
                    label: "No"
                }
            ]
        },
        {
            key: "isCorrect",
            label: "Correct",
            type: "select",
            options: [
                {
                    value: "true",
                    label: "Correct"
                },
                {
                    value: "false",
                    label: "Incorrect"
                }
            ]
        },
        {
            key: "dateFrom",
            label: "Date",
            type: "dateRange"
        }
    ],
    layout: "grid",
    showActiveFilters: true
};
const getQuestionPaperQuestionStats = async ()=>{
    const { QuestionPaperQuestionsService } = await __turbopack_context__.A("[project]/frontent-next/src/app/services/assessments/question-paper-questions.service.ts [ssr] (ecmascript, async loader)");
    const service = new QuestionPaperQuestionsService();
    return service.getQuestionPaperQuestionStats();
};
const questionPaperQuestionStatsConfig = {
    cards: [
        {
            key: "total",
            label: "Total",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__["HelpCircle"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                lineNumber: 175,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.total || 0
        },
        {
            key: "answered",
            label: "Answered",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                lineNumber: 181,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.answered || 0
        },
        {
            key: "unanswered",
            label: "Unanswered",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                lineNumber: 187,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.unanswered || 0
        },
        {
            key: "correct",
            label: "Correct",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
                lineNumber: 193,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.correct || 0
        }
    ],
    getStats: getQuestionPaperQuestionStats
};
const questionPaperQuestionTableConfig = {
    title: "Question Paper Question Management",
    description: "Manage questions in question papers",
    columns: questionPaperQuestionColumns,
    filterConfig: questionPaperQuestionFilterConfig,
    stats: questionPaperQuestionStatsConfig,
    emptyStateIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__["HelpCircle"], {
        className: "mx-auto h-12 w-12 text-gray-400 mb-4"
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/config/tables/question-paper-question-table.config.tsx",
        lineNumber: 210,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    emptyStateMessage: "No question paper questions found",
    addButtonLabel: "Add Question to Paper"
};
}),
"[project]/frontent-next/src/app/config/tables/question-table.config.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "questionTableConfig",
    ()=>questionTableConfig
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-question-mark.js [ssr] (ecmascript) <export default as HelpCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$tag$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Tag$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/tag.js [ssr] (ecmascript) <export default as Tag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/award.js [ssr] (ecmascript) <export default as Award>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/trending-up.js [ssr] (ecmascript) <export default as TrendingUp>");
;
;
const questionColumns = [
    {
        key: "question",
        label: "Question",
        sortable: true,
        render: (value, row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center max-w-lg",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex-shrink-0 h-10 w-10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__["HelpCircle"], {
                                className: "h-5 w-5 text-purple-600"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                                lineNumber: 20,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                            lineNumber: 19,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                        lineNumber: 18,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "ml-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "text-sm font-medium text-gray-900 line-clamp-2",
                                children: value
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                                lineNumber: 24,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0)),
                            row.explanation && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "text-sm text-gray-500 truncate max-w-md mt-1",
                                children: [
                                    row.explanation.substring(0, 60),
                                    "..."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                                lineNumber: 28,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                        lineNumber: 23,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "topic",
        label: "Topic",
        sortable: false,
        render: (value, row)=>{
            const subtopicName = row.subtopic?.name || "-";
            const topicName = row.topic?.name;
            const systemName = row.system?.name;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "text-sm font-medium text-gray-900",
                        children: subtopicName
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                        lineNumber: 46,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    topicName && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "text-xs text-gray-500",
                        children: topicName
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                        lineNumber: 48,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0)),
                    systemName && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "text-xs text-gray-400",
                        children: systemName
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                        lineNumber: 51,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                lineNumber: 45,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "system",
        label: "System",
        sortable: false,
        render: (value, row)=>{
            const sys = row.system;
            if (!sys) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: "text-sm text-gray-400",
                children: "-"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                lineNumber: 63,
                columnNumber: 24
            }, ("TURBOPACK compile-time value", void 0));
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: "inline-flex px-2 py-1 text-xs font-semibold rounded-full",
                style: {
                    backgroundColor: value.color ? `${value.color}20` : "#f3f4f6",
                    color: value.color || "#6b7280"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$tag$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Tag$3e$__["Tag"], {
                        className: "h-3 w-3 mr-1"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                        lineNumber: 72,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    sys.name
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                lineNumber: 65,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "difficulty",
        label: "Difficulty",
        sortable: true,
        render: (value)=>{
            const difficultyColors = {
                easy: "bg-green-100 text-green-800",
                medium: "bg-yellow-100 text-yellow-800",
                hard: "bg-red-100 text-red-800"
            };
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${difficultyColors[value] || "bg-gray-100 text-gray-800"}`,
                children: value
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                lineNumber: 89,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "points",
        label: "Points",
        sortable: true,
        render: (value)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$award$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Award$3e$__["Award"], {
                        className: "h-4 w-4 text-gray-400 mr-1"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                        lineNumber: 105,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: "text-sm font-medium text-gray-900",
                        children: value
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                        lineNumber: 106,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                lineNumber: 104,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "choices",
        label: "Choices",
        sortable: false,
        render: (value)=>{
            const choices = Array.isArray(value) ? value : [];
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: "text-sm text-gray-900",
                children: choices.length
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                lineNumber: 117,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "isActive",
        label: "Status",
        sortable: true,
        render: (value)=>{
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: `inline-flex px-2 py-1 text-xs font-semibold rounded-full ${value ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`,
                children: value ? "Active" : "Inactive"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                lineNumber: 127,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "createdAt",
        label: "Created",
        sortable: true,
        render: (value)=>{
            return new Intl.DateTimeFormat("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric"
            }).format(new Date(value));
        }
    }
];
const questionFilterConfig = {
    fields: [
        {
            key: "status",
            label: "Status",
            type: "select",
            options: [
                {
                    value: "ACTIVE",
                    label: "Active"
                },
                {
                    value: "INACTIVE",
                    label: "Inactive"
                }
            ]
        },
        {
            key: "difficulty",
            label: "Difficulty",
            type: "select",
            options: [
                {
                    value: "easy",
                    label: "Easy"
                },
                {
                    value: "medium",
                    label: "Medium"
                },
                {
                    value: "hard",
                    label: "Hard"
                }
            ]
        },
        {
            key: "topicId",
            label: "Topic",
            type: "text",
            placeholder: "Filter by topic ID"
        },
        {
            key: "dateFrom",
            label: "Date",
            type: "dateRange"
        }
    ],
    layout: "grid",
    showActiveFilters: true
};
const getQuestionStats = async ()=>{
    const { QuestionsService } = await __turbopack_context__.A("[project]/frontent-next/src/app/services/questions/questions.service.ts [ssr] (ecmascript, async loader)");
    const service = new QuestionsService();
    return service.getQuestionStats();
};
const questionStatsConfig = {
    cards: [
        {
            key: "total",
            label: "Total Questions",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__["HelpCircle"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                lineNumber: 201,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.total || 0
        },
        {
            key: "active",
            label: "Active",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trending$2d$up$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__TrendingUp$3e$__["TrendingUp"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                lineNumber: 207,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.active || 0
        },
        {
            key: "inactive",
            label: "Inactive",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__["HelpCircle"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
                lineNumber: 213,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.inactive || 0
        }
    ],
    getStats: getQuestionStats
};
const questionTableConfig = {
    title: "Question Management",
    description: "Manage questions and their answers",
    columns: questionColumns,
    filterConfig: questionFilterConfig,
    stats: questionStatsConfig,
    emptyStateIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__["HelpCircle"], {
        className: "mx-auto h-12 w-12 text-gray-400 mb-4"
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/config/tables/question-table.config.tsx",
        lineNumber: 227,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    emptyStateMessage: "No questions found",
    addButtonLabel: "Add Question"
};
}),
"[project]/frontent-next/src/app/config/tables/question-choice-table.config.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "questionChoiceTableConfig",
    ()=>questionChoiceTableConfig
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle.js [ssr] (ecmascript) <export default as Circle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-check-big.js [ssr] (ecmascript) <export default as CheckCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-x.js [ssr] (ecmascript) <export default as XCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hash$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Hash$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/hash.js [ssr] (ecmascript) <export default as Hash>");
;
;
const questionChoiceColumns = [
    {
        key: "order",
        label: "Order",
        sortable: true,
        render: (value)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$hash$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Hash$3e$__["Hash"], {
                        className: "h-4 w-4 text-gray-400 mr-1"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-choice-table.config.tsx",
                        lineNumber: 21,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: "text-sm font-medium text-gray-900",
                        children: value
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-choice-table.config.tsx",
                        lineNumber: 22,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-choice-table.config.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "text",
        label: "Choice Text",
        sortable: false,
        render: (value)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "max-w-md",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                    className: "text-sm text-gray-900",
                    children: value
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/config/tables/question-choice-table.config.tsx",
                    lineNumber: 32,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-choice-table.config.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
    },
    {
        key: "question",
        label: "Question",
        sortable: false,
        render: (value, row)=>{
            const questionText = row.question?.question ? row.question.question.substring(0, 80) + (row.question.question.length > 80 ? "..." : "") : "-";
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "max-w-md",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: "text-sm text-gray-900",
                        children: questionText
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-choice-table.config.tsx",
                        lineNumber: 47,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    row.question?.topic?.name && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "text-xs text-gray-500 mt-1",
                        children: row.question.topic.name
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-choice-table.config.tsx",
                        lineNumber: 49,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-choice-table.config.tsx",
                lineNumber: 46,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "isCorrect",
        label: "Correct",
        sortable: false,
        render: (value)=>{
            return value ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                        className: "h-5 w-5 text-green-500 mr-1"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-choice-table.config.tsx",
                        lineNumber: 64,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: "text-sm text-green-700",
                        children: "Correct"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-choice-table.config.tsx",
                        lineNumber: 65,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-choice-table.config.tsx",
                lineNumber: 63,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                        className: "h-5 w-5 text-red-500 mr-1"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-choice-table.config.tsx",
                        lineNumber: 69,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: "text-sm text-red-700",
                        children: "Incorrect"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/tables/question-choice-table.config.tsx",
                        lineNumber: 70,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-choice-table.config.tsx",
                lineNumber: 68,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
    },
    {
        key: "createdAt",
        label: "Created",
        sortable: true,
        render: (value)=>{
            return new Intl.DateTimeFormat("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric"
            }).format(new Date(value));
        }
    }
];
const questionChoiceFilterConfig = {
    fields: [
        {
            key: "questionId",
            label: "Question",
            type: "text",
            placeholder: "Filter by question ID"
        },
        {
            key: "isCorrect",
            label: "Correct",
            type: "select",
            options: [
                {
                    value: "true",
                    label: "Correct"
                },
                {
                    value: "false",
                    label: "Incorrect"
                }
            ]
        },
        {
            key: "dateFrom",
            label: "Date",
            type: "dateRange"
        }
    ],
    layout: "grid",
    showActiveFilters: true
};
const getQuestionChoiceStats = async ()=>{
    const { QuestionChoicesService } = await __turbopack_context__.A("[project]/frontent-next/src/app/services/questions/question-choices.service.ts [ssr] (ecmascript, async loader)");
    const service = new QuestionChoicesService();
    return service.getQuestionChoiceStats();
};
const questionChoiceStatsConfig = {
    cards: [
        {
            key: "total",
            label: "Total Choices",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-choice-table.config.tsx",
                lineNumber: 128,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.total || 0
        },
        {
            key: "correct",
            label: "Correct",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2d$big$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle$3e$__["CheckCircle"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-choice-table.config.tsx",
                lineNumber: 134,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.correct || 0
        },
        {
            key: "incorrect",
            label: "Incorrect",
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$x$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__XCircle$3e$__["XCircle"], {
                className: "h-8 w-8"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/tables/question-choice-table.config.tsx",
                lineNumber: 140,
                columnNumber: 13
            }, ("TURBOPACK compile-time value", void 0)),
            getValue: (stats)=>stats?.incorrect || 0
        }
    ],
    getStats: getQuestionChoiceStats
};
const questionChoiceTableConfig = {
    title: "Question Choice Management",
    description: "Manage choices for questions",
    columns: questionChoiceColumns,
    filterConfig: questionChoiceFilterConfig,
    stats: questionChoiceStatsConfig,
    emptyStateIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Circle$3e$__["Circle"], {
        className: "mx-auto h-12 w-12 text-gray-400 mb-4"
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/app/config/tables/question-choice-table.config.tsx",
        lineNumber: 157,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0)),
    emptyStateMessage: "No question choices found",
    addButtonLabel: "Add Choice"
};
}),
"[project]/frontent-next/src/app/config/dashboard.configs.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "adminDashboardConfig",
    ()=>adminDashboardConfig,
    "genericAdminDashboardConfig",
    ()=>genericAdminDashboardConfig,
    "genericAnalyticsDashboardConfig",
    ()=>genericAnalyticsDashboardConfig,
    "genericPaymentAnalyticsConfig",
    ()=>genericPaymentAnalyticsConfig,
    "mainDashboardConfig",
    ()=>mainDashboardConfig
]);
const mainDashboardConfig = {
    title: "MedPrepAI Dashboard",
    description: "Monitor your clinical learning and practice progress",
    stats: [
        {
            label: "Today's Revenue",
            value: "$12,847",
            icon: "💰",
            color: "purple"
        },
        {
            label: "Customer Rating",
            value: "4.8",
            icon: "⭐",
            color: "yellow"
        }
    ],
    quickActions: [
        {
            title: "Payment Processing",
            description: "Handle payments and payouts",
            icon: "💳",
            color: "purple"
        },
        {
            title: "Support",
            description: "Customer support and help",
            icon: "🎧",
            color: "indigo"
        }
    ],
    recentActivity: [
        {
            type: "success",
            message: "Vehicle #1234 completed successfully",
            timestamp: "5 minutes ago"
        },
        {
            type: "info",
            message: "New driver John Doe registered",
            timestamp: "15 minutes ago"
        },
        {
            type: "success",
            message: "Payment of $45.50 processed",
            timestamp: "23 minutes ago"
        }
    ]
};
const adminDashboardConfig = {
    title: "Administration Dashboard",
    description: "Manage system administration and configuration",
    stats: [
        {
            label: "Total Users",
            value: "184",
            icon: "👥",
            color: "blue"
        },
        {
            label: "Active Roles",
            value: "5",
            icon: "🔐",
            color: "green"
        },
        {
            label: "Reports",
            value: "12",
            icon: "📊",
            color: "purple"
        },
        {
            label: "Audit Logs",
            value: "2,847",
            icon: "📝",
            color: "yellow"
        }
    ],
    quickActions: [
        {
            title: "User Management",
            description: "Manage system users and permissions",
            icon: "👥",
            color: "blue"
        },
        {
            title: "Role Management",
            description: "Define and manage user roles",
            icon: "🔐",
            color: "green"
        },
        {
            title: "System Settings",
            description: "Configure system-wide settings",
            icon: "⚙️",
            color: "purple"
        },
        {
            title: "Reports",
            description: "Generate and manage reports",
            icon: "📊",
            color: "yellow"
        },
        {
            title: "Audit Logs",
            description: "Monitor system activities",
            icon: "📝",
            color: "red"
        }
    ],
    recentActivity: [
        {
            type: "success",
            message: "John Smith created a new user account",
            timestamp: "2 hours ago"
        },
        {
            type: "info",
            message: "System backup completed successfully",
            timestamp: "4 hours ago"
        },
        {
            type: "warning",
            message: "Failed login attempt detected",
            timestamp: "6 hours ago"
        },
        {
            type: "info",
            message: "Monthly revenue report generated",
            timestamp: "1 day ago"
        }
    ]
};
const genericAdminDashboardConfig = {
    title: "Administration Dashboard",
    description: "Manage system administration and configuration",
    stats: [
        {
            label: "Total Users",
            value: "0",
            icon: "👥",
            color: "blue"
        },
        {
            label: "Active Roles",
            value: "0",
            icon: "🔐",
            color: "green"
        },
        {
            label: "Reports",
            value: "0",
            icon: "📊",
            color: "purple"
        },
        {
            label: "Audit Logs",
            value: "0",
            icon: "📝",
            color: "yellow"
        }
    ],
    quickActions: [
        {
            title: "User Management",
            description: "Manage system users and permissions",
            icon: "👥",
            color: "blue"
        },
        {
            title: "Role Management",
            description: "Define and manage user roles",
            icon: "🔐",
            color: "green"
        },
        {
            title: "System Settings",
            description: "Configure system-wide settings",
            icon: "⚙️",
            color: "purple"
        },
        {
            title: "Reports",
            description: "Generate and manage reports",
            icon: "📊",
            color: "yellow"
        },
        {
            title: "Audit Logs",
            description: "Monitor system activities",
            icon: "📝",
            color: "red"
        }
    ],
    recentActivity: [
        {
            type: "info",
            message: "System initialized",
            timestamp: "Just now"
        }
    ]
};
const genericAnalyticsDashboardConfig = {
    title: "Analytics & Reports",
    description: "Comprehensive analytics and reporting dashboard",
    quickActions: [
        {
            title: "Data Analytics",
            description: "Analyze data patterns and performance",
            icon: "📊",
            color: "blue"
        },
        {
            title: "Location Analytics",
            description: "Track location usage and trends",
            icon: "📍",
            color: "green"
        },
        {
            title: "Audit Logs",
            description: "Monitor system activities and changes",
            icon: "📝",
            color: "purple"
        },
        {
            title: "Payment Analytics",
            description: "Analyze payment trends and patterns",
            icon: "💳",
            color: "yellow"
        }
    ]
};
const genericPaymentAnalyticsConfig = {
    title: "Payment Analytics",
    description: "Comprehensive payment analytics and insights",
    quickActions: [
        {
            title: "Revenue Trends",
            description: "Coming soon...",
            icon: "📈",
            color: "green"
        },
        {
            title: "Payment Methods",
            description: "Coming soon...",
            icon: "💳",
            color: "blue"
        },
        {
            title: "Transaction Analysis",
            description: "Coming soon...",
            icon: "📊",
            color: "purple"
        }
    ]
};
}),
"[project]/frontent-next/src/app/config/content.registry.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "transportationContentRegistry",
    ()=>transportationContentRegistry
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
// Import ride-sharing specific components
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Billing$2f$BillingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Billing/BillingPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Billing$2f$BillingPlanManagement$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Billing/BillingPlanManagement.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Billing$2f$PromotionManagement$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Billing/PromotionManagement.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Billing$2f$PricingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Billing/PricingPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Chat$2f$ChatRoomsList$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Chat/ChatRoomsList.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Chat$2f$SupportChatRoomsList$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Chat/SupportChatRoomsList.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Notifications$2f$NotificationsList$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Notifications/NotificationsList.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$UserManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Content/UserManagementContent.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$ActivityLogsManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Content/ActivityLogsManagementContent.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$RoleManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Content/RoleManagementContent.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$SystemSettingsContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Content/SystemSettingsContent.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$CategoryManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Content/CategoryManagementContent.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$ProductManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Content/ProductManagementContent.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$SystemManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Content/SystemManagementContent.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$ProductSubtypeManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Content/ProductSubtypeManagementContent.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$TopicManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Content/TopicManagementContent.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$SubtopicManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Content/SubtopicManagementContent.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$QuestionPaperManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Content/QuestionPaperManagementContent.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$QuestionPaperQuestionManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Content/QuestionPaperQuestionManagementContent.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$QuestionManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Content/QuestionManagementContent.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$QuestionChoiceManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Content/QuestionChoiceManagementContent.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$dashboard$2e$configs$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/config/dashboard.configs.ts [ssr] (ecmascript)");
// Import study components
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Study$2f$QuestionBankPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Study/QuestionBankPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Study$2f$FlashcardsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Study/FlashcardsPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Study$2f$NotesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Study/NotesPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Study$2f$StudyIndexPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Study/StudyIndexPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Study$2f$StudyPlannerPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Study/StudyPlannerPage.tsx [ssr] (ecmascript)");
// Import test creation components
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Dashboard$2f$StudentDashboardPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Dashboard/StudentDashboardPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$test$2d$creation$2f$PerformanceDashboardPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/test-creation/PerformanceDashboardPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$test$2d$creation$2f$StudyCreateTestPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/test-creation/StudyCreateTestPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$test$2d$creation$2f$PreviousTestsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/test-creation/PreviousTestsPage.tsx [ssr] (ecmascript)");
// Import test session components
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$test$2d$session$2f$TestSessionPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/test-session/TestSessionPage.tsx [ssr] (ecmascript)");
// Import question generator components
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$QuestionGeneratorPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$QuestionGeneratorStudent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorStudent.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$QuestionGeneratorAdmin$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/question-generator/QuestionGeneratorAdmin.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$OrgChartView$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/OrgChart/OrgChartView.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepOverviewPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/MedPrepOverviewPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$EvaluationPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/EvaluationPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$QaModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/QaModePage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LetMeDriveModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/LetMeDriveModePage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$PracticeCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/PracticeCasesPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$PracticeNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/PracticeNurseReportPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$PracticeCaseRoutePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/PracticeCaseRoutePage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LearningCaseRoutePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/LearningCaseRoutePage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LearningModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/LearningModePage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LearnCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/LearnCasesPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LearningNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/LearningNurseReportPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$EvaluationModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/EvaluationModePage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$ShadowModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/ShadowModePage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$ShadowCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/ShadowCasesPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$ShadowModePlayPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/ShadowModePlayPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$EvaluationCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/EvaluationCasesPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$EvaluationNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/EvaluationNurseReportPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/medprep-ai/MedPrepSlugGate.tsx [ssr] (ecmascript)");
// Import launch / new-module pages
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$NotificationsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Launch/NotificationsPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$AchievementsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Launch/AchievementsPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$DiscussionsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Launch/DiscussionsPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$AiTutorPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Launch/AiTutorPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$MockExamsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Launch/MockExamsPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$StudyGroupsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Launch/StudyGroupsPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$GoalsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Launch/GoalsPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$FeedbackPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Launch/FeedbackPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$QuestionReportsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Launch/QuestionReportsPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$SettingsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Launch/SettingsPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$ProfilePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/Launch/ProfilePage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$institution$2f$StudentAssignmentsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/institution/StudentAssignmentsPage.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$institution$2f$StudentMessagesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/components/institution/StudentMessagesPage.tsx [ssr] (ecmascript)");
// Import placeholder components
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$placeholders$2f$under$2d$construction$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/placeholders/under-construction.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Billing$2f$BillingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Billing$2f$PricingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$ActivityLogsManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$ProductManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$SystemManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$ProductSubtypeManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$TopicManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$SubtopicManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$QuestionPaperManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$QuestionPaperQuestionManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$QuestionManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$QuestionChoiceManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Study$2f$QuestionBankPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Study$2f$FlashcardsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Study$2f$NotesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Study$2f$StudyIndexPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Study$2f$StudyPlannerPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Dashboard$2f$StudentDashboardPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$test$2d$creation$2f$PerformanceDashboardPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$test$2d$creation$2f$StudyCreateTestPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$test$2d$creation$2f$PreviousTestsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$test$2d$session$2f$TestSessionPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$QuestionGeneratorPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$QuestionGeneratorStudent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$QuestionGeneratorAdmin$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepOverviewPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$EvaluationPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$QaModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LetMeDriveModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$PracticeCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$PracticeNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$PracticeCaseRoutePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LearningCaseRoutePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LearningModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LearnCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LearningNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$EvaluationModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$ShadowModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$ShadowCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$ShadowModePlayPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$EvaluationCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$EvaluationNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$NotificationsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$AchievementsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$DiscussionsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$AiTutorPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$MockExamsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$StudyGroupsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$GoalsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$FeedbackPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$QuestionReportsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$SettingsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$ProfilePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$institution$2f$StudentAssignmentsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$institution$2f$StudentMessagesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$placeholders$2f$under$2d$construction$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Billing$2f$BillingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Billing$2f$PricingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$ActivityLogsManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$ProductManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$SystemManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$ProductSubtypeManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$TopicManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$SubtopicManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$QuestionPaperManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$QuestionPaperQuestionManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$QuestionManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$QuestionChoiceManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Study$2f$QuestionBankPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Study$2f$FlashcardsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Study$2f$NotesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Study$2f$StudyIndexPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Study$2f$StudyPlannerPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Dashboard$2f$StudentDashboardPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$test$2d$creation$2f$PerformanceDashboardPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$test$2d$creation$2f$StudyCreateTestPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$test$2d$creation$2f$PreviousTestsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$test$2d$session$2f$TestSessionPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$QuestionGeneratorPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$QuestionGeneratorStudent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$QuestionGeneratorAdmin$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepOverviewPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$EvaluationPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$QaModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LetMeDriveModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$PracticeCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$PracticeNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$PracticeCaseRoutePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LearningCaseRoutePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LearningModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LearnCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LearningNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$EvaluationModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$ShadowModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$ShadowCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$ShadowModePlayPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$EvaluationCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$EvaluationNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$NotificationsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$AchievementsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$DiscussionsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$AiTutorPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$MockExamsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$StudyGroupsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$GoalsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$FeedbackPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$QuestionReportsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$SettingsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$ProfilePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$institution$2f$StudentAssignmentsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$institution$2f$StudentMessagesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$placeholders$2f$under$2d$construction$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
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
const transportationContentRegistry = {
    content: {
        "/": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Dashboard$2f$StudentDashboardPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 88,
                columnNumber: 16
            }, ("TURBOPACK compile-time value", void 0)),
        "/dashboard": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Dashboard$2f$StudentDashboardPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 89,
                columnNumber: 25
            }, ("TURBOPACK compile-time value", void 0)),
        // Billing routes
        "/billing": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Billing$2f$BillingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 92,
                columnNumber: 23
            }, ("TURBOPACK compile-time value", void 0)),
        "/pricing": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Billing$2f$PricingPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 93,
                columnNumber: 23
            }, ("TURBOPACK compile-time value", void 0)),
        // Chat routes
        "/chat/rooms": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "h-full",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Chat$2f$ChatRoomsList$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                    lineNumber: 98,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 97,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
        "/chat/notifications": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "h-full",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Notifications$2f$NotificationsList$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                    lineNumber: 103,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 102,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
        "/chat/support": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "h-full",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Chat$2f$SupportChatRoomsList$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                    lineNumber: 108,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 107,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
        // Admin sub-routes
        "/admin/users": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$UserManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 113,
                columnNumber: 27
            }, ("TURBOPACK compile-time value", void 0)),
        "/admin/activity-logs": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$ActivityLogsManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 114,
                columnNumber: 35
            }, ("TURBOPACK compile-time value", void 0)),
        "/admin/roles": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$RoleManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 115,
                columnNumber: 27
            }, ("TURBOPACK compile-time value", void 0)),
        "/admin/settings": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$SystemSettingsContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 116,
                columnNumber: 30
            }, ("TURBOPACK compile-time value", void 0)),
        // "/admin/tables": () => <TwoTablesWithPagination />,
        // Billing admin routes
        "/admin/billing/plans": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Billing$2f$BillingPlanManagement$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 120,
                columnNumber: 35
            }, ("TURBOPACK compile-time value", void 0)),
        "/admin/billing/promotions": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Billing$2f$PromotionManagement$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 121,
                columnNumber: 40
            }, ("TURBOPACK compile-time value", void 0)),
        // Institution (faculty ↔ student)
        "/assignments": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$institution$2f$StudentAssignmentsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["StudentAssignmentsPage"], {}, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                    lineNumber: 126,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 125,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
        "/messages": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$institution$2f$StudentMessagesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["StudentMessagesPage"], {}, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                    lineNumber: 131,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 130,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
        // Product routes
        "/admin/categories": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$CategoryManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 136,
                columnNumber: 32
            }, ("TURBOPACK compile-time value", void 0)),
        "/admin/products": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$ProductManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 137,
                columnNumber: 30
            }, ("TURBOPACK compile-time value", void 0)),
        "/admin/systems": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$SystemManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 138,
                columnNumber: 29
            }, ("TURBOPACK compile-time value", void 0)),
        "/admin/products/subtypes": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$ProductSubtypeManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 139,
                columnNumber: 39
            }, ("TURBOPACK compile-time value", void 0)),
        // Content routes (Learning/Content Management)
        "/admin/content/topics": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$TopicManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 142,
                columnNumber: 36
            }, ("TURBOPACK compile-time value", void 0)),
        "/admin/content/subtopics": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$SubtopicManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 143,
                columnNumber: 39
            }, ("TURBOPACK compile-time value", void 0)),
        "/admin/content/questions": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$QuestionManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 144,
                columnNumber: 39
            }, ("TURBOPACK compile-time value", void 0)),
        "/admin/content/question-choices": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$QuestionChoiceManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 146,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
        // Assessment routes
        "/admin/assessments/question-papers": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$QuestionPaperManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 151,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
        "/admin/assessments/question-paper-questions": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Content$2f$QuestionPaperQuestionManagementContent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 154,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
        // Study routes
        "/study": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Study$2f$StudyIndexPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 158,
                columnNumber: 21
            }, ("TURBOPACK compile-time value", void 0)),
        "/study/question-bank": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Study$2f$QuestionBankPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 159,
                columnNumber: 35
            }, ("TURBOPACK compile-time value", void 0)),
        "/study/flashcards": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Study$2f$FlashcardsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 160,
                columnNumber: 32
            }, ("TURBOPACK compile-time value", void 0)),
        "/study/notes": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Study$2f$NotesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 161,
                columnNumber: 27
            }, ("TURBOPACK compile-time value", void 0)),
        "/study/goals": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$GoalsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 162,
                columnNumber: 27
            }, ("TURBOPACK compile-time value", void 0)),
        "/study-planner": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Study$2f$StudyPlannerPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 163,
                columnNumber: 29
            }, ("TURBOPACK compile-time value", void 0)),
        // MedPrepAI learning modes
        "/medprep-ai": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepOverviewPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 166,
                columnNumber: 26
            }, ("TURBOPACK compile-time value", void 0)),
        "/medprep-ai/let-me-drive": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LetMeDriveModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["LetMeDriveModePage"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 167,
                columnNumber: 39
            }, ("TURBOPACK compile-time value", void 0)),
        "/medprep-ai/practice-mode": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LetMeDriveModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["LetMeDriveModePage"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 168,
                columnNumber: 40
            }, ("TURBOPACK compile-time value", void 0)),
        "/medprep-ai/practice-cases": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$PracticeCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["PracticeCasesPage"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 169,
                columnNumber: 41
            }, ("TURBOPACK compile-time value", void 0)),
        "/medprep-ai/practice-nurse-report": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$PracticeNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["PracticeNurseReportPage"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 170,
                columnNumber: 48
            }, ("TURBOPACK compile-time value", void 0)),
        "/medprep-ai/qa": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$QaModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["QaModePage"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 171,
                columnNumber: 29
            }, ("TURBOPACK compile-time value", void 0)),
        "/medprep-ai/learning-mode": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LearningModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["LearningModePage"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 172,
                columnNumber: 40
            }, ("TURBOPACK compile-time value", void 0)),
        "/medprep-ai/learn-cases": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LearnCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["LearnCasesPage"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 173,
                columnNumber: 38
            }, ("TURBOPACK compile-time value", void 0)),
        "/medprep-ai/learning-nurse-report": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LearningNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["LearningNurseReportPage"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 174,
                columnNumber: 48
            }, ("TURBOPACK compile-time value", void 0)),
        "/medprep-ai/evaluation-mode": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$EvaluationModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["EvaluationModePage"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 175,
                columnNumber: 42
            }, ("TURBOPACK compile-time value", void 0)),
        "/medprep-ai/evaluation-cases": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$EvaluationCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["EvaluationCasesPage"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 176,
                columnNumber: 43
            }, ("TURBOPACK compile-time value", void 0)),
        "/medprep-ai/evaluation-nurse-report": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$EvaluationNurseReportPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["EvaluationNurseReportPage"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 177,
                columnNumber: 50
            }, ("TURBOPACK compile-time value", void 0)),
        "/medprep-ai/evaluation": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$MedPrepSlugGate$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["MedPrepSlugGate"], {
                slug: "ai-evaluation",
                modeLabel: "AI Evaluation Mode",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "flex min-h-0 flex-1 flex-col overflow-hidden",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$EvaluationPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["EvaluationPage"], {
                        initialCopilotMode: false,
                        embedInAppShell: true,
                        skipExternalRedirects: true
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                        lineNumber: 181,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                    lineNumber: 180,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 179,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
        "/medprep-ai/case": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex min-h-0 flex-1 flex-col overflow-hidden",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$PracticeCaseRoutePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["PracticeCaseRoutePage"], {}, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                    lineNumber: 187,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 186,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
        "/medprep-ai/learn": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex min-h-0 flex-1 flex-col overflow-hidden",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$LearningCaseRoutePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["LearningCaseRoutePage"], {}, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                    lineNumber: 192,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 191,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
        "/medprep-ai/ai-evaluation": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$EvaluationModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["EvaluationModePage"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 195,
                columnNumber: 40
            }, ("TURBOPACK compile-time value", void 0)),
        "/medprep-ai/shadow-mode": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$ShadowModePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["ShadowModePage"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 196,
                columnNumber: 38
            }, ("TURBOPACK compile-time value", void 0)),
        "/medprep-ai/shadow-cases": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$ShadowCasesPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["ShadowCasesPage"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 197,
                columnNumber: 39
            }, ("TURBOPACK compile-time value", void 0)),
        "/medprep-ai/shadow-play": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$medprep$2d$ai$2f$ShadowModePlayPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["ShadowModePlayPage"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 198,
                columnNumber: 38
            }, ("TURBOPACK compile-time value", void 0)),
        "/test-creation": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$test$2d$creation$2f$StudyCreateTestPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 200,
                columnNumber: 29
            }, ("TURBOPACK compile-time value", void 0)),
        "/test-creation/new": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$test$2d$creation$2f$StudyCreateTestPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 201,
                columnNumber: 33
            }, ("TURBOPACK compile-time value", void 0)),
        "/performance": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$test$2d$creation$2f$PerformanceDashboardPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 202,
                columnNumber: 27
            }, ("TURBOPACK compile-time value", void 0)),
        "/test-creation/study-create": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$test$2d$creation$2f$StudyCreateTestPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 203,
                columnNumber: 42
            }, ("TURBOPACK compile-time value", void 0)),
        "/previous-tests": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$test$2d$creation$2f$PreviousTestsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 204,
                columnNumber: 30
            }, ("TURBOPACK compile-time value", void 0)),
        // Question generator routes
        "/question-generator": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$QuestionGeneratorPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 207,
                columnNumber: 34
            }, ("TURBOPACK compile-time value", void 0)),
        "/question-generator/student": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$QuestionGeneratorStudent$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 208,
                columnNumber: 42
            }, ("TURBOPACK compile-time value", void 0)),
        "/question-generator/admin": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$question$2d$generator$2f$QuestionGeneratorAdmin$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 209,
                columnNumber: 40
            }, ("TURBOPACK compile-time value", void 0)),
        // Development routes
        "/development/menu-manager": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$placeholders$2f$under$2d$construction$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                menuTitle: "Menu Manager",
                menuIcon: "📋",
                description: "Development tool for managing application menus and navigation.",
                estimatedCompletion: "TBD",
                features: [
                    "Menu configuration",
                    "Navigation management",
                    "Route organization"
                ]
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 213,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
        "/development/ref-design": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$placeholders$2f$under$2d$construction$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                menuTitle: "Reference Design",
                menuIcon: "🎨",
                description: "Reference design system and component library.",
                estimatedCompletion: "TBD",
                features: [
                    "Design system components",
                    "UI patterns",
                    "Style guidelines"
                ]
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 226,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
        "/development/adv-db-view": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$placeholders$2f$under$2d$construction$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                menuTitle: "Advanced Database View",
                menuIcon: "🗄️",
                description: "Advanced database viewer and management tool.",
                estimatedCompletion: "TBD",
                features: [
                    "Database visualization",
                    "Query builder",
                    "Data management"
                ]
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 239,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
        "/development/org-chart": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$OrgChart$2f$OrgChartView$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 251,
                columnNumber: 37
            }, ("TURBOPACK compile-time value", void 0)),
        // Test session routes
        "/test-session/:id": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$test$2d$session$2f$TestSessionPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 254,
                columnNumber: 32
            }, ("TURBOPACK compile-time value", void 0)),
        // Launch / new modules
        "/notifications": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$NotificationsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 257,
                columnNumber: 29
            }, ("TURBOPACK compile-time value", void 0)),
        "/achievements": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$AchievementsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 258,
                columnNumber: 28
            }, ("TURBOPACK compile-time value", void 0)),
        "/discussions": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$DiscussionsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 259,
                columnNumber: 27
            }, ("TURBOPACK compile-time value", void 0)),
        "/ai-tutor": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$AiTutorPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                    lineNumber: 262,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 261,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
        "/mock-exams": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$MockExamsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 265,
                columnNumber: 26
            }, ("TURBOPACK compile-time value", void 0)),
        "/study-groups": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$StudyGroupsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 266,
                columnNumber: 28
            }, ("TURBOPACK compile-time value", void 0)),
        "/goals": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$GoalsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 267,
                columnNumber: 21
            }, ("TURBOPACK compile-time value", void 0)),
        "/feedback": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$FeedbackPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 268,
                columnNumber: 24
            }, ("TURBOPACK compile-time value", void 0)),
        "/my-reports": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$QuestionReportsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 269,
                columnNumber: 26
            }, ("TURBOPACK compile-time value", void 0)),
        "/profile": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$ProfilePage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 270,
                columnNumber: 23
            }, ("TURBOPACK compile-time value", void 0)),
        "/settings": ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$components$2f$Launch$2f$SettingsPage$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                lineNumber: 271,
                columnNumber: 24
            }, ("TURBOPACK compile-time value", void 0))
    },
    dashboards: {
        // Keep admin dashboard config
        "/admin": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$dashboard$2e$configs$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["adminDashboardConfig"]
    },
    defaultContent: ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "bg-white rounded-lg shadow border p-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                    className: "text-2xl font-bold text-gray-900 mb-4",
                    children: "Content Not Configured"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                    lineNumber: 281,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                    className: "text-gray-600",
                    children: "This section has not been configured yet. Please add content for this path in your content registry."
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
                    lineNumber: 284,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/app/config/content.registry.tsx",
            lineNumber: 280,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
};
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=frontent-next_src_app_config_dd0bb608._.js.map