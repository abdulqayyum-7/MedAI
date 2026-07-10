module.exports = [
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/react-dom [external] (react-dom, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("react-dom", () => require("react-dom"));

module.exports = mod;
}),
"[project]/frontent-next/src/app/config/menu.config.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MENU_CONFIG",
    ()=>MENU_CONFIG
]);
const MENU_CONFIG = {
    items: [
        {
            id: "dashboard",
            label: "menu.dashboard",
            icon: "🏠",
            path: "/dashboard",
            roles: [
                "SUPERADMIN",
                "ADMIN",
                "FACULTY",
                "STUDENT",
                "INSTITUTION_MANAGER"
            ]
        },
        {
            id: "faculty-workspace",
            label: "Faculty Workspace",
            icon: "🎓",
            path: "/faculty",
            roles: [
                "FACULTY",
                "INSTITUTION_MANAGER"
            ]
        },
        {
            id: "institution-assignments",
            label: "Assignments",
            icon: "📋",
            path: "/assignments",
            roles: [
                "STUDENT"
            ]
        },
        {
            id: "faculty-messages-student",
            label: "Faculty Messages",
            icon: "✉️",
            path: "/messages",
            roles: [
                "STUDENT"
            ]
        },
        {
            id: "content",
            label: "menu.content",
            icon: "📚",
            path: "/admin/content",
            roles: [
                "SUPERADMIN",
                "ADMIN"
            ],
            submenu: [
                {
                    id: "categories",
                    label: "menu.categories",
                    icon: "🏗️",
                    path: "/admin/categories",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "products-list",
                    label: "menu.products",
                    icon: "📦",
                    path: "/admin/products",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "systems",
                    label: "Systems",
                    icon: "🏷️",
                    path: "/admin/systems",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "topics",
                    label: "menu.topics",
                    icon: "📖",
                    path: "/admin/content/topics",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "subtopics",
                    label: "Subtopics",
                    icon: "📝",
                    path: "/admin/content/subtopics",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "questions",
                    label: "menu.questions",
                    icon: "❓",
                    path: "/admin/content/questions",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "question-choices",
                    label: "menu.questionChoices",
                    icon: "⭕",
                    path: "/admin/content/question-choices",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                }
            ]
        },
        {
            id: "billing-admin",
            label: "Billing",
            icon: "💳",
            path: "/admin/billing/plans",
            roles: [
                "SUPERADMIN",
                "ADMIN"
            ],
            submenu: [
                {
                    id: "billing-plans",
                    label: "Plans",
                    icon: "📦",
                    path: "/admin/billing/plans",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "billing-promotions",
                    label: "Promotions",
                    icon: "🏷️",
                    path: "/admin/billing/promotions",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                }
            ]
        },
        {
            id: "billing",
            label: "Billing",
            icon: "💳",
            path: "/billing",
            roles: [
                "STUDENT",
                "INSTITUTION_MANAGER",
                "FACULTY"
            ]
        },
        {
            id: "achievements",
            label: "menu.achievements",
            icon: "🏆",
            path: "/achievements",
            roles: [
                "SUPERADMIN",
                "ADMIN",
                "STUDENT",
                "FACULTY",
                "INSTITUTION_MANAGER"
            ]
        },
        {
            id: "study",
            label: "menu.study",
            icon: "📚",
            path: "/study",
            roles: [
                "SUPERADMIN",
                "ADMIN",
                "STUDENT",
                "FACULTY",
                "INSTITUTION_MANAGER"
            ],
            submenu: [
                {
                    id: "question-bank",
                    label: "menu.questionBank",
                    icon: "🗂️",
                    path: "/study/question-bank",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "flashcards",
                    label: "menu.flashcards",
                    icon: "🃏",
                    path: "/study/flashcards",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "notes",
                    label: "menu.notes",
                    icon: "📝",
                    path: "/study/notes",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "study-planner",
                    label: "menu.studyPlanner",
                    icon: "📅",
                    path: "/study-planner",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "goals",
                    label: "menu.goals",
                    icon: "🎯",
                    path: "/goals",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                }
            ]
        },
        {
            id: "ai-tutor",
            label: "menu.aiTutor",
            icon: "✨",
            path: "/ai-tutor",
            navBadge: "ai",
            roles: [
                "SUPERADMIN",
                "ADMIN",
                "STUDENT",
                "FACULTY",
                "INSTITUTION_MANAGER"
            ]
        },
        {
            id: "medprep-ai",
            label: "menu.medPrepAI",
            icon: "🧠",
            path: "/medprep-ai",
            roles: [
                "SUPERADMIN",
                "ADMIN",
                "STUDENT",
                "FACULTY",
                "INSTITUTION_MANAGER"
            ],
            submenu: [
                {
                    id: "medprep-practice",
                    label: "menu.medPrepPractice",
                    icon: "🎯",
                    path: "/medprep-ai/let-me-drive",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "medprep-learning",
                    label: "menu.medPrepLearning",
                    icon: "💬",
                    path: "/medprep-ai/qa",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "medprep-ai-evaluation",
                    label: "menu.medPrepAIEvaluation",
                    icon: "📋",
                    path: "/medprep-ai/ai-evaluation",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "medprep-shadow",
                    label: "menu.medPrepShadow",
                    icon: "👁️",
                    path: "/medprep-ai/shadow-mode",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                }
            ]
        },
        {
            id: "test-creation",
            label: "menu.testCreation",
            icon: "✏️",
            path: "/test-creation",
            roles: [
                "SUPERADMIN",
                "ADMIN",
                "FACULTY",
                "STUDENT",
                "INSTITUTION_MANAGER"
            ],
            submenu: [
                {
                    id: "study-create-test",
                    label: "menu.studyCreateTest",
                    icon: "📝",
                    path: "/test-creation/study-create",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "FACULTY",
                        "STUDENT",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "previous-tests",
                    label: "menu.previousTests",
                    icon: "📊",
                    path: "/previous-tests",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "mock-exams",
                    label: "menu.mockExams",
                    icon: "📝",
                    path: "/mock-exams",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "FACULTY",
                        "STUDENT",
                        "INSTITUTION_MANAGER"
                    ]
                }
            ]
        },
        {
            id: "community",
            label: "menu.community",
            icon: "👥",
            path: "/discussions",
            roles: [
                "SUPERADMIN",
                "ADMIN",
                "STUDENT",
                "FACULTY",
                "INSTITUTION_MANAGER"
            ],
            submenu: [
                {
                    id: "discussions",
                    label: "menu.discussions",
                    icon: "💬",
                    path: "/discussions",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "study-groups",
                    label: "menu.studyGroups",
                    icon: "👥",
                    path: "/study-groups",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                }
            ]
        },
        {
            id: "support",
            label: "menu.helpAndSupport",
            icon: "🆘",
            path: "/feedback",
            roles: [
                "SUPERADMIN",
                "ADMIN",
                "STUDENT",
                "FACULTY",
                "INSTITUTION_MANAGER"
            ],
            submenu: [
                {
                    id: "feedback",
                    label: "menu.feedback",
                    icon: "📨",
                    path: "/feedback",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "my-reports",
                    label: "menu.myReports",
                    icon: "🚩",
                    path: "/my-reports",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                },
                {
                    id: "notifications-page",
                    label: "menu.notifications",
                    icon: "🔔",
                    path: "/notifications",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN",
                        "STUDENT",
                        "FACULTY",
                        "INSTITUTION_MANAGER"
                    ]
                }
            ]
        },
        {
            id: "profile",
            label: "menu.profile",
            icon: "👤",
            path: "/profile",
            roles: [
                "SUPERADMIN",
                "ADMIN",
                "STUDENT",
                "FACULTY",
                "INSTITUTION_MANAGER"
            ]
        },
        {
            id: "settings",
            label: "menu.settings",
            icon: "⚙️",
            path: "/settings",
            roles: [
                "SUPERADMIN",
                "ADMIN",
                "STUDENT",
                "FACULTY",
                "INSTITUTION_MANAGER"
            ]
        },
        {
            id: "admin",
            label: "menu.admin",
            icon: "⚙️",
            path: "/admin",
            roles: [
                "SUPERADMIN",
                "ADMIN"
            ],
            submenu: [
                {
                    id: "users",
                    label: "menu.users",
                    icon: "👥",
                    path: "/admin/users",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "roles",
                    label: "menu.roles",
                    icon: "🔐",
                    path: "/admin/roles",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "activity-logs",
                    label: "menu.activityLogs",
                    icon: "📝",
                    path: "/admin/activity-logs",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "system-settings",
                    label: "menu.systemSettings",
                    icon: "⚙️",
                    path: "/admin/settings",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "tables",
                    label: "menu.tables",
                    icon: "📊",
                    path: "/admin/tables",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                }
            ]
        },
        {
            id: "assessments",
            label: "menu.assessments",
            icon: "🛡️",
            path: "/admin/assessments",
            roles: [
                "SUPERADMIN",
                "ADMIN"
            ],
            submenu: [
                {
                    id: "question-papers",
                    label: "menu.questionPapers",
                    icon: "📄",
                    path: "/admin/assessments/question-papers",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                },
                {
                    id: "question-paper-questions",
                    label: "menu.questionPaperQuestions",
                    icon: "❓",
                    path: "/admin/assessments/question-paper-questions",
                    roles: [
                        "SUPERADMIN",
                        "ADMIN"
                    ]
                }
            ]
        },
        {
            id: "question-generator",
            label: "menu.questionGenerator",
            icon: "⚡",
            path: "/question-generator",
            roles: [
                "SUPERADMIN",
                "ADMIN"
            ],
            navBadge: "ai"
        },
        {
            id: "chat",
            label: "menu.messages",
            icon: "💬",
            path: "/chat",
            roles: [
                "SUPERADMIN"
            ],
            submenu: [
                {
                    id: "chat-rooms",
                    label: "menu.chat",
                    icon: "💬",
                    path: "/chat/rooms",
                    roles: [
                        "SUPERADMIN"
                    ]
                },
                {
                    id: "support",
                    label: "menu.support",
                    icon: "🆘",
                    path: "/chat/support",
                    roles: [
                        "SUPERADMIN"
                    ]
                },
                {
                    id: "notifications",
                    label: "menu.notifications",
                    icon: "🔔",
                    path: "/chat/notifications",
                    roles: [
                        "SUPERADMIN"
                    ]
                }
            ]
        },
        {
            id: "development",
            label: "Development",
            icon: "🛠️",
            path: "/development",
            roles: [
                "SUPERADMIN"
            ],
            submenu: [
                {
                    id: "menu-manager",
                    label: "Menu Manager",
                    icon: "📋",
                    path: "/development/menu-manager",
                    roles: [
                        "SUPERADMIN"
                    ]
                },
                {
                    id: "ref-design",
                    label: "Ref Design",
                    icon: "🎨",
                    path: "/development/ref-design",
                    roles: [
                        "SUPERADMIN"
                    ]
                },
                {
                    id: "adv-db-view",
                    label: "Advanced DB Viewer",
                    icon: "🗄️",
                    path: "/development/adv-db-view",
                    roles: [
                        "SUPERADMIN"
                    ]
                },
                {
                    id: "org-chart",
                    label: "Org Chart",
                    icon: "📊",
                    path: "/development/org-chart",
                    roles: [
                        "SUPERADMIN"
                    ]
                }
            ]
        }
    ],
    /*
     

  */ permissions: {
        SUPERADMIN: {
            canAccessAll: true,
            canManageUsers: true,
            canManageRoles: true,
            canViewAnalytics: true,
            canManageFleet: true,
            canViewReports: true,
            canManageRides: true,
            canManagePayments: true
        },
        ADMIN: {
            canAccessAll: false,
            canManageUsers: true,
            canManageRoles: false,
            canViewAnalytics: true,
            canManageFleet: false,
            canViewReports: true,
            canManageRides: false,
            canManagePayments: false
        },
        FACULTY: {
            canAccessAll: false,
            canManageUsers: false,
            canManageRoles: false,
            canViewAnalytics: true,
            canManageFleet: false,
            canViewReports: true,
            canManageRides: false,
            canManagePayments: false
        },
        STUDENT: {
            canAccessAll: false,
            canManageUsers: false,
            canManageRoles: false,
            canViewAnalytics: false,
            canManageFleet: false,
            canViewReports: false,
            canManageRides: false,
            canManagePayments: false
        },
        INSTITUTION_MANAGER: {
            canAccessAll: false,
            canManageUsers: false,
            canManageRoles: false,
            canViewAnalytics: true,
            canManageFleet: false,
            canViewReports: true,
            canManageRides: false,
            canManagePayments: false
        }
    }
};
}),
"[project]/frontent-next/src/app/types/menu.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getAccessiblePaths",
    ()=>getAccessiblePaths,
    "getMenuItemsForRole",
    ()=>getMenuItemsForRole,
    "hasPermission",
    ()=>hasPermission
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$menu$2e$config$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/config/menu.config.ts [ssr] (ecmascript)");
;
function getMenuItemsForRole(userRoles) {
    if (!userRoles || userRoles.length === 0) return [];
    // Normalize roles to string array
    const normalizedRoles = userRoles.map((role)=>typeof role === 'string' ? role : role.role?.name || role.name || role).filter(Boolean);
    // SUPERADMIN has access to everything - return all menu items
    if (normalizedRoles.includes('SUPERADMIN')) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$menu$2e$config$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["MENU_CONFIG"].items.map((item)=>({
                ...item,
                submenu: item.submenu || null
            }));
    }
    // For other roles (including ADMIN), filter based on role permissions
    const filteredItems = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$menu$2e$config$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["MENU_CONFIG"].items.filter((item)=>{
        const hasAccess = item.roles.some((role)=>normalizedRoles.includes(role));
        return hasAccess;
    }).map((item)=>({
            ...item,
            submenu: item.submenu ? item.submenu.filter((subItem)=>{
                const hasSubAccess = subItem.roles.some((role)=>normalizedRoles.includes(role));
                return hasSubAccess;
            }) : null
        }));
    return filteredItems;
}
function hasPermission(userRoles, permission) {
    if (!userRoles || userRoles.length === 0) return false;
    return userRoles.some((role)=>{
        const rolePermissions = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$menu$2e$config$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["MENU_CONFIG"].permissions[role];
        return rolePermissions && rolePermissions[permission];
    });
}
function getAccessiblePaths(userRoles) {
    const items = getMenuItemsForRole(userRoles);
    const paths = [];
    const extractPaths = (items)=>{
        items.forEach((item)=>{
            paths.push(item.path);
            if (item.submenu) {
                extractPaths(item.submenu);
            }
        });
    };
    extractPaths(items);
    return paths;
}
}),
"[project]/frontent-next/src/shared/hooks/useResponsiveLayout.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "useResponsiveLayout",
    ()=>useResponsiveLayout
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/responsive.ts [ssr] (ecmascript)");
;
;
const useResponsiveLayout = (preferredLayout = "horizontal")=>{
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({
        isMobile: false,
        isTablet: false,
        isDesktop: true,
        screenWidth: ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : 1024,
        shouldUseVerticalLayout: false
    });
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const handleResize = ()=>{
            const width = window.innerWidth;
            const isMobile = width < __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["breakpoints"].md; // < 768px
            const isTablet = width >= __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["breakpoints"].md && width < __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["breakpoints"].lg; // 768px - 1024px
            const isDesktop = width >= __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["breakpoints"].lg; // >= 1024px
            // Auto-switch to vertical layout at first breakpoint (768px) when width is reduced
            // This ensures vertical mode takes over at the first breakpoint
            const shouldUseVerticalLayout = isMobile || preferredLayout === "horizontal" && isTablet;
            setState({
                isMobile,
                isTablet,
                isDesktop,
                screenWidth: width,
                shouldUseVerticalLayout
            });
        };
        // Set initial state
        handleResize();
        // Add event listener
        window.addEventListener("resize", handleResize);
        // Cleanup
        return ()=>window.removeEventListener("resize", handleResize);
    }, [
        preferredLayout
    ]);
    return state;
};
const __TURBOPACK__default__export__ = useResponsiveLayout;
}),
"[project]/frontent-next/src/shared/contexts/LayoutHeaderLeadingContext.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LayoutHeaderLeadingContext",
    ()=>LayoutHeaderLeadingContext,
    "useLayoutHeaderLeading",
    ()=>useLayoutHeaderLeading
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
;
const LayoutHeaderLeadingContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["createContext"])(null);
function useLayoutHeaderLeading() {
    return (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useContext"])(LayoutHeaderLeadingContext);
}
}),
"[externals]/styled-jsx/style.js [external] (styled-jsx/style.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("styled-jsx/style.js", () => require("styled-jsx/style.js"));

module.exports = mod;
}),
"[project]/frontent-next/src/shared/components/Common/IconMap.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "iconMap",
    ()=>iconMap
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$car$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Car$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/car.js [ssr] (ecmascript) <export default as Car>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/credit-card.js [ssr] (ecmascript) <export default as CreditCard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/message-square.js [ssr] (ecmascript) <export default as MessageSquare>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/map-pin.js [ssr] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/truck.js [ssr] (ecmascript) <export default as Truck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/settings.js [ssr] (ecmascript) <export default as Settings>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/file-text.js [ssr] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/activity.js [ssr] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/bell.js [ssr] (ecmascript) <export default as Bell>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [ssr] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/users.js [ssr] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/shield.js [ssr] (ecmascript) <export default as Shield>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/book-open.js [ssr] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-question-mark.js [ssr] (ecmascript) <export default as HelpCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/pencil.js [ssr] (ecmascript) <export default as Pencil>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$grid$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutGrid$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/layout-grid.js [ssr] (ecmascript) <export default as LayoutGrid>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/package.js [ssr] (ecmascript) <export default as Package>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$marked$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookMarked$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/book-marked.js [ssr] (ecmascript) <export default as BookMarked>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$tag$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Tag$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/tag.js [ssr] (ecmascript) <export default as Tag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$folder$2d$tree$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FolderTree$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/folder-tree.js [ssr] (ecmascript) <export default as FolderTree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/layers.js [ssr] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$dot$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleDot$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-dot.js [ssr] (ecmascript) <export default as CircleDot>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wrench$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Wrench$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/wrench.js [ssr] (ecmascript) <export default as Wrench>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$palette$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Palette$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/palette.js [ssr] (ecmascript) <export default as Palette>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/database.js [ssr] (ecmascript) <export default as Database>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/zap.js [ssr] (ecmascript) <export default as Zap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/building-2.js [ssr] (ecmascript) <export default as Building2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/star.js [ssr] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/sparkles.js [ssr] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/target.js [ssr] (ecmascript) <export default as Target>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/trophy.js [ssr] (ecmascript) <export default as Trophy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/calendar-days.js [ssr] (ecmascript) <export default as CalendarDays>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$inbox$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Inbox$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/inbox.js [ssr] (ecmascript) <export default as Inbox>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flag$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flag$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/flag.js [ssr] (ecmascript) <export default as Flag>");
;
const iconMap = {
    "🏠": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$grid$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutGrid$3e$__["LayoutGrid"],
    "🚗": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$car$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Car$3e$__["Car"],
    "💳": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__["CreditCard"],
    "💬": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__["MessageSquare"],
    "📍": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"],
    "🚛": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__["Truck"],
    "⚙️": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"],
    "📋": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"],
    "📊": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"],
    "📱": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"],
    "💰": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__["CreditCard"],
    "🧾": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"],
    "🆘": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"],
    "🔔": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"],
    "🚏": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"],
    "🏁": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"],
    "⭐": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"],
    "👨‍💼": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
    "🗺️": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"],
    "🔧": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"],
    "⛽": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"],
    "👥": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
    "🔐": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"],
    "📝": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"],
    "📚": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"],
    "❓": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__["HelpCircle"],
    "✏️": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__["Pencil"],
    "📄": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"],
    "🃏": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"],
    "🗂️": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$folder$2d$tree$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FolderTree$3e$__["FolderTree"],
    "🛠️": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wrench$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Wrench$3e$__["Wrench"],
    "📦": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"],
    "🏗️": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__["Building2"],
    "🏷️": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$tag$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Tag$3e$__["Tag"],
    "📖": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$marked$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookMarked$3e$__["BookMarked"],
    "⭕": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$dot$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleDot$3e$__["CircleDot"],
    "🎨": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$palette$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Palette$3e$__["Palette"],
    "🗄️": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"],
    "⚡": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"],
    "🛡️": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"],
    "✨": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"],
    "🎯": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"],
    "🏆": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__["Trophy"],
    "📅": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"],
    "📨": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$inbox$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Inbox$3e$__["Inbox"],
    "🚩": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flag$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Flag$3e$__["Flag"]
};
}),
"[project]/frontent-next/src/app/config/navSections.config.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Sidebar section grouping: maps each section to top-level menu item ids from MENU_CONFIG.
 * Order here defines display order in the navigation panel.
 */ __turbopack_context__.s([
    "NAV_SIDEBAR_SECTIONS",
    ()=>NAV_SIDEBAR_SECTIONS
]);
const NAV_SIDEBAR_SECTIONS = [
    {
        id: "overview",
        labelKey: "nav.section.overview",
        /** Dashboard + student entry points; keep students from an empty Overview section */ menuItemIds: [
            "dashboard",
            "billing",
            "achievements"
        ]
    },
    {
        id: "content",
        labelKey: "nav.section.content",
        menuItemIds: [
            "content",
            "subscriptions"
        ]
    },
    {
        id: "learning",
        labelKey: "nav.section.learning",
        menuItemIds: [
            "study",
            "test-creation",
            "ai-tutor",
            "medprep-ai",
            "community",
            "assessments"
        ]
    },
    {
        id: "tools",
        labelKey: "nav.section.tools",
        menuItemIds: [
            "question-generator",
            "admin",
            "support",
            "settings"
        ]
    },
    {
        id: "platform",
        labelKey: "nav.section.platform",
        menuItemIds: [
            "chat",
            "payments",
            "development"
        ]
    }
];
}),
"[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$styled$2d$jsx$2f$style$2e$js__$5b$external$5d$__$28$styled$2d$jsx$2f$style$2e$js$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/styled-jsx/style.js [external] (styled-jsx/style.js, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/chevron-right.js [ssr] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/chevron-left.js [ssr] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cross$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cross$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/cross.js [ssr] (ecmascript) <export default as Cross>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/house.js [ssr] (ecmascript) <export default as Home>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Common$2f$IconMap$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/Common/IconMap.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LanguageContext$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/contexts/LanguageContext.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$navSections$2e$config$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/config/navSections.config.ts [ssr] (ecmascript)");
;
;
;
;
;
;
;
function normalizeRoles(user) {
    const raw = user?.roles ?? [];
    return raw.map((role)=>typeof role === "string" ? role.toUpperCase() : String(role?.name || role?.role?.name || "").toUpperCase()).filter(Boolean);
}
function workspaceSubtitleKey(roles) {
    if (roles.some((r)=>[
            "SUPERADMIN",
            "ADMIN"
        ].includes(r))) {
        return "nav.workspace.admin";
    }
    if (roles.includes("FACULTY")) return "nav.workspace.faculty";
    if (roles.includes("STUDENT")) return "nav.workspace.student";
    return "nav.workspace.default";
}
function userInitials(name) {
    if (!name?.trim()) return "U";
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
const Sidebar = ({ menuItems, activeMenu, expandedMenus, user, applicationTitle, onMenuChange, onToggleMenu, isCollapsed = false, onToggleCollapse })=>{
    const { t, isRTL } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LanguageContext$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["useLanguage"])();
    const rtldir = isRTL ? "rtl" : "ltr";
    const roleStrs = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>normalizeRoles(user), [
        user
    ]);
    const workspaceKey = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>workspaceSubtitleKey(roleStrs), [
        roleStrs
    ]);
    const primaryRoleLabel = roleStrs[0] ? roleStrs[0].replace(/_/g, " ").toLowerCase().replace(/\b\w/g, (c)=>c.toUpperCase()) : t("common.user");
    const sectionsWithItems = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$navSections$2e$config$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["NAV_SIDEBAR_SECTIONS"].map((section)=>({
                ...section,
                items: menuItems.filter((m)=>section.menuItemIds.includes(m.id))
            })).filter((s)=>s.items.length > 0), [
        menuItems
    ]);
    const isItemOrChildActive = (item)=>{
        if (activeMenu === item.id) return true;
        return item.submenu?.some((s)=>s.id === activeMenu) ?? false;
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$styled$2d$jsx$2f$style$2e$js__$5b$external$5d$__$28$styled$2d$jsx$2f$style$2e$js$2c$__cjs$29$__["default"], {
                id: "996f3600f4cb5529",
                children: ".sidebar-scroll.jsx-996f3600f4cb5529::-webkit-scrollbar{width:6px}.submenu-scroll.jsx-996f3600f4cb5529::-webkit-scrollbar{width:6px}.sidebar-scroll.jsx-996f3600f4cb5529::-webkit-scrollbar-track{background:var(--sidebar-scrollbar-track);border-radius:3px}.submenu-scroll.jsx-996f3600f4cb5529::-webkit-scrollbar-track{background:var(--sidebar-scrollbar-track);border-radius:3px}.sidebar-scroll.jsx-996f3600f4cb5529::-webkit-scrollbar-thumb{background:var(--sidebar-scrollbar-thumb);opacity:.45;border-radius:3px}.submenu-scroll.jsx-996f3600f4cb5529::-webkit-scrollbar-thumb{background:var(--sidebar-scrollbar-thumb);opacity:.45;border-radius:3px}.sidebar-scroll.jsx-996f3600f4cb5529.jsx-996f3600f4cb5529::-webkit-scrollbar-thumb:hover{opacity:.75}.submenu-scroll.jsx-996f3600f4cb5529.jsx-996f3600f4cb5529::-webkit-scrollbar-thumb:hover{opacity:.75}"
            }, void 0, false, void 0, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "jsx-996f3600f4cb5529" + " " + `h-full flex flex-col transition-all duration-300 ease-in-out relative border-r bg-[color:var(--sidebar-bg)] text-[color:var(--sidebar-fg)] border-[color:var(--sidebar-border)] ${isCollapsed ? "w-16" : "w-56"}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "jsx-996f3600f4cb5529" + " " + "p-4 border-b relative shrink-0 border-[color:var(--sidebar-border)]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "jsx-996f3600f4cb5529" + " " + `flex items-start gap-3 ${isCollapsed ? "justify-center" : ""}`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "jsx-996f3600f4cb5529" + " " + "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[color:var(--color-primary-500)] text-white shadow-sm ring-2 ring-[color:var(--color-primary-400)]/35",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cross$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cross$3e$__["Cross"], {
                                        className: "h-5 w-5",
                                        strokeWidth: 2.4,
                                        "aria-hidden": true
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                        lineNumber: 126,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                    lineNumber: 125,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                !isCollapsed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "jsx-996f3600f4cb5529" + " " + "min-w-0 flex-1 pr-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                                            className: "jsx-996f3600f4cb5529" + " " + "text-lg font-bold leading-tight text-[color:var(--sidebar-fg)] truncate",
                                            children: applicationTitle
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                            lineNumber: 130,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                            className: "jsx-996f3600f4cb5529" + " " + "text-xs mt-0.5 truncate text-[color:var(--sidebar-muted)]",
                                            children: t(workspaceKey)
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                            lineNumber: 133,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                    lineNumber: 129,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                onToggleCollapse && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: onToggleCollapse,
                                    "aria-label": isCollapsed ? "Expand sidebar" : "Collapse sidebar",
                                    className: "jsx-996f3600f4cb5529" + " " + `p-1.5 rounded-md text-[color:var(--sidebar-muted)] hover:bg-[color:var(--sidebar-item-hover)] hover:text-[color:var(--sidebar-fg)] transition-colors absolute ${!isCollapsed ? "top-3 right-3" : "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"}`,
                                    children: isCollapsed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                        size: 22
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                        lineNumber: 150,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                        size: 22
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                        lineNumber: 152,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                    lineNumber: 139,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                            lineNumber: 122,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                        lineNumber: 121,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("nav", {
                        dir: rtldir,
                        style: {
                            scrollbarWidth: "thin",
                            scrollbarColor: "var(--sidebar-scrollbar-thumb) var(--sidebar-scrollbar-track)"
                        },
                        className: "jsx-996f3600f4cb5529" + " " + "flex-1 py-2 pb-4 overflow-y-auto overflow-x-hidden sidebar-scroll min-h-0",
                        children: sectionsWithItems.map((section)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "jsx-996f3600f4cb5529" + " " + "mb-1",
                                children: [
                                    !isCollapsed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                        className: "jsx-996f3600f4cb5529" + " " + "text-[10px] font-semibold tracking-[0.12em] px-4 pt-4 pb-1.5 uppercase text-[color:var(--sidebar-muted)]",
                                        children: t(section.labelKey)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                        lineNumber: 170,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "jsx-996f3600f4cb5529" + " " + "space-y-0.5",
                                        children: section.items.map((item)=>{
                                            const IconComponent = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Common$2f$IconMap$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["iconMap"][item.icon] || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"];
                                            const hasSubmenu = item.submenu && item.submenu.length > 0;
                                            const isSubmenuOpen = expandedMenus.includes(item.id);
                                            const rowActive = isItemOrChildActive(item);
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "jsx-996f3600f4cb5529" + " " + "group relative px-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>{
                                                            if (hasSubmenu) {
                                                                onToggleMenu(item.id);
                                                            } else {
                                                                onMenuChange(item.id);
                                                            }
                                                        },
                                                        title: isCollapsed ? t(item.label) : undefined,
                                                        className: "jsx-996f3600f4cb5529" + " " + `w-full flex items-center gap-2.5 text-left rounded-lg transition-colors ${isCollapsed ? "justify-center px-2 py-2.5" : "px-3 py-2.5"} ${rowActive && !hasSubmenu ? "bg-[color:var(--color-primary-600)] text-white shadow-sm" : rowActive && hasSubmenu ? "bg-[color:var(--sidebar-item-active)] text-[color:var(--sidebar-fg)]" : "text-[color:var(--sidebar-fg)]/95 hover:bg-[color:var(--sidebar-item-hover)]"}`,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                className: "jsx-996f3600f4cb5529" + " " + "flex-shrink-0 opacity-95 [&_svg]:stroke-[1.75]",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(IconComponent, {
                                                                    size: 20,
                                                                    className: "jsx-996f3600f4cb5529"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                                                    lineNumber: 204,
                                                                    columnNumber: 27
                                                                }, ("TURBOPACK compile-time value", void 0))
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                                                lineNumber: 203,
                                                                columnNumber: 25
                                                            }, ("TURBOPACK compile-time value", void 0)),
                                                            !isCollapsed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                        className: "jsx-996f3600f4cb5529" + " " + "text-sm font-medium truncate flex-1 min-w-0",
                                                                        children: t(item.label)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                                                        lineNumber: 208,
                                                                        columnNumber: 29
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    item.navBadge === "ai" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                        className: "jsx-996f3600f4cb5529" + " " + "shrink-0 rounded-full bg-[color:var(--color-primary-400)]/20 text-[10px] font-semibold px-2 py-0.5 text-[color:var(--sidebar-fg)] ring-1 ring-[color:var(--color-primary-400)]/40",
                                                                        children: t("nav.badgeAi")
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                                                        lineNumber: 212,
                                                                        columnNumber: 31
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    hasSubmenu && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                        className: "jsx-996f3600f4cb5529" + " " + "flex-shrink-0 text-[color:var(--sidebar-muted)]",
                                                                        children: isRTL ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                                                            size: 18,
                                                                            className: `transition-transform duration-200 ${isSubmenuOpen ? "-rotate-90" : "rotate-0"}`
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                                                            lineNumber: 219,
                                                                            columnNumber: 35
                                                                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                                            size: 18,
                                                                            className: `transition-transform duration-200 ${isSubmenuOpen ? "rotate-90" : "rotate-0"}`
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                                                            lineNumber: 226,
                                                                            columnNumber: 35
                                                                        }, ("TURBOPACK compile-time value", void 0))
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                                                        lineNumber: 217,
                                                                        columnNumber: 31
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                                        lineNumber: 183,
                                                        columnNumber: 23
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    hasSubmenu && !isCollapsed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            scrollbarWidth: "thin",
                                                            scrollbarColor: "var(--sidebar-scrollbar-thumb) var(--sidebar-scrollbar-track)"
                                                        },
                                                        className: "jsx-996f3600f4cb5529" + " " + `ml-3 pl-3 border-l mt-0.5 space-y-0.5 submenu-scroll overflow-y-auto transition-all duration-300 border-[color:var(--sidebar-border)] ${isSubmenuOpen ? "max-h-[480px] opacity-100 py-1" : "max-h-0 opacity-0 overflow-hidden py-0"}`,
                                                        children: item.submenu?.map((subItem)=>{
                                                            const SubIcon = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Common$2f$IconMap$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["iconMap"][subItem.icon] || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"];
                                                            const subActive = activeMenu === subItem.id;
                                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: ()=>onMenuChange(subItem.id),
                                                                className: "jsx-996f3600f4cb5529" + " " + `w-full flex items-center gap-2 text-left text-sm rounded-md px-2 py-2 transition-colors ${subActive ? "bg-[color:var(--color-primary-600)] text-white" : "text-[color:var(--sidebar-muted)] hover:bg-[color:var(--sidebar-item-hover)] hover:text-[color:var(--sidebar-fg)]"}`,
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(SubIcon, {
                                                                        size: 16,
                                                                        className: "jsx-996f3600f4cb5529"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                                                        lineNumber: 266,
                                                                        columnNumber: 33
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                        className: "jsx-996f3600f4cb5529" + " " + "truncate",
                                                                        children: t(subItem.label)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                                                        lineNumber: 267,
                                                                        columnNumber: 33
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, subItem.id, true, {
                                                                fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                                                lineNumber: 256,
                                                                columnNumber: 31
                                                            }, ("TURBOPACK compile-time value", void 0));
                                                        })
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                                        lineNumber: 240,
                                                        columnNumber: 25
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    isCollapsed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                        className: "jsx-996f3600f4cb5529" + " " + `absolute top-0 px-2 py-1.5 text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50 border bg-[color:var(--color-primary-900)] text-[color:var(--sidebar-fg)] border-[color:var(--sidebar-border)] ${isRTL ? "right-full mr-2" : "left-full ml-2"}`,
                                                        children: [
                                                            t(item.label),
                                                            hasSubmenu && item.submenu && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                className: "jsx-996f3600f4cb5529" + " " + "mt-1 space-y-0.5 border-t pt-1 border-[color:var(--sidebar-border)] text-[color:var(--sidebar-muted)]",
                                                                children: item.submenu.map((subItem)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                        className: "jsx-996f3600f4cb5529",
                                                                        children: t(subItem.label)
                                                                    }, subItem.id, false, {
                                                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                                                        lineNumber: 284,
                                                                        columnNumber: 33
                                                                    }, ("TURBOPACK compile-time value", void 0)))
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                                                lineNumber: 282,
                                                                columnNumber: 29
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                                        lineNumber: 275,
                                                        columnNumber: 25
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, item.id, true, {
                                                fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                                lineNumber: 182,
                                                columnNumber: 21
                                            }, ("TURBOPACK compile-time value", void 0));
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                        lineNumber: 174,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, section.id, true, {
                                fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                lineNumber: 168,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                        lineNumber: 159,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "jsx-996f3600f4cb5529" + " " + "mt-auto border-t p-3 shrink-0 border-[color:var(--sidebar-border)] bg-[color:var(--sidebar-bg)]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "jsx-996f3600f4cb5529" + " " + `flex items-center gap-3 ${isCollapsed ? "justify-center" : ""}`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "jsx-996f3600f4cb5529" + " " + "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[color:var(--color-primary-800)] text-sm font-semibold text-[color:var(--sidebar-fg)] ring-1 ring-[color:var(--color-primary-600)]/50",
                                    children: userInitials(user?.name)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                    lineNumber: 303,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                !isCollapsed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "jsx-996f3600f4cb5529" + " " + "min-w-0 flex-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                            className: "jsx-996f3600f4cb5529" + " " + "text-sm font-medium text-[color:var(--sidebar-fg)] truncate",
                                            children: user?.name || t("common.user")
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                            lineNumber: 308,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                            className: "jsx-996f3600f4cb5529" + " " + "text-xs truncate text-[color:var(--sidebar-muted)]",
                                            children: primaryRoleLabel
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                            lineNumber: 311,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                    lineNumber: 307,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                            lineNumber: 300,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                        lineNumber: 299,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                lineNumber: 115,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true);
};
const __TURBOPACK__default__export__ = Sidebar;
}),
"[project]/frontent-next/src/hooks/useTheme.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "useTheme",
    ()=>useTheme
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$UIConfigContext$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/contexts/UIConfigContext.tsx [ssr] (ecmascript)");
;
const useTheme = ()=>{
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$UIConfigContext$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["useUIConfigContext"])();
};
const __TURBOPACK__default__export__ = useTheme;
}),
"[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$styled$2d$jsx$2f$style$2e$js__$5b$external$5d$__$28$styled$2d$jsx$2f$style$2e$js$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/styled-jsx/style.js [external] (styled-jsx/style.js, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Common$2f$IconMap$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/Common/IconMap.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useTheme$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/hooks/useTheme.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LanguageContext$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/contexts/LanguageContext.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/house.js [ssr] (ecmascript) <export default as Home>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/chevron-down.js [ssr] (ecmascript) <export default as ChevronDown>");
;
;
;
;
;
;
;
const HorizontalMenu = ({ menuItems, activeMenu, user, applicationTitle, onMenuChange, onLogout, className = "" })=>{
    const { config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useTheme$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["useTheme"])();
    const { t, isRTL } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LanguageContext$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["useLanguage"])();
    const rtldir = isRTL ? "rtl" : "ltr";
    const [activeDropdown, setActiveDropdown] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [hoveredItem, setHoveredItem] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [dropdownPosition, setDropdownPosition] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({
        top: 0,
        left: 0
    });
    const dropdownRefs = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])({});
    const menuItemRefs = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])({});
    // Close dropdown when clicking outside
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const handleClickOutside = (event)=>{
            const target = event.target;
            const isInsideDropdown = Object.values(dropdownRefs.current).some((ref)=>ref && ref.contains(target));
            const isInsideMenuItem = Object.values(menuItemRefs.current).some((ref)=>ref && ref.contains(target));
            if (!isInsideDropdown && !isInsideMenuItem) {
                setActiveDropdown(null);
            }
        };
        const handleResize = ()=>{
            if (activeDropdown) {
                const menuItemElement = menuItemRefs.current[activeDropdown];
                if (menuItemElement) {
                    const rect = menuItemElement.getBoundingClientRect();
                    setDropdownPosition({
                        top: rect.bottom + window.scrollY,
                        left: rect.left + window.scrollX
                    });
                }
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        window.addEventListener("resize", handleResize);
        window.addEventListener("scroll", handleResize);
        return ()=>{
            document.removeEventListener("mousedown", handleClickOutside);
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("scroll", handleResize);
        };
    }, [
        activeDropdown
    ]);
    const handleItemClick = (item)=>{
        if (item.submenu && item.submenu.length > 0) {
            if (activeDropdown === item.id) {
                setActiveDropdown(null);
            } else {
                const menuItemElement = menuItemRefs.current[item.id];
                if (menuItemElement) {
                    const rect = menuItemElement.getBoundingClientRect();
                    setDropdownPosition({
                        top: rect.bottom + window.scrollY,
                        left: rect.left + window.scrollX
                    });
                }
                setActiveDropdown(item.id);
            }
        } else {
            onMenuChange(item.id);
            setActiveDropdown(null);
        }
    };
    const handleSubmenuClick = (subItem)=>{
        onMenuChange(subItem.id);
        setActiveDropdown(null);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$styled$2d$jsx$2f$style$2e$js__$5b$external$5d$__$28$styled$2d$jsx$2f$style$2e$js$2c$__cjs$29$__["default"], {
                id: "fa1eb8964379e79d",
                children: ".horizontal-menu.jsx-fa1eb8964379e79d{background:linear-gradient(135deg,var(--color-primary-800)0%,var(--color-primary-900)100%);z-index:1000;position:relative;box-shadow:0 2px 10px #0000001a}.menu-item.jsx-fa1eb8964379e79d{z-index:1001;transition:all .2s;position:relative}.menu-item.jsx-fa1eb8964379e79d:hover{background:rgba(var(--color-primary-500-rgb,59,130,246),.1)}.menu-item.active.jsx-fa1eb8964379e79d{background:rgba(var(--color-primary-500-rgb,59,130,246),.2);border-bottom:2px solid var(--color-primary-500)}.menu-item.jsx-fa1eb8964379e79d:has(.dropdown.open),.menu-item.dropdown-open.jsx-fa1eb8964379e79d{z-index:10001}.dropdown.jsx-fa1eb8964379e79d{background:var(--app-surface);min-width:200px;color:var(--app-text);border:1px solid var(--app-border);z-index:9999;opacity:0;pointer-events:none;border-radius:8px;flex-direction:column;transition:all .2s;display:flex;position:fixed;overflow:hidden;transform:translateY(-10px);box-shadow:0 10px 25px #00000026}.dropdown.open.jsx-fa1eb8964379e79d{opacity:1;pointer-events:auto;z-index:10000;transform:translateY(0)}.dropdown-item.jsx-fa1eb8964379e79d{width:100%;color:var(--app-text);border-bottom:1px solid var(--app-border);text-align:left;cursor:pointer;background:0 0;border-top:none;border-left:none;border-right:none;padding:8px 16px;transition:all .2s;display:block}.dropdown-item.jsx-fa1eb8964379e79d:last-child{border-bottom:none}.dropdown-item.jsx-fa1eb8964379e79d:first-child{border-top-left-radius:8px;border-top-right-radius:8px}.dropdown-item.jsx-fa1eb8964379e79d:last-child{border-bottom-right-radius:8px;border-bottom-left-radius:8px}.dropdown-item.jsx-fa1eb8964379e79d:hover{background:var(--app-elevated);color:var(--app-text)}.dropdown-item.active.jsx-fa1eb8964379e79d{background:var(--color-primary-100);color:var(--color-primary-700)}.user-info.jsx-fa1eb8964379e79d{background:#ffffff1a;border-radius:8px;margin-left:auto;padding:8px 12px}.app-title.jsx-fa1eb8964379e79d{color:#fff;font-size:1.25rem;font-weight:700}.user-name.jsx-fa1eb8964379e79d{color:#fff;font-size:.875rem;font-weight:500}.user-role.jsx-fa1eb8964379e79d{color:#d1d5db;font-size:.75rem}.flex-shrink-0.jsx-fa1eb8964379e79d{flex-shrink:0}.flex-1.jsx-fa1eb8964379e79d{flex:1}.min-w-max.jsx-fa1eb8964379e79d{min-width:max-content}.whitespace-nowrap.jsx-fa1eb8964379e79d{white-space:nowrap}.overflow-x-auto.jsx-fa1eb8964379e79d{overflow-x:auto}.bg-gradient-to-r.jsx-fa1eb8964379e79d{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.bg-gradient-to-l.jsx-fa1eb8964379e79d{background-image:linear-gradient(to left,var(--tw-gradient-stops))}.from-gray-900.jsx-fa1eb8964379e79d{--tw-gradient-from:#111827;--tw-gradient-stops:var(--tw-gradient-from),var(--tw-gradient-to,#11182700)}.to-transparent.jsx-fa1eb8964379e79d{--tw-gradient-to:transparent}.absolute.jsx-fa1eb8964379e79d{position:absolute}.left-0.jsx-fa1eb8964379e79d{left:0}.right-0.jsx-fa1eb8964379e79d{right:0}.top-0.jsx-fa1eb8964379e79d{top:0}.bottom-0.jsx-fa1eb8964379e79d{bottom:0}.w-4.jsx-fa1eb8964379e79d{width:1rem}.pointer-events-none.jsx-fa1eb8964379e79d{pointer-events:none}.z-10.jsx-fa1eb8964379e79d{z-index:10}.px-4.jsx-fa1eb8964379e79d{padding-left:1rem;padding-right:1rem}.flex.jsx-fa1eb8964379e79d{display:flex}.flex-direction-column.jsx-fa1eb8964379e79d{flex-direction:column}.block.jsx-fa1eb8964379e79d{display:block}.w-full.jsx-fa1eb8964379e79d{width:100%}.text-left.jsx-fa1eb8964379e79d{text-align:left}.logout-btn.jsx-fa1eb8964379e79d{color:#fca5a5;cursor:pointer;background:#ef44441a;border:1px solid #ef444433;border-radius:6px;margin-left:8px;padding:6px 12px;font-size:.75rem;font-weight:500;transition:all .2s}.logout-btn.jsx-fa1eb8964379e79d:hover{color:#f87171;background:#ef444433;border-color:#ef44444d}.scrollbar-hide.jsx-fa1eb8964379e79d{-ms-overflow-style:none;scrollbar-width:none}.scrollbar-hide.jsx-fa1eb8964379e79d::-webkit-scrollbar{display:none}@media (width<=1024px){.horizontal-menu.jsx-fa1eb8964379e79d{transition:all .3s ease-in-out}.app-title.jsx-fa1eb8964379e79d{font-size:1.1rem;transition:all .3s ease-in-out}.user-name.jsx-fa1eb8964379e79d{font-size:.8rem;transition:all .3s ease-in-out}.user-role.jsx-fa1eb8964379e79d{font-size:.7rem;transition:all .3s ease-in-out}}@media (width<=768px){.horizontal-menu.jsx-fa1eb8964379e79d{background:linear-gradient(135deg,#1f2937 0%,#111827 100%);transition:all .3s ease-in-out}.horizontal-menu.jsx-fa1eb8964379e79d .flex.jsx-fa1eb8964379e79d{flex-direction:column;align-items:stretch;gap:1rem;transition:all .3s ease-in-out}.app-title.jsx-fa1eb8964379e79d{text-align:center;margin-bottom:.5rem;margin-right:0;font-size:1.2rem;transition:all .3s ease-in-out}.user-info.jsx-fa1eb8964379e79d{order:3;width:100%;margin-top:0;margin-left:0;transition:all .3s ease-in-out}.user-info.jsx-fa1eb8964379e79d .flex.jsx-fa1eb8964379e79d{flex-direction:column;align-items:center;gap:.5rem;transition:all .3s ease-in-out}.logout-btn.jsx-fa1eb8964379e79d{align-self:center;margin-left:0;transition:all .3s ease-in-out}.flex-1.jsx-fa1eb8964379e79d{order:2;width:100%;transition:all .3s ease-in-out}.menu-item.jsx-fa1eb8964379e79d{margin-bottom:.5rem;transition:all .3s ease-in-out}.dropdown.jsx-fa1eb8964379e79d{opacity:1;pointer-events:auto;box-shadow:none;background:#0000001a;border-radius:4px;margin-top:.25rem;transition:all .3s ease-in-out;position:static;transform:none}.menu-item.jsx-fa1eb8964379e79d button.jsx-fa1eb8964379e79d{padding:12px 16px;transition:all .3s ease-in-out}}@media (width<=1024px) and (width>=769px){.app-title.jsx-fa1eb8964379e79d{font-size:1rem}.user-name.jsx-fa1eb8964379e79d{font-size:.8rem}.user-role.jsx-fa1eb8964379e79d{font-size:.7rem}.logout-btn.jsx-fa1eb8964379e79d{padding:4px 8px;font-size:.7rem}}"
            }, void 0, false, void 0, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("nav", {
                className: "jsx-fa1eb8964379e79d" + " " + `horizontal-menu ${className}`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "jsx-fa1eb8964379e79d" + " " + "flex items-center px-6 py-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "jsx-fa1eb8964379e79d" + " " + "app-title flex-shrink-0 mr-6",
                            children: applicationTitle
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                            lineNumber: 476,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            dir: rtldir,
                            className: "jsx-fa1eb8964379e79d" + " " + "flex-1 flex items-center overflow-x-auto scrollbar-hide relative",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "jsx-fa1eb8964379e79d" + " " + "absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-gray-900 to-transparent pointer-events-none z-10"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                    lineNumber: 484,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "jsx-fa1eb8964379e79d" + " " + "absolute right-0 top-0 bottom-0 w-4 bg-gradient-to-l from-gray-900 to-transparent pointer-events-none z-10"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                    lineNumber: 485,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    dir: rtldir,
                                    className: "jsx-fa1eb8964379e79d" + " " + "flex items-center gap-0 min-w-max px-4",
                                    children: menuItems.map((item)=>{
                                        const IconComponent = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Common$2f$IconMap$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["iconMap"][item.icon] || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"];
                                        const hasSubmenu = item.submenu && item.submenu.length > 0;
                                        const isActive = activeMenu === item.id;
                                        const isDropdownOpen = activeDropdown === item.id;
                                        const isHovered = hoveredItem === item.id;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            ref: (el)=>{
                                                menuItemRefs.current[item.id] = el;
                                            },
                                            onMouseEnter: ()=>setHoveredItem(item.id),
                                            onMouseLeave: ()=>setHoveredItem(null),
                                            className: "jsx-fa1eb8964379e79d" + " " + `menu-item ${isActive ? "active" : ""} ${isDropdownOpen ? "dropdown-open" : ""}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>handleItemClick(item),
                                                    className: "jsx-fa1eb8964379e79d" + " " + "flex items-center gap-2 px-4 py-2 text-white hover:text-blue-300 transition-colors duration-200 whitespace-nowrap",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(IconComponent, {
                                                            size: 18,
                                                            className: "jsx-fa1eb8964379e79d"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                                            lineNumber: 514,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                            className: "jsx-fa1eb8964379e79d" + " " + "font-medium",
                                                            children: t(item.label)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                                            lineNumber: 515,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        hasSubmenu && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                            size: 16,
                                                            className: `transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                                            lineNumber: 517,
                                                            columnNumber: 25
                                                        }, ("TURBOPACK compile-time value", void 0))
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                                    lineNumber: 510,
                                                    columnNumber: 21
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                hasSubmenu && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    ref: (el)=>{
                                                        dropdownRefs.current[item.id] = el;
                                                    },
                                                    style: {
                                                        top: isDropdownOpen ? `${dropdownPosition.top}px` : "auto",
                                                        left: isDropdownOpen ? `${dropdownPosition.left}px` : "auto"
                                                    },
                                                    className: "jsx-fa1eb8964379e79d" + " " + `dropdown ${isDropdownOpen ? "open" : ""}`,
                                                    children: item.submenu?.map((subItem)=>{
                                                        const SubIconComponent = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Common$2f$IconMap$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["iconMap"][subItem.icon] || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"];
                                                        const isSubActive = activeMenu === subItem.id;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handleSubmenuClick(subItem),
                                                            className: "jsx-fa1eb8964379e79d" + " " + `dropdown-item ${isSubActive ? "active" : ""}`,
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                className: "jsx-fa1eb8964379e79d" + " " + "flex items-center gap-3",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(SubIconComponent, {
                                                                        size: 16,
                                                                        className: "jsx-fa1eb8964379e79d"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                                                        lineNumber: 556,
                                                                        columnNumber: 33
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                        className: "jsx-fa1eb8964379e79d" + " " + "font-medium",
                                                                        children: t(subItem.label)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                                                        lineNumber: 557,
                                                                        columnNumber: 33
                                                                    }, ("TURBOPACK compile-time value", void 0))
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                                                lineNumber: 555,
                                                                columnNumber: 31
                                                            }, ("TURBOPACK compile-time value", void 0))
                                                        }, subItem.id, false, {
                                                            fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                                            lineNumber: 548,
                                                            columnNumber: 29
                                                        }, ("TURBOPACK compile-time value", void 0));
                                                    })
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                                    lineNumber: 528,
                                                    columnNumber: 23
                                                }, ("TURBOPACK compile-time value", void 0))
                                            ]
                                        }, item.id, true, {
                                            fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                            lineNumber: 499,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0));
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                    lineNumber: 487,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                            lineNumber: 479,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "jsx-fa1eb8964379e79d" + " " + "user-info flex-shrink-0 ml-6",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "jsx-fa1eb8964379e79d" + " " + "flex items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "jsx-fa1eb8964379e79d",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "jsx-fa1eb8964379e79d" + " " + "user-name",
                                                children: user?.name || "User"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                                lineNumber: 576,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "jsx-fa1eb8964379e79d" + " " + "user-role",
                                                children: user?.roles?.join(", ") || "No Role"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                                lineNumber: 577,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                        lineNumber: 575,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    onLogout && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                        onClick: onLogout,
                                        title: "Logout",
                                        className: "jsx-fa1eb8964379e79d" + " " + "logout-btn",
                                        children: "🚪 Logout"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                        lineNumber: 582,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                lineNumber: 574,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                            lineNumber: 573,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                    lineNumber: 474,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                lineNumber: 473,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true);
};
const __TURBOPACK__default__export__ = HorizontalMenu;
}),
"[project]/frontent-next/src/app/services/launch/types.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Shared TypeScript types for the launch modules.
// Mirrors the backend Prisma models.
// ─── Notifications ──────────────────────────────────────────────────────────
__turbopack_context__.s([]);
;
}),
"[project]/frontent-next/src/app/services/launch/notification-bus.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Tiny browser-side event bus so any component can react to a freshly
 * pushed notification (delivered via SSE in NotificationBell).
 *
 * Usage:
 *   useEffect(() => {
 *     return onNotification((n) => { if (n.data?.ticketId === id) reload(); });
 *   }, [id]);
 */ __turbopack_context__.s([
    "emitNotification",
    ()=>emitNotification,
    "onNotification",
    ()=>onNotification
]);
const EVENT_NAME = "app:notification";
function emitNotification(n) {
    if ("TURBOPACK compile-time truthy", 1) return;
    //TURBOPACK unreachable
    ;
}
function onNotification(handler) {
    if ("TURBOPACK compile-time truthy", 1) return ()=>undefined;
    //TURBOPACK unreachable
    ;
    const wrapped = undefined;
}
}),
"[project]/frontent-next/src/app/services/launch/notifications.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LaunchNotificationsService",
    ()=>LaunchNotificationsService,
    "launchNotificationsService",
    ()=>launchNotificationsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [ssr] (ecmascript)");
;
class LaunchNotificationsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseApiService"] {
    endpoint = "/notifications";
    async listMine(opts = {}) {
        return this.get(`${this.endpoint}/me`, {
            unreadOnly: opts.unreadOnly ? "true" : undefined,
            take: opts.take
        });
    }
    async unreadCount() {
        return this.get(`${this.endpoint}/me/unread-count`);
    }
    async markAsRead(id) {
        return this.patch(`${this.endpoint}/${id}/read`, {});
    }
    async markAllRead() {
        return this.patch(`${this.endpoint}/me/read-all`, {});
    }
    async remove(id) {
        return this.delete(`${this.endpoint}/${id}`);
    }
}
const launchNotificationsService = new LaunchNotificationsService();
}),
"[project]/frontent-next/src/app/services/launch/achievements.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AchievementsService",
    ()=>AchievementsService,
    "achievementsService",
    ()=>achievementsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [ssr] (ecmascript)");
;
class AchievementsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseApiService"] {
    endpoint = "/achievements";
    async list() {
        return this.get(this.endpoint);
    }
    async overview() {
        return this.get(`${this.endpoint}/me`);
    }
    async leaderboard(limit = 10) {
        return this.get(`${this.endpoint}/leaderboard`, {
            limit
        });
    }
    async record(metric, amount) {
        return this.post(`${this.endpoint}/record`, {
            metric,
            amount
        });
    }
}
const achievementsService = new AchievementsService();
}),
"[project]/frontent-next/src/app/services/launch/discussions.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DiscussionsService",
    ()=>DiscussionsService,
    "discussionsService",
    ()=>discussionsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [ssr] (ecmascript)");
;
class DiscussionsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseApiService"] {
    endpoint = "/discussions";
    async list(params = {}) {
        return this.get(this.endpoint, params);
    }
    async findOne(id) {
        return this.get(`${this.endpoint}/${id}`);
    }
    async create(payload) {
        return this.post(this.endpoint, payload);
    }
    async update(id, payload) {
        return this.patch(`${this.endpoint}/${id}`, payload);
    }
    async remove(id) {
        return this.delete(`${this.endpoint}/${id}`);
    }
    async reply(id, body, isAnswer = false) {
        return this.post(`${this.endpoint}/${id}/replies`, {
            body,
            isAnswer
        });
    }
    async vote(id, vote) {
        return this.post(`${this.endpoint}/${id}/vote`, {
            vote
        });
    }
}
const discussionsService = new DiscussionsService();
}),
"[project]/frontent-next/src/app/services/launch/ai-tutor.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AiTutorService",
    ()=>AiTutorService,
    "aiTutorService",
    ()=>aiTutorService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [ssr] (ecmascript)");
;
class AiTutorService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseApiService"] {
    endpoint = "/ai-tutor";
    async listConversations() {
        return this.get(`${this.endpoint}/conversations`);
    }
    async createConversation(payload) {
        return this.post(`${this.endpoint}/conversations`, payload);
    }
    async getConversation(id) {
        return this.get(`${this.endpoint}/conversations/${id}`);
    }
    async updateConversation(id, payload) {
        return this.patch(`${this.endpoint}/conversations/${id}`, payload);
    }
    async deleteConversation(id) {
        return this.delete(`${this.endpoint}/conversations/${id}`);
    }
    async sendMessage(conversationId, content) {
        return this.post(`${this.endpoint}/conversations/${conversationId}/messages`, {
            content
        });
    }
}
const aiTutorService = new AiTutorService();
}),
"[project]/frontent-next/src/app/services/launch/mock-exams.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MockExamsService",
    ()=>MockExamsService,
    "mockExamsService",
    ()=>mockExamsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [ssr] (ecmascript)");
;
class MockExamsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseApiService"] {
    endpoint = "/mock-exams";
    async list(includeUnpublished = false) {
        return this.get(this.endpoint, {
            includeUnpublished: includeUnpublished ? "true" : undefined
        });
    }
    async findOne(id) {
        return this.get(`${this.endpoint}/${id}`);
    }
    async create(payload) {
        return this.post(this.endpoint, payload);
    }
    async update(id, payload) {
        return this.patch(`${this.endpoint}/${id}`, payload);
    }
    async remove(id) {
        return this.delete(`${this.endpoint}/${id}`);
    }
    async start(id) {
        return this.post(`${this.endpoint}/${id}/start`, {});
    }
    async submit(attemptId, payload) {
        return this.post(`${this.endpoint}/attempts/${attemptId}/submit`, payload);
    }
    async myAttempts() {
        return this.get(`${this.endpoint}/my-attempts`);
    }
}
const mockExamsService = new MockExamsService();
}),
"[project]/frontent-next/src/app/services/launch/study-groups.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StudyGroupsService",
    ()=>StudyGroupsService,
    "studyGroupsService",
    ()=>studyGroupsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [ssr] (ecmascript)");
;
class StudyGroupsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseApiService"] {
    endpoint = "/study-groups";
    async list(opts = {}) {
        return this.get(this.endpoint, {
            mine: opts.mineOnly ? "true" : undefined
        });
    }
    async findOne(id) {
        return this.get(`${this.endpoint}/${id}`);
    }
    async create(payload) {
        return this.post(this.endpoint, payload);
    }
    async update(id, payload) {
        return this.patch(`${this.endpoint}/${id}`, payload);
    }
    async remove(id) {
        return this.delete(`${this.endpoint}/${id}`);
    }
    async join(id) {
        return this.post(`${this.endpoint}/${id}/join`, {});
    }
    async joinByCode(inviteCode) {
        return this.post(`${this.endpoint}/join-code`, {
            inviteCode
        });
    }
    async leave(id) {
        return this.post(`${this.endpoint}/${id}/leave`, {});
    }
    async transferOwnership(id, newOwnerUserId) {
        return this.post(`${this.endpoint}/${id}/transfer-ownership`, {
            newOwnerUserId
        });
    }
    async listPosts(id) {
        return this.get(`${this.endpoint}/${id}/posts`);
    }
    async createPost(id, payload) {
        return this.post(`${this.endpoint}/${id}/posts`, payload);
    }
}
const studyGroupsService = new StudyGroupsService();
}),
"[project]/frontent-next/src/app/services/launch/goals.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GoalsService",
    ()=>GoalsService,
    "goalsService",
    ()=>goalsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [ssr] (ecmascript)");
;
class GoalsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseApiService"] {
    endpoint = "/goals";
    async list() {
        return this.get(this.endpoint);
    }
    async findOne(id) {
        return this.get(`${this.endpoint}/${id}`);
    }
    async create(payload) {
        return this.post(this.endpoint, payload);
    }
    async update(id, payload) {
        return this.patch(`${this.endpoint}/${id}`, payload);
    }
    async remove(id) {
        return this.delete(`${this.endpoint}/${id}`);
    }
    async record(metric, amount = 1) {
        return this.post(`${this.endpoint}/record`, {
            metric,
            amount
        });
    }
}
const goalsService = new GoalsService();
}),
"[project]/frontent-next/src/app/services/launch/feedback.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FeedbackService",
    ()=>FeedbackService,
    "feedbackService",
    ()=>feedbackService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [ssr] (ecmascript)");
;
class FeedbackService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseApiService"] {
    endpoint = "/feedback";
    async listMine() {
        return this.get(`${this.endpoint}/me`);
    }
    async listAll(status) {
        return this.get(this.endpoint, {
            status
        });
    }
    async findOne(id) {
        return this.get(`${this.endpoint}/${id}`);
    }
    async create(payload) {
        return this.post(this.endpoint, payload);
    }
    async update(id, payload) {
        return this.patch(`${this.endpoint}/${id}`, payload);
    }
    async reply(id, body, attachmentUrl) {
        return this.post(`${this.endpoint}/${id}/replies`, {
            body,
            attachmentUrl
        });
    }
}
const feedbackService = new FeedbackService();
}),
"[project]/frontent-next/src/app/services/launch/question-reports.service.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "QuestionReportsService",
    ()=>QuestionReportsService,
    "questionReportsService",
    ()=>questionReportsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [ssr] (ecmascript)");
;
class QuestionReportsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["BaseApiService"] {
    endpoint = "/question-reports";
    async listMine() {
        return this.get(`${this.endpoint}/me`);
    }
    async listAll(opts = {}) {
        return this.get(this.endpoint, opts);
    }
    async findOne(id) {
        return this.get(`${this.endpoint}/${id}`);
    }
    async create(payload) {
        return this.post(this.endpoint, payload);
    }
    async update(id, payload) {
        return this.patch(`${this.endpoint}/${id}`, payload);
    }
}
const questionReportsService = new QuestionReportsService();
}),
"[project]/frontent-next/src/app/services/launch/index.ts [ssr] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$types$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/types.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$notification$2d$bus$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/notification-bus.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$notifications$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/notifications.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$achievements$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/achievements.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$discussions$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/discussions.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$ai$2d$tutor$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/ai-tutor.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$mock$2d$exams$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/mock-exams.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$study$2d$groups$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/study-groups.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$goals$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/goals.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$feedback$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/feedback.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$question$2d$reports$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/question-reports.service.ts [ssr] (ecmascript)");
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
}),
"[project]/frontent-next/src/lib/notifications/notification-routes.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getNotificationRoute",
    ()=>getNotificationRoute,
    "isFacultyNotificationType",
    ()=>isFacultyNotificationType
]);
function getNotificationRoute(n) {
    const data = n.data ?? {};
    if (typeof data.route === "string" && data.route.startsWith("/")) {
        if (n.type === "FACULTY_MESSAGE" && typeof data.facultyUserId === "string") {
            return `/messages?facultyId=${encodeURIComponent(data.facultyUserId)}`;
        }
        return data.route;
    }
    switch(n.type){
        case "FACULTY_MESSAGE":
            return typeof data.facultyUserId === "string" ? `/messages?facultyId=${encodeURIComponent(data.facultyUserId)}` : "/messages";
        case "ASSIGNMENT_PUBLISHED":
        case "ASSIGNMENT_DUE":
            return "/assignments";
        case "DISCUSSION_REPLY":
        case "DISCUSSION_UPVOTE":
        case "DISCUSSION_CREATED":
            return data.discussionId ? `/discussions/${data.discussionId}` : "/discussions";
        case "STUDY_GROUP_POST":
        case "STUDY_GROUP_JOIN":
            return data.groupId ? `/study-groups/${data.groupId}` : "/study-groups";
        case "FEEDBACK_REPLY":
        case "FEEDBACK_TICKET_CREATED":
        case "FEEDBACK_USER_REPLY":
            return data.ticketId ? `/feedback/${data.ticketId}` : "/feedback";
        case "QUESTION_REPORT_UPDATE":
        case "QUESTION_REPORT_CREATED":
            return "/my-reports";
        case "MOCK_EXAM_RESULT":
        case "MOCK_EXAM_PUBLISHED":
            return "/mock-exams";
        case "GOAL_COMPLETED":
        case "GOAL_PROGRESS":
        case "GOAL_DUE":
            return "/goals";
        case "ACHIEVEMENT_UNLOCKED":
        case "STREAK_MILESTONE":
        case "STREAK_RISK":
            return "/achievements";
        case "SUBSCRIPTION_EXPIRING":
        case "SUBSCRIPTION_EXPIRED":
        case "SUBSCRIPTION_RENEWED":
            return "/subscriptions";
        case "WELCOME":
            return typeof data.route === "string" ? data.route : "/study";
        default:
            return null;
    }
}
function isFacultyNotificationType(type) {
    return type === "FACULTY_MESSAGE" || type === "ASSIGNMENT_PUBLISHED" || type === "ASSIGNMENT_DUE";
}
}),
"[externals]/socket.io-client [external] (socket.io-client, esm_import)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

const mod = await __turbopack_context__.y("socket.io-client");

__turbopack_context__.n(mod);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, true);}),
"[project]/frontent-next/src/app/services/realtime/socket.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "disconnectSocket",
    ()=>disconnectSocket,
    "getSocket",
    ()=>getSocket,
    "joinRoom",
    ()=>joinRoom
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$socket$2e$io$2d$client__$5b$external$5d$__$28$socket$2e$io$2d$client$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/socket.io-client [external] (socket.io-client, esm_import)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$socket$2e$io$2d$client__$5b$external$5d$__$28$socket$2e$io$2d$client$2c$__esm_import$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$socket$2e$io$2d$client__$5b$external$5d$__$28$socket$2e$io$2d$client$2c$__esm_import$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:43817";
let socket = null;
let lastToken = null;
function getSocket() {
    if ("TURBOPACK compile-time truthy", 1) return null;
    //TURBOPACK unreachable
    ;
    const token = undefined;
}
function disconnectSocket() {
    if (socket) {
        socket.disconnect();
        socket = null;
        lastToken = null;
    }
}
function joinRoom(kind, id) {
    const s = getSocket();
    if (!s) return {
        leave: ()=>undefined
    };
    const send = ()=>s.emit("room:join", {
            kind,
            id
        });
    if (s.connected) send();
    s.on("connect", send);
    return {
        leave: ()=>{
            s.off("connect", send);
            try {
                s.emit("room:leave", {
                    kind,
                    id
                });
            } catch  {
            /* noop */ }
        }
    };
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>NotificationBell
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/bell.js [ssr] (ecmascript) <export default as Bell>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/check.js [ssr] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/x.js [ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/router.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$index$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/index.ts [ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$notification$2d$bus$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/notification-bus.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$notifications$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/notifications.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$notifications$2f$notification$2d$routes$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/notifications/notification-routes.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$realtime$2f$socket$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/realtime/socket.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$realtime$2f$socket$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$realtime$2f$socket$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
"use client";
;
;
;
;
;
;
;
const POLL_MS = 30_000;
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:43817";
function timeAgo(iso) {
    const d = new Date(iso);
    const sec = Math.max(1, Math.round((Date.now() - d.getTime()) / 1000));
    if (sec < 60) return `${sec}s`;
    const min = Math.round(sec / 60);
    if (min < 60) return `${min}m`;
    const h = Math.round(min / 60);
    if (h < 24) return `${h}h`;
    const day = Math.round(h / 24);
    return `${day}d`;
}
function NotificationBell() {
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [items, setItems] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [unread, setUnread] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(0);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const wrapRef = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useRef"])(null);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const fetchCount = async ()=>{
        try {
            const r = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$notifications$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["launchNotificationsService"].unreadCount();
            setUnread(r.count);
        } catch  {
        // swallow — auth may not be ready yet
        }
    };
    const fetchList = async ()=>{
        setLoading(true);
        try {
            const list = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$notifications$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["launchNotificationsService"].listMine({
                take: 20
            });
            setItems(Array.isArray(list) ? list : []);
        } catch  {
            setItems([]);
        } finally{
            setLoading(false);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        fetchCount();
        // Transport priority: WebSocket (socket.io) -> SSE -> polling
        let pollId;
        let es;
        const startPolling = ()=>{
            if (pollId !== undefined) return;
            pollId = window.setInterval(fetchCount, POLL_MS);
        };
        const onIncoming = (n)=>{
            if (!n?.id) return;
            setItems((prev)=>{
                if (prev.some((x)=>x.id === n.id)) return prev;
                return [
                    n,
                    ...prev
                ].slice(0, 50);
            });
            setUnread((u)=>u + (n.isRead ? 0 : 1));
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$notification$2d$bus$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["emitNotification"])(n);
        };
        const token = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : null;
        const socket = ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : null;
        let usingSocket = false;
        let sseStarted = false;
        const startSse = ()=>{
            if ("TURBOPACK compile-time truthy", 1) return;
            //TURBOPACK unreachable
            ;
        };
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        // No auth or no socket support: SSE + polling fallback
        startSse();
        return ()=>{
            if (pollId !== undefined) clearInterval(pollId);
            es?.close();
        };
    }, []);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (open) fetchList();
    }, [
        open
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        function onClickOutside(e) {
            if (!wrapRef.current) return;
            if (!wrapRef.current.contains(e.target)) setOpen(false);
        }
        if (open) document.addEventListener("mousedown", onClickOutside);
        return ()=>document.removeEventListener("mousedown", onClickOutside);
    }, [
        open
    ]);
    const onMarkRead = async (id)=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$notifications$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["launchNotificationsService"].markAsRead(id);
            setItems((prev)=>prev.map((n)=>n.id === id ? {
                        ...n,
                        isRead: true
                    } : n));
            setUnread((u)=>Math.max(0, u - 1));
        } catch  {
        // ignore
        }
    };
    const onMarkAll = async ()=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$notifications$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["launchNotificationsService"].markAllRead();
            setItems((prev)=>prev.map((n)=>({
                        ...n,
                        isRead: true
                    })));
            setUnread(0);
        } catch  {
        // ignore
        }
    };
    const onDelete = async (id)=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$notifications$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["launchNotificationsService"].remove(id);
            setItems((prev)=>prev.filter((n)=>n.id !== id));
        } catch  {
        // ignore
        }
    };
    const onItemClick = async (n)=>{
        if (!n.isRead) onMarkRead(n.id);
        const target = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$notifications$2f$notification$2d$routes$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getNotificationRoute"])(n);
        if (target) router.push(target);
        setOpen(false);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: "relative",
        ref: wrapRef,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>setOpen((v)=>!v),
                className: "relative h-9 w-9 inline-flex items-center justify-center rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-900 transition-colors",
                title: "Notifications",
                "aria-label": "Notifications",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"], {
                        size: 18,
                        className: "sm:w-5 sm:h-5"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                        lineNumber: 221,
                        columnNumber: 9
                    }, this),
                    unread > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                        className: "absolute -top-1 -right-1 rounded-full bg-rose-600 text-white text-[10px] leading-none min-w-[18px] h-[18px] px-1 flex items-center justify-center font-semibold shadow-sm ring-2 ring-white dark:ring-slate-950",
                        children: unread > 99 ? "99+" : unread
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                        lineNumber: 223,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                lineNumber: 214,
                columnNumber: 7
            }, this),
            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "absolute right-0 mt-2 w-[min(420px,calc(100vw-1rem))] bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800/80 rounded-xl shadow-xl z-50 overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                        className: "text-sm font-semibold text-slate-900 dark:text-white",
                                        children: "Notifications"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                        lineNumber: 232,
                                        columnNumber: 15
                                    }, this),
                                    unread > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-muted-foreground",
                                        children: [
                                            unread,
                                            " unread"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                        lineNumber: 234,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                lineNumber: 231,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1",
                                children: [
                                    unread > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                        onClick: onMarkAll,
                                        className: "text-xs font-medium text-teal-700 dark:text-teal-300 hover:underline px-2 py-1",
                                        children: "Mark all read"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                        lineNumber: 241,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setOpen(false),
                                        className: "p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500",
                                        "aria-label": "Close",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                            size: 14
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                            lineNumber: 253,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                        lineNumber: 248,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                lineNumber: 239,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                        lineNumber: 230,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "max-h-[60vh] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800",
                        children: loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "p-6 text-sm text-muted-foreground text-center",
                            children: "Loading…"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                            lineNumber: 260,
                            columnNumber: 15
                        }, this) : items.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "p-8 text-center text-sm text-muted-foreground",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"], {
                                    className: "mx-auto mb-2 text-slate-300 dark:text-slate-700",
                                    size: 26
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                    lineNumber: 265,
                                    columnNumber: 17
                                }, this),
                                "You're all caught up."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                            lineNumber: 264,
                            columnNumber: 15
                        }, this) : items.map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: `group px-4 py-3 cursor-pointer transition-colors ${n.isRead ? "bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900/50" : "bg-teal-50/60 dark:bg-teal-900/15 hover:bg-teal-50 dark:hover:bg-teal-900/25"}`,
                                onClick: ()=>onItemClick(n),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "flex items-start gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "mt-1 w-2 h-2 rounded-full bg-teal-500",
                                            style: {
                                                visibility: n.isRead ? "hidden" : "visible"
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                            lineNumber: 280,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "flex-1 min-w-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-between gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                            className: "text-sm font-medium text-slate-900 dark:text-white truncate",
                                                            children: n.title
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                                            lineNumber: 286,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                            className: "text-[10px] text-slate-400 shrink-0",
                                                            children: timeAgo(n.createdAt)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                                            lineNumber: 289,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                                    lineNumber: 285,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                    className: "text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mt-0.5",
                                                    children: n.message
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                                    lineNumber: 293,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                            lineNumber: 284,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity",
                                            children: [
                                                !n.isRead && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                    onClick: (e)=>{
                                                        e.stopPropagation();
                                                        onMarkRead(n.id);
                                                    },
                                                    className: "p-1 rounded-md text-slate-400 hover:text-teal-700 hover:bg-teal-50 dark:hover:bg-teal-950/40",
                                                    title: "Mark read",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                                                        size: 14
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                                        lineNumber: 307,
                                                        columnNumber: 27
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                                    lineNumber: 299,
                                                    columnNumber: 25
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                    onClick: (e)=>{
                                                        e.stopPropagation();
                                                        onDelete(n.id);
                                                    },
                                                    className: "p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30",
                                                    title: "Delete",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                        size: 14
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                                        lineNumber: 318,
                                                        columnNumber: 25
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                                    lineNumber: 310,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                            lineNumber: 297,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                    lineNumber: 279,
                                    columnNumber: 19
                                }, this)
                            }, n.id, false, {
                                fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                lineNumber: 270,
                                columnNumber: 17
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                        lineNumber: 258,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                        onClick: ()=>{
                            router.push("/notifications");
                            setOpen(false);
                        },
                        className: "w-full text-center py-2.5 text-xs font-medium text-teal-700 dark:text-teal-300 hover:bg-slate-50 dark:hover:bg-slate-900 border-t border-slate-100 dark:border-slate-800",
                        children: "View all notifications"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                        lineNumber: 327,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                lineNumber: 229,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
        lineNumber: 213,
        columnNumber: 5
    }, this);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/shared/ui/dropdown-menu.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "DropdownMenu",
    ()=>DropdownMenu,
    "DropdownMenuCheckboxItem",
    ()=>DropdownMenuCheckboxItem,
    "DropdownMenuContent",
    ()=>DropdownMenuContent,
    "DropdownMenuGroup",
    ()=>DropdownMenuGroup,
    "DropdownMenuItem",
    ()=>DropdownMenuItem,
    "DropdownMenuLabel",
    ()=>DropdownMenuLabel,
    "DropdownMenuPortal",
    ()=>DropdownMenuPortal,
    "DropdownMenuRadioGroup",
    ()=>DropdownMenuRadioGroup,
    "DropdownMenuRadioItem",
    ()=>DropdownMenuRadioItem,
    "DropdownMenuSeparator",
    ()=>DropdownMenuSeparator,
    "DropdownMenuShortcut",
    ()=>DropdownMenuShortcut,
    "DropdownMenuSub",
    ()=>DropdownMenuSub,
    "DropdownMenuSubContent",
    ()=>DropdownMenuSubContent,
    "DropdownMenuSubTrigger",
    ()=>DropdownMenuSubTrigger,
    "DropdownMenuTrigger",
    ()=>DropdownMenuTrigger
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@radix-ui/react-dropdown-menu/dist/index.mjs [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckIcon$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/check.js [ssr] (ecmascript) <export default as CheckIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRightIcon$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/chevron-right.js [ssr] (ecmascript) <export default as ChevronRightIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleIcon$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle.js [ssr] (ecmascript) <export default as CircleIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/cn.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
'use client';
;
;
;
;
function DropdownMenu({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__["Root"], {
        "data-slot": "dropdown-menu",
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 12,
        columnNumber: 10
    }, this);
}
function DropdownMenuPortal({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__["Portal"], {
        "data-slot": "dropdown-menu-portal",
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
function DropdownMenuTrigger({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__["Trigger"], {
        "data-slot": "dropdown-menu-trigger",
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
function DropdownMenuContent({ className, sideOffset = 4, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__["Portal"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__["Content"], {
            "data-slot": "dropdown-menu-content",
            sideOffset: sideOffset,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])('bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[8rem] origin-[var(--radix-dropdown-menu-content-transform-origin)] overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md', className),
            ...props
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
            lineNumber: 41,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
function DropdownMenuGroup({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__["Group"], {
        "data-slot": "dropdown-menu-group",
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 58,
        columnNumber: 5
    }, this);
}
function DropdownMenuItem({ className, inset, variant = 'default', ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__["Item"], {
        "data-slot": "dropdown-menu-item",
        "data-inset": inset,
        "data-variant": variant,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])("relative flex cursor-pointer select-none items-center gap-2 rounded-md px-2 py-2 text-sm outline-none transition-colors", "data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8", "data-[highlighted]:bg-slate-100 data-[highlighted]:text-slate-900", "focus-visible:bg-slate-100 focus-visible:text-slate-900", "dark:data-[highlighted]:!bg-slate-800 dark:data-[highlighted]:!text-slate-100", "dark:focus-visible:!bg-slate-800 dark:focus-visible:!text-slate-100", "data-[variant=destructive]:text-destructive", "data-[variant=destructive]:data-[highlighted]:bg-destructive/10 data-[variant=destructive]:data-[highlighted]:text-destructive", "data-[variant=destructive]:focus-visible:bg-destructive/10 data-[variant=destructive]:focus-visible:text-destructive", "dark:data-[variant=destructive]:data-[highlighted]:!bg-red-950/60 dark:data-[variant=destructive]:data-[highlighted]:!text-red-300", "dark:data-[variant=destructive]:focus-visible:!bg-red-950/60 dark:data-[variant=destructive]:focus-visible:!text-red-300", "data-[variant=destructive]:*:[svg]:!text-destructive", "[&_svg:not([class*='text-'])]:text-muted-foreground", "dark:data-[highlighted]:[&_svg:not([class*='text-'])]:!text-slate-200", "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 72,
        columnNumber: 5
    }, this);
}
function DropdownMenuCheckboxItem({ className, children, checked, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__["CheckboxItem"], {
        "data-slot": "dropdown-menu-checkbox-item",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])("relative flex cursor-pointer select-none items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground focus:bg-accent focus:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
        checked: checked,
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__["ItemIndicator"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckIcon$3e$__["CheckIcon"], {
                        className: "size-4"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
                        lineNumber: 117,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
                    lineNumber: 116,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
                lineNumber: 115,
                columnNumber: 7
            }, this),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 106,
        columnNumber: 5
    }, this);
}
function DropdownMenuRadioGroup({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__["RadioGroup"], {
        "data-slot": "dropdown-menu-radio-group",
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 129,
        columnNumber: 5
    }, this);
}
function DropdownMenuRadioItem({ className, children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__["RadioItem"], {
        "data-slot": "dropdown-menu-radio-item",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])("relative flex cursor-pointer select-none items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground focus:bg-accent focus:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__["ItemIndicator"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleIcon$3e$__["CircleIcon"], {
                        className: "size-2 fill-current"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
                        lineNumber: 152,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
                    lineNumber: 151,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
                lineNumber: 150,
                columnNumber: 7
            }, this),
            children
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 142,
        columnNumber: 5
    }, this);
}
function DropdownMenuLabel({ className, inset, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__["Label"], {
        "data-slot": "dropdown-menu-label",
        "data-inset": inset,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])('px-2 py-1.5 text-sm font-medium data-[inset]:pl-8', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 168,
        columnNumber: 5
    }, this);
}
function DropdownMenuSeparator({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__["Separator"], {
        "data-slot": "dropdown-menu-separator",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])('bg-border -mx-1 my-1 h-px', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 185,
        columnNumber: 5
    }, this);
}
function DropdownMenuShortcut({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
        "data-slot": "dropdown-menu-shortcut",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])('text-muted-foreground ml-auto text-xs tracking-widest', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 198,
        columnNumber: 5
    }, this);
}
function DropdownMenuSub({ ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__["Sub"], {
        "data-slot": "dropdown-menu-sub",
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 212,
        columnNumber: 10
    }, this);
}
function DropdownMenuSubTrigger({ className, inset, children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__["SubTrigger"], {
        "data-slot": "dropdown-menu-sub-trigger",
        "data-inset": inset,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])("flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden data-[inset]:pl-8 data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground focus:bg-accent focus:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
        ...props,
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRightIcon$3e$__["ChevronRightIcon"], {
                className: "ml-auto size-4"
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
                lineNumber: 234,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 224,
        columnNumber: 5
    }, this);
}
function DropdownMenuSubContent({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$ssr$5d$__$28$ecmascript$29$__["SubContent"], {
        "data-slot": "dropdown-menu-sub-content",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["cn"])('bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[8rem] origin-[var(--radix-dropdown-menu-content-transform-origin)] overflow-hidden rounded-md border p-1 shadow-lg', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 244,
        columnNumber: 5
    }, this);
}
;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/shared/components/Layout/Header.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/credit-card.js [ssr] (ecmascript) <export default as CreditCard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/log-out.js [ssr] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/menu.js [ssr] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/settings.js [ssr] (ecmascript) <export default as Settings>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/user.js [ssr] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/responsive.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Layout$2f$NotificationBell$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/dropdown-menu.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Layout$2f$NotificationBell$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Layout$2f$NotificationBell$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
function formatPrimaryRole(roles) {
    const raw = Array.isArray(roles) ? roles : [];
    const first = raw[0];
    const str = typeof first === "string" ? first : String(first?.name || first?.role?.name || "");
    const cleaned = str.trim().toUpperCase();
    if (!cleaned) return "USER";
    return cleaned.replace(/_/g, " ");
}
const Header = ({ user, onLogout, leadingContent, customActions, onMobileMenuToggle })=>{
    const roleLabel = formatPrimaryRole(user?.roles);
    const initials = user?.name?.trim()?.slice(0, 1)?.toUpperCase() || user?.email?.trim()?.slice(0, 1)?.toUpperCase() || "U";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("header", {
        className: `bg-[color:var(--app-surface)] shadow-sm border-b border-[color:var(--app-border)] text-[color:var(--app-text)] ${__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["spacing"].container.xs}`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-between gap-4 w-full min-w-0",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: `flex items-center ${__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["spacing"].element.sm} flex-1 min-w-0 gap-2 sm:gap-3`,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                            onClick: onMobileMenuToggle,
                            className: `lg:hidden shrink-0 ${__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["interactive"].touch.md} flex items-center justify-center text-[color:var(--app-muted)] hover:text-[color:var(--app-text)] hover:bg-[color:var(--app-elevated)] rounded-md transition-colors`,
                            title: "Open menu",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                size: 20
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                lineNumber: 53,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                            lineNumber: 48,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        leadingContent ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "flex-1 min-w-0 flex items-center",
                            children: typeof leadingContent === "function" ? leadingContent() : leadingContent
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                            lineNumber: 56,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)) : null
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                    lineNumber: 44,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: `flex items-center gap-3 sm:gap-4 shrink-0`,
                    children: [
                        customActions,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Layout$2f$NotificationBell$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                            fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                            lineNumber: 67,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DropdownMenu"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DropdownMenuTrigger"], {
                                    asChild: true,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: `
                  ${__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["interactive"].touch.sm}
                  inline-flex cursor-pointer items-center gap-2 rounded-full
                  border border-slate-200 bg-white/70 px-2 py-1
                  shadow-sm transition-colors hover:bg-white
                  dark:border-slate-800 dark:bg-slate-950/60 dark:hover:bg-slate-900
                `,
                                        "aria-label": "Open user menu",
                                        title: user?.name || "User",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                className: "hidden md:block text-right leading-tight",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                        className: `${__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["typography"].ui.regular} block text-slate-900 dark:text-slate-50`,
                                                        children: user?.name || "User"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                                        lineNumber: 84,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                        className: "block text-[10px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400",
                                                        children: roleLabel
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                                        lineNumber: 87,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                                lineNumber: 83,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                className: `
                    flex h-9 w-9 shrink-0 items-center justify-center rounded-full
                    bg-gradient-to-br from-primary-500 to-primary-700
                    font-semibold text-white shadow-sm ring-2 ring-white/70
                    dark:ring-slate-800/80
                  `,
                                                children: initials
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                                lineNumber: 91,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                        lineNumber: 71,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                    lineNumber: 70,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DropdownMenuContent"], {
                                    align: "end",
                                    className: `
                w-64 rounded-xl p-1.5
                bg-white text-slate-900 border border-slate-200/80 shadow-xl
                dark:bg-slate-950 dark:text-slate-50 dark:border-slate-800/80
              `,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DropdownMenuLabel"], {
                                            className: "px-2 py-2",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "min-w-0",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                        className: "truncate text-sm font-semibold text-slate-900 dark:text-white",
                                                        children: user?.name || "User"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                                        lineNumber: 113,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                                        className: "truncate text-xs text-slate-500 dark:text-slate-400",
                                                        children: user?.email || roleLabel
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                                        lineNumber: 116,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                                lineNumber: 112,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                            lineNumber: 111,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DropdownMenuSeparator"], {}, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                            lineNumber: 121,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DropdownMenuItem"], {
                                            onClick: ()=>{
                                                try {
                                                    window.location.href = "/profile";
                                                } catch  {
                                                /* noop */ }
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {}, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                                    lineNumber: 132,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                "Profile"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                            lineNumber: 123,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DropdownMenuItem"], {
                                            onClick: ()=>{
                                                try {
                                                    window.location.href = "/billing";
                                                } catch  {
                                                /* noop */ }
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__["CreditCard"], {}, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                                    lineNumber: 144,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                "My subscription"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                            lineNumber: 135,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DropdownMenuItem"], {
                                            onClick: ()=>{
                                                try {
                                                    window.location.href = "/settings";
                                                } catch  {
                                                /* noop */ }
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"], {}, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                                    lineNumber: 156,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                "Settings"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                            lineNumber: 147,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DropdownMenuSeparator"], {}, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                            lineNumber: 160,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["DropdownMenuItem"], {
                                            variant: "destructive",
                                            onClick: onLogout,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {}, void 0, false, {
                                                    fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                                    lineNumber: 163,
                                                    columnNumber: 17
                                                }, ("TURBOPACK compile-time value", void 0)),
                                                "Logout"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                            lineNumber: 162,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                    lineNumber: 103,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                            lineNumber: 69,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                    lineNumber: 64,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
            lineNumber: 43,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
        lineNumber: 40,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = Header;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$UIConfigContext$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/contexts/UIConfigContext.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$hooks$2f$useResponsiveLayout$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/hooks/useResponsiveLayout.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LanguageContext$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/contexts/LanguageContext.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LayoutHeaderLeadingContext$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/contexts/LayoutHeaderLeadingContext.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Navigation$2f$Sidebar$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Navigation$2f$HorizontalMenu$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Layout$2f$Header$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/Layout/Header.tsx [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Layout$2f$Header$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Layout$2f$Header$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
;
;
const AdaptiveLayout = ({ children, menuItems, activeMenu, expandedMenus, user, applicationTitle, onMenuChange, onToggleMenu, isSidebarCollapsed = false, onToggleCollapse, onLogout })=>{
    const { config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$UIConfigContext$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["useUIConfigContext"])();
    const { isRTL } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LanguageContext$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["useLanguage"])();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [showLayoutSwitchNotification, setShowLayoutSwitchNotification] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [headerLeadingContent, setHeaderLeadingContent] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const setLeadingContent = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((node)=>{
        // Functional update so a stored render function is not mistaken for a React state updater.
        setHeaderLeadingContent(()=>node);
    }, []);
    const headerLeadingContextValue = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>({
            setLeadingContent
        }), [
        setLeadingContent
    ]);
    // Use responsive layout hook to determine if we should switch to vertical mode
    const { shouldUseVerticalLayout, isMobile, isTablet } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$hooks$2f$useResponsiveLayout$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["useResponsiveLayout"])(config.menuLayout);
    // Determine the actual layout to use
    // If user prefers horizontal but screen is too small, switch to vertical
    const isHorizontalLayout = config.menuLayout === "horizontal" && !shouldUseVerticalLayout;
    // Show notification when layout switches automatically
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (config.menuLayout === "horizontal" && shouldUseVerticalLayout) {
            setShowLayoutSwitchNotification(true);
            const timer = setTimeout(()=>{
                setShowLayoutSwitchNotification(false);
            }, 3000);
            return ()=>clearTimeout(timer);
        }
    }, [
        shouldUseVerticalLayout,
        config.menuLayout
    ]);
    // Close mobile menu when switching layouts or when responsive layout changes
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        setIsMobileMenuOpen(false);
    }, [
        config.menuLayout,
        shouldUseVerticalLayout
    ]);
    const handleMobileMenuToggle = ()=>{
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };
    if (isHorizontalLayout) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LayoutHeaderLeadingContext$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["LayoutHeaderLeadingContext"].Provider, {
            value: headerLeadingContextValue,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "medprep-app-shell medprep-app-ui flex flex-col h-screen bg-[color:var(--app-bg)] text-[color:var(--app-text)]",
                children: [
                    showLayoutSwitchNotification && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "fixed top-4 right-4 z-50 bg-primary-600 text-white px-4 py-2 rounded-lg shadow-lg transition-all duration-300 ease-in-out",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "flex items-center space-x-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                    className: "text-sm font-medium",
                                    children: "Layout switched to vertical for better mobile experience"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                                    lineNumber: 98,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setShowLayoutSwitchNotification(false),
                                    className: "text-white hover:text-gray-200 ml-2",
                                    children: "✕"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                                    lineNumber: 101,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                            lineNumber: 97,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                        lineNumber: 96,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Navigation$2f$HorizontalMenu$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                        menuItems: menuItems,
                        activeMenu: activeMenu,
                        user: user,
                        applicationTitle: applicationTitle,
                        onMenuChange: onMenuChange,
                        onLogout: onLogout || (()=>{})
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                        lineNumber: 112,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex-1",
                        children: [
                            config.menuStyle === "topbar" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Layout$2f$Header$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                user: user,
                                leadingContent: headerLeadingContent,
                                onLogout: onLogout || (()=>{}),
                                isSidebarCollapsed: false,
                                onMobileMenuToggle: handleMobileMenuToggle,
                                onSidebarToggle: ()=>{}
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                                lineNumber: 125,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("main", {
                                className: "medprep-app-ui flex min-h-0 flex-1 flex-col overflow-y-auto p-2.5 bg-[color:var(--app-surface)] text-[color:var(--app-text)] border-[color:var(--app-border)]",
                                children: children
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                                lineNumber: 136,
                                columnNumber: 11
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                        lineNumber: 122,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                lineNumber: 93,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
            lineNumber: 92,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }
    // Vertical Layout (existing sidebar layout)
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LayoutHeaderLeadingContext$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["LayoutHeaderLeadingContext"].Provider, {
        value: headerLeadingContextValue,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: `medprep-app-shell medprep-app-ui flex h-screen bg-[color:var(--app-bg)] text-[color:var(--app-text)] ${isRTL ? "flex-row-reverse" : ""}`,
            children: [
                showLayoutSwitchNotification && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "fixed top-4 right-4 z-50 bg-primary-600 text-white px-4 py-2 rounded-lg shadow-lg transition-all duration-300 ease-in-out",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "flex items-center space-x-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                className: "text-sm font-medium",
                                children: "Layout switched to vertical for better mobile experience"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                                lineNumber: 157,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                onClick: ()=>setShowLayoutSwitchNotification(false),
                                className: "text-white hover:text-gray-200 ml-2",
                                children: "✕"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                                lineNumber: 160,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                        lineNumber: 156,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                    lineNumber: 155,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: `${isMobile ? "hidden" : "block"}`,
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Navigation$2f$Sidebar$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                        menuItems: menuItems,
                        activeMenu: activeMenu,
                        expandedMenus: expandedMenus,
                        user: user,
                        applicationTitle: applicationTitle,
                        onMenuChange: onMenuChange,
                        onToggleMenu: onToggleMenu,
                        isCollapsed: isSidebarCollapsed,
                        onToggleCollapse: onToggleCollapse
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                        lineNumber: 172,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                    lineNumber: 171,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0)),
                isMobileMenuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "fixed inset-0 z-50",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "fixed inset-0 bg-black bg-opacity-50",
                            onClick: handleMobileMenuToggle
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                            lineNumber: 188,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: `fixed top-0 h-full w-64 z-50 ${isRTL ? "right-0" : "left-0"}`,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Navigation$2f$Sidebar$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                                menuItems: menuItems,
                                activeMenu: activeMenu,
                                expandedMenus: expandedMenus,
                                user: user,
                                applicationTitle: applicationTitle,
                                onMenuChange: onMenuChange,
                                onToggleMenu: onToggleMenu
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                                lineNumber: 197,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                            lineNumber: 192,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                    lineNumber: 187,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                    className: "flex-1 flex flex-col overflow-hidden",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Layout$2f$Header$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                            user: user,
                            leadingContent: headerLeadingContent,
                            isSidebarCollapsed: isSidebarCollapsed,
                            onLogout: onLogout || (()=>{}),
                            onMobileMenuToggle: handleMobileMenuToggle,
                            onSidebarToggle: onToggleCollapse
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                            lineNumber: 212,
                            columnNumber: 9
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("main", {
                            className: "medprep-app-ui flex min-h-0 flex-1 flex-col overflow-y-auto p-2.5 bg-[color:var(--app-surface)] text-[color:var(--app-text)]",
                            children: children
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                            lineNumber: 222,
                            columnNumber: 9
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                    lineNumber: 210,
                    columnNumber: 7
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
            lineNumber: 148,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
        lineNumber: 147,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = AdaptiveLayout;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
;
const DashboardRenderer = ({ config, className = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" })=>{
    const getColorClasses = (color)=>{
        const colorMap = {
            blue: {
                bg: "bg-blue-100",
                text: "text-blue-600"
            },
            green: {
                bg: "bg-green-100",
                text: "text-green-600"
            },
            purple: {
                bg: "bg-purple-100",
                text: "text-purple-600"
            },
            yellow: {
                bg: "bg-yellow-100",
                text: "text-yellow-600"
            },
            red: {
                bg: "bg-red-100",
                text: "text-red-600"
            },
            gray: {
                bg: "bg-gray-100",
                text: "text-gray-600"
            }
        };
        return colorMap[color] || colorMap.gray;
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        className: className,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "mb-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                        className: "text-3xl font-bold text-gray-900 dark:text-white",
                        children: config.title
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                        lineNumber: 29,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                        className: "mt-2 text-gray-600 dark:text-gray-300",
                        children: config.description
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                lineNumber: 28,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            config.stats && config.stats.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-4 gap-6 mb-8",
                children: config.stats.map((stat, index)=>{
                    const colorClasses = getColorClasses(stat.color);
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "bg-white dark:bg-gray-800 rounded-lg shadow-sm dark:shadow-gray-900/20 border border-gray-200 dark:border-gray-700 p-6",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "flex items-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "flex-shrink-0",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: `w-8 h-8 ${colorClasses.bg} rounded-lg flex items-center justify-center`,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                            className: `${colorClasses.text} text-lg`,
                                            children: stat.icon
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                                            lineNumber: 52,
                                            columnNumber: 23
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                                        lineNumber: 49,
                                        columnNumber: 21
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                                    lineNumber: 48,
                                    columnNumber: 19
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "ml-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                            className: "text-sm font-medium text-gray-600 dark:text-gray-300",
                                            children: stat.label
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                                            lineNumber: 58,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                            className: "text-2xl font-bold text-gray-900 dark:text-white",
                                            children: stat.value
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                                            lineNumber: 61,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                                    lineNumber: 57,
                                    columnNumber: 19
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                            lineNumber: 47,
                            columnNumber: 17
                        }, ("TURBOPACK compile-time value", void 0))
                    }, index, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                        lineNumber: 43,
                        columnNumber: 15
                    }, ("TURBOPACK compile-time value", void 0));
                })
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                lineNumber: 39,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            config.quickActions && config.quickActions.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8",
                children: config.quickActions.map((action, index)=>{
                    const colorClasses = getColorClasses(action.color);
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "bg-white dark:bg-gray-800 rounded-lg shadow-sm dark:shadow-gray-900/20 border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md dark:hover:shadow-gray-900/30 transition-shadow cursor-pointer",
                        onClick: action.onClick,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "flex items-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "flex-shrink-0",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: `w-12 h-12 ${colorClasses.bg} rounded-lg flex items-center justify-center`,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                            className: `${colorClasses.text} text-xl`,
                                            children: action.icon
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                                            lineNumber: 88,
                                            columnNumber: 23
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                                        lineNumber: 85,
                                        columnNumber: 21
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                                    lineNumber: 84,
                                    columnNumber: 19
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                    className: "ml-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                            className: "text-lg font-semibold text-gray-900 dark:text-white",
                                            children: action.title
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                                            lineNumber: 94,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                            className: "text-sm text-gray-600 dark:text-gray-300",
                                            children: action.description
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                                            lineNumber: 97,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                                    lineNumber: 93,
                                    columnNumber: 19
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                            lineNumber: 83,
                            columnNumber: 17
                        }, ("TURBOPACK compile-time value", void 0))
                    }, index, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                        lineNumber: 78,
                        columnNumber: 15
                    }, ("TURBOPACK compile-time value", void 0));
                })
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                lineNumber: 74,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            config.recentActivity && config.recentActivity.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "bg-white dark:bg-gray-800 rounded-lg shadow-sm dark:shadow-gray-900/20 border border-gray-200 dark:border-gray-700 p-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                        className: "text-lg font-semibold text-gray-900 dark:text-white mb-4",
                        children: "Recent Activity"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                        lineNumber: 111,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "space-y-3",
                        children: config.recentActivity.map((activity, index)=>{
                            const dotColor = {
                                success: "bg-green-500",
                                info: "bg-blue-500",
                                warning: "bg-yellow-500",
                                error: "bg-red-500"
                            }[activity.type] || "bg-gray-500";
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "flex items-center text-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: `w-2 h-2 ${dotColor} rounded-full mr-3`
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                                        lineNumber: 126,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                        className: "text-gray-600 dark:text-gray-300",
                                        children: activity.message
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                                        lineNumber: 129,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                        className: "text-gray-400 dark:text-gray-500 ml-auto",
                                        children: activity.timestamp
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                                        lineNumber: 132,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, index, true, {
                                fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                                lineNumber: 125,
                                columnNumber: 17
                            }, ("TURBOPACK compile-time value", void 0));
                        })
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                        lineNumber: 114,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                lineNumber: 110,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = DashboardRenderer;
}),
"[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Dashboard$2f$DashboardRenderer$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx [ssr] (ecmascript)");
;
;
;
const normalizePath = (p)=>p.split("?")[0]?.split("#")[0] || "/";
const ContentRenderer = ({ path, contentConfig, dashboards = {}, customContent = {}, defaultContent, children })=>{
    const cleanPath = normalizePath(path);
    // Check for custom content first
    if (customContent[cleanPath]) {
        const CustomComponent = customContent[cleanPath];
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(CustomComponent, {}, void 0, false, {
            fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
            lineNumber: 30,
            columnNumber: 12
        }, ("TURBOPACK compile-time value", void 0));
    }
    // Check for dashboard content
    if (dashboards[cleanPath]) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Dashboard$2f$DashboardRenderer$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
            config: dashboards[cleanPath]
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
            lineNumber: 35,
            columnNumber: 12
        }, ("TURBOPACK compile-time value", void 0));
    }
    // Check for configured content
    const getContentForPath = (rawPath)=>{
        const currentPath = normalizePath(rawPath);
        const content = contentConfig[currentPath];
        if (!content) {
            // Try to find a partial match for nested paths
            const pathSegments = currentPath.split("/").filter(Boolean);
            for(let i = pathSegments.length; i > 0; i--){
                const partialPath = "/" + pathSegments.slice(0, i).join("/");
                if (contentConfig[partialPath]) {
                    return getContentForPath(partialPath);
                }
            }
            // Return default content or placeholder
            if (defaultContent) {
                const DefaultComponent = defaultContent;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(DefaultComponent, {}, void 0, false, {
                    fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
                    lineNumber: 56,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            }
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "bg-white rounded-lg shadow border p-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                        className: "text-2xl font-bold text-gray-900 mb-4",
                        children: "Content Not Found"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
                        lineNumber: 61,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                        className: "text-gray-600",
                        children: [
                            "No content configured for path: ",
                            currentPath
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
                        lineNumber: 64,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    children
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
                lineNumber: 60,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
        // If content is a React component
        if (typeof content === "function" || content.$$typeof) {
            const Component = content;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(Component, {}, void 0, false, {
                fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
                lineNumber: 75,
                columnNumber: 14
            }, ("TURBOPACK compile-time value", void 0));
        }
        // If content is a nested config object
        if (typeof content === "object" && !/*#__PURE__*/ __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["default"].isValidElement(content)) {
            const nestedConfig = content;
            // For nested configs, we might want to render a sub-navigation or different layout
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "bg-white rounded-lg shadow border p-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                        className: "text-2xl font-bold text-gray-900 mb-4",
                        children: [
                            "Section: ",
                            currentPath
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
                        lineNumber: 84,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                        className: "text-gray-600",
                        children: "This section contains multiple sub-sections. Please configure specific content for each sub-path."
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
                        lineNumber: 87,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "mt-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                className: "text-lg font-semibold text-gray-900 mb-2",
                                children: "Available sub-sections:"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
                                lineNumber: 92,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("ul", {
                                className: "list-disc list-inside text-gray-600",
                                children: Object.keys(nestedConfig).map((key)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                        children: [
                                            currentPath,
                                            key
                                        ]
                                    }, key, true, {
                                        fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
                                        lineNumber: 97,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)))
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
                                lineNumber: 95,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
                        lineNumber: 91,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
                lineNumber: 83,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
        // If content is a React element
        if (/*#__PURE__*/ __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["default"].isValidElement(content)) {
            return content;
        }
        // Fallback
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "bg-white rounded-lg shadow border p-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                    className: "text-2xl font-bold text-gray-900 mb-4",
                    children: "Invalid Content Configuration"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
                    lineNumber: 116,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                    className: "text-gray-600",
                    children: [
                        'Content for path "',
                        currentPath,
                        '" is not properly configured.'
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
                    lineNumber: 119,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
            lineNumber: 115,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
        children: getContentForPath(cleanPath)
    }, void 0, false);
};
const __TURBOPACK__default__export__ = ContentRenderer;
}),
"[project]/frontent-next/src/app/config/brand.ts [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Product branding — single source of truth for display name.
 * Override with NEXT_PUBLIC_APP_NAME in env (e.g. MedPrepAI).
 */ __turbopack_context__.s([
    "APP_DISPLAY_NAME",
    ()=>APP_DISPLAY_NAME,
    "appPageTitle",
    ()=>appPageTitle
]);
const APP_DISPLAY_NAME = process.env.NEXT_PUBLIC_APP_NAME?.trim() || "MedPrepAI";
function appPageTitle(page) {
    return `${page} - ${APP_DISPLAY_NAME}`;
}
}),
"[project]/frontent-next/src/shared/components/MenuSystem.tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/router.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$types$2f$menu$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/types/menu.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Layout$2f$AdaptiveLayout$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Content$2f$ContentRenderer$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$brand$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/config/brand.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Layout$2f$AdaptiveLayout$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Layout$2f$AdaptiveLayout$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
;
// import { createContentRegistry } from "../../app/config/content.registry";
/** Registry keys are pathnames only. Router `routeChangeComplete` passes `?query` which would break lookups and fall back to parent paths (e.g. `/medprep-ai`). */ function pathWithoutQueryAndHash(path) {
    if (!path) return "/";
    let s = path;
    const q = s.indexOf("?");
    if (q !== -1) s = s.slice(0, q);
    const h = s.indexOf("#");
    if (h !== -1) s = s.slice(0, h);
    return s || "/";
}
// import { ContentRegistry } from "../../app/types/dashboard";
const MenuSystem = ({ children, customDashboard, customMenuItems, onMenuChange, applicationTitle = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$brand$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["APP_DISPLAY_NAME"], customContent = {}, contentRegistry })=>{
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const [activeMenu, setActiveMenu] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])("dashboard");
    const [expandedMenus, setExpandedMenus] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [menuItems, setMenuItems] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])([]);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    // Initialize currentPath from router or window location
    const [currentPath, setCurrentPath] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : "");
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        const currentUser = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["authService"].getCurrentUser();
        if (currentUser) {
            setUser(currentUser);
            // Extract roles - handle both string array and object array formats
            let userRoles = [];
            if (currentUser.roles) {
                if (Array.isArray(currentUser.roles)) {
                    userRoles = currentUser.roles.map((role)=>typeof role === 'string' ? role : role.role?.name || role.name || role).filter(Boolean);
                }
            }
            const filteredMenuItems = customMenuItems || (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$types$2f$menu$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getMenuItemsForRole"])(userRoles);
            setMenuItems(filteredMenuItems);
        }
    }, [
        customMenuItems
    ]);
    // Sync activeMenu with current route
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        // Only run if we have menu items
        if (menuItems.length === 0) return;
        const findMenuIdByPath = (items, path)=>{
            for (const item of items){
                if (item.path === path) {
                    return item.id;
                }
                if (item.submenu) {
                    const subId = findMenuIdByPath(item.submenu, path);
                    if (subId) return subId;
                }
            }
            return null;
        };
        const syncMenuWithPath = (path)=>{
            const raw = path || window.location.pathname;
            const currentPathValue = pathWithoutQueryAndHash(raw);
            setCurrentPath(currentPathValue);
            const menuId = findMenuIdByPath(menuItems, currentPathValue);
            if (menuId && menuId !== activeMenu) {
                setActiveMenu(menuId);
                // Auto-expand parent menu if it's a submenu item
                const parentItem = menuItems.find((item)=>item.submenu?.some((sub)=>sub.id === menuId));
                if (parentItem && !expandedMenus.includes(parentItem.id)) {
                    setExpandedMenus((prev)=>[
                            ...prev,
                            parentItem.id
                        ]);
                }
            } else if (!menuId && currentPathValue === "/") {
                // Default to dashboard for root path
                setActiveMenu("dashboard");
            }
        };
        // Initial sync
        syncMenuWithPath();
        // Listen for Next.js router route changes
        const handleRouteChange = (url)=>{
            syncMenuWithPath(url);
        };
        // Listen for browser back/forward navigation
        const handlePopState = ()=>{
            syncMenuWithPath();
        };
        // Subscribe to Next.js router events
        router.events.on("routeChangeComplete", handleRouteChange);
        window.addEventListener("popstate", handlePopState);
        return ()=>{
            router.events.off("routeChangeComplete", handleRouteChange);
            window.removeEventListener("popstate", handlePopState);
        };
    }, [
        menuItems,
        activeMenu,
        expandedMenus,
        router
    ]);
    const handleMenuChange = (menuId)=>{
        // Close mobile menu when item selected
        setIsMobileMenuOpen(false);
        // Find the menu item and its path/action
        const findMenuItem = (items, id)=>{
            for (const item of items){
                if (item.id === id) {
                    return item;
                }
                if (item.submenu) {
                    const subItem = findMenuItem(item.submenu, id);
                    if (subItem) return subItem;
                }
            }
            return null;
        };
        const menuItem = findMenuItem(menuItems, menuId);
        // Handle custom actions
        if (menuItem?.action === "open-subscription-modal") {
            // Dispatch custom event to open subscription modal
            const event = new CustomEvent("open-subscription-modal", {
                bubbles: true
            });
            window.dispatchEvent(event);
            if (onMenuChange) {
                onMenuChange(menuId);
            }
            return;
        }
        const menuPath = menuItem?.path;
        if (menuPath && menuPath !== "#") {
            // Update the active menu immediately
            setActiveMenu(menuId);
            setCurrentPath(menuPath);
            // Use Next.js router for navigation to ensure proper route handling
            router.push(menuPath, undefined, {
                shallow: false
            });
        } else {
            // Only set activeMenu directly if no path found (shouldn't happen normally)
            setActiveMenu(menuId);
        }
        if (onMenuChange) {
            onMenuChange(menuId);
        }
    };
    const toggleMenu = (menuId)=>{
        setExpandedMenus((prev)=>prev.includes(menuId) ? prev.filter((id)=>id !== menuId) : [
                ...prev,
                menuId
            ]);
    };
    const handleLogout = async ()=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["authService"].logout();
            router.replace("/landing-page");
        } catch (error) {
            console.error("Logout failed:", error);
            router.replace("/landing-page");
        }
    };
    // Get the content registry to use
    const registry = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useMemo"])(()=>{
        return contentRegistry;
    }, [
        contentRegistry
    ]);
    // Function to get the appropriate page content based on current path
    const getPageContent = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        // Determine the effective path (use router pathname as fallback; never include ?query)
        const effectivePath = pathWithoutQueryAndHash(currentPath || (("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : "/"));
        // Handle dashboard routes specially
        if (effectivePath === "/" || effectivePath === "/dashboard") {
            if (customDashboard) {
                const CustomDashboard = customDashboard;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(CustomDashboard, {}, void 0, false, {
                    fileName: "[project]/frontent-next/src/shared/components/MenuSystem.tsx",
                    lineNumber: 217,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            }
            // Use ContentRenderer which handles both content and dashboards properly
            // It checks content first, then dashboards, then defaultContent
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Content$2f$ContentRenderer$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                path: effectivePath === "/dashboard" ? "/" : effectivePath,
                contentConfig: registry?.content || {},
                dashboards: registry?.dashboards || {},
                customContent: customContent,
                defaultContent: registry?.defaultContent,
                children: children
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/shared/components/MenuSystem.tsx",
                lineNumber: 223,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0));
        }
        // Check if there's custom content for the current active menu ID first
        if (customContent[activeMenu]) {
            const CustomComponent = customContent[activeMenu];
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(CustomComponent, {}, void 0, false, {
                fileName: "[project]/frontent-next/src/shared/components/MenuSystem.tsx",
                lineNumber: 238,
                columnNumber: 14
            }, ("TURBOPACK compile-time value", void 0));
        }
        // Use the ContentRenderer for all other paths
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Content$2f$ContentRenderer$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
            path: effectivePath,
            contentConfig: registry?.content || {},
            dashboards: registry?.dashboards || {},
            customContent: customContent,
            defaultContent: registry?.defaultContent,
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/shared/components/MenuSystem.tsx",
            lineNumber: 243,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0));
    }, [
        currentPath,
        customDashboard,
        customContent,
        registry,
        children,
        activeMenu
    ]);
    const renderContent = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])(()=>{
        return getPageContent();
    }, [
        getPageContent
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Layout$2f$AdaptiveLayout$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
        menuItems: menuItems,
        activeMenu: activeMenu,
        expandedMenus: expandedMenus,
        user: user,
        applicationTitle: applicationTitle,
        onMenuChange: handleMenuChange,
        onToggleMenu: toggleMenu,
        isSidebarCollapsed: isSidebarCollapsed,
        onToggleCollapse: ()=>setIsSidebarCollapsed(!isSidebarCollapsed),
        onLogout: handleLogout,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "h-full min-h-0 flex flex-col",
            children: renderContent()
        }, activeMenu, false, {
            fileName: "[project]/frontent-next/src/shared/components/MenuSystem.tsx",
            lineNumber: 279,
            columnNumber: 9
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/components/MenuSystem.tsx",
        lineNumber: 267,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = MenuSystem;
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/frontent-next/pages/[...slug].tsx [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

__turbopack_context__.s([
    "default",
    ()=>CatchAllPage
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/router.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$head$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/head.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$construction$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Construction$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/construction.js [ssr] (ecmascript) <export default as Construction>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/arrow-left.js [ssr] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/house.js [ssr] (ecmascript) <export default as Home>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$MenuSystem$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/MenuSystem.tsx [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$types$2f$menu$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/types/menu.ts [ssr] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$MenuSystem$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$MenuSystem$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
;
;
;
function CatchAllPage() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const [contentRegistry, setContentRegistry] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const [bootstrapped, setBootstrapped] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(false);
    const [menuItem, setMenuItem] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    const { slug } = router.query;
    const findMenuItemByPath = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useCallback"])((items, path)=>{
        for (const item of items){
            if (item.path === path) {
                return item;
            }
            if (item.submenu) {
                const found = findMenuItemByPath(item.submenu, path);
                if (found) return found;
            }
        }
        return null;
    }, []);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (!__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["authService"].isAuthenticated()) {
            void router.replace("/");
            return;
        }
        let cancelled = false;
        void __turbopack_context__.A("[project]/frontent-next/src/app/config/content.registry.tsx [ssr] (ecmascript, async loader)").then((m)=>{
            if (!cancelled) {
                setContentRegistry(m.transportationContentRegistry);
                setBootstrapped(true);
            }
        });
        return ()=>{
            cancelled = true;
        };
    }, [
        router
    ]);
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (!slug || !contentRegistry) return;
        const currentPath = `/${Array.isArray(slug) ? slug.join("/") : slug}`;
        const currentUser = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["authService"].getCurrentUser();
        if (!currentUser) return;
        const menuItems = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$types$2f$menu$2e$ts__$5b$ssr$5d$__$28$ecmascript$29$__["getMenuItemsForRole"])(currentUser.roles || []);
        setMenuItem(findMenuItemByPath(menuItems, currentPath));
    }, [
        slug,
        contentRegistry,
        findMenuItemByPath
    ]);
    if (!bootstrapped || !contentRegistry) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
            className: "min-h-screen bg-gray-100 flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                        className: "animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                        lineNumber: 67,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                        className: "mt-4 text-gray-600",
                        children: "Loading…"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                        lineNumber: 68,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                lineNumber: 66,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/pages/[...slug].tsx",
            lineNumber: 65,
            columnNumber: 7
        }, this);
    }
    const currentPath = slug ? `/${Array.isArray(slug) ? slug.join("/") : slug}` : "/";
    const hasContentRegistry = !!contentRegistry.content[currentPath];
    const pageTitle = menuItem?.label || (hasContentRegistry ? "Content Available" : "Page Under Construction");
    const menuId = menuItem?.id || (hasContentRegistry ? currentPath : "under-construction");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$head$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("title", {
                        children: [
                            pageTitle,
                            " - MedPrepAI"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                        lineNumber: 90,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("meta", {
                        name: "description",
                        content: `${pageTitle} page is under construction`
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                        lineNumber: 91,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                lineNumber: 89,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$MenuSystem$2e$tsx__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                contentRegistry: contentRegistry,
                applicationTitle: "MedPrepAI",
                customContent: menuId === "under-construction" ? {
                    [menuId]: ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                            className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                className: "text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "mx-auto flex items-center justify-center w-24 h-24 bg-yellow-100 rounded-full mb-8",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$construction$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Construction$3e$__["Construction"], {
                                            size: 48,
                                            className: "text-yellow-600"
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                            lineNumber: 107,
                                            columnNumber: 25
                                        }, void 0)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                        lineNumber: 106,
                                        columnNumber: 23
                                    }, void 0),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                                        className: "text-4xl font-bold text-gray-900 mb-4",
                                        children: pageTitle
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                        lineNumber: 110,
                                        columnNumber: 23
                                    }, void 0),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                        className: "text-xl text-gray-600 mb-8",
                                        children: "This page is currently under construction"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                        lineNumber: 113,
                                        columnNumber: 23
                                    }, void 0),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "bg-blue-50 rounded-lg p-6 mb-8 text-left max-w-2xl mx-auto",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                                className: "text-lg font-semibold text-blue-900 mb-3",
                                                children: "Page Information"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                lineNumber: 118,
                                                columnNumber: 25
                                            }, void 0),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                className: "space-y-2 text-sm text-blue-800",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                        className: "flex justify-between",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                className: "font-medium",
                                                                children: "Route:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                                lineNumber: 123,
                                                                columnNumber: 29
                                                            }, void 0),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                className: "font-mono bg-blue-100 px-2 py-1 rounded",
                                                                children: currentPath
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                                lineNumber: 124,
                                                                columnNumber: 29
                                                            }, void 0)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                        lineNumber: 122,
                                                        columnNumber: 27
                                                    }, void 0),
                                                    menuItem && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["Fragment"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                        className: "font-medium",
                                                                        children: "Menu Item:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                                        lineNumber: 131,
                                                                        columnNumber: 33
                                                                    }, void 0),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                        children: menuItem.label
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                                        lineNumber: 132,
                                                                        columnNumber: 33
                                                                    }, void 0)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                                lineNumber: 130,
                                                                columnNumber: 31
                                                            }, void 0),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                        className: "font-medium",
                                                                        children: "Icon:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                                        lineNumber: 135,
                                                                        columnNumber: 33
                                                                    }, void 0),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                        children: menuItem.icon
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                                        lineNumber: 136,
                                                                        columnNumber: 33
                                                                    }, void 0)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                                lineNumber: 134,
                                                                columnNumber: 31
                                                            }, void 0),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                        className: "font-medium",
                                                                        children: "Roles:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                                        lineNumber: 139,
                                                                        columnNumber: 33
                                                                    }, void 0),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                        children: menuItem.roles.join(", ")
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                                        lineNumber: 140,
                                                                        columnNumber: 33
                                                                    }, void 0)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                                lineNumber: 138,
                                                                columnNumber: 31
                                                            }, void 0)
                                                        ]
                                                    }, void 0, true)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                lineNumber: 121,
                                                columnNumber: 25
                                            }, void 0)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                        lineNumber: 117,
                                        columnNumber: 23
                                    }, void 0),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "bg-white rounded-lg shadow-sm border p-6 mb-8 text-left max-w-2xl mx-auto",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h3", {
                                                className: "text-lg font-semibold text-gray-900 mb-3",
                                                children: "Coming Soon"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                lineNumber: 148,
                                                columnNumber: 25
                                            }, void 0),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("ul", {
                                                className: "space-y-2 text-sm text-gray-600",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                                        className: "flex items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                className: "w-2 h-2 bg-blue-500 rounded-full"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                                lineNumber: 153,
                                                                columnNumber: 29
                                                            }, void 0),
                                                            "Comprehensive data management interface"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                        lineNumber: 152,
                                                        columnNumber: 27
                                                    }, void 0),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                                        className: "flex items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                className: "w-2 h-2 bg-blue-500 rounded-full"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                                lineNumber: 157,
                                                                columnNumber: 29
                                                            }, void 0),
                                                            "Advanced filtering and search capabilities"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                        lineNumber: 156,
                                                        columnNumber: 27
                                                    }, void 0),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                                        className: "flex items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                className: "w-2 h-2 bg-blue-500 rounded-full"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                                lineNumber: 161,
                                                                columnNumber: 29
                                                            }, void 0),
                                                            "Real-time statistics and analytics"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                        lineNumber: 160,
                                                        columnNumber: 27
                                                    }, void 0),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                                        className: "flex items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                className: "w-2 h-2 bg-blue-500 rounded-full"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                                lineNumber: 165,
                                                                columnNumber: 29
                                                            }, void 0),
                                                            "Export and reporting functionality"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                        lineNumber: 164,
                                                        columnNumber: 27
                                                    }, void 0),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("li", {
                                                        className: "flex items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("span", {
                                                                className: "w-2 h-2 bg-blue-500 rounded-full"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                                lineNumber: 169,
                                                                columnNumber: 29
                                                            }, void 0),
                                                            "Mobile-responsive design"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                        lineNumber: 168,
                                                        columnNumber: 27
                                                    }, void 0)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                lineNumber: 151,
                                                columnNumber: 25
                                            }, void 0)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                        lineNumber: 147,
                                        columnNumber: 23
                                    }, void 0),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col sm:flex-row gap-4 justify-center",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>router.back(),
                                                className: "inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                                        size: 16
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                        lineNumber: 181,
                                                        columnNumber: 27
                                                    }, void 0),
                                                    "Go Back"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                lineNumber: 176,
                                                columnNumber: 25
                                            }, void 0),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>void router.push("/dashboard"),
                                                className: "inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"], {
                                                        size: 16
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                        lineNumber: 189,
                                                        columnNumber: 27
                                                    }, void 0),
                                                    "Go to Dashboard"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                lineNumber: 184,
                                                columnNumber: 25
                                            }, void 0)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                        lineNumber: 175,
                                        columnNumber: 23
                                    }, void 0),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                                        className: "mt-12 text-sm text-gray-500",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("p", {
                                            children: "This is a dynamic catch-all page that handles routes defined in the menu configuration but not yet implemented as specific pages."
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                            lineNumber: 195,
                                            columnNumber: 25
                                        }, void 0)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                        lineNumber: 194,
                                        columnNumber: 23
                                    }, void 0)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                lineNumber: 105,
                                columnNumber: 21
                            }, void 0)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/pages/[...slug].tsx",
                            lineNumber: 104,
                            columnNumber: 19
                        }, void 0)
                } : {}
            }, void 0, false, {
                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                lineNumber: 97,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__948c3dd8._.js.map