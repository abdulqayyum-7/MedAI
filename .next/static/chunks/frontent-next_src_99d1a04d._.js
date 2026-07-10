(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/frontent-next/src/hooks/useTheme.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "useTheme",
    ()=>useTheme
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$UIConfigContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/contexts/UIConfigContext.tsx [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
const useTheme = ()=>{
    _s();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$UIConfigContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["useUIConfigContext"])();
};
_s(useTheme, "Fo80usyXWoTHUhyOojHJccXjGDU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$UIConfigContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["useUIConfigContext"]
    ];
});
const __TURBOPACK__default__export__ = useTheme;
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
"[project]/frontent-next/src/locale/en.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v(JSON.parse("{\"common\":{\"login\":\"Login\",\"logout\":\"Logout\",\"dashboard\":\"Dashboard\",\"settings\":\"Settings\",\"theme\":\"Theme\",\"language\":\"Language\",\"selectLanguage\":\"Select Language\",\"email\":\"Email\",\"password\":\"Password\",\"signIn\":\"Sign In\",\"signingIn\":\"Signing In...\",\"welcome\":\"Welcome\",\"welcomeBack\":\"Welcome Back\",\"signInToAccount\":\"Sign in to your account\",\"enterEmail\":\"Enter your email\",\"enterPassword\":\"Enter your password\",\"emailRequired\":\"Email is required\",\"passwordRequired\":\"Password is required\",\"invalidEmail\":\"Please enter a valid email address\",\"passwordTooShort\":\"Password must be at least 6 characters long\",\"fillFieldsCorrectly\":\"Please fill in all fields correctly.\",\"loginFailed\":\"Login failed. Please try again.\",\"redirecting\":\"Redirecting...\",\"quickAccessDemo\":\"Quick Access Demo\",\"passenger\":\"Passenger\",\"driver\":\"Driver\",\"admin\":\"Admin\",\"supportManager\":\"Support Manager\",\"currentTheme\":\"Current Theme\",\"colorScheme\":\"Color Scheme\",\"user\":\"User\",\"roles\":\"Roles\",\"dashboardContent\":\"Dashboard Content\",\"dashboardContentDescription\":\"This is where your dashboard content would go.\",\"close\":\"Close\",\"save\":\"Save\",\"cancel\":\"Cancel\",\"reset\":\"Reset\",\"apply\":\"Apply\",\"themeMode\":\"Theme Mode\",\"light\":\"Light\",\"dark\":\"Dark\",\"colors\":\"Colors\",\"typography\":\"Typography\",\"fontSize\":\"Font Size\",\"borderRadius\":\"Border Radius\",\"small\":\"Small\",\"medium\":\"Medium\",\"large\":\"Large\",\"none\":\"None\",\"delete\":\"Delete\",\"switchToLightMode\":\"Switch to Light Mode\",\"switchToDarkMode\":\"Switch to Dark Mode\",\"openSettings\":\"Open Settings\"},\"app\":{\"title\":\"RideShare Pro\",\"tagline\":\"Revolutionizing Urban Mobility\",\"description\":\"Experience the future of transportation with our cutting-edge ride-sharing platform. Seamlessly connect drivers and passengers while providing real-time tracking, secure payments, and intelligent route optimization.\",\"features\":{\"gpsTracking\":\"Real-time GPS tracking and route optimization\",\"securePayments\":\"Secure payment processing and driver payouts\",\"analytics\":\"Advanced analytics and fleet management\"}},\"errors\":{\"generic\":\"Something went wrong. Please try again.\",\"network\":\"Network error. Please check your connection.\",\"unauthorized\":\"You are not authorized to perform this action.\",\"notFound\":\"The requested resource was not found.\",\"serverError\":\"Server error. Please try again later.\"},\"validation\":{\"required\":\"This field is required\",\"email\":\"Please enter a valid email address\",\"minLength\":\"Must be at least {min} characters\",\"maxLength\":\"Must be no more than {max} characters\",\"password\":\"Password must be at least 6 characters long\"},\"menu\":{\"dashboard\":\"Dashboard\",\"payments\":\"Payments\",\"transactions\":\"Transactions\",\"payouts\":\"Payouts\",\"billing\":\"Billing\",\"study\":\"Study\",\"questionBank\":\"Question Bank\",\"flashcards\":\"Flashcards\",\"notes\":\"My Notes\",\"studyPlanner\":\"Study Planner\",\"goals\":\"Goals\",\"achievements\":\"Achievements\",\"aiTutor\":\"AI Tutor\",\"mockExams\":\"Mock Exams\",\"community\":\"Community\",\"discussions\":\"Discussions\",\"studyGroups\":\"Study Groups\",\"helpAndSupport\":\"Help & Support\",\"feedback\":\"Feedback\",\"myReports\":\"My Reports\",\"testCreation\":\"Test Creation\",\"createNewTest\":\"Create New Test\",\"studyCreateTest\":\"Study Create Test\",\"testSession\":\"Test Session\",\"activeTests\":\"Active Tests\",\"testHistory\":\"Test History\",\"previousTests\":\"Previous Tests\",\"practiceMode\":\"Practice Mode\",\"timedTests\":\"Timed Tests\",\"medApp\":\"Med App\",\"questionGenerator\":\"Question Generator\",\"admin\":\"Administration\",\"users\":\"User Management\",\"activityLogs\":\"Activity Logs\",\"roles\":\"Role Management\",\"profile\":\"Profile\",\"settings\":\"Settings\",\"tables\":\"Data Tables\",\"messages\":\"Messages\",\"chat\":\"Chat Rooms\",\"support\":\"Support\",\"notifications\":\"Notifications\",\"systemSettings\":\"System Settings\",\"paymentHistory\":\"Payment History\",\"paymentMethods\":\"Payment Methods\",\"invoices\":\"Invoices\",\"subscriptions\":\"Subscriptions\",\"subscriptionsList\":\"Subscriptions\",\"subscriptionPackages\":\"Subscription Packages\",\"packageFeatures\":\"Package Features\",\"entitlementDefinitions\":\"Entitlement definitions\",\"mySubscription\":\"My Subscription\",\"products\":\"Products\",\"productsList\":\"Products\",\"productTags\":\"Subjects\",\"productSubtypes\":\"Product Subtypes\",\"content\":\"Content Management\",\"categories\":\"Categories\",\"sections\":\"Sections\",\"chapters\":\"Chapters\",\"topics\":\"Topics\",\"questions\":\"Questions\",\"questionChoices\":\"Question Choices\",\"assessments\":\"Assessments\",\"questionPapers\":\"Question Papers\",\"questionPaperQuestions\":\"Question Paper Questions\",\"medPrepAI\":\"MedPrepAI\",\"medPrepPractice\":\"Practice Mode\",\"medPrepLearning\":\"Learning Mode\",\"medPrepAIEvaluation\":\"AI Evaluation Mode\",\"medPrepShadow\":\"Shadow Mode\"},\"nav\":{\"section\":{\"overview\":\"OVERVIEW\",\"content\":\"CONTENT\",\"learning\":\"LEARNING\",\"tools\":\"TOOLS\",\"platform\":\"PLATFORM\"},\"workspace\":{\"admin\":\"Admin workspace\",\"student\":\"Student workspace\",\"faculty\":\"Faculty workspace\",\"default\":\"Workspace\"},\"badgeAi\":\"AI\"},\"questionGenerator\":{\"bankTitle\":\"Question bank\",\"bankSubtitle\":\"Manage, review, and create MCQ questions\",\"statTotal\":\"Total questions\",\"statTotalHint\":\"Active in bank\",\"statSystems\":\"Systems\",\"statAvgOptions\":\"Avg. options\",\"statAvgOptionsHint\":\"Per question\",\"statProducts\":\"Products\",\"filterAll\":\"All\",\"filterPresentation\":\"Presentation\",\"searchPlaceholder\":\"Search by stem, category, system, topic…\",\"showingQuestions\":\"Showing {count} questions\",\"noSystemsYet\":\"—\",\"noProductsYet\":\"—\"}}"));}),
"[project]/frontent-next/src/locale/ar.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v(JSON.parse("{\"common\":{\"login\":\"تسجيل الدخول\",\"logout\":\"تسجيل الخروج\",\"dashboard\":\"لوحة التحكم\",\"settings\":\"الإعدادات\",\"theme\":\"المظهر\",\"language\":\"اللغة\",\"selectLanguage\":\"اختر اللغة\",\"email\":\"البريد الإلكتروني\",\"password\":\"كلمة المرور\",\"signIn\":\"تسجيل الدخول\",\"signingIn\":\"جاري تسجيل الدخول...\",\"welcome\":\"مرحباً\",\"welcomeBack\":\"مرحباً بعودتك\",\"signInToAccount\":\"سجل الدخول إلى حسابك\",\"enterEmail\":\"أدخل بريدك الإلكتروني\",\"enterPassword\":\"أدخل كلمة المرور\",\"emailRequired\":\"البريد الإلكتروني مطلوب\",\"passwordRequired\":\"كلمة المرور مطلوبة\",\"invalidEmail\":\"يرجى إدخال عنوان بريد إلكتروني صحيح\",\"passwordTooShort\":\"كلمة المرور يجب أن تكون 6 أحرف على الأقل\",\"fillFieldsCorrectly\":\"يرجى ملء جميع الحقول بشكل صحيح.\",\"loginFailed\":\"فشل تسجيل الدخول. يرجى المحاولة مرة أخرى.\",\"redirecting\":\"جاري التوجيه...\",\"quickAccessDemo\":\"عرض سريع للتطبيق\",\"passenger\":\"راكب\",\"driver\":\"سائق\",\"admin\":\"مدير\",\"supportManager\":\"مدير الدعم\",\"currentTheme\":\"المظهر الحالي\",\"colorScheme\":\"نظام الألوان\",\"user\":\"المستخدم\",\"roles\":\"الأدوار\",\"dashboardContent\":\"محتوى لوحة التحكم\",\"dashboardContentDescription\":\"هذا هو المكان الذي سيظهر فيه محتوى لوحة التحكم.\",\"close\":\"إغلاق\",\"save\":\"حفظ\",\"cancel\":\"إلغاء\",\"reset\":\"إعادة تعيين\",\"apply\":\"تطبيق\",\"themeMode\":\"وضع المظهر\",\"light\":\"فاتح\",\"dark\":\"داكن\",\"colors\":\"الألوان\",\"typography\":\"الطباعة\",\"fontSize\":\"حجم الخط\",\"borderRadius\":\"نصف قطر الحدود\",\"small\":\"صغير\",\"medium\":\"متوسط\",\"large\":\"كبير\",\"none\":\"لا شيء\",\"delete\":\"حذف\",\"switchToLightMode\":\"التبديل إلى الوضع الفاتح\",\"switchToDarkMode\":\"التبديل إلى الوضع الداكن\",\"openSettings\":\"فتح الإعدادات\"},\"app\":{\"title\":\"RideShare Pro\",\"tagline\":\"ثورة في التنقل الحضري\",\"description\":\"اختبر مستقبل النقل مع منصتنا المتطورة لمشاركة الرحلات. ربط السائقين والركاب بسلاسة مع توفير التتبع في الوقت الفعلي والمدفوعات الآمنة وتحسين المسارات الذكي.\",\"features\":{\"gpsTracking\":\"تتبع GPS في الوقت الفعلي وتحسين المسارات\",\"securePayments\":\"معالجة المدفوعات الآمنة ودفع أجور السائقين\",\"analytics\":\"تحليلات متقدمة وإدارة الأسطول\"}},\"errors\":{\"generic\":\"حدث خطأ ما. يرجى المحاولة مرة أخرى.\",\"network\":\"خطأ في الشبكة. يرجى التحقق من اتصالك.\",\"unauthorized\":\"غير مخول لك لتنفيذ هذا الإجراء.\",\"notFound\":\"لم يتم العثور على المورد المطلوب.\",\"serverError\":\"خطأ في الخادم. يرجى المحاولة مرة أخرى لاحقاً.\"},\"validation\":{\"required\":\"هذا الحقل مطلوب\",\"email\":\"يرجى إدخال عنوان بريد إلكتروني صحيح\",\"minLength\":\"يجب أن يكون {min} أحرف على الأقل\",\"maxLength\":\"يجب ألا يزيد عن {max} أحرف\",\"password\":\"كلمة المرور يجب أن تكون 6 أحرف على الأقل\"},\"menu\":{\"dashboard\":\"لوحة التحكم\",\"fleet\":\"إدارة الأسطول\",\"vehicles\":\"المركبات\",\"drivers\":\"السائقين\",\"maintenance\":\"الصيانة\",\"analytics\":\"التحليلات والتقارير\",\"revenue\":\"الإيرادات\",\"performance\":\"الأداء\",\"reports\":\"التقارير\",\"payments\":\"المدفوعات\",\"transactions\":\"المعاملات\",\"payouts\":\"المدفوعات\",\"billing\":\"الفواتير\",\"study\":\"الدراسة\",\"questionBank\":\"بنك الأسئلة\",\"studyPlanner\":\"مخطط الدراسة\",\"goals\":\"الأهداف\",\"achievements\":\"الإنجازات\",\"aiTutor\":\"المعلم الذكي\",\"mockExams\":\"الامتحانات التجريبية\",\"community\":\"المجتمع\",\"discussions\":\"المناقشات\",\"studyGroups\":\"مجموعات الدراسة\",\"helpAndSupport\":\"المساعدة والدعم\",\"feedback\":\"ملاحظات\",\"myReports\":\"تقاريري\",\"flashcards\":\"البطاقات التعليمية\",\"notes\":\"ملاحظاتي\",\"testCreation\":\"إنشاء الاختبارات\",\"createNewTest\":\"إنشاء اختبار جديد\",\"testSession\":\"جلسة الاختبار\",\"activeTests\":\"الاختبارات النشطة\",\"testHistory\":\"تاريخ الاختبارات\",\"previousTests\":\"الاختبارات السابقة\",\"practiceMode\":\"وضع التدريب\",\"timedTests\":\"الاختبارات المحددة بوقت\",\"medApp\":\"تطبيق الطب\",\"questionGenerator\":\"مولد الأسئلة\",\"shadowMode\":\"وضع الظل\",\"shadowModeLegacy\":\"وضع الظل القديم\",\"admin\":\"الإدارة\",\"users\":\"إدارة المستخدمين\",\"roles\":\"إدارة الأدوار\",\"profile\":\"الملف الشخصي\",\"settings\":\"الإعدادات\",\"messages\":\"الرسائل\",\"chat\":\"غرف الدردشة\",\"support\":\"الدعم\",\"notifications\":\"الإشعارات\",\"locations\":\"المواقع\",\"pickupLocations\":\"مواقع الاستلام\",\"dropoffLocations\":\"مواقع التسليم\",\"favoriteLocations\":\"المواقع المفضلة\",\"routes\":\"الطرق\",\"fuelTracking\":\"تتبع الوقود\",\"systemSettings\":\"إعدادات النظام\",\"paymentHistory\":\"تاريخ المدفوعات\",\"paymentMethods\":\"طرق الدفع\",\"invoices\":\"الفواتير\",\"locationAnalytics\":\"تحليلات المواقع\",\"auditLogs\":\"سجلات التدقيق\",\"paymentAnalytics\":\"تحليلات المدفوعات\"},\"nav\":{\"section\":{\"overview\":\"OVERVIEW\",\"content\":\"CONTENT\",\"learning\":\"LEARNING\",\"tools\":\"TOOLS\",\"platform\":\"PLATFORM\"},\"workspace\":{\"admin\":\"Admin workspace\",\"student\":\"Student workspace\",\"faculty\":\"Faculty workspace\",\"default\":\"Workspace\"},\"badgeAi\":\"AI\"},\"questionGenerator\":{\"bankTitle\":\"Question bank\",\"bankSubtitle\":\"Manage, review, and create MCQ questions\",\"statTotal\":\"Total questions\",\"statTotalHint\":\"Active in bank\",\"statSystems\":\"Systems\",\"statSystemsHint\":\"Distinct systems\",\"statAvgOptions\":\"Avg. options\",\"statAvgOptionsHint\":\"Per question\",\"statProducts\":\"Products\",\"statProductsHint\":\"Distinct products\",\"filterAll\":\"All\",\"filterPresentation\":\"Presentation\",\"searchPlaceholder\":\"Search by stem, category, system, topic…\",\"showingQuestions\":\"Showing {count} questions\",\"noSystemsYet\":\"—\",\"noProductsYet\":\"—\"}}"));}),
"[project]/frontent-next/src/locale/es.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v(JSON.parse("{\"common\":{\"login\":\"Iniciar sesión\",\"logout\":\"Cerrar sesión\",\"dashboard\":\"Panel de control\",\"settings\":\"Configuración\",\"theme\":\"Tema\",\"language\":\"Idioma\",\"selectLanguage\":\"Seleccionar idioma\",\"email\":\"Correo electrónico\",\"password\":\"Contraseña\",\"signIn\":\"Iniciar sesión\",\"signingIn\":\"Iniciando sesión...\",\"welcome\":\"Bienvenido\",\"welcomeBack\":\"Bienvenido de nuevo\",\"signInToAccount\":\"Inicia sesión en tu cuenta\",\"enterEmail\":\"Ingresa tu correo electrónico\",\"enterPassword\":\"Ingresa tu contraseña\",\"emailRequired\":\"El correo electrónico es requerido\",\"passwordRequired\":\"La contraseña es requerida\",\"invalidEmail\":\"Por favor ingresa un correo electrónico válido\",\"passwordTooShort\":\"La contraseña debe tener al menos 6 caracteres\",\"fillFieldsCorrectly\":\"Por favor completa todos los campos correctamente.\",\"loginFailed\":\"Error al iniciar sesión. Por favor intenta de nuevo.\",\"redirecting\":\"Redirigiendo...\",\"quickAccessDemo\":\"Demo de acceso rápido\",\"passenger\":\"Pasajero\",\"driver\":\"Conductor\",\"admin\":\"Administrador\",\"supportManager\":\"Gerente de soporte\",\"currentTheme\":\"Tema actual\",\"colorScheme\":\"Esquema de colores\",\"user\":\"Usuario\",\"roles\":\"Roles\",\"dashboardContent\":\"Contenido del panel\",\"dashboardContentDescription\":\"Aquí es donde iría el contenido de tu panel de control.\",\"close\":\"Cerrar\",\"save\":\"Guardar\",\"cancel\":\"Cancelar\",\"reset\":\"Restablecer\",\"apply\":\"Aplicar\",\"themeMode\":\"Modo de tema\",\"light\":\"Claro\",\"dark\":\"Oscuro\",\"colors\":\"Colores\",\"typography\":\"Tipografía\",\"fontSize\":\"Tamaño de fuente\",\"borderRadius\":\"Radio del borde\",\"small\":\"Pequeño\",\"medium\":\"Mediano\",\"large\":\"Grande\",\"none\":\"Ninguno\",\"delete\":\"Eliminar\",\"switchToLightMode\":\"Cambiar a modo claro\",\"switchToDarkMode\":\"Cambiar a modo oscuro\",\"openSettings\":\"Abrir configuración\"},\"app\":{\"title\":\"RideShare Pro\",\"tagline\":\"Revolucionando la movilidad urbana\",\"description\":\"Experimenta el futuro del transporte con nuestra plataforma de viajes compartidos de vanguardia. Conecta conductores y pasajeros sin problemas mientras proporciona seguimiento en tiempo real, pagos seguros y optimización inteligente de rutas.\",\"features\":{\"gpsTracking\":\"Seguimiento GPS en tiempo real y optimización de rutas\",\"securePayments\":\"Procesamiento de pagos seguro y pagos a conductores\",\"analytics\":\"Análisis avanzados y gestión de flota\"}},\"errors\":{\"generic\":\"Algo salió mal. Por favor intenta de nuevo.\",\"network\":\"Error de red. Por favor verifica tu conexión.\",\"unauthorized\":\"No estás autorizado para realizar esta acción.\",\"notFound\":\"El recurso solicitado no fue encontrado.\",\"serverError\":\"Error del servidor. Por favor intenta de nuevo más tarde.\"},\"validation\":{\"required\":\"Este campo es requerido\",\"email\":\"Por favor ingresa un correo electrónico válido\",\"minLength\":\"Debe tener al menos {min} caracteres\",\"maxLength\":\"No debe tener más de {max} caracteres\",\"password\":\"La contraseña debe tener al menos 6 caracteres\"},\"menu\":{\"dashboard\":\"Panel de control\",\"fleet\":\"Gestión de Flota\",\"vehicles\":\"Vehículos\",\"drivers\":\"Conductores\",\"maintenance\":\"Mantenimiento\",\"analytics\":\"Análisis y Reportes\",\"revenue\":\"Ingresos\",\"performance\":\"Rendimiento\",\"reports\":\"Reportes\",\"payments\":\"Pagos\",\"transactions\":\"Transacciones\",\"payouts\":\"Pagos\",\"billing\":\"Facturación\",\"study\":\"Estudio\",\"questionBank\":\"Banco de preguntas\",\"flashcards\":\"Tarjetas de memoria\",\"notes\":\"Mis notas\",\"studyPlanner\":\"Planificador de estudio\",\"goals\":\"Metas\",\"achievements\":\"Logros\",\"aiTutor\":\"Tutor IA\",\"mockExams\":\"Exámenes simulados\",\"community\":\"Comunidad\",\"discussions\":\"Discusiones\",\"studyGroups\":\"Grupos de estudio\",\"helpAndSupport\":\"Ayuda y soporte\",\"feedback\":\"Comentarios\",\"myReports\":\"Mis reportes\",\"testCreation\":\"Creación de pruebas\",\"createNewTest\":\"Crear nueva prueba\",\"testSession\":\"Sesión de prueba\",\"activeTests\":\"Pruebas activas\",\"testHistory\":\"Historial de pruebas\",\"previousTests\":\"Pruebas Anteriores\",\"practiceMode\":\"Modo de práctica\",\"timedTests\":\"Pruebas cronometradas\",\"medApp\":\"App médica\",\"questionGenerator\":\"Generador de Preguntas\",\"shadowMode\":\"Modo sombra\",\"shadowModeLegacy\":\"Modo sombra heredado\",\"admin\":\"Administración\",\"users\":\"Gestión de Usuarios\",\"roles\":\"Gestión de Roles\",\"profile\":\"Perfil\",\"settings\":\"Configuración\",\"messages\":\"Mensajes\",\"chat\":\"Salas de Chat\",\"support\":\"Soporte\",\"notifications\":\"Notificaciones\",\"locations\":\"Ubicaciones\",\"pickupLocations\":\"Ubicaciones de Recogida\",\"dropoffLocations\":\"Ubicaciones de Entrega\",\"favoriteLocations\":\"Ubicaciones Favoritas\",\"routes\":\"Rutas\",\"fuelTracking\":\"Seguimiento de Combustible\",\"systemSettings\":\"Configuración del Sistema\",\"paymentHistory\":\"Historial de Pagos\",\"paymentMethods\":\"Métodos de Pago\",\"invoices\":\"Facturas\",\"locationAnalytics\":\"Análisis de Ubicaciones\",\"auditLogs\":\"Registros de Auditoría\",\"paymentAnalytics\":\"Análisis de Pagos\"},\"nav\":{\"section\":{\"overview\":\"OVERVIEW\",\"content\":\"CONTENT\",\"learning\":\"LEARNING\",\"tools\":\"TOOLS\",\"platform\":\"PLATFORM\"},\"workspace\":{\"admin\":\"Admin workspace\",\"student\":\"Student workspace\",\"faculty\":\"Faculty workspace\",\"default\":\"Workspace\"},\"badgeAi\":\"AI\"},\"questionGenerator\":{\"bankTitle\":\"Question bank\",\"bankSubtitle\":\"Manage, review, and create MCQ questions\",\"statTotal\":\"Total questions\",\"statTotalHint\":\"Active in bank\",\"statSystems\":\"Systems\",\"statSystemsHint\":\"Distinct systems\",\"statAvgOptions\":\"Avg. options\",\"statAvgOptionsHint\":\"Per question\",\"statProducts\":\"Products\",\"statProductsHint\":\"Distinct products\",\"filterAll\":\"All\",\"filterPresentation\":\"Presentation\",\"searchPlaceholder\":\"Search by stem, category, system, topic…\",\"showingQuestions\":\"Showing {count} questions\",\"noSystemsYet\":\"—\",\"noProductsYet\":\"—\"}}"));}),
"[project]/frontent-next/src/locale/fr.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v(JSON.parse("{\"common\":{\"login\":\"Connexion\",\"logout\":\"Déconnexion\",\"dashboard\":\"Tableau de bord\",\"settings\":\"Paramètres\",\"theme\":\"Thème\",\"language\":\"Langue\",\"selectLanguage\":\"Sélectionner la langue\",\"email\":\"E-mail\",\"password\":\"Mot de passe\",\"signIn\":\"Se connecter\",\"signingIn\":\"Connexion en cours...\",\"welcome\":\"Bienvenue\",\"welcomeBack\":\"Bon retour\",\"signInToAccount\":\"Connectez-vous à votre compte\",\"enterEmail\":\"Entrez votre e-mail\",\"enterPassword\":\"Entrez votre mot de passe\",\"emailRequired\":\"L'e-mail est requis\",\"passwordRequired\":\"Le mot de passe est requis\",\"invalidEmail\":\"Veuillez entrer une adresse e-mail valide\",\"passwordTooShort\":\"Le mot de passe doit contenir au moins 6 caractères\",\"fillFieldsCorrectly\":\"Veuillez remplir tous les champs correctement.\",\"loginFailed\":\"Échec de la connexion. Veuillez réessayer.\",\"redirecting\":\"Redirection...\",\"quickAccessDemo\":\"Démo d'accès rapide\",\"passenger\":\"Passager\",\"driver\":\"Conducteur\",\"admin\":\"Administrateur\",\"supportManager\":\"Gestionnaire de support\",\"currentTheme\":\"Thème actuel\",\"colorScheme\":\"Schéma de couleurs\",\"user\":\"Utilisateur\",\"roles\":\"Rôles\",\"dashboardContent\":\"Contenu du tableau de bord\",\"dashboardContentDescription\":\"C'est ici que le contenu de votre tableau de bord apparaîtrait.\",\"close\":\"Fermer\",\"save\":\"Enregistrer\",\"cancel\":\"Annuler\",\"reset\":\"Réinitialiser\",\"apply\":\"Appliquer\",\"themeMode\":\"Mode thème\",\"light\":\"Clair\",\"dark\":\"Sombre\",\"colors\":\"Couleurs\",\"typography\":\"Typographie\",\"fontSize\":\"Taille de police\",\"borderRadius\":\"Rayon de bordure\",\"small\":\"Petit\",\"medium\":\"Moyen\",\"large\":\"Grand\",\"none\":\"Aucun\",\"delete\":\"Supprimer\",\"switchToLightMode\":\"Passer en mode clair\",\"switchToDarkMode\":\"Passer en mode sombre\",\"openSettings\":\"Ouvrir les paramètres\"},\"app\":{\"title\":\"RideShare Pro\",\"tagline\":\"Révolutionner la mobilité urbaine\",\"description\":\"Découvrez l'avenir du transport avec notre plateforme de covoiturage de pointe. Connectez conducteurs et passagers en toute simplicité tout en offrant un suivi en temps réel, des paiements sécurisés et une optimisation intelligente des itinéraires.\",\"features\":{\"gpsTracking\":\"Suivi GPS en temps réel et optimisation des itinéraires\",\"securePayments\":\"Traitement des paiements sécurisé et versements aux conducteurs\",\"analytics\":\"Analyses avancées et gestion de flotte\"}},\"errors\":{\"generic\":\"Quelque chose s'est mal passé. Veuillez réessayer.\",\"network\":\"Erreur réseau. Veuillez vérifier votre connexion.\",\"unauthorized\":\"Vous n'êtes pas autorisé à effectuer cette action.\",\"notFound\":\"La ressource demandée n'a pas été trouvée.\",\"serverError\":\"Erreur serveur. Veuillez réessayer plus tard.\"},\"validation\":{\"required\":\"Ce champ est requis\",\"email\":\"Veuillez entrer une adresse e-mail valide\",\"minLength\":\"Doit contenir au moins {min} caractères\",\"maxLength\":\"Ne doit pas dépasser {max} caractères\",\"password\":\"Le mot de passe doit contenir au moins 6 caractères\"},\"menu\":{\"dashboard\":\"Tableau de bord\",\"fleet\":\"Gestion de Flotte\",\"vehicles\":\"Véhicules\",\"drivers\":\"Conducteurs\",\"maintenance\":\"Maintenance\",\"analytics\":\"Analyses et Rapports\",\"revenue\":\"Revenus\",\"performance\":\"Performance\",\"reports\":\"Rapports\",\"payments\":\"Paiements\",\"transactions\":\"Transactions\",\"payouts\":\"Versements\",\"billing\":\"Facturation\",\"study\":\"Étude\",\"questionBank\":\"Banque de questions\",\"studyPlanner\":\"Planificateur d'étude\",\"goals\":\"Objectifs\",\"achievements\":\"Succès\",\"aiTutor\":\"Tuteur IA\",\"mockExams\":\"Examens blancs\",\"community\":\"Communauté\",\"discussions\":\"Discussions\",\"studyGroups\":\"Groupes d'étude\",\"helpAndSupport\":\"Aide et support\",\"feedback\":\"Retours\",\"myReports\":\"Mes signalements\",\"flashcards\":\"Cartes mémoire\",\"notes\":\"Mes notes\",\"testCreation\":\"Création de tests\",\"createNewTest\":\"Créer un nouveau test\",\"testSession\":\"Session de test\",\"activeTests\":\"Tests actifs\",\"testHistory\":\"Historique des tests\",\"previousTests\":\"Tests Précédents\",\"practiceMode\":\"Mode pratique\",\"timedTests\":\"Tests chronométrés\",\"medApp\":\"App médicale\",\"questionGenerator\":\"Générateur de Questions\",\"shadowMode\":\"Mode ombre\",\"shadowModeLegacy\":\"Mode ombre hérité\",\"admin\":\"Administration\",\"users\":\"Gestion des Utilisateurs\",\"roles\":\"Gestion des Rôles\",\"profile\":\"Profil\",\"settings\":\"Paramètres\",\"messages\":\"Messages\",\"chat\":\"Salles de Chat\",\"support\":\"Support\",\"notifications\":\"Notifications\",\"locations\":\"Emplacements\",\"pickupLocations\":\"Points de Ramassage\",\"dropoffLocations\":\"Points de Dépose\",\"favoriteLocations\":\"Emplacements Favoris\",\"routes\":\"Itinéraires\",\"fuelTracking\":\"Suivi du Carburant\",\"systemSettings\":\"Paramètres Système\",\"paymentHistory\":\"Historique des Paiements\",\"paymentMethods\":\"Méthodes de Paiement\",\"invoices\":\"Factures\",\"locationAnalytics\":\"Analyses des Emplacements\",\"auditLogs\":\"Journaux d'Audit\",\"paymentAnalytics\":\"Analyses des Paiements\"},\"nav\":{\"section\":{\"overview\":\"OVERVIEW\",\"content\":\"CONTENT\",\"learning\":\"LEARNING\",\"tools\":\"TOOLS\",\"platform\":\"PLATFORM\"},\"workspace\":{\"admin\":\"Admin workspace\",\"student\":\"Student workspace\",\"faculty\":\"Faculty workspace\",\"default\":\"Workspace\"},\"badgeAi\":\"AI\"},\"questionGenerator\":{\"bankTitle\":\"Question bank\",\"bankSubtitle\":\"Manage, review, and create MCQ questions\",\"statTotal\":\"Total questions\",\"statTotalHint\":\"Active in bank\",\"statSystems\":\"Systems\",\"statSystemsHint\":\"Distinct systems\",\"statAvgOptions\":\"Avg. options\",\"statAvgOptionsHint\":\"Per question\",\"statProducts\":\"Products\",\"statProductsHint\":\"Distinct products\",\"filterAll\":\"All\",\"filterPresentation\":\"Presentation\",\"searchPlaceholder\":\"Search by stem, category, system, topic…\",\"showingQuestions\":\"Showing {count} questions\",\"noSystemsYet\":\"—\",\"noProductsYet\":\"—\"}}"));}),
"[project]/frontent-next/src/locale/de.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v(JSON.parse("{\"common\":{\"login\":\"Anmelden\",\"logout\":\"Abmelden\",\"dashboard\":\"Dashboard\",\"settings\":\"Einstellungen\",\"theme\":\"Design\",\"language\":\"Sprache\",\"selectLanguage\":\"Sprache auswählen\",\"email\":\"E-Mail\",\"password\":\"Passwort\",\"signIn\":\"Anmelden\",\"signingIn\":\"Anmeldung läuft...\",\"welcome\":\"Willkommen\",\"welcomeBack\":\"Willkommen zurück\",\"signInToAccount\":\"Melden Sie sich in Ihrem Konto an\",\"enterEmail\":\"Geben Sie Ihre E-Mail ein\",\"enterPassword\":\"Geben Sie Ihr Passwort ein\",\"emailRequired\":\"E-Mail ist erforderlich\",\"passwordRequired\":\"Passwort ist erforderlich\",\"invalidEmail\":\"Bitte geben Sie eine gültige E-Mail-Adresse ein\",\"passwordTooShort\":\"Passwort muss mindestens 6 Zeichen lang sein\",\"fillFieldsCorrectly\":\"Bitte füllen Sie alle Felder korrekt aus.\",\"loginFailed\":\"Anmeldung fehlgeschlagen. Bitte versuchen Sie es erneut.\",\"redirecting\":\"Weiterleitung...\",\"quickAccessDemo\":\"Schnellzugriff-Demo\",\"passenger\":\"Fahrgast\",\"driver\":\"Fahrer\",\"admin\":\"Administrator\",\"supportManager\":\"Support-Manager\",\"currentTheme\":\"Aktuelles Design\",\"colorScheme\":\"Farbschema\",\"user\":\"Benutzer\",\"roles\":\"Rollen\",\"dashboardContent\":\"Dashboard-Inhalt\",\"dashboardContentDescription\":\"Hier würde der Inhalt Ihres Dashboards erscheinen.\",\"close\":\"Schließen\",\"save\":\"Speichern\",\"cancel\":\"Abbrechen\",\"reset\":\"Zurücksetzen\",\"apply\":\"Anwenden\",\"themeMode\":\"Design-Modus\",\"light\":\"Hell\",\"dark\":\"Dunkel\",\"colors\":\"Farben\",\"typography\":\"Typografie\",\"fontSize\":\"Schriftgröße\",\"borderRadius\":\"Rahmenradius\",\"small\":\"Klein\",\"medium\":\"Mittel\",\"large\":\"Groß\",\"none\":\"Keine\",\"delete\":\"Löschen\",\"switchToLightMode\":\"Zu hellem Modus wechseln\",\"switchToDarkMode\":\"Zu dunklem Modus wechseln\",\"openSettings\":\"Einstellungen öffnen\"},\"app\":{\"title\":\"RideShare Pro\",\"tagline\":\"Revolutionierung der urbanen Mobilität\",\"description\":\"Erleben Sie die Zukunft des Transports mit unserer modernsten Mitfahrplattform. Verbinden Sie Fahrer und Fahrgäste nahtlos und bieten Sie Echtzeit-Tracking, sichere Zahlungen und intelligente Routenoptimierung.\",\"features\":{\"gpsTracking\":\"Echtzeit-GPS-Tracking und Routenoptimierung\",\"securePayments\":\"Sichere Zahlungsabwicklung und Fahrerauszahlungen\",\"analytics\":\"Erweiterte Analysen und Flottenmanagement\"}},\"errors\":{\"generic\":\"Etwas ist schief gelaufen. Bitte versuchen Sie es erneut.\",\"network\":\"Netzwerkfehler. Bitte überprüfen Sie Ihre Verbindung.\",\"unauthorized\":\"Sie sind nicht berechtigt, diese Aktion auszuführen.\",\"notFound\":\"Die angeforderte Ressource wurde nicht gefunden.\",\"serverError\":\"Serverfehler. Bitte versuchen Sie es später erneut.\"},\"validation\":{\"required\":\"Dieses Feld ist erforderlich\",\"email\":\"Bitte geben Sie eine gültige E-Mail-Adresse ein\",\"minLength\":\"Muss mindestens {min} Zeichen haben\",\"maxLength\":\"Darf nicht mehr als {max} Zeichen haben\",\"password\":\"Passwort muss mindestens 6 Zeichen lang sein\"},\"menu\":{\"dashboard\":\"Dashboard\",\"fleet\":\"Flottenverwaltung\",\"vehicles\":\"Fahrzeuge\",\"drivers\":\"Fahrer\",\"maintenance\":\"Wartung\",\"analytics\":\"Analysen und Berichte\",\"revenue\":\"Umsatz\",\"performance\":\"Leistung\",\"reports\":\"Berichte\",\"payments\":\"Zahlungen\",\"transactions\":\"Transaktionen\",\"payouts\":\"Auszahlungen\",\"billing\":\"Abrechnung\",\"study\":\"Studium\",\"questionBank\":\"Fragenbank\",\"flashcards\":\"Karteikarten\",\"notes\":\"Meine Notizen\",\"studyPlanner\":\"Lernplaner\",\"goals\":\"Ziele\",\"achievements\":\"Erfolge\",\"aiTutor\":\"KI-Tutor\",\"mockExams\":\"Probeprüfungen\",\"community\":\"Community\",\"discussions\":\"Diskussionen\",\"studyGroups\":\"Lerngruppen\",\"helpAndSupport\":\"Hilfe & Support\",\"feedback\":\"Feedback\",\"myReports\":\"Meine Meldungen\",\"testCreation\":\"Test-Erstellung\",\"createNewTest\":\"Neuen Test erstellen\",\"testSession\":\"Test-Sitzung\",\"activeTests\":\"Aktive Tests\",\"testHistory\":\"Test-Verlauf\",\"previousTests\":\"Vorherige Tests\",\"practiceMode\":\"Übungsmodus\",\"timedTests\":\"Zeitgesteuerte Tests\",\"medApp\":\"Medizin-App\",\"questionGenerator\":\"Fragen-Generator\",\"shadowMode\":\"Schatten-Modus\",\"shadowModeLegacy\":\"Legacy-Schatten-Modus\",\"admin\":\"Administration\",\"users\":\"Benutzerverwaltung\",\"roles\":\"Rollenverwaltung\",\"profile\":\"Profil\",\"settings\":\"Einstellungen\",\"messages\":\"Nachrichten\",\"chat\":\"Chat-Räume\",\"support\":\"Support\",\"notifications\":\"Benachrichtigungen\",\"locations\":\"Standorte\",\"pickupLocations\":\"Abholorte\",\"dropoffLocations\":\"Abgabeorte\",\"favoriteLocations\":\"Lieblingsorte\",\"routes\":\"Routen\",\"fuelTracking\":\"Kraftstoffverfolgung\",\"systemSettings\":\"Systemeinstellungen\",\"paymentHistory\":\"Zahlungshistorie\",\"paymentMethods\":\"Zahlungsmethoden\",\"invoices\":\"Rechnungen\",\"locationAnalytics\":\"Standortanalysen\",\"auditLogs\":\"Audit-Protokolle\",\"paymentAnalytics\":\"Zahlungsanalysen\"},\"nav\":{\"section\":{\"overview\":\"OVERVIEW\",\"content\":\"CONTENT\",\"learning\":\"LEARNING\",\"tools\":\"TOOLS\",\"platform\":\"PLATFORM\"},\"workspace\":{\"admin\":\"Admin workspace\",\"student\":\"Student workspace\",\"faculty\":\"Faculty workspace\",\"default\":\"Workspace\"},\"badgeAi\":\"AI\"},\"questionGenerator\":{\"bankTitle\":\"Question bank\",\"bankSubtitle\":\"Manage, review, and create MCQ questions\",\"statTotal\":\"Total questions\",\"statTotalHint\":\"Active in bank\",\"statSystems\":\"Systems\",\"statSystemsHint\":\"Distinct systems\",\"statAvgOptions\":\"Avg. options\",\"statAvgOptionsHint\":\"Per question\",\"statProducts\":\"Products\",\"statProductsHint\":\"Distinct products\",\"filterAll\":\"All\",\"filterPresentation\":\"Presentation\",\"searchPlaceholder\":\"Search by stem, category, system, topic…\",\"showingQuestions\":\"Showing {count} questions\",\"noSystemsYet\":\"—\",\"noProductsYet\":\"—\"}}"));}),
"[project]/frontent-next/src/locale/zh.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v(JSON.parse("{\"common\":{\"login\":\"登录\",\"logout\":\"退出登录\",\"dashboard\":\"仪表板\",\"settings\":\"设置\",\"theme\":\"主题\",\"language\":\"语言\",\"selectLanguage\":\"选择语言\",\"email\":\"电子邮件\",\"password\":\"密码\",\"signIn\":\"登录\",\"signingIn\":\"正在登录...\",\"welcome\":\"欢迎\",\"welcomeBack\":\"欢迎回来\",\"signInToAccount\":\"登录您的账户\",\"enterEmail\":\"输入您的电子邮件\",\"enterPassword\":\"输入您的密码\",\"emailRequired\":\"需要电子邮件\",\"passwordRequired\":\"需要密码\",\"invalidEmail\":\"请输入有效的电子邮件地址\",\"passwordTooShort\":\"密码必须至少6个字符\",\"fillFieldsCorrectly\":\"请正确填写所有字段。\",\"loginFailed\":\"登录失败。请重试。\",\"redirecting\":\"重定向中...\",\"quickAccessDemo\":\"快速访问演示\",\"passenger\":\"乘客\",\"driver\":\"司机\",\"admin\":\"管理员\",\"supportManager\":\"支持经理\",\"currentTheme\":\"当前主题\",\"colorScheme\":\"配色方案\",\"user\":\"用户\",\"roles\":\"角色\",\"dashboardContent\":\"仪表板内容\",\"dashboardContentDescription\":\"这里是您的仪表板内容。\",\"close\":\"关闭\",\"save\":\"保存\",\"cancel\":\"取消\",\"reset\":\"重置\",\"apply\":\"应用\",\"themeMode\":\"主题模式\",\"light\":\"浅色\",\"dark\":\"深色\",\"colors\":\"颜色\",\"typography\":\"字体\",\"fontSize\":\"字体大小\",\"borderRadius\":\"边框半径\",\"small\":\"小\",\"medium\":\"中\",\"large\":\"大\",\"none\":\"无\",\"delete\":\"删除\",\"switchToLightMode\":\"切换到浅色模式\",\"switchToDarkMode\":\"切换到深色模式\",\"openSettings\":\"打开设置\"},\"app\":{\"title\":\"RideShare Pro\",\"tagline\":\"革命性城市出行\",\"description\":\"通过我们尖端的拼车平台体验交通的未来。无缝连接司机和乘客，同时提供实时跟踪、安全支付和智能路线优化。\",\"features\":{\"gpsTracking\":\"实时GPS跟踪和路线优化\",\"securePayments\":\"安全支付处理和司机付款\",\"analytics\":\"高级分析和车队管理\"}},\"errors\":{\"generic\":\"出了点问题。请重试。\",\"network\":\"网络错误。请检查您的连接。\",\"unauthorized\":\"您无权执行此操作。\",\"notFound\":\"未找到请求的资源。\",\"serverError\":\"服务器错误。请稍后重试。\"},\"validation\":{\"required\":\"此字段为必填项\",\"email\":\"请输入有效的电子邮件地址\",\"minLength\":\"必须至少{min}个字符\",\"maxLength\":\"不能超过{max}个字符\",\"password\":\"密码必须至少6个字符\"},\"menu\":{\"dashboard\":\"仪表板\",\"fleet\":\"车队管理\",\"vehicles\":\"车辆\",\"drivers\":\"司机\",\"maintenance\":\"维护\",\"analytics\":\"分析和报告\",\"revenue\":\"收入\",\"performance\":\"性能\",\"reports\":\"报告\",\"payments\":\"支付\",\"transactions\":\"交易\",\"payouts\":\"付款\",\"billing\":\"计费\",\"study\":\"学习\",\"questionBank\":\"题库\",\"studyPlanner\":\"学习计划\",\"goals\":\"目标\",\"achievements\":\"成就\",\"aiTutor\":\"AI 导师\",\"mockExams\":\"模拟考试\",\"community\":\"社区\",\"discussions\":\"讨论\",\"studyGroups\":\"学习小组\",\"helpAndSupport\":\"帮助与支持\",\"feedback\":\"反馈\",\"myReports\":\"我的举报\",\"flashcards\":\"闪卡\",\"notes\":\"我的笔记\",\"testCreation\":\"测试创建\",\"createNewTest\":\"创建新测试\",\"testSession\":\"测试会话\",\"activeTests\":\"活跃测试\",\"testHistory\":\"测试历史\",\"previousTests\":\"之前的测试\",\"practiceMode\":\"练习模式\",\"timedTests\":\"计时测试\",\"medApp\":\"医疗应用\",\"questionGenerator\":\"问题生成器\",\"shadowMode\":\"影子模式\",\"shadowModeLegacy\":\"旧版影子模式\",\"admin\":\"管理\",\"users\":\"用户管理\",\"roles\":\"角色管理\",\"profile\":\"个人资料\",\"settings\":\"设置\",\"messages\":\"消息\",\"chat\":\"聊天室\",\"support\":\"支持\",\"notifications\":\"通知\",\"locations\":\"位置\",\"pickupLocations\":\"接客地点\",\"dropoffLocations\":\"下车地点\",\"favoriteLocations\":\"收藏地点\",\"routes\":\"路线\",\"fuelTracking\":\"燃料跟踪\",\"systemSettings\":\"系统设置\",\"paymentHistory\":\"支付历史\",\"paymentMethods\":\"支付方式\",\"invoices\":\"发票\",\"locationAnalytics\":\"位置分析\",\"auditLogs\":\"审计日志\",\"paymentAnalytics\":\"支付分析\"},\"nav\":{\"section\":{\"overview\":\"OVERVIEW\",\"content\":\"CONTENT\",\"learning\":\"LEARNING\",\"tools\":\"TOOLS\",\"platform\":\"PLATFORM\"},\"workspace\":{\"admin\":\"Admin workspace\",\"student\":\"Student workspace\",\"faculty\":\"Faculty workspace\",\"default\":\"Workspace\"},\"badgeAi\":\"AI\"},\"questionGenerator\":{\"bankTitle\":\"Question bank\",\"bankSubtitle\":\"Manage, review, and create MCQ questions\",\"statTotal\":\"Total questions\",\"statTotalHint\":\"Active in bank\",\"statSystems\":\"Systems\",\"statSystemsHint\":\"Distinct systems\",\"statAvgOptions\":\"Avg. options\",\"statAvgOptionsHint\":\"Per question\",\"statProducts\":\"Products\",\"statProductsHint\":\"Distinct products\",\"filterAll\":\"All\",\"filterPresentation\":\"Presentation\",\"searchPlaceholder\":\"Search by stem, category, system, topic…\",\"showingQuestions\":\"Showing {count} questions\",\"noSystemsYet\":\"—\",\"noProductsYet\":\"—\"}}"));}),
"[project]/frontent-next/src/locale/ja.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v(JSON.parse("{\"common\":{\"login\":\"ログイン\",\"logout\":\"ログアウト\",\"dashboard\":\"ダッシュボード\",\"settings\":\"設定\",\"theme\":\"テーマ\",\"language\":\"言語\",\"selectLanguage\":\"言語を選択\",\"email\":\"メール\",\"password\":\"パスワード\",\"signIn\":\"サインイン\",\"signingIn\":\"サインイン中...\",\"welcome\":\"ようこそ\",\"welcomeBack\":\"おかえりなさい\",\"signInToAccount\":\"アカウントにサインイン\",\"enterEmail\":\"メールアドレスを入力\",\"enterPassword\":\"パスワードを入力\",\"emailRequired\":\"メールアドレスが必要です\",\"passwordRequired\":\"パスワードが必要です\",\"invalidEmail\":\"有効なメールアドレスを入力してください\",\"passwordTooShort\":\"パスワードは6文字以上である必要があります\",\"fillFieldsCorrectly\":\"すべてのフィールドを正しく入力してください。\",\"loginFailed\":\"ログインに失敗しました。再試行してください。\",\"redirecting\":\"リダイレクト中...\",\"quickAccessDemo\":\"クイックアクセスデモ\",\"passenger\":\"乗客\",\"driver\":\"ドライバー\",\"admin\":\"管理者\",\"supportManager\":\"サポートマネージャー\",\"currentTheme\":\"現在のテーマ\",\"colorScheme\":\"カラースキーム\",\"user\":\"ユーザー\",\"roles\":\"ロール\",\"dashboardContent\":\"ダッシュボードコンテンツ\",\"dashboardContentDescription\":\"ここにダッシュボードのコンテンツが表示されます。\",\"close\":\"閉じる\",\"save\":\"保存\",\"cancel\":\"キャンセル\",\"reset\":\"リセット\",\"apply\":\"適用\",\"themeMode\":\"テーマモード\",\"light\":\"ライト\",\"dark\":\"ダーク\",\"colors\":\"色\",\"typography\":\"タイポグラフィ\",\"fontSize\":\"フォントサイズ\",\"borderRadius\":\"ボーダー半径\",\"small\":\"小\",\"medium\":\"中\",\"large\":\"大\",\"none\":\"なし\",\"delete\":\"削除\",\"switchToLightMode\":\"ライトモードに切り替え\",\"switchToDarkMode\":\"ダークモードに切り替え\",\"openSettings\":\"設定を開く\"},\"app\":{\"title\":\"RideShare Pro\",\"tagline\":\"都市モビリティの革命\",\"description\":\"最先端のライドシェアリングプラットフォームで交通の未来を体験してください。リアルタイムトラッキング、安全な支払い、インテリジェントなルート最適化を提供しながら、ドライバーと乗客をシームレスに接続します。\",\"features\":{\"gpsTracking\":\"リアルタイムGPSトラッキングとルート最適化\",\"securePayments\":\"安全な支払い処理とドライバーへの支払い\",\"analytics\":\"高度な分析とフリート管理\"}},\"errors\":{\"generic\":\"何かが間違っています。再試行してください。\",\"network\":\"ネットワークエラー。接続を確認してください。\",\"unauthorized\":\"このアクションを実行する権限がありません。\",\"notFound\":\"要求されたリソースが見つかりません。\",\"serverError\":\"サーバーエラー。後でもう一度お試しください。\"},\"validation\":{\"required\":\"このフィールドは必須です\",\"email\":\"有効なメールアドレスを入力してください\",\"minLength\":\"{min}文字以上である必要があります\",\"maxLength\":\"{max}文字以下である必要があります\",\"password\":\"パスワードは6文字以上である必要があります\"},\"menu\":{\"dashboard\":\"ダッシュボード\",\"fleet\":\"フリート管理\",\"vehicles\":\"車両\",\"drivers\":\"ドライバー\",\"maintenance\":\"メンテナンス\",\"analytics\":\"分析とレポート\",\"revenue\":\"収益\",\"performance\":\"パフォーマンス\",\"reports\":\"レポート\",\"payments\":\"支払い\",\"transactions\":\"取引\",\"payouts\":\"支払い\",\"billing\":\"請求\",\"study\":\"学習\",\"questionBank\":\"問題バンク\",\"studyPlanner\":\"学習プランナー\",\"goals\":\"目標\",\"achievements\":\"実績\",\"aiTutor\":\"AI チューター\",\"mockExams\":\"模擬試験\",\"community\":\"コミュニティ\",\"discussions\":\"ディスカッション\",\"studyGroups\":\"学習グループ\",\"helpAndSupport\":\"ヘルプとサポート\",\"feedback\":\"フィードバック\",\"myReports\":\"報告履歴\",\"flashcards\":\"フラッシュカード\",\"notes\":\"私のノート\",\"testCreation\":\"テスト作成\",\"createNewTest\":\"新しいテストを作成\",\"testSession\":\"テストセッション\",\"activeTests\":\"アクティブなテスト\",\"testHistory\":\"テスト履歴\",\"previousTests\":\"以前のテスト\",\"practiceMode\":\"練習モード\",\"timedTests\":\"時間制限テスト\",\"medApp\":\"医療アプリ\",\"questionGenerator\":\"問題ジェネレーター\",\"shadowMode\":\"シャドウモード\",\"shadowModeLegacy\":\"レガシーシャドウモード\",\"admin\":\"管理\",\"users\":\"ユーザー管理\",\"roles\":\"ロール管理\",\"profile\":\"プロフィール\",\"settings\":\"設定\",\"messages\":\"メッセージ\",\"chat\":\"チャットルーム\",\"support\":\"サポート\",\"notifications\":\"通知\",\"locations\":\"場所\",\"pickupLocations\":\"乗車場所\",\"dropoffLocations\":\"降車場所\",\"favoriteLocations\":\"お気に入りの場所\",\"routes\":\"ルート\",\"fuelTracking\":\"燃料追跡\",\"systemSettings\":\"システム設定\",\"paymentHistory\":\"支払い履歴\",\"paymentMethods\":\"支払い方法\",\"invoices\":\"請求書\",\"locationAnalytics\":\"場所分析\",\"auditLogs\":\"監査ログ\",\"paymentAnalytics\":\"支払い分析\"},\"nav\":{\"section\":{\"overview\":\"OVERVIEW\",\"content\":\"CONTENT\",\"learning\":\"LEARNING\",\"tools\":\"TOOLS\",\"platform\":\"PLATFORM\"},\"workspace\":{\"admin\":\"Admin workspace\",\"student\":\"Student workspace\",\"faculty\":\"Faculty workspace\",\"default\":\"Workspace\"},\"badgeAi\":\"AI\"},\"questionGenerator\":{\"bankTitle\":\"Question bank\",\"bankSubtitle\":\"Manage, review, and create MCQ questions\",\"statTotal\":\"Total questions\",\"statTotalHint\":\"Active in bank\",\"statSystems\":\"Systems\",\"statSystemsHint\":\"Distinct systems\",\"statAvgOptions\":\"Avg. options\",\"statAvgOptionsHint\":\"Per question\",\"statProducts\":\"Products\",\"statProductsHint\":\"Distinct products\",\"filterAll\":\"All\",\"filterPresentation\":\"Presentation\",\"searchPlaceholder\":\"Search by stem, category, system, topic…\",\"showingQuestions\":\"Showing {count} questions\",\"noSystemsYet\":\"—\",\"noProductsYet\":\"—\"}}"));}),
"[project]/frontent-next/src/locale/ko.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v(JSON.parse("{\"common\":{\"login\":\"로그인\",\"logout\":\"로그아웃\",\"dashboard\":\"대시보드\",\"settings\":\"설정\",\"theme\":\"테마\",\"language\":\"언어\",\"selectLanguage\":\"언어 선택\",\"email\":\"이메일\",\"password\":\"비밀번호\",\"signIn\":\"로그인\",\"signingIn\":\"로그인 중...\",\"welcome\":\"환영합니다\",\"welcomeBack\":\"다시 오신 것을 환영합니다\",\"signInToAccount\":\"계정에 로그인하세요\",\"enterEmail\":\"이메일을 입력하세요\",\"enterPassword\":\"비밀번호를 입력하세요\",\"emailRequired\":\"이메일이 필요합니다\",\"passwordRequired\":\"비밀번호가 필요합니다\",\"invalidEmail\":\"유효한 이메일 주소를 입력해주세요\",\"passwordTooShort\":\"비밀번호는 최소 6자 이상이어야 합니다\",\"fillFieldsCorrectly\":\"모든 필드를 올바르게 입력해주세요.\",\"loginFailed\":\"로그인에 실패했습니다. 다시 시도해주세요.\",\"redirecting\":\"리디렉션 중...\",\"quickAccessDemo\":\"빠른 액세스 데모\",\"passenger\":\"승객\",\"driver\":\"운전자\",\"admin\":\"관리자\",\"supportManager\":\"지원 관리자\",\"currentTheme\":\"현재 테마\",\"colorScheme\":\"색상 구성표\",\"user\":\"사용자\",\"roles\":\"역할\",\"dashboardContent\":\"대시보드 콘텐츠\",\"dashboardContentDescription\":\"여기에 대시보드 콘텐츠가 표시됩니다.\",\"close\":\"닫기\",\"save\":\"저장\",\"cancel\":\"취소\",\"reset\":\"재설정\",\"apply\":\"적용\",\"themeMode\":\"테마 모드\",\"light\":\"라이트\",\"dark\":\"다크\",\"colors\":\"색상\",\"typography\":\"타이포그래피\",\"fontSize\":\"글꼴 크기\",\"borderRadius\":\"테두리 반지름\",\"small\":\"작음\",\"medium\":\"중간\",\"large\":\"큼\",\"none\":\"없음\",\"delete\":\"삭제\",\"switchToLightMode\":\"라이트 모드로 전환\",\"switchToDarkMode\":\"다크 모드로 전환\",\"openSettings\":\"설정 열기\"},\"app\":{\"title\":\"RideShare Pro\",\"tagline\":\"도시 이동성의 혁신\",\"description\":\"최첨단 라이드셰어링 플랫폼으로 교통의 미래를 경험하세요. 실시간 추적, 안전한 결제, 지능형 경로 최적화를 제공하면서 운전자와 승객을 원활하게 연결합니다.\",\"features\":{\"gpsTracking\":\"실시간 GPS 추적 및 경로 최적화\",\"securePayments\":\"안전한 결제 처리 및 운전자 지급\",\"analytics\":\"고급 분석 및 차량 관리\"}},\"errors\":{\"generic\":\"문제가 발생했습니다. 다시 시도해주세요.\",\"network\":\"네트워크 오류. 연결을 확인해주세요.\",\"unauthorized\":\"이 작업을 수행할 권한이 없습니다.\",\"notFound\":\"요청한 리소스를 찾을 수 없습니다.\",\"serverError\":\"서버 오류. 나중에 다시 시도해주세요.\"},\"validation\":{\"required\":\"이 필드는 필수입니다\",\"email\":\"유효한 이메일 주소를 입력해주세요\",\"minLength\":\"최소 {min}자 이상이어야 합니다\",\"maxLength\":\"{max}자를 초과할 수 없습니다\",\"password\":\"비밀번호는 최소 6자 이상이어야 합니다\"},\"menu\":{\"dashboard\":\"대시보드\",\"fleet\":\"차량 관리\",\"vehicles\":\"차량\",\"drivers\":\"운전자\",\"maintenance\":\"유지보수\",\"analytics\":\"분석 및 보고서\",\"revenue\":\"수익\",\"performance\":\"성능\",\"reports\":\"보고서\",\"payments\":\"결제\",\"transactions\":\"거래\",\"payouts\":\"지급\",\"billing\":\"청구\",\"study\":\"학습\",\"questionBank\":\"문제 은행\",\"studyPlanner\":\"학습 플래너\",\"goals\":\"목표\",\"achievements\":\"업적\",\"aiTutor\":\"AI 튜터\",\"mockExams\":\"모의고사\",\"community\":\"커뮤니티\",\"discussions\":\"토론\",\"studyGroups\":\"스터디 그룹\",\"helpAndSupport\":\"도움말 및 지원\",\"feedback\":\"피드백\",\"myReports\":\"내 신고\",\"flashcards\":\"플래시카드\",\"notes\":\"내 노트\",\"testCreation\":\"테스트 생성\",\"createNewTest\":\"새 테스트 만들기\",\"testSession\":\"테스트 세션\",\"activeTests\":\"활성 테스트\",\"testHistory\":\"테스트 기록\",\"previousTests\":\"이전 테스트\",\"practiceMode\":\"연습 모드\",\"timedTests\":\"시간 제한 테스트\",\"medApp\":\"의료 앱\",\"questionGenerator\":\"문제 생성기\",\"shadowMode\":\"섀도우 모드\",\"shadowModeLegacy\":\"레거시 섀도우 모드\",\"admin\":\"관리\",\"users\":\"사용자 관리\",\"roles\":\"역할 관리\",\"profile\":\"프로필\",\"settings\":\"설정\",\"messages\":\"메시지\",\"chat\":\"채팅방\",\"support\":\"지원\",\"notifications\":\"알림\",\"locations\":\"위치\",\"pickupLocations\":\"픽업 위치\",\"dropoffLocations\":\"하차 위치\",\"favoriteLocations\":\"즐겨찾기 위치\",\"routes\":\"경로\",\"fuelTracking\":\"연료 추적\",\"systemSettings\":\"시스템 설정\",\"paymentHistory\":\"결제 기록\",\"paymentMethods\":\"결제 방법\",\"invoices\":\"청구서\",\"locationAnalytics\":\"위치 분석\",\"auditLogs\":\"감사 로그\",\"paymentAnalytics\":\"결제 분석\"},\"nav\":{\"section\":{\"overview\":\"OVERVIEW\",\"content\":\"CONTENT\",\"learning\":\"LEARNING\",\"tools\":\"TOOLS\",\"platform\":\"PLATFORM\"},\"workspace\":{\"admin\":\"Admin workspace\",\"student\":\"Student workspace\",\"faculty\":\"Faculty workspace\",\"default\":\"Workspace\"},\"badgeAi\":\"AI\"},\"questionGenerator\":{\"bankTitle\":\"Question bank\",\"bankSubtitle\":\"Manage, review, and create MCQ questions\",\"statTotal\":\"Total questions\",\"statTotalHint\":\"Active in bank\",\"statSystems\":\"Systems\",\"statSystemsHint\":\"Distinct systems\",\"statAvgOptions\":\"Avg. options\",\"statAvgOptionsHint\":\"Per question\",\"statProducts\":\"Products\",\"statProductsHint\":\"Distinct products\",\"filterAll\":\"All\",\"filterPresentation\":\"Presentation\",\"searchPlaceholder\":\"Search by stem, category, system, topic…\",\"showingQuestions\":\"Showing {count} questions\",\"noSystemsYet\":\"—\",\"noProductsYet\":\"—\"}}"));}),
"[project]/frontent-next/src/locale/ur.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v(JSON.parse("{\"common\":{\"login\":\"لاگ ان\",\"logout\":\"لاگ آؤٹ\",\"dashboard\":\"ڈیش بورڈ\",\"settings\":\"سیٹنگز\",\"theme\":\"تھیم\",\"language\":\"زبان\",\"selectLanguage\":\"زبان منتخب کریں\",\"email\":\"ای میل\",\"password\":\"پاس ورڈ\",\"signIn\":\"سائن ان\",\"signingIn\":\"سائن ان ہو رہا ہے...\",\"welcome\":\"خوش آمدید\",\"welcomeBack\":\"واپس آنے پر خوش آمدید\",\"signInToAccount\":\"اپنے اکاؤنٹ میں سائن ان کریں\",\"enterEmail\":\"اپنا ای میل درج کریں\",\"enterPassword\":\"اپنا پاس ورڈ درج کریں\",\"emailRequired\":\"ای میل درکار ہے\",\"passwordRequired\":\"پاس ورڈ درکار ہے\",\"invalidEmail\":\"براہ کرم درست ای میل ایڈریس درج کریں\",\"passwordTooShort\":\"پاس ورڈ کم از کم 6 حروف کا ہونا چاہیے\",\"fillFieldsCorrectly\":\"براہ کرم تمام فیلڈز درست طریقے سے بھریں۔\",\"loginFailed\":\"لاگ ان ناکام۔ براہ کرم دوبارہ کوشش کریں۔\",\"redirecting\":\"ری ڈائریکٹ ہو رہا ہے...\",\"quickAccessDemo\":\"فوری رسائی ڈیمو\",\"passenger\":\"مسافر\",\"driver\":\"ڈرائیور\",\"admin\":\"ایڈمن\",\"supportManager\":\"سپورٹ مینیجر\",\"currentTheme\":\"موجودہ تھیم\",\"colorScheme\":\"رنگ کا سکیم\",\"user\":\"صارف\",\"roles\":\"کردار\",\"dashboardContent\":\"ڈیش بورڈ کا مواد\",\"dashboardContentDescription\":\"یہاں آپ کے ڈیش بورڈ کا مواد ہوگا۔\",\"close\":\"بند کریں\",\"save\":\"محفوظ کریں\",\"cancel\":\"منسوخ کریں\",\"reset\":\"ری سیٹ کریں\",\"apply\":\"لاگو کریں\",\"themeMode\":\"تھیم موڈ\",\"light\":\"روشن\",\"dark\":\"تاریک\",\"colors\":\"رنگ\",\"typography\":\"ٹائپوگرافی\",\"fontSize\":\"فونٹ سائز\",\"borderRadius\":\"بورڈر ریڈیس\",\"small\":\"چھوٹا\",\"medium\":\"درمیانہ\",\"large\":\"بڑا\",\"none\":\"کوئی نہیں\",\"delete\":\"حذف کریں\",\"switchToLightMode\":\"روشن موڈ میں تبدیل کریں\",\"switchToDarkMode\":\"تاریک موڈ میں تبدیل کریں\",\"openSettings\":\"سیٹنگز کھولیں\"},\"app\":{\"title\":\"RideShare Pro\",\"tagline\":\"شہری نقل و حرکت میں انقلاب\",\"description\":\"ہماری جدید ترین رائڈ شیئرنگ پلیٹ فارم کے ساتھ نقل و حمل کا مستقبل تجربہ کریں۔ ڈرائیورز اور مسافروں کو بے عیب طریقے سے جوڑیں جبکہ ریئل ٹائم ٹریکنگ، محفوظ ادائیگیاں، اور ذہین راستہ بہتری فراہم کریں۔\",\"features\":{\"gpsTracking\":\"ریئل ٹائم GPS ٹریکنگ اور راستہ بہتری\",\"securePayments\":\"محفوظ ادائیگی کی پروسیسنگ اور ڈرائیور ادائیگیاں\",\"analytics\":\"اعلی درجے کی تجزیات اور بیڑے کا انتظام\"}},\"errors\":{\"generic\":\"کچھ غلط ہوا۔ براہ کرم دوبارہ کوشش کریں۔\",\"network\":\"نیٹ ورک خرابی۔ براہ کرم اپنا کنکشن چیک کریں۔\",\"unauthorized\":\"آپ کو یہ عمل انجام دینے کی اجازت نہیں۔\",\"notFound\":\"درخواست کردہ وسائل نہیں ملا۔\",\"serverError\":\"سرور خرابی۔ براہ کرم بعد میں دوبارہ کوشش کریں۔\"},\"validation\":{\"required\":\"یہ فیلڈ ضروری ہے\",\"email\":\"براہ کرم درست ای میل ایڈریس درج کریں\",\"minLength\":\"کم از کم {min} حروف ہونے چاہیے\",\"maxLength\":\"{max} حروف سے زیادہ نہیں ہونا چاہیے\",\"password\":\"پاس ورڈ کم از کم 6 حروف کا ہونا چاہیے\"},\"menu\":{\"dashboard\":\"ڈیش بورڈ\",\"fleet\":\"بیڑے کا انتظام\",\"vehicles\":\"گاڑیاں\",\"drivers\":\"ڈرائیورز\",\"maintenance\":\"دیکھ بھال\",\"analytics\":\"تجزیات اور رپورٹس\",\"revenue\":\"آمدنی\",\"performance\":\"کارکردگی\",\"reports\":\"رپورٹس\",\"payments\":\"ادائیگیاں\",\"transactions\":\"لین دین\",\"payouts\":\"ادائیگیاں\",\"billing\":\"بلنگ\",\"study\":\"مطالعہ\",\"questionBank\":\"سوالات کا بینک\",\"studyPlanner\":\"مطالعہ کا پلانر\",\"goals\":\"اہداف\",\"achievements\":\"کامیابیاں\",\"aiTutor\":\"اے آئی ٹیوٹر\",\"mockExams\":\"موک امتحانات\",\"community\":\"کمیونٹی\",\"discussions\":\"مباحثے\",\"studyGroups\":\"اسٹڈی گروپس\",\"helpAndSupport\":\"مدد اور سپورٹ\",\"feedback\":\"تاثرات\",\"myReports\":\"میری رپورٹس\",\"flashcards\":\"فلیش کارڈز\",\"notes\":\"میری نوٹس\",\"testCreation\":\"ٹیسٹ کی تخلیق\",\"createNewTest\":\"نیا ٹیسٹ بنائیں\",\"testSession\":\"ٹیسٹ سیشن\",\"activeTests\":\"فعال ٹیسٹس\",\"testHistory\":\"ٹیسٹ کی تاریخ\",\"previousTests\":\"پچھلے ٹیسٹس\",\"practiceMode\":\"پریکٹس موڈ\",\"timedTests\":\"وقت محدود ٹیسٹس\",\"medApp\":\"میڈ ایپ\",\"questionGenerator\":\"سوالات جنریٹر\",\"shadowMode\":\"شاڈو موڈ\",\"shadowModeLegacy\":\"لیگیسی شاڈو موڈ\",\"admin\":\"انتظامیہ\",\"users\":\"صارفین کا انتظام\",\"roles\":\"کردار کا انتظام\",\"profile\":\"پروفائل\",\"settings\":\"سیٹنگز\",\"messages\":\"پیغامات\",\"chat\":\"چیٹ رومز\",\"support\":\"سپورٹ\",\"notifications\":\"اطلاعات\",\"locations\":\"مقامات\",\"pickupLocations\":\"پک اپ مقامات\",\"dropoffLocations\":\"ڈراپ آف مقامات\",\"favoriteLocations\":\"پسندیدہ مقامات\",\"routes\":\"راستے\",\"fuelTracking\":\"ایندھن کی ٹریکنگ\",\"systemSettings\":\"سسٹم سیٹنگز\",\"paymentHistory\":\"ادائیگی کی تاریخ\",\"paymentMethods\":\"ادائیگی کے طریقے\",\"invoices\":\"انوائسز\",\"locationAnalytics\":\"مقام تجزیات\",\"auditLogs\":\"آڈٹ لاگز\",\"paymentAnalytics\":\"ادائیگی تجزیات\"},\"nav\":{\"section\":{\"overview\":\"OVERVIEW\",\"content\":\"CONTENT\",\"learning\":\"LEARNING\",\"tools\":\"TOOLS\",\"platform\":\"PLATFORM\"},\"workspace\":{\"admin\":\"Admin workspace\",\"student\":\"Student workspace\",\"faculty\":\"Faculty workspace\",\"default\":\"Workspace\"},\"badgeAi\":\"AI\"},\"questionGenerator\":{\"bankTitle\":\"Question bank\",\"bankSubtitle\":\"Manage, review, and create MCQ questions\",\"statTotal\":\"Total questions\",\"statTotalHint\":\"Active in bank\",\"statSystems\":\"Systems\",\"statSystemsHint\":\"Distinct systems\",\"statAvgOptions\":\"Avg. options\",\"statAvgOptionsHint\":\"Per question\",\"statProducts\":\"Products\",\"statProductsHint\":\"Distinct products\",\"filterAll\":\"All\",\"filterPresentation\":\"Presentation\",\"searchPlaceholder\":\"Search by stem, category, system, topic…\",\"showingQuestions\":\"Showing {count} questions\",\"noSystemsYet\":\"—\",\"noProductsYet\":\"—\"}}"));}),
"[project]/frontent-next/src/locale/hi.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v(JSON.parse("{\"common\":{\"login\":\"लॉग इन\",\"logout\":\"लॉग आउट\",\"dashboard\":\"डैशबोर्ड\",\"settings\":\"सेटिंग्स\",\"theme\":\"थीम\",\"language\":\"भाषा\",\"selectLanguage\":\"भाषा चुनें\",\"email\":\"ईमेल\",\"password\":\"पासवर्ड\",\"signIn\":\"साइन इन\",\"signingIn\":\"साइन इन हो रहा है...\",\"welcome\":\"स्वागत है\",\"welcomeBack\":\"वापस आने पर स्वागत है\",\"signInToAccount\":\"अपने खाते में साइन इन करें\",\"enterEmail\":\"अपना ईमेल दर्ज करें\",\"enterPassword\":\"अपना पासवर्ड दर्ज करें\",\"emailRequired\":\"ईमेल आवश्यक है\",\"passwordRequired\":\"पासवर्ड आवश्यक है\",\"invalidEmail\":\"कृपया एक वैध ईमेल पता दर्ज करें\",\"passwordTooShort\":\"पासवर्ड कम से कम 6 अक्षर का होना चाहिए\",\"fillFieldsCorrectly\":\"कृपया सभी फ़ील्ड सही तरीके से भरें।\",\"loginFailed\":\"लॉग इन असफल। कृपया पुनः प्रयास करें।\",\"redirecting\":\"रीडायरेक्ट हो रहा है...\",\"quickAccessDemo\":\"त्वरित पहुंच डेमो\",\"passenger\":\"यात्री\",\"driver\":\"चालक\",\"admin\":\"एडमिन\",\"supportManager\":\"सहायता प्रबंधक\",\"currentTheme\":\"वर्तमान थीम\",\"colorScheme\":\"रंग योजना\",\"user\":\"उपयोगकर्ता\",\"roles\":\"भूमिकाएं\",\"dashboardContent\":\"डैशबोर्ड सामग्री\",\"dashboardContentDescription\":\"यहां आपकी डैशबोर्ड सामग्री होगी।\",\"close\":\"बंद करें\",\"save\":\"सहेजें\",\"cancel\":\"रद्द करें\",\"reset\":\"रीसेट करें\",\"apply\":\"लागू करें\",\"themeMode\":\"थीम मोड\",\"light\":\"हल्का\",\"dark\":\"गहरा\",\"colors\":\"रंग\",\"typography\":\"टाइपोग्राफी\",\"fontSize\":\"फ़ॉन्ट आकार\",\"borderRadius\":\"बॉर्डर रेडियस\",\"small\":\"छोटा\",\"medium\":\"मध्यम\",\"large\":\"बड़ा\",\"none\":\"कोई नहीं\",\"delete\":\"हटाएं\",\"switchToLightMode\":\"हल्के मोड में बदलें\",\"switchToDarkMode\":\"गहरे मोड में बदलें\",\"openSettings\":\"सेटिंग्स खोलें\"},\"app\":{\"title\":\"RideShare Pro\",\"tagline\":\"शहरी गतिशीलता में क्रांति\",\"description\":\"हमारे अत्याधुनिक राइड शेयरिंग प्लेटफॉर्म के साथ परिवहन का भविष्य अनुभव करें। ड्राइवरों और यात्रियों को निर्बाध रूप से जोड़ें जबकि रियल-टाइम ट्रैकिंग, सुरक्षित भुगतान, और बुद्धिमान मार्ग अनुकूलन प्रदान करें।\",\"features\":{\"gpsTracking\":\"रियल-टाइम GPS ट्रैकिंग और मार्ग अनुकूलन\",\"securePayments\":\"सुरक्षित भुगतान प्रसंस्करण और ड्राइवर भुगतान\",\"analytics\":\"उन्नत विश्लेषण और बेड़े प्रबंधन\"}},\"errors\":{\"generic\":\"कुछ गलत हुआ। कृपया पुनः प्रयास करें।\",\"network\":\"नेटवर्क त्रुटि। कृपया अपना कनेक्शन जांचें।\",\"unauthorized\":\"आपको इस क्रिया को करने की अनुमति नहीं है।\",\"notFound\":\"अनुरोधित संसाधन नहीं मिला।\",\"serverError\":\"सर्वर त्रुटि। कृपया बाद में पुनः प्रयास करें।\"},\"validation\":{\"required\":\"यह फ़ील्ड आवश्यक है\",\"email\":\"कृपया एक वैध ईमेल पता दर्ज करें\",\"minLength\":\"कम से कम {min} अक्षर होने चाहिए\",\"maxLength\":\"{max} अक्षर से अधिक नहीं होना चाहिए\",\"password\":\"पासवर्ड कम से कम 6 अक्षर का होना चाहिए\"},\"menu\":{\"dashboard\":\"डैशबोर्ड\",\"fleet\":\"बेड़ा प्रबंधन\",\"vehicles\":\"वाहन\",\"drivers\":\"चालक\",\"maintenance\":\"रखरखाव\",\"analytics\":\"विश्लेषण और रिपोर्ट्स\",\"revenue\":\"राजस्व\",\"performance\":\"प्रदर्शन\",\"reports\":\"रिपोर्ट्स\",\"payments\":\"भुगतान\",\"transactions\":\"लेनदेन\",\"payouts\":\"भुगतान\",\"billing\":\"बिलिंग\",\"study\":\"अध्ययन\",\"questionBank\":\"प्रश्न बैंक\",\"studyPlanner\":\"अध्ययन योजनाकार\",\"goals\":\"लक्ष्य\",\"achievements\":\"उपलब्धियां\",\"aiTutor\":\"एआई ट्यूटर\",\"mockExams\":\"मॉक परीक्षा\",\"community\":\"समुदाय\",\"discussions\":\"चर्चाएं\",\"studyGroups\":\"अध्ययन समूह\",\"helpAndSupport\":\"सहायता और समर्थन\",\"feedback\":\"प्रतिक्रिया\",\"myReports\":\"मेरी रिपोर्ट\",\"flashcards\":\"फ्लैशकार्ड\",\"notes\":\"मेरे नोट्स\",\"testCreation\":\"टेस्ट निर्माण\",\"createNewTest\":\"नया टेस्ट बनाएं\",\"testSession\":\"टेस्ट सत्र\",\"activeTests\":\"सक्रिय टेस्ट्स\",\"testHistory\":\"टेस्ट इतिहास\",\"previousTests\":\"पिछले टेस्ट\",\"practiceMode\":\"अभ्यास मोड\",\"timedTests\":\"समय सीमित टेस्ट्स\",\"medApp\":\"मेड ऐप\",\"questionGenerator\":\"प्रश्न जनरेटर\",\"shadowMode\":\"शैडो मोड\",\"shadowModeLegacy\":\"लेगेसी शैडो मोड\",\"admin\":\"प्रशासन\",\"users\":\"उपयोगकर्ता प्रबंधन\",\"roles\":\"भूमिका प्रबंधन\",\"profile\":\"प्रोफ़ाइल\",\"settings\":\"सेटिंग्स\",\"messages\":\"संदेश\",\"chat\":\"चैट रूम्स\",\"support\":\"सहायता\",\"notifications\":\"सूचनाएं\",\"locations\":\"स्थान\",\"pickupLocations\":\"पिकअप स्थान\",\"dropoffLocations\":\"ड्रॉपऑफ स्थान\",\"favoriteLocations\":\"पसंदीदा स्थान\",\"routes\":\"मार्ग\",\"fuelTracking\":\"ईंधन ट्रैकिंग\",\"systemSettings\":\"सिस्टम सेटिंग्स\",\"paymentHistory\":\"भुगतान इतिहास\",\"paymentMethods\":\"भुगतान विधियां\",\"invoices\":\"चालान\",\"locationAnalytics\":\"स्थान विश्लेषण\",\"auditLogs\":\"ऑडिट लॉग्स\",\"paymentAnalytics\":\"भुगतान विश्लेषण\"},\"nav\":{\"section\":{\"overview\":\"OVERVIEW\",\"content\":\"CONTENT\",\"learning\":\"LEARNING\",\"tools\":\"TOOLS\",\"platform\":\"PLATFORM\"},\"workspace\":{\"admin\":\"Admin workspace\",\"student\":\"Student workspace\",\"faculty\":\"Faculty workspace\",\"default\":\"Workspace\"},\"badgeAi\":\"AI\"},\"questionGenerator\":{\"bankTitle\":\"Question bank\",\"bankSubtitle\":\"Manage, review, and create MCQ questions\",\"statTotal\":\"Total questions\",\"statTotalHint\":\"Active in bank\",\"statSystems\":\"Systems\",\"statSystemsHint\":\"Distinct systems\",\"statAvgOptions\":\"Avg. options\",\"statAvgOptionsHint\":\"Per question\",\"statProducts\":\"Products\",\"statProductsHint\":\"Distinct products\",\"filterAll\":\"All\",\"filterPresentation\":\"Presentation\",\"searchPlaceholder\":\"Search by stem, category, system, topic…\",\"showingQuestions\":\"Showing {count} questions\",\"noSystemsYet\":\"—\",\"noProductsYet\":\"—\"}}"));}),
"[project]/frontent-next/src/lib/notifications/notification-routes.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getNotificationRoute",
    ()=>getNotificationRoute,
    "isFacultyNotificationType",
    ()=>isFacultyNotificationType
]);
function getNotificationRoute(n) {
    var _ref;
    const data = (_ref = n.data) !== null && _ref !== void 0 ? _ref : {};
    if (typeof data.route === "string" && data.route.startsWith("/")) {
        if (n.type === "FACULTY_MESSAGE" && typeof data.facultyUserId === "string") {
            return "/messages?facultyId=".concat(encodeURIComponent(data.facultyUserId));
        }
        return data.route;
    }
    switch(n.type){
        case "FACULTY_MESSAGE":
            return typeof data.facultyUserId === "string" ? "/messages?facultyId=".concat(encodeURIComponent(data.facultyUserId)) : "/messages";
        case "ASSIGNMENT_PUBLISHED":
        case "ASSIGNMENT_DUE":
            return "/assignments";
        case "DISCUSSION_REPLY":
        case "DISCUSSION_UPVOTE":
        case "DISCUSSION_CREATED":
            return data.discussionId ? "/discussions/".concat(data.discussionId) : "/discussions";
        case "STUDY_GROUP_POST":
        case "STUDY_GROUP_JOIN":
            return data.groupId ? "/study-groups/".concat(data.groupId) : "/study-groups";
        case "FEEDBACK_REPLY":
        case "FEEDBACK_TICKET_CREATED":
        case "FEEDBACK_USER_REPLY":
            return data.ticketId ? "/feedback/".concat(data.ticketId) : "/feedback";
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/auth/post-login-route.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getPrimaryRole",
    ()=>getPrimaryRole,
    "routeAfterLogin",
    ()=>routeAfterLogin,
    "userHasRole",
    ()=>userHasRole
]);
function getPrimaryRole(roles) {
    if (!(roles === null || roles === void 0 ? void 0 : roles.length)) return null;
    const priority = [
        "SUPERADMIN",
        "ADMIN",
        "FACULTY",
        "INSTITUTION_MANAGER",
        "STUDENT"
    ];
    for (const p of priority){
        if (roles.includes(p)) return p;
    }
    return roles[0];
}
function routeAfterLogin(roles) {
    const primary = getPrimaryRole(roles);
    if (primary === "FACULTY") return "/faculty";
    if (primary === "INSTITUTION_MANAGER") return "/faculty";
    if (primary === "ADMIN" || primary === "SUPERADMIN") return "/dashboard";
    return "/dashboard";
}
function userHasRole(roles, role) {
    return Boolean(roles === null || roles === void 0 ? void 0 : roles.includes(role));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=frontent-next_src_99d1a04d._.js.map