(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[turbopack]/browser/dev/hmr-client/hmr-client.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/// <reference path="../../../shared/runtime-types.d.ts" />
/// <reference path="../../runtime/base/dev-globals.d.ts" />
/// <reference path="../../runtime/base/dev-protocol.d.ts" />
/// <reference path="../../runtime/base/dev-extensions.ts" />
__turbopack_context__.s([
    "connect",
    ()=>connect,
    "setHooks",
    ()=>setHooks,
    "subscribeToUpdate",
    ()=>subscribeToUpdate
]);
function connect(param) {
    let { addMessageListener, sendMessage, onUpdateError = console.error } = param;
    addMessageListener((msg)=>{
        switch(msg.type){
            case 'turbopack-connected':
                handleSocketConnected(sendMessage);
                break;
            default:
                try {
                    if (Array.isArray(msg.data)) {
                        for(let i = 0; i < msg.data.length; i++){
                            handleSocketMessage(msg.data[i]);
                        }
                    } else {
                        handleSocketMessage(msg.data);
                    }
                    applyAggregatedUpdates();
                } catch (e) {
                    console.warn('[Fast Refresh] performing full reload\n\n' + "Fast Refresh will perform a full reload when you edit a file that's imported by modules outside of the React rendering tree.\n" + 'You might have a file which exports a React component but also exports a value that is imported by a non-React component file.\n' + 'Consider migrating the non-React component export to a separate file and importing it into both files.\n\n' + 'It is also possible the parent component of the component you edited is a class component, which disables Fast Refresh.\n' + 'Fast Refresh requires at least one parent function component in your React tree.');
                    onUpdateError(e);
                    location.reload();
                }
                break;
        }
    });
    const queued = globalThis.TURBOPACK_CHUNK_UPDATE_LISTENERS;
    if (queued != null && !Array.isArray(queued)) {
        throw new Error('A separate HMR handler was already registered');
    }
    globalThis.TURBOPACK_CHUNK_UPDATE_LISTENERS = {
        push: (param)=>{
            let [chunkPath, callback] = param;
            subscribeToChunkUpdate(chunkPath, sendMessage, callback);
        }
    };
    if (Array.isArray(queued)) {
        for (const [chunkPath, callback] of queued){
            subscribeToChunkUpdate(chunkPath, sendMessage, callback);
        }
    }
}
const updateCallbackSets = new Map();
function sendJSON(sendMessage, message) {
    sendMessage(JSON.stringify(message));
}
function resourceKey(resource) {
    return JSON.stringify({
        path: resource.path,
        headers: resource.headers || null
    });
}
function subscribeToUpdates(sendMessage, resource) {
    sendJSON(sendMessage, {
        type: 'turbopack-subscribe',
        ...resource
    });
    return ()=>{
        sendJSON(sendMessage, {
            type: 'turbopack-unsubscribe',
            ...resource
        });
    };
}
function handleSocketConnected(sendMessage) {
    for (const key of updateCallbackSets.keys()){
        subscribeToUpdates(sendMessage, JSON.parse(key));
    }
}
// we aggregate all pending updates until the issues are resolved
const chunkListsWithPendingUpdates = new Map();
function aggregateUpdates(msg) {
    const key = resourceKey(msg.resource);
    let aggregated = chunkListsWithPendingUpdates.get(key);
    if (aggregated) {
        aggregated.instruction = mergeChunkListUpdates(aggregated.instruction, msg.instruction);
    } else {
        chunkListsWithPendingUpdates.set(key, msg);
    }
}
function applyAggregatedUpdates() {
    if (chunkListsWithPendingUpdates.size === 0) return;
    hooks.beforeRefresh();
    for (const msg of chunkListsWithPendingUpdates.values()){
        triggerUpdate(msg);
    }
    chunkListsWithPendingUpdates.clear();
    finalizeUpdate();
}
function mergeChunkListUpdates(updateA, updateB) {
    let chunks;
    if (updateA.chunks != null) {
        if (updateB.chunks == null) {
            chunks = updateA.chunks;
        } else {
            chunks = mergeChunkListChunks(updateA.chunks, updateB.chunks);
        }
    } else if (updateB.chunks != null) {
        chunks = updateB.chunks;
    }
    let merged;
    if (updateA.merged != null) {
        if (updateB.merged == null) {
            merged = updateA.merged;
        } else {
            // Since `merged` is an array of updates, we need to merge them all into
            // one, consistent update.
            // Since there can only be `EcmascriptMergeUpdates` in the array, there is
            // no need to key on the `type` field.
            let update = updateA.merged[0];
            for(let i = 1; i < updateA.merged.length; i++){
                update = mergeChunkListEcmascriptMergedUpdates(update, updateA.merged[i]);
            }
            for(let i = 0; i < updateB.merged.length; i++){
                update = mergeChunkListEcmascriptMergedUpdates(update, updateB.merged[i]);
            }
            merged = [
                update
            ];
        }
    } else if (updateB.merged != null) {
        merged = updateB.merged;
    }
    return {
        type: 'ChunkListUpdate',
        chunks,
        merged
    };
}
function mergeChunkListChunks(chunksA, chunksB) {
    const chunks = {};
    for (const [chunkPath, chunkUpdateA] of Object.entries(chunksA)){
        const chunkUpdateB = chunksB[chunkPath];
        if (chunkUpdateB != null) {
            const mergedUpdate = mergeChunkUpdates(chunkUpdateA, chunkUpdateB);
            if (mergedUpdate != null) {
                chunks[chunkPath] = mergedUpdate;
            }
        } else {
            chunks[chunkPath] = chunkUpdateA;
        }
    }
    for (const [chunkPath, chunkUpdateB] of Object.entries(chunksB)){
        if (chunks[chunkPath] == null) {
            chunks[chunkPath] = chunkUpdateB;
        }
    }
    return chunks;
}
function mergeChunkUpdates(updateA, updateB) {
    if (updateA.type === 'added' && updateB.type === 'deleted' || updateA.type === 'deleted' && updateB.type === 'added') {
        return undefined;
    }
    if (updateA.type === 'partial') {
        invariant(updateA.instruction, 'Partial updates are unsupported');
    }
    if (updateB.type === 'partial') {
        invariant(updateB.instruction, 'Partial updates are unsupported');
    }
    return undefined;
}
function mergeChunkListEcmascriptMergedUpdates(mergedA, mergedB) {
    const entries = mergeEcmascriptChunkEntries(mergedA.entries, mergedB.entries);
    const chunks = mergeEcmascriptChunksUpdates(mergedA.chunks, mergedB.chunks);
    return {
        type: 'EcmascriptMergedUpdate',
        entries,
        chunks
    };
}
function mergeEcmascriptChunkEntries(entriesA, entriesB) {
    return {
        ...entriesA,
        ...entriesB
    };
}
function mergeEcmascriptChunksUpdates(chunksA, chunksB) {
    if (chunksA == null) {
        return chunksB;
    }
    if (chunksB == null) {
        return chunksA;
    }
    const chunks = {};
    for (const [chunkPath, chunkUpdateA] of Object.entries(chunksA)){
        const chunkUpdateB = chunksB[chunkPath];
        if (chunkUpdateB != null) {
            const mergedUpdate = mergeEcmascriptChunkUpdates(chunkUpdateA, chunkUpdateB);
            if (mergedUpdate != null) {
                chunks[chunkPath] = mergedUpdate;
            }
        } else {
            chunks[chunkPath] = chunkUpdateA;
        }
    }
    for (const [chunkPath, chunkUpdateB] of Object.entries(chunksB)){
        if (chunks[chunkPath] == null) {
            chunks[chunkPath] = chunkUpdateB;
        }
    }
    if (Object.keys(chunks).length === 0) {
        return undefined;
    }
    return chunks;
}
function mergeEcmascriptChunkUpdates(updateA, updateB) {
    if (updateA.type === 'added' && updateB.type === 'deleted') {
        // These two completely cancel each other out.
        return undefined;
    }
    if (updateA.type === 'deleted' && updateB.type === 'added') {
        const added = [];
        const deleted = [];
        var _updateA_modules;
        const deletedModules = new Set((_updateA_modules = updateA.modules) !== null && _updateA_modules !== void 0 ? _updateA_modules : []);
        var _updateB_modules;
        const addedModules = new Set((_updateB_modules = updateB.modules) !== null && _updateB_modules !== void 0 ? _updateB_modules : []);
        for (const moduleId of addedModules){
            if (!deletedModules.has(moduleId)) {
                added.push(moduleId);
            }
        }
        for (const moduleId of deletedModules){
            if (!addedModules.has(moduleId)) {
                deleted.push(moduleId);
            }
        }
        if (added.length === 0 && deleted.length === 0) {
            return undefined;
        }
        return {
            type: 'partial',
            added,
            deleted
        };
    }
    if (updateA.type === 'partial' && updateB.type === 'partial') {
        var _updateA_added, _updateB_added;
        const added = new Set([
            ...(_updateA_added = updateA.added) !== null && _updateA_added !== void 0 ? _updateA_added : [],
            ...(_updateB_added = updateB.added) !== null && _updateB_added !== void 0 ? _updateB_added : []
        ]);
        var _updateA_deleted, _updateB_deleted;
        const deleted = new Set([
            ...(_updateA_deleted = updateA.deleted) !== null && _updateA_deleted !== void 0 ? _updateA_deleted : [],
            ...(_updateB_deleted = updateB.deleted) !== null && _updateB_deleted !== void 0 ? _updateB_deleted : []
        ]);
        if (updateB.added != null) {
            for (const moduleId of updateB.added){
                deleted.delete(moduleId);
            }
        }
        if (updateB.deleted != null) {
            for (const moduleId of updateB.deleted){
                added.delete(moduleId);
            }
        }
        return {
            type: 'partial',
            added: [
                ...added
            ],
            deleted: [
                ...deleted
            ]
        };
    }
    if (updateA.type === 'added' && updateB.type === 'partial') {
        var _updateA_modules1, _updateB_added1;
        const modules = new Set([
            ...(_updateA_modules1 = updateA.modules) !== null && _updateA_modules1 !== void 0 ? _updateA_modules1 : [],
            ...(_updateB_added1 = updateB.added) !== null && _updateB_added1 !== void 0 ? _updateB_added1 : []
        ]);
        var _updateB_deleted1;
        for (const moduleId of (_updateB_deleted1 = updateB.deleted) !== null && _updateB_deleted1 !== void 0 ? _updateB_deleted1 : []){
            modules.delete(moduleId);
        }
        return {
            type: 'added',
            modules: [
                ...modules
            ]
        };
    }
    if (updateA.type === 'partial' && updateB.type === 'deleted') {
        var _updateB_modules1;
        // We could eagerly return `updateB` here, but this would potentially be
        // incorrect if `updateA` has added modules.
        const modules = new Set((_updateB_modules1 = updateB.modules) !== null && _updateB_modules1 !== void 0 ? _updateB_modules1 : []);
        if (updateA.added != null) {
            for (const moduleId of updateA.added){
                modules.delete(moduleId);
            }
        }
        return {
            type: 'deleted',
            modules: [
                ...modules
            ]
        };
    }
    // Any other update combination is invalid.
    return undefined;
}
function invariant(_, message) {
    throw new Error("Invariant: ".concat(message));
}
const CRITICAL = [
    'bug',
    'error',
    'fatal'
];
function compareByList(list, a, b) {
    const aI = list.indexOf(a) + 1 || list.length;
    const bI = list.indexOf(b) + 1 || list.length;
    return aI - bI;
}
const chunksWithIssues = new Map();
function emitIssues() {
    const issues = [];
    const deduplicationSet = new Set();
    for (const [_, chunkIssues] of chunksWithIssues){
        for (const chunkIssue of chunkIssues){
            if (deduplicationSet.has(chunkIssue.formatted)) continue;
            issues.push(chunkIssue);
            deduplicationSet.add(chunkIssue.formatted);
        }
    }
    sortIssues(issues);
    hooks.issues(issues);
}
function handleIssues(msg) {
    const key = resourceKey(msg.resource);
    let hasCriticalIssues = false;
    for (const issue of msg.issues){
        if (CRITICAL.includes(issue.severity)) {
            hasCriticalIssues = true;
        }
    }
    if (msg.issues.length > 0) {
        chunksWithIssues.set(key, msg.issues);
    } else if (chunksWithIssues.has(key)) {
        chunksWithIssues.delete(key);
    }
    emitIssues();
    return hasCriticalIssues;
}
const SEVERITY_ORDER = [
    'bug',
    'fatal',
    'error',
    'warning',
    'info',
    'log'
];
const CATEGORY_ORDER = [
    'parse',
    'resolve',
    'code generation',
    'rendering',
    'typescript',
    'other'
];
function sortIssues(issues) {
    issues.sort((a, b)=>{
        const first = compareByList(SEVERITY_ORDER, a.severity, b.severity);
        if (first !== 0) return first;
        return compareByList(CATEGORY_ORDER, a.category, b.category);
    });
}
const hooks = {
    beforeRefresh: ()=>{},
    refresh: ()=>{},
    buildOk: ()=>{},
    issues: (_issues)=>{}
};
function setHooks(newHooks) {
    Object.assign(hooks, newHooks);
}
function handleSocketMessage(msg) {
    sortIssues(msg.issues);
    handleIssues(msg);
    switch(msg.type){
        case 'issues':
            break;
        case 'partial':
            // aggregate updates
            aggregateUpdates(msg);
            break;
        default:
            // run single update
            const runHooks = chunkListsWithPendingUpdates.size === 0;
            if (runHooks) hooks.beforeRefresh();
            triggerUpdate(msg);
            if (runHooks) finalizeUpdate();
            break;
    }
}
function finalizeUpdate() {
    hooks.refresh();
    hooks.buildOk();
    // This is used by the Next.js integration test suite to notify it when HMR
    // updates have been completed.
    // TODO: Only run this in test environments (gate by `process.env.__NEXT_TEST_MODE`)
    if (globalThis.__NEXT_HMR_CB) {
        globalThis.__NEXT_HMR_CB();
        globalThis.__NEXT_HMR_CB = null;
    }
}
function subscribeToChunkUpdate(chunkListPath, sendMessage, callback) {
    return subscribeToUpdate({
        path: chunkListPath
    }, sendMessage, callback);
}
function subscribeToUpdate(resource, sendMessage, callback) {
    const key = resourceKey(resource);
    let callbackSet;
    const existingCallbackSet = updateCallbackSets.get(key);
    if (!existingCallbackSet) {
        callbackSet = {
            callbacks: new Set([
                callback
            ]),
            unsubscribe: subscribeToUpdates(sendMessage, resource)
        };
        updateCallbackSets.set(key, callbackSet);
    } else {
        existingCallbackSet.callbacks.add(callback);
        callbackSet = existingCallbackSet;
    }
    return ()=>{
        callbackSet.callbacks.delete(callback);
        if (callbackSet.callbacks.size === 0) {
            callbackSet.unsubscribe();
            updateCallbackSets.delete(key);
        }
    };
}
function triggerUpdate(msg) {
    const key = resourceKey(msg.resource);
    const callbackSet = updateCallbackSets.get(key);
    if (!callbackSet) {
        return;
    }
    for (const callback of callbackSet.callbacks){
        callback(msg);
    }
    if (msg.type === 'notFound') {
        // This indicates that the resource which we subscribed to either does not exist or
        // has been deleted. In either case, we should clear all update callbacks, so if a
        // new subscription is created for the same resource, it will send a new "subscribe"
        // message to the server.
        // No need to send an "unsubscribe" message to the server, it will have already
        // dropped the update stream before sending the "notFound" message.
        updateCallbackSets.delete(key);
    }
}
}),
"[project]/frontent-next/src/shared/config/i18n.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// i18n Configuration
// Multi-lingual support configuration
// Supported locales
__turbopack_context__.s([
    "defaultLocale",
    ()=>defaultLocale,
    "getAvailableLocales",
    ()=>getAvailableLocales,
    "getLocaleInfo",
    ()=>getLocaleInfo,
    "isRTL",
    ()=>isRTL,
    "localeConfig",
    ()=>localeConfig,
    "locales",
    ()=>locales
]);
const locales = [
    "en",
    "ar",
    "es",
    "fr",
    "de",
    "zh",
    "ja",
    "ko",
    "ur",
    "hi"
];
const defaultLocale = "en";
const localeConfig = {
    en: {
        name: "English",
        nativeName: "English",
        direction: "ltr",
        flag: "🇺🇸"
    },
    ar: {
        name: "Arabic",
        nativeName: "العربية",
        direction: "rtl",
        flag: "🇸🇦"
    },
    es: {
        name: "Spanish",
        nativeName: "Español",
        direction: "ltr",
        flag: "🇪🇸"
    },
    fr: {
        name: "French",
        nativeName: "Français",
        direction: "ltr",
        flag: "🇫🇷"
    },
    de: {
        name: "German",
        nativeName: "Deutsch",
        direction: "ltr",
        flag: "🇩🇪"
    },
    zh: {
        name: "Chinese",
        nativeName: "中文",
        direction: "ltr",
        flag: "🇨🇳"
    },
    ja: {
        name: "Japanese",
        nativeName: "日本語",
        direction: "ltr",
        flag: "🇯🇵"
    },
    ko: {
        name: "Korean",
        nativeName: "한국어",
        direction: "ltr",
        flag: "🇰🇷"
    },
    ur: {
        name: "Urdu",
        nativeName: "اردو",
        direction: "rtl",
        flag: "🇵🇰"
    },
    hi: {
        name: "Hindi",
        nativeName: "हिन्दी",
        direction: "ltr",
        flag: "🇮🇳"
    }
};
const getLocaleInfo = (locale)=>{
    return localeConfig[locale];
};
const isRTL = (locale)=>{
    return localeConfig[locale].direction === "rtl";
};
const getAvailableLocales = ()=>{
    return locales.map((locale)=>({
            code: locale,
            ...localeConfig[locale]
        }));
};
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
"[project]/frontent-next/src/shared/contexts/LanguageContext.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LanguageProvider",
    ()=>LanguageProvider,
    "useLanguage",
    ()=>useLanguage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$config$2f$i18n$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/config/i18n.ts [client] (ecmascript)");
// Import all locale files
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$locale$2f$en$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/frontent-next/src/locale/en.json (json)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$locale$2f$ar$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/frontent-next/src/locale/ar.json (json)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$locale$2f$es$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/frontent-next/src/locale/es.json (json)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$locale$2f$fr$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/frontent-next/src/locale/fr.json (json)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$locale$2f$de$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/frontent-next/src/locale/de.json (json)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$locale$2f$zh$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/frontent-next/src/locale/zh.json (json)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$locale$2f$ja$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/frontent-next/src/locale/ja.json (json)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$locale$2f$ko$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/frontent-next/src/locale/ko.json (json)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$locale$2f$ur$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/frontent-next/src/locale/ur.json (json)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$locale$2f$hi$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/frontent-next/src/locale/hi.json (json)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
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
const translations = {
    en: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$locale$2f$en$2e$json__$28$json$29$__["default"],
    ar: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$locale$2f$ar$2e$json__$28$json$29$__["default"],
    es: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$locale$2f$es$2e$json__$28$json$29$__["default"],
    fr: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$locale$2f$fr$2e$json__$28$json$29$__["default"],
    de: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$locale$2f$de$2e$json__$28$json$29$__["default"],
    zh: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$locale$2f$zh$2e$json__$28$json$29$__["default"],
    ja: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$locale$2f$ja$2e$json__$28$json$29$__["default"],
    ko: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$locale$2f$ko$2e$json__$28$json$29$__["default"],
    ur: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$locale$2f$ur$2e$json__$28$json$29$__["default"],
    hi: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$locale$2f$hi$2e$json__$28$json$29$__["default"]
};
const LanguageContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const useLanguage = ()=>{
    _s();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useContext"])(LanguageContext);
    if (context === undefined) {
        throw new Error("useLanguage must be used within a LanguageProvider");
    }
    return context;
};
_s(useLanguage, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
// Helper function to get nested translation
const getNestedTranslation = (obj, key)=>{
    const keys = key.split(".");
    let result = obj;
    for (const k of keys){
        if (result && typeof result === "object" && k in result) {
            result = result[k];
        } else {
            return key; // Return the key if translation not found
        }
    }
    return typeof result === "string" ? result : key;
};
const LanguageProvider = (param)=>{
    let { children } = param;
    _s1();
    const [currentLocale, setCurrentLocale] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$config$2f$i18n$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["defaultLocale"]);
    // Load locale from localStorage on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LanguageProvider.useEffect": ()=>{
            if ("TURBOPACK compile-time truthy", 1) {
                const savedLocale = localStorage.getItem("locale");
                if (savedLocale && translations[savedLocale]) {
                    setCurrentLocale(savedLocale);
                }
            }
        }
    }["LanguageProvider.useEffect"], []);
    const setLanguage = (newLocale)=>{
        setCurrentLocale(newLocale);
        if ("TURBOPACK compile-time truthy", 1) {
            localStorage.setItem("locale", newLocale);
        }
    };
    const t = (key)=>{
        const currentTranslations = translations[currentLocale];
        return getNestedTranslation(currentTranslations, key);
    };
    const value = {
        currentLocale,
        isRTL: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$config$2f$i18n$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["isRTL"])(currentLocale),
        localeInfo: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$config$2f$i18n$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getLocaleInfo"])(currentLocale),
        setLanguage,
        t
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LanguageContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/contexts/LanguageContext.tsx",
        lineNumber: 118,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s1(LanguageProvider, "faYhmWOsCo8GocxZ4oWty3Wu38Q=");
_c = LanguageProvider;
var _c;
__turbopack_context__.k.register(_c, "LanguageProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/config/ui.config.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "COLOR_SCHEMES_EXCLUDED_IN_DARK",
    ()=>COLOR_SCHEMES_EXCLUDED_IN_DARK,
    "DEFAULT_UI_CONFIG",
    ()=>DEFAULT_UI_CONFIG,
    "UIConfigService",
    ()=>UIConfigService,
    "UI_CONFIG_KEY",
    ()=>UI_CONFIG_KEY,
    "useUIConfig",
    ()=>useUIConfig
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
// Import React for the hook
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
const DEFAULT_UI_CONFIG = {
    menuLayout: "vertical",
    menuStyle: "sidebar",
    theme: "dark",
    colorScheme: "violet",
    fontSize: "small",
    typographyPreset: "system",
    enableAnimations: true,
    enableNotifications: true
};
const UI_CONFIG_KEY = "ui-config";
const COLOR_SCHEMES_EXCLUDED_IN_DARK = new Set([
    "slate",
    "zinc"
]);
function normalizeStoredConfig(raw) {
    const { borderRadius: _ignored, ...rest } = raw;
    return rest;
}
class UIConfigService {
    static getInstance() {
        if (!UIConfigService.instance) {
            UIConfigService.instance = new UIConfigService();
        }
        return UIConfigService.instance;
    }
    subscribe(listener) {
        this.listeners.add(listener);
        return ()=>{
            this.listeners.delete(listener);
        };
    }
    notifyListeners() {
        this.listeners.forEach((listener)=>listener(this.config));
    }
    loadConfig() {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        try {
            const stored = localStorage.getItem(UI_CONFIG_KEY);
            if (stored) {
                const parsed = JSON.parse(stored);
                return {
                    ...DEFAULT_UI_CONFIG,
                    ...normalizeStoredConfig(parsed)
                };
            }
        } catch (error) {
            console.warn("Failed to load UI config from localStorage:", error);
        }
        return DEFAULT_UI_CONFIG;
    }
    getConfig() {
        return {
            ...this.config
        };
    }
    updateConfig(updates) {
        this.config = {
            ...this.config,
            ...updates
        };
        this.saveConfig();
        this.notifyListeners();
    }
    setMenuLayout(layout) {
        this.updateConfig({
            menuLayout: layout
        });
    }
    setMenuStyle(style) {
        this.updateConfig({
            menuStyle: style
        });
    }
    /** Single UX control: left sidebar vs top navigation bar. */ setNavbarPosition(position) {
        if (position === "left") {
            this.updateConfig({
                menuLayout: "vertical",
                menuStyle: "sidebar"
            });
        } else {
            this.updateConfig({
                menuLayout: "horizontal",
                menuStyle: "topbar"
            });
        }
    }
    setTheme(theme) {
        const updates = {
            theme,
            themeUpdatedAt: Date.now()
        };
        if (theme === "dark" && COLOR_SCHEMES_EXCLUDED_IN_DARK.has(this.config.colorScheme)) {
            updates.colorScheme = "emerald";
        }
        this.updateConfig(updates);
    }
    setColorScheme(colorScheme) {
        this.updateConfig({
            colorScheme
        });
    }
    setFontSize(fontSize) {
        this.updateConfig({
            fontSize
        });
    }
    setTypographyPreset(typographyPreset) {
        this.updateConfig({
            typographyPreset
        });
    }
    saveConfig() {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        try {
            localStorage.setItem(UI_CONFIG_KEY, JSON.stringify(this.config));
        } catch (error) {
            console.warn("Failed to save UI config to localStorage:", error);
        }
    }
    resetConfig() {
        this.config = {
            ...DEFAULT_UI_CONFIG
        };
        this.saveConfig();
        this.notifyListeners();
    }
    constructor(){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "config", void 0);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "listeners", new Set());
        this.config = this.loadConfig();
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(UIConfigService, "instance", void 0);
const useUIConfig = ()=>{
    _s();
    const [config, setConfig] = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useState({
        "useUIConfig.useState": ()=>UIConfigService.getInstance().getConfig()
    }["useUIConfig.useState"]);
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useEffect({
        "useUIConfig.useEffect": ()=>{
            const unsubscribe = UIConfigService.getInstance().subscribe(setConfig);
            return unsubscribe;
        }
    }["useUIConfig.useEffect"], []);
    const updateConfig = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useUIConfig.useCallback[updateConfig]": (updates)=>{
            UIConfigService.getInstance().updateConfig(updates);
        }
    }["useUIConfig.useCallback[updateConfig]"], []);
    const setMenuLayout = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useUIConfig.useCallback[setMenuLayout]": (layout)=>{
            UIConfigService.getInstance().setMenuLayout(layout);
        }
    }["useUIConfig.useCallback[setMenuLayout]"], []);
    const setMenuStyle = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useUIConfig.useCallback[setMenuStyle]": (style)=>{
            UIConfigService.getInstance().setMenuStyle(style);
        }
    }["useUIConfig.useCallback[setMenuStyle]"], []);
    const setNavbarPosition = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useUIConfig.useCallback[setNavbarPosition]": (position)=>{
            UIConfigService.getInstance().setNavbarPosition(position);
        }
    }["useUIConfig.useCallback[setNavbarPosition]"], []);
    const setTheme = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useUIConfig.useCallback[setTheme]": (theme)=>{
            UIConfigService.getInstance().setTheme(theme);
        }
    }["useUIConfig.useCallback[setTheme]"], []);
    const setColorScheme = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useUIConfig.useCallback[setColorScheme]": (colorScheme)=>{
            UIConfigService.getInstance().setColorScheme(colorScheme);
        }
    }["useUIConfig.useCallback[setColorScheme]"], []);
    const setFontSize = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useUIConfig.useCallback[setFontSize]": (fontSize)=>{
            UIConfigService.getInstance().setFontSize(fontSize);
        }
    }["useUIConfig.useCallback[setFontSize]"], []);
    const setTypographyPreset = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useUIConfig.useCallback[setTypographyPreset]": (typographyPreset)=>{
            UIConfigService.getInstance().setTypographyPreset(typographyPreset);
        }
    }["useUIConfig.useCallback[setTypographyPreset]"], []);
    const resetConfig = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useUIConfig.useCallback[resetConfig]": ()=>{
            UIConfigService.getInstance().resetConfig();
        }
    }["useUIConfig.useCallback[resetConfig]"], []);
    return {
        config,
        updateConfig,
        setMenuLayout,
        setMenuStyle,
        setNavbarPosition,
        setTheme,
        setColorScheme,
        setFontSize,
        setTypographyPreset,
        resetConfig
    };
};
_s(useUIConfig, "9TnLVxSzZ/9U9WhgV1/A2rvx0QY=");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/config/theme.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "COLOR_SCHEMES",
    ()=>COLOR_SCHEMES,
    "ThemeService",
    ()=>ThemeService,
    "getColorSchemeKeysForTheme",
    ()=>getColorSchemeKeysForTheme
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/config/ui.config.ts [client] (ecmascript)");
;
;
function getColorSchemeKeysForTheme(theme) {
    const keys = Object.keys(COLOR_SCHEMES);
    if (theme === "dark") {
        return keys.filter((k)=>!__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["COLOR_SCHEMES_EXCLUDED_IN_DARK"].has(k));
    }
    return keys;
}
const COLOR_SCHEMES = {
    blue: {
        name: "Blue",
        primary: {
            50: "#eff6ff",
            100: "#dbeafe",
            200: "#bfdbfe",
            300: "#93c5fd",
            400: "#60a5fa",
            500: "#3b82f6",
            600: "#2563eb",
            700: "#1d4ed8",
            800: "#1e40af",
            900: "#1e3a8a"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    green: {
        name: "Green",
        primary: {
            50: "#f0fdf4",
            100: "#dcfce7",
            200: "#bbf7d0",
            300: "#86efac",
            400: "#4ade80",
            500: "#22c55e",
            600: "#16a34a",
            700: "#15803d",
            800: "#166534",
            900: "#14532d"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    purple: {
        name: "Purple",
        primary: {
            50: "#faf5ff",
            100: "#f3e8ff",
            200: "#e9d5ff",
            300: "#d8b4fe",
            400: "#c084fc",
            500: "#a855f7",
            600: "#9333ea",
            700: "#7c3aed",
            800: "#6b21a8",
            900: "#581c87"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    red: {
        name: "Red",
        primary: {
            50: "#fef2f2",
            100: "#fee2e2",
            200: "#fecaca",
            300: "#fca5a5",
            400: "#f87171",
            500: "#ef4444",
            600: "#dc2626",
            700: "#b91c1c",
            800: "#991b1b",
            900: "#7f1d1d"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    orange: {
        name: "Orange",
        primary: {
            50: "#fff7ed",
            100: "#ffedd5",
            200: "#fed7aa",
            300: "#fdba74",
            400: "#fb923c",
            500: "#f97316",
            600: "#ea580c",
            700: "#c2410c",
            800: "#9a3412",
            900: "#7c2d12"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    indigo: {
        name: "Indigo",
        primary: {
            50: "#eef2ff",
            100: "#e0e7ff",
            200: "#c7d2fe",
            300: "#a5b4fc",
            400: "#818cf8",
            500: "#6366f1",
            600: "#4f46e5",
            700: "#4338ca",
            800: "#3730a3",
            900: "#312e81"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    pink: {
        name: "Pink",
        primary: {
            50: "#fdf2f8",
            100: "#fce7f3",
            200: "#fbcfe8",
            300: "#f9a8d4",
            400: "#f472b6",
            500: "#ec4899",
            600: "#db2777",
            700: "#be185d",
            800: "#9d174d",
            900: "#831843"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    teal: {
        name: "Teal",
        primary: {
            50: "#f0fdfa",
            100: "#ccfbf1",
            200: "#99f6e4",
            300: "#5eead4",
            400: "#2dd4bf",
            500: "#14b8a6",
            600: "#0d9488",
            700: "#0f766e",
            800: "#115e59",
            900: "#134e4a"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    cyan: {
        name: "Cyan",
        primary: {
            50: "#ecfeff",
            100: "#cffafe",
            200: "#a5f3fc",
            300: "#67e8f9",
            400: "#22d3ee",
            500: "#06b6d4",
            600: "#0891b2",
            700: "#0e7490",
            800: "#155e75",
            900: "#164e63"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    emerald: {
        name: "Emerald",
        primary: {
            50: "#ecfdf5",
            100: "#d1fae5",
            200: "#a7f3d0",
            300: "#6ee7b7",
            400: "#34d399",
            500: "#10b981",
            600: "#059669",
            700: "#047857",
            800: "#065f46",
            900: "#064e3b"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    violet: {
        name: "Violet",
        primary: {
            50: "#f5f3ff",
            100: "#ede9fe",
            200: "#ddd6fe",
            300: "#c4b5fd",
            400: "#a78bfa",
            500: "#8b5cf6",
            600: "#7c3aed",
            700: "#6d28d9",
            800: "#5b21b6",
            900: "#4c1d95"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    rose: {
        name: "Rose",
        primary: {
            50: "#fff1f2",
            100: "#ffe4e6",
            200: "#fecdd3",
            300: "#fda4af",
            400: "#fb7185",
            500: "#f43f5e",
            600: "#e11d48",
            700: "#be123c",
            800: "#9f1239",
            900: "#881337"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    amber: {
        name: "Amber",
        primary: {
            50: "#fffbeb",
            100: "#fef3c7",
            200: "#fde68a",
            300: "#fcd34d",
            400: "#fbbf24",
            500: "#f59e0b",
            600: "#d97706",
            700: "#b45309",
            800: "#92400e",
            900: "#78350f"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    lime: {
        name: "Lime",
        primary: {
            50: "#f7fee7",
            100: "#ecfccb",
            200: "#d9f99d",
            300: "#bef264",
            400: "#a3e635",
            500: "#84cc16",
            600: "#65a30d",
            700: "#4d7c0f",
            800: "#3f6212",
            900: "#365314"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    slate: {
        name: "Slate",
        primary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    zinc: {
        name: "Zinc",
        primary: {
            50: "#fafafa",
            100: "#f4f4f5",
            200: "#e4e4e7",
            300: "#d4d4d8",
            400: "#a1a1aa",
            500: "#71717a",
            600: "#52525b",
            700: "#3f3f46",
            800: "#27272a",
            900: "#18181b"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    sky: {
        name: "Sky",
        primary: {
            50: "#f0f9ff",
            100: "#e0f2fe",
            200: "#bae6fd",
            300: "#7dd3fc",
            400: "#38bdf8",
            500: "#0ea5e9",
            600: "#0284c7",
            700: "#0369a1",
            800: "#075985",
            900: "#0c4a6e"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    },
    fuchsia: {
        name: "Fuchsia",
        primary: {
            50: "#fdf4ff",
            100: "#fae8ff",
            200: "#f5d0fe",
            300: "#f0abfc",
            400: "#e879f9",
            500: "#d946ef",
            600: "#c026d3",
            700: "#a21caf",
            800: "#86198f",
            900: "#701a75"
        },
        secondary: {
            50: "#f8fafc",
            100: "#f1f5f9",
            200: "#e2e8f0",
            300: "#cbd5e1",
            400: "#94a3b8",
            500: "#64748b",
            600: "#475569",
            700: "#334155",
            800: "#1e293b",
            900: "#0f172a"
        }
    }
};
class ThemeService {
    static getInstance() {
        if (!ThemeService.instance) {
            ThemeService.instance = new ThemeService();
        }
        return ThemeService.instance;
    }
    applyTheme(config) {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        const root = document.documentElement;
        const isDarkMode = config.theme === "dark";
        if (isDarkMode) {
            root.classList.add("dark");
        } else {
            root.classList.remove("dark");
        }
        var _COLOR_SCHEMES_config_colorScheme;
        const colorScheme = (_COLOR_SCHEMES_config_colorScheme = COLOR_SCHEMES[config.colorScheme]) !== null && _COLOR_SCHEMES_config_colorScheme !== void 0 ? _COLOR_SCHEMES_config_colorScheme : COLOR_SCHEMES.emerald;
        if (colorScheme) {
            Object.entries(colorScheme.primary).forEach((param)=>{
                let [key, value] = param;
                root.style.setProperty("--color-primary-".concat(key), value);
                const rgb = this.hexToRgb(value);
                if (rgb) {
                    root.style.setProperty("--color-primary-".concat(key, "-rgb"), "".concat(rgb.r, ", ").concat(rgb.g, ", ").concat(rgb.b));
                }
            });
            Object.entries(colorScheme.secondary).forEach((param)=>{
                let [key, value] = param;
                root.style.setProperty("--color-secondary-".concat(key), value);
            });
            const p = colorScheme.primary;
            root.style.setProperty("--sidebar-bg", p["900"]);
            root.style.setProperty("--sidebar-fg", p["50"]);
            root.style.setProperty("--sidebar-muted", p["200"]);
            root.style.setProperty("--sidebar-border", p["800"]);
            root.style.setProperty("--sidebar-item-hover", isDarkMode ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.12)");
            root.style.setProperty("--sidebar-item-active", isDarkMode ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.22)");
            root.style.setProperty("--sidebar-scrollbar-track", p["900"]);
            root.style.setProperty("--sidebar-scrollbar-thumb", p["600"]);
        }
        if (isDarkMode) {
            root.style.setProperty("--app-bg", "#09090b");
            root.style.setProperty("--app-surface", "#18181b");
            root.style.setProperty("--app-elevated", "#27272a");
            root.style.setProperty("--app-text", "#fafafa");
            root.style.setProperty("--app-muted", "#a1a1aa");
            root.style.setProperty("--app-border", "#27272a");
        } else {
            root.style.setProperty("--app-bg", "#f4f4f5");
            root.style.setProperty("--app-surface", "#ffffff");
            root.style.setProperty("--app-elevated", "#fafafa");
            root.style.setProperty("--app-text", "#18181b");
            root.style.setProperty("--app-muted", "#71717a");
            root.style.setProperty("--app-border", "#e4e4e7");
        }
        const fontSizeMap = {
            small: "14px",
            medium: "15px",
            large: "16px"
        };
        root.style.setProperty("--base-font-size", fontSizeMap[config.fontSize]);
        const preset = config.typographyPreset || "system";
        const fontStacks = {
            system: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            comfort: 'Charter, "Bitstream Charter", "Sitka Text", Cambria, "Noto Serif", Georgia, serif',
            compact: "ui-sans-serif, system-ui, sans-serif"
        };
        root.style.setProperty("--font-sans-stack", fontStacks[preset] || fontStacks.system);
        const presetLineHeight = {
            system: "1.5",
            comfort: "1.65",
            compact: "1.35"
        };
        root.style.setProperty("--app-line-height", presetLineHeight[preset] || presetLineHeight.system);
        root.style.setProperty("--base-border-radius", "0.5rem");
        root.style.fontFamily = fontStacks[preset] || fontStacks.system;
        root.style.fontSize = fontSizeMap[config.fontSize];
        root.style.lineHeight = presetLineHeight[preset] || presetLineHeight.system;
        this.applyMarketingTokens(isDarkMode, colorScheme);
    }
    /** Marketing / landing / auth surfaces — same palette as the app shell. */ applyMarketingTokens(isDarkMode, colorScheme) {
        const root = document.documentElement;
        const p = colorScheme.primary;
        // Dark-navy base with teal-tinted elevated surfaces for landing/marketing
        root.style.setProperty("--mkt-bg", isDarkMode ? "#021018" : "#f4f4f5");
        root.style.setProperty("--mkt-bg-elevated", isDarkMode ? "#0f1a1f" : "#ffffff");
        root.style.setProperty("--mkt-bg-muted", isDarkMode ? "rgba(15,23,42,0.45)" : "#f1f5f9");
        root.style.setProperty("--mkt-text", isDarkMode ? "#f6fbfa" : "#18181b");
        root.style.setProperty("--mkt-text-muted", isDarkMode ? "#9aa6a3" : "#71717a");
        root.style.setProperty("--mkt-text-subtle", isDarkMode ? "#6f7e7b" : "#a1a1aa");
        root.style.setProperty("--mkt-border", this.rgbaFromHex(p["400"], isDarkMode ? 0.10 : 0.08));
        root.style.setProperty("--mkt-accent", p["600"]);
        root.style.setProperty("--mkt-accent-hover", p["700"]);
        root.style.setProperty("--mkt-accent-muted", p["500"]);
        root.style.setProperty("--mkt-accent-soft", this.rgbaFromHex(p["600"], isDarkMode ? 0.18 : 0.1));
        root.style.setProperty("--mkt-accent-ring", this.rgbaFromHex(p["600"], isDarkMode ? 0.36 : 0.22));
        root.style.setProperty("--mkt-header-bg", isDarkMode ? "rgba(2,4,6,0.88)" : "rgba(255, 255, 255, 0.92)");
        root.style.setProperty("--mkt-overlay-bg", isDarkMode ? "rgba(2,6,8,0.95)" : "rgba(255, 255, 255, 0.98)");
        root.style.setProperty("--mkt-badge-bg", this.rgbaFromHex(p["500"], isDarkMode ? 0.12 : 0.08));
        root.style.setProperty("--mkt-card-hover", this.rgbaFromHex(p["600"], isDarkMode ? 0.12 : 0.06));
        root.style.setProperty("--mkt-stat-bg", isDarkMode ? "rgba(255, 255, 255, 0.03)" : "#f8fafc");
        root.style.setProperty("--mkt-stat-border", isDarkMode ? this.rgbaFromHex(p["400"], 0.10) : "#e4e4e7");
        root.style.setProperty("--mkt-footer-text", isDarkMode ? "#c9d6d3" : "#334155");
        root.style.setProperty("--mkt-footer-muted", isDarkMode ? "#97a5a2" : "#64748b");
        root.style.setProperty("--mkt-footer-dim", isDarkMode ? "#83908e" : "#94a3b8");
        root.style.setProperty("--mkt-shadow", isDarkMode ? "rgba(0, 0, 0, 0.48)" : "rgba(15, 23, 42, 0.08)");
        root.style.setProperty("--mkt-input-bg", isDarkMode ? "rgba(15,23,27,0.6)" : "#ffffff");
        root.style.setProperty("--mkt-hero-gradient-from", isDarkMode ? "#021018" : "#f4f4f5");
        root.style.setProperty("--mkt-hero-gradient-via", isDarkMode ? "#081821" : p["50"]);
        root.style.setProperty("--mkt-glow", this.rgbaFromHex(p["400"], isDarkMode ? 0.22 : 0.12));
    }
    rgbaFromHex(hex, alpha) {
        const rgb = this.hexToRgb(hex);
        if (!rgb) return "rgba(0, 0, 0, ".concat(alpha, ")");
        return "rgba(".concat(rgb.r, ", ").concat(rgb.g, ", ").concat(rgb.b, ", ").concat(alpha, ")");
    }
    getColorScheme(colorSchemeName) {
        return COLOR_SCHEMES[colorSchemeName];
    }
    getAllColorSchemes() {
        return Object.values(COLOR_SCHEMES);
    }
    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    }
    constructor(){}
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(ThemeService, "instance", void 0);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/base/api-http-error.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Thrown by {@link BaseApiService} for non-OK HTTP responses so UI can
 * distinguish quota/forbidden (403) from generic failures without treating
 * them as React “runtime” crashes.
 */ __turbopack_context__.s([
    "ApiHttpError",
    ()=>ApiHttpError,
    "getApiErrorMessage",
    ()=>getApiErrorMessage,
    "isSubscriptionUpgradeRequiredError",
    ()=>isSubscriptionUpgradeRequiredError,
    "subscriptionGateFromApiError",
    ()=>subscriptionGateFromApiError,
    "toastApiError",
    ()=>toastApiError,
    "userFacingApiMessage",
    ()=>userFacingApiMessage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
;
class ApiHttpError extends Error {
    static is(e) {
        return e instanceof ApiHttpError;
    }
    constructor(message, status, payload){
        super(message), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "status", void 0), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "payload", void 0);
        this.name = "ApiHttpError";
        this.status = status;
        this.payload = payload;
    }
}
function rawApiMessage(e) {
    var _e_message, _e_message1;
    if (ApiHttpError.is(e)) return ((_e_message = e.message) === null || _e_message === void 0 ? void 0 : _e_message.trim()) || undefined;
    if (e instanceof Error && ((_e_message1 = e.message) === null || _e_message1 === void 0 ? void 0 : _e_message1.trim())) return e.message.trim();
    return undefined;
}
function looksLikeGenericTransportFailure(raw) {
    return /^request failed \(\d+\)$/i.test(raw.trim());
}
function statusFallback(status, fallback) {
    switch(status){
        case 400:
            return "We couldn’t complete that action. Check your input and try again.";
        case 401:
            return "Please sign in again to continue.";
        case 403:
            return "You don’t have access to that. It may be limited by your plan or permissions.";
        case 404:
            return "We couldn’t find that. It may have been removed or the link is outdated.";
        case 409:
            return "That conflicts with the latest data. Refresh the page and try again.";
        case 422:
            return "Some information isn’t valid. Check the form and try again.";
        case 429:
            return "Too many requests. Please wait a moment and try again.";
        case 0:
            return "We couldn’t reach the server. Check your connection and try again.";
        default:
            if (status !== undefined && status >= 500) {
                return "Something went wrong on our side. Please try again in a few minutes.";
            }
            return fallback;
    }
}
function userFacingApiMessage(e) {
    let fallback = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "Something went wrong. Please try again.";
    const raw = rawApiMessage(e) || "";
    const status = ApiHttpError.is(e) ? e.status : undefined;
    if (!raw || looksLikeGenericTransportFailure(raw)) {
        return statusFallback(status, fallback);
    }
    const lower = raw.toLowerCase();
    // Study groups
    if (/owner cannot leave|transfer ownership or delete/i.test(raw)) {
        return "You’re the group owner, so you can’t leave until you transfer ownership to another member or delete the group.";
    }
    // Auth / session
    if (/token has been revoked/i.test(lower)) {
        return "Your session was signed out for security. Please sign in again.";
    }
    if (/invalid credentials/i.test(lower)) {
        return "Email or password doesn’t match our records.";
    }
    if (/user not authenticated|user id not found/i.test(lower)) {
        return "Please sign in again to continue.";
    }
    // Ownership / permissions
    if (/\bnot yours\b/i.test(raw) || /you can only (edit|delete) your own/i.test(lower)) {
        return "You don’t have permission to do that with this content.";
    }
    // Not found (common Nest messages)
    if (/\bnot found\b/i.test(lower) && (/(discussion|report|flashcard|note|session|attempt|exam|paper)\b/i.test(lower) || /question paper/i.test(lower))) {
        return "That item wasn’t found. It may have been removed.";
    }
    if (/system with id/i.test(lower) && /not found/i.test(lower)) {
        return "That item wasn’t found.";
    }
    // Mock exams / attempts
    if (/already completed/i.test(lower)) {
        return "That attempt is already finished.";
    }
    if (/not available/i.test(lower) && status === 403) {
        return "That isn’t available on your account.";
    }
    // MedPrep / quotas
    if (/no case quota/i.test(lower)) {
        return "You’ve used your case quota for this mode. Upgrade your plan or try again later.";
    }
    // Registration
    if (/email already exists|account with this email already exists/i.test(lower)) {
        return "An account with this email already exists. Try signing in instead.";
    }
    if (/invalid email format/i.test(lower)) {
        return "Please enter a valid email address.";
    }
    // Conflicts
    if (/system name is required|name is required/i.test(lower)) {
        return "Please fill in the required name field.";
    }
    // Default: trust concise API messages; replace noisy internals
    if (raw.length > 400 && status && status >= 500) {
        return statusFallback(status, fallback);
    }
    return raw;
}
function getApiErrorMessage(e) {
    let fallback = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "Something went wrong. Please try again.";
    return userFacingApiMessage(e, fallback);
}
function toastApiError(toast, e) {
    let title = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "Something went wrong";
    toast({
        variant: "destructive",
        title,
        description: userFacingApiMessage(e)
    });
}
function isSubscriptionUpgradeRequiredError(e) {
    if (!ApiHttpError.is(e) || e.status !== 403) return false;
    const msg = (e.message || "").toLowerCase();
    return msg.includes("entitlement") || msg.includes("missing entitlements") || msg.includes("missing features") || msg.includes("upgrade your subscription") || msg.includes("access denied") || msg.includes("required features") || msg.includes("qbank") || msg.includes("please upgrade");
}
function subscriptionGateFromApiError(e) {
    const detail = ApiHttpError.is(e) ? e.message : undefined;
    const msg = (detail || "").toLowerCase();
    if (msg.includes("qbank") || msg.includes("question bank")) {
        return {
            title: "Question bank access required",
            description: "Loading this test needs access to the question bank on your account. Your current plan doesn’t include that feature yet.",
            detail
        };
    }
    if (ApiHttpError.is(e) && e.status === 403) {
        return {
            title: "Your plan doesn’t include this feature",
            description: "Upgrade your subscription to unlock the tools needed here. Nothing else in your account was changed.",
            detail
        };
    }
    return {
        title: "Something went wrong",
        description: detail || "Please try again in a moment.",
        detail
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BaseApiService",
    ()=>BaseApiService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/frontent-next/node_modules/next/dist/build/polyfills/process.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/api-http-error.ts [client] (ecmascript)");
;
;
const API_BASE_URL = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_API_URL || "http://localhost:43817";
/** NestJS often returns `{ message: string | string[] }` — flatten for UI + ApiHttpError. */ function normalizeApiErrorBodyMessage(errorData, status) {
    if (typeof errorData !== "object" || errorData === null) {
        return "Request failed (".concat(status, ")");
    }
    const o = errorData;
    const raw = o.message;
    if (typeof raw === "string" && raw.trim()) return raw.trim();
    if (Array.isArray(raw)) {
        const parts = raw.filter((x)=>typeof x === "string");
        if (parts.length) return parts.join(". ");
    }
    if (typeof o.error === "string" && o.error.trim()) return o.error.trim();
    return "Request failed (".concat(status, ")");
}
/** HTTP statuses that are normal “business rule” outcomes — avoid noisy dev logs. */ const QUIET_HTTP_STATUSES = new Set([
    400,
    401,
    403,
    404,
    409,
    422,
    429
]);
class BaseApiService {
    // Generic request method with common functionality
    async request(endpoint) {
        let options = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
        const url = "".concat(this.baseURL).concat(endpoint);
        const config = {
            headers: {
                "Content-Type": "application/json",
                ...options.headers
            },
            ...options
        };
        // Add auth token if available
        if ("TURBOPACK compile-time truthy", 1) {
            const token = localStorage.getItem("authToken");
            if (token) {
                config.headers = {
                    ...config.headers,
                    Authorization: "Bearer ".concat(token)
                };
            }
        }
        try {
            const response = await fetch(url, config);
            if (!response.ok) {
                const errorData = await response.json().catch(()=>({}));
                const msg = normalizeApiErrorBodyMessage(errorData, response.status);
                if (!QUIET_HTTP_STATUSES.has(response.status)) {
                    console.error("API request failed with status ".concat(response.status, ":"), errorData);
                }
                // Handle 401 Unauthorized - clear invalid token
                if (response.status === 401) {
                    if ("TURBOPACK compile-time truthy", 1) {
                        localStorage.removeItem("authToken");
                        localStorage.removeItem("userData");
                    }
                }
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ApiHttpError"](msg, response.status, errorData);
            }
            const text = await response.text();
            // Handle empty responses
            if (!text.trim()) {
                // Empty response received
                return null;
            }
            try {
                return JSON.parse(text);
            } catch (parseError) {
                console.error("Failed to parse JSON response from ".concat(url, ":"), text);
                const errorMessage = parseError instanceof Error ? parseError.message : "Unknown parsing error";
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ApiHttpError"]("Invalid JSON response from server: ".concat(errorMessage), response.status || 500);
            }
        } catch (error) {
            if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ApiHttpError"]) {
                throw error;
            }
            console.error("API request failed:", error);
            if (error instanceof TypeError && error.message.includes("fetch")) {
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$api$2d$http$2d$error$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ApiHttpError"]("Unable to connect to API server. Please ensure the backend is running.", 0, error);
            }
            throw error;
        }
    }
    // Common GET method
    async get(endpoint, params) {
        let url = endpoint;
        let hasCacheBuster = false;
        if (params) {
            const searchParams = new URLSearchParams();
            Object.entries(params).forEach((param)=>{
                let [key, value] = param;
                // Filter out internal cache-busting parameters that shouldn't be sent to backend
                if (key === "_t") {
                    hasCacheBuster = true;
                    return;
                }
                // Filter out other internal parameters that start with underscore
                if (key.startsWith("_")) {
                    return;
                }
                if (value !== undefined && value !== null && value !== "") {
                    searchParams.append(key, String(value));
                }
            });
            if (searchParams.toString()) {
                url += "?".concat(searchParams.toString());
            }
        }
        // Use cache control headers for cache-busting instead of query parameters
        const requestOptions = {
            method: "GET",
            cache: hasCacheBuster ? "no-store" : "default"
        };
        return this.request(url, requestOptions);
    }
    // Common POST method
    async post(endpoint, data) {
        return this.request(endpoint, {
            method: "POST",
            body: data ? JSON.stringify(data) : undefined
        });
    }
    // Common PATCH method
    async patch(endpoint, data) {
        return this.request(endpoint, {
            method: "PATCH",
            body: data ? JSON.stringify(data) : undefined
        });
    }
    // Common PUT method
    async put(endpoint, data) {
        return this.request(endpoint, {
            method: "PUT",
            body: data ? JSON.stringify(data) : undefined
        });
    }
    // Common DELETE method
    async delete(endpoint) {
        return this.request(endpoint, {
            method: "DELETE"
        });
    }
    constructor(){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "baseURL", void 0);
        this.baseURL = API_BASE_URL;
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/shared/utils/ui-preferences-sync.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "applyServerPrefsToUiConfig",
    ()=>applyServerPrefsToUiConfig,
    "configToServerPatchBody",
    ()=>configToServerPatchBody
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/config/ui.config.ts [client] (ecmascript)");
;
const COLOR_KEYS = new Set([
    "blue",
    "green",
    "purple",
    "red",
    "orange",
    "indigo",
    "pink",
    "teal",
    "cyan",
    "emerald",
    "violet",
    "rose",
    "amber",
    "lime",
    "slate",
    "zinc",
    "sky",
    "fuchsia"
]);
function localThemeIsExplicit() {
    const local = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["UIConfigService"].getInstance().getConfig();
    return typeof local.themeUpdatedAt === "number" && local.themeUpdatedAt > 0;
}
function applyServerPrefsToUiConfig(prefs) {
    const result = {
        pushLocalTheme: false
    };
    if (!prefs || typeof prefs !== "object") return result;
    const local = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["UIConfigService"].getInstance().getConfig();
    const updates = {};
    const explicitLocalTheme = localThemeIsExplicit();
    if (prefs.uiTheme === "light" || prefs.uiTheme === "dark") {
        if (explicitLocalTheme) {
            if (prefs.uiTheme !== local.theme) {
                result.pushLocalTheme = true;
            }
        } else {
            updates.theme = prefs.uiTheme;
        }
    }
    if (prefs.uiColorScheme && COLOR_KEYS.has(prefs.uiColorScheme)) {
        updates.colorScheme = prefs.uiColorScheme;
    }
    if (prefs.uiMenuLayout === "vertical" || prefs.uiMenuLayout === "horizontal") {
        updates.menuLayout = prefs.uiMenuLayout;
    }
    if (prefs.uiMenuStyle === "sidebar" || prefs.uiMenuStyle === "topbar") {
        updates.menuStyle = prefs.uiMenuStyle;
    }
    if (prefs.uiFontSize === "small" || prefs.uiFontSize === "medium" || prefs.uiFontSize === "large") {
        updates.fontSize = prefs.uiFontSize;
    }
    if (prefs.uiTypographyPreset === "system" || prefs.uiTypographyPreset === "comfort" || prefs.uiTypographyPreset === "compact") {
        updates.typographyPreset = prefs.uiTypographyPreset;
    }
    if (Object.keys(updates).length > 0) {
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["UIConfigService"].getInstance().updateConfig(updates);
    }
    return result;
}
function configToServerPatchBody(config) {
    return {
        uiTheme: config.theme,
        uiColorScheme: config.colorScheme,
        uiMenuLayout: config.menuLayout,
        uiMenuStyle: config.menuStyle,
        uiFontSize: config.fontSize,
        uiTypographyPreset: config.typographyPreset
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/shared/services/auth.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuthService",
    ()=>AuthService,
    "authService",
    ()=>authService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/config/ui.config.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$ui$2d$preferences$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/ui-preferences-sync.ts [client] (ecmascript)");
;
;
;
class AuthService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    async login(email, password) {
        const url = "".concat(this.baseURL, "/auth/login");
        const config = {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        };
        return new Promise(async (resolve, reject)=>{
            try {
                console.log("Making login request to: ".concat(url));
                const response = await fetch(url, config);
                let responseData;
                try {
                    responseData = await response.json();
                } catch (parseError) {
                    responseData = {};
                }
                if (!response.ok) {
                    // For authentication endpoints, we want to handle 401 errors gracefully
                    // and return the error message from the backend
                    console.error("Login failed with status ".concat(response.status, ":"), responseData);
                    const errorMessage = responseData.message || "Authentication failed: ".concat(response.status);
                    console.log("🚫 Rejecting with error: ".concat(errorMessage));
                    reject(new Error(errorMessage));
                    return;
                }
                console.log("✅ Login successful, resolving with data:", responseData);
                // Store auth token in localStorage
                if (responseData.access_token) {
                    localStorage.setItem("authToken", responseData.access_token);
                }
                // Fetch complete user profile with roles and permissions
                try {
                    var _profileResponse_roles, _profileResponse_permissions;
                    const profileResponse = await this.getProfile();
                    console.log("✅ Profile fetched with roles:", profileResponse);
                    // Extract roles and permissions from JWT token if available
                    let jwtRoles = [];
                    let jwtPermissions = [];
                    if (responseData.access_token) {
                        try {
                            const { decodeJWT } = await __turbopack_context__.A("[project]/frontent-next/src/shared/utils/jwt-decoder.ts [client] (ecmascript, async loader)");
                            const decoded = decodeJWT(responseData.access_token);
                            jwtRoles = (decoded === null || decoded === void 0 ? void 0 : decoded.roles) || [];
                            jwtPermissions = (decoded === null || decoded === void 0 ? void 0 : decoded.permissions) || [];
                        } catch (jwtError) {
                            console.warn("Could not decode JWT:", jwtError);
                        }
                    }
                    // Transform roles to simple array format
                    const rolesFromProfile = ((_profileResponse_roles = profileResponse.roles) === null || _profileResponse_roles === void 0 ? void 0 : _profileResponse_roles.map((userRole)=>{
                        var _userRole_role;
                        return typeof userRole === 'string' ? userRole : ((_userRole_role = userRole.role) === null || _userRole_role === void 0 ? void 0 : _userRole_role.name) || userRole.name;
                    }).filter(Boolean)) || [];
                    // Combine JWT roles with profile roles (JWT takes precedence)
                    const allRoles = jwtRoles.length > 0 ? jwtRoles : rolesFromProfile;
                    // Extract permissions from profile
                    const permissionsFromProfile = ((_profileResponse_permissions = profileResponse.permissions) === null || _profileResponse_permissions === void 0 ? void 0 : _profileResponse_permissions.map((userPerm)=>{
                        var _userPerm_permission;
                        return typeof userPerm === 'string' ? userPerm : ((_userPerm_permission = userPerm.permission) === null || _userPerm_permission === void 0 ? void 0 : _userPerm_permission.name) || userPerm.name;
                    }).filter(Boolean)) || [];
                    // Combine JWT permissions with profile permissions (JWT takes precedence)
                    const allPermissions = jwtPermissions.length > 0 ? jwtPermissions : permissionsFromProfile;
                    const userWithAccess = {
                        ...profileResponse,
                        roles: allRoles,
                        permissions: allPermissions
                    };
                    localStorage.setItem("userData", JSON.stringify(userWithAccess));
                    try {
                        const us = profileResponse.userSettings;
                        if (us) {
                            const mergeResult = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$ui$2d$preferences$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["applyServerPrefsToUiConfig"])({
                                uiTheme: us.uiTheme,
                                uiColorScheme: us.uiColorScheme,
                                uiMenuLayout: us.uiMenuLayout,
                                uiMenuStyle: us.uiMenuStyle,
                                uiFontSize: us.uiFontSize,
                                uiTypographyPreset: us.uiTypographyPreset
                            });
                            if (mergeResult.pushLocalTheme) {
                                const cfg = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["UIConfigService"].getInstance().getConfig();
                                void this.patchUiPreferences((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$ui$2d$preferences$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["configToServerPatchBody"])(cfg)).catch(()=>undefined);
                            }
                        }
                    } catch (e) {
                    /* ignore UI hydrate errors */ }
                    resolve({
                        ...responseData,
                        user: userWithAccess
                    });
                } catch (profileError) {
                    console.error("Failed to fetch user profile:", profileError);
                    // Fallback to basic user data with JWT roles/permissions if available
                    let userData = responseData.user || {};
                    if (responseData.access_token) {
                        try {
                            const { decodeJWT } = await __turbopack_context__.A("[project]/frontent-next/src/shared/utils/jwt-decoder.ts [client] (ecmascript, async loader)");
                            const decoded = decodeJWT(responseData.access_token);
                            userData = {
                                ...userData,
                                roles: (decoded === null || decoded === void 0 ? void 0 : decoded.roles) || [],
                                permissions: (decoded === null || decoded === void 0 ? void 0 : decoded.permissions) || []
                            };
                        } catch (jwtError) {
                        // Ignore JWT decode errors
                        }
                    }
                    localStorage.setItem("userData", JSON.stringify(userData));
                    resolve({
                        ...responseData,
                        user: userData
                    });
                }
            } catch (error) {
                console.error("Login request failed:", error);
                // If it's a network error (like connection refused), provide a more helpful message
                if (error instanceof TypeError && error.message.includes("fetch")) {
                    reject(new Error("Unable to connect to API server at ".concat(url, ". Please ensure the backend is running.")));
                } else {
                    reject(error);
                }
            }
        });
    }
    /**
   * Create a new user via POST /auth/register (persists to DB).
   * Does not set session — call login() after success if you need a token.
   */ async register(userData) {
        var _userData_phone;
        const url = "".concat(this.baseURL, "/auth/register");
        const body = {
            email: userData.email.trim(),
            password: userData.password,
            firstName: userData.firstName.trim(),
            lastName: userData.lastName.trim(),
            ...((_userData_phone = userData.phone) === null || _userData_phone === void 0 ? void 0 : _userData_phone.trim()) ? {
                phone: userData.phone.trim()
            } : {}
        };
        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
        });
        let responseData = {};
        try {
            responseData = await response.json();
        } catch (e) {
            responseData = {};
        }
        if (!response.ok) {
            const raw = responseData.message;
            const message = Array.isArray(raw) ? raw.join(". ") : typeof raw === "string" ? raw : "Registration failed (".concat(response.status, ")");
            throw new Error(message);
        }
        return responseData;
    }
    /** Register then sign in (same as login() side effects: token + userData in localStorage). */ async registerAndSignIn(userData) {
        await this.register(userData);
        return this.login(userData.email, userData.password);
    }
    async getProfile() {
        return this.get("/auth/profile");
    }
    async getUiPreferences() {
        return this.get("/auth/profile/ui-preferences");
    }
    async patchUiPreferences(body) {
        return this.patch("/auth/profile/ui-preferences", body);
    }
    /**
   * PATCH /auth/profile — updates firstName, lastName, email, phone for the current user.
   * Persists merged fields into localStorage `userData` for immediate UI refresh.
   */ async updateProfile(patch) {
        const updated = await this.patch("/auth/profile", patch);
        if ("object" !== "undefined" && updated && typeof updated === "object") {
            const current = this.getCurrentUser() || {};
            const fn = typeof updated.firstName === "string" ? updated.firstName : current.firstName;
            const ln = typeof updated.lastName === "string" ? updated.lastName : current.lastName;
            const combinedName = [
                fn,
                ln
            ].filter(Boolean).join(" ").trim();
            const merged = {
                ...current,
                ...updated,
                name: combinedName || (typeof current.name === "string" ? current.name : undefined)
            };
            localStorage.setItem("userData", JSON.stringify(merged));
        }
        return updated;
    }
    async logout() {
        try {
            // Make logout API call first (while we still have the token)
            const result = await this.post("/auth/logout");
            // Clear localStorage data after successful API call
            localStorage.removeItem("authToken");
            localStorage.removeItem("userData");
            return result;
        } catch (error) {
            // Even if the API call fails, clear localStorage data
            localStorage.removeItem("authToken");
            localStorage.removeItem("userData");
            // Don't throw the error - logout should always succeed locally
            console.warn("Logout API call failed, but local logout completed:", error);
            return {
                success: true,
                message: "Logged out locally"
            };
        }
    }
    isAuthenticated() {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        const token = localStorage.getItem("authToken");
        return !!token;
    }
    getCurrentUser() {
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        const userData = localStorage.getItem("userData");
        if (userData) {
            try {
                return JSON.parse(userData);
            } catch (error) {
                console.error("Failed to parse user data from localStorage:", error);
                return null;
            }
        }
        return null;
    }
}
const authService = new AuthService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/shared/hooks/usePersistUiPreferences.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "usePersistUiPreferences",
    ()=>usePersistUiPreferences
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$ui$2d$preferences$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/ui-preferences-sync.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
;
const PERSIST_DEBOUNCE_MS = 800;
function usePersistUiPreferences(config) {
    _s();
    const timerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "usePersistUiPreferences.useEffect": ()=>{
            if ("object" === "undefined" || !__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].isAuthenticated()) {
                return;
            }
            if (timerRef.current) clearTimeout(timerRef.current);
            timerRef.current = setTimeout({
                "usePersistUiPreferences.useEffect": ()=>{
                    timerRef.current = null;
                    void __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].patchUiPreferences((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$ui$2d$preferences$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["configToServerPatchBody"])(config)).catch({
                        "usePersistUiPreferences.useEffect": ()=>undefined
                    }["usePersistUiPreferences.useEffect"]);
                }
            }["usePersistUiPreferences.useEffect"], PERSIST_DEBOUNCE_MS);
            return ({
                "usePersistUiPreferences.useEffect": ()=>{
                    if (timerRef.current) clearTimeout(timerRef.current);
                }
            })["usePersistUiPreferences.useEffect"];
        }
    }["usePersistUiPreferences.useEffect"], [
        config
    ]);
}
_s(usePersistUiPreferences, "/gPr91I23C5MYSmlVUbYA7l794U=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/shared/contexts/UIConfigContext.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "UIConfigContext",
    ()=>UIConfigContext,
    "UIConfigProvider",
    ()=>UIConfigProvider,
    "useUIConfigContext",
    ()=>useUIConfigContext
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/config/ui.config.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$theme$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/config/theme.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$ui$2d$preferences$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/ui-preferences-sync.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$hooks$2f$usePersistUiPreferences$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/hooks/usePersistUiPreferences.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
;
;
;
;
;
;
const UIConfigContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const UIConfigProvider = (param)=>{
    let { children } = param;
    _s();
    const [config, setConfig] = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useState({
        "UIConfigProvider.useState": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["UIConfigService"].getInstance().getConfig()
    }["UIConfigProvider.useState"]);
    const themeService = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useRef(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$theme$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["ThemeService"].getInstance());
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useLayoutEffect({
        "UIConfigProvider.useLayoutEffect": ()=>{
            if ("TURBOPACK compile-time truthy", 1) {
                themeService.current.applyTheme(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["UIConfigService"].getInstance().getConfig());
            }
        }
    }["UIConfigProvider.useLayoutEffect"], []);
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useEffect({
        "UIConfigProvider.useEffect": ()=>{
            const unsubscribe = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["UIConfigService"].getInstance().subscribe(setConfig);
            return unsubscribe;
        }
    }["UIConfigProvider.useEffect"], []);
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useEffect({
        "UIConfigProvider.useEffect": ()=>{
            let cancelled = false;
            ({
                "UIConfigProvider.useEffect": async ()=>{
                    if ("object" === "undefined" || !__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].isAuthenticated()) {
                        return;
                    }
                    try {
                        const prefs = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getUiPreferences();
                        if (!cancelled && prefs && Object.keys(prefs).length > 0) {
                            const mergeResult = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$ui$2d$preferences$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["applyServerPrefsToUiConfig"])(prefs);
                            if (mergeResult.pushLocalTheme) {
                                const cfg = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["UIConfigService"].getInstance().getConfig();
                                void __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].patchUiPreferences((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$ui$2d$preferences$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["configToServerPatchBody"])(cfg)).catch({
                                    "UIConfigProvider.useEffect": ()=>undefined
                                }["UIConfigProvider.useEffect"]);
                            }
                        }
                    } catch (e) {
                    /* offline or older backend */ }
                }
            })["UIConfigProvider.useEffect"]();
            return ({
                "UIConfigProvider.useEffect": ()=>{
                    cancelled = true;
                }
            })["UIConfigProvider.useEffect"];
        }
    }["UIConfigProvider.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$hooks$2f$usePersistUiPreferences$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["usePersistUiPreferences"])(config);
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useEffect({
        "UIConfigProvider.useEffect": ()=>{
            if ("TURBOPACK compile-time truthy", 1) {
                themeService.current.applyTheme(config);
            }
        }
    }["UIConfigProvider.useEffect"], [
        config
    ]);
    const updateConfig = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "UIConfigProvider.useCallback[updateConfig]": (updates)=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["UIConfigService"].getInstance().updateConfig(updates);
        }
    }["UIConfigProvider.useCallback[updateConfig]"], []);
    const setMenuLayout = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "UIConfigProvider.useCallback[setMenuLayout]": (layout)=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["UIConfigService"].getInstance().setMenuLayout(layout);
        }
    }["UIConfigProvider.useCallback[setMenuLayout]"], []);
    const setMenuStyle = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "UIConfigProvider.useCallback[setMenuStyle]": (style)=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["UIConfigService"].getInstance().setMenuStyle(style);
        }
    }["UIConfigProvider.useCallback[setMenuStyle]"], []);
    const setNavbarPosition = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "UIConfigProvider.useCallback[setNavbarPosition]": (position)=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["UIConfigService"].getInstance().setNavbarPosition(position);
        }
    }["UIConfigProvider.useCallback[setNavbarPosition]"], []);
    const setTheme = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "UIConfigProvider.useCallback[setTheme]": (theme)=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["UIConfigService"].getInstance().setTheme(theme);
        }
    }["UIConfigProvider.useCallback[setTheme]"], []);
    const setColorScheme = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "UIConfigProvider.useCallback[setColorScheme]": (colorScheme)=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["UIConfigService"].getInstance().setColorScheme(colorScheme);
        }
    }["UIConfigProvider.useCallback[setColorScheme]"], []);
    const setFontSize = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "UIConfigProvider.useCallback[setFontSize]": (fontSize)=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["UIConfigService"].getInstance().setFontSize(fontSize);
        }
    }["UIConfigProvider.useCallback[setFontSize]"], []);
    const setTypographyPreset = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "UIConfigProvider.useCallback[setTypographyPreset]": (preset)=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["UIConfigService"].getInstance().setTypographyPreset(preset);
        }
    }["UIConfigProvider.useCallback[setTypographyPreset]"], []);
    const resetConfig = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "UIConfigProvider.useCallback[resetConfig]": ()=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$ui$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["UIConfigService"].getInstance().resetConfig();
        }
    }["UIConfigProvider.useCallback[resetConfig]"], []);
    const value = {
        config,
        updateConfig,
        setMenuLayout,
        setMenuStyle,
        setNavbarPosition,
        setTheme,
        setColorScheme,
        setFontSize,
        setTypographyPreset,
        resetConfig
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(UIConfigContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/contexts/UIConfigContext.tsx",
        lineNumber: 151,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(UIConfigProvider, "V54ls1yHsCglD9VuLmeyaVKY90o=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$hooks$2f$usePersistUiPreferences$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["usePersistUiPreferences"]
    ];
});
_c = UIConfigProvider;
const useUIConfigContext = ()=>{
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useContext"])(UIConfigContext);
    if (context === undefined) {
        throw new Error("useUIConfigContext must be used within a UIConfigProvider");
    }
    return context;
};
_s1(useUIConfigContext, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "UIConfigProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/shared/utils/responsive.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Responsive Typography and Spacing Utilities
 * Provides consistent responsive design tokens across the application
 */ // Typography Scale - Mobile First Approach
__turbopack_context__.s([
    "breakpoints",
    ()=>breakpoints,
    "grid",
    ()=>grid,
    "interactive",
    ()=>interactive,
    "mediaQueries",
    ()=>mediaQueries,
    "responsive",
    ()=>responsive,
    "spacing",
    ()=>spacing,
    "typography",
    ()=>typography
]);
const typography = {
    // Display text (Hero sections, main titles)
    display: {
        1: "text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight",
        2: "text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight",
        3: "text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold leading-tight"
    },
    // Headings (Section titles, card headers)
    heading: {
        1: "text-xl sm:text-2xl lg:text-3xl font-semibold leading-tight",
        2: "text-lg sm:text-xl lg:text-2xl font-semibold leading-tight",
        3: "text-base sm:text-lg lg:text-xl font-semibold leading-tight",
        4: "text-sm sm:text-base lg:text-lg font-semibold leading-tight",
        5: "text-xs sm:text-sm lg:text-base font-semibold leading-tight"
    },
    // Body text (Regular content, descriptions)
    body: {
        large: "text-base sm:text-lg leading-relaxed",
        regular: "text-sm sm:text-base leading-relaxed",
        small: "text-xs sm:text-sm leading-relaxed"
    },
    // UI text (Labels, buttons, form elements)
    ui: {
        large: "text-sm sm:text-base font-medium",
        regular: "text-xs sm:text-sm font-medium",
        small: "text-xs font-medium"
    },
    // Caption text (Timestamps, metadata, help text)
    caption: {
        regular: "text-xs sm:text-sm text-gray-600",
        small: "text-xs text-gray-500"
    }
};
const spacing = {
    // Container spacing (Page margins, section padding)
    container: {
        xs: "px-4 py-3 sm:px-6 sm:py-4",
        sm: "px-4 py-4 sm:px-6 sm:py-6",
        md: "px-4 py-6 sm:px-6 sm:py-8 lg:px-8",
        lg: "px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16",
        xl: "px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    },
    // Component spacing (Cards, panels, sections)
    component: {
        xs: "p-3 sm:p-4",
        sm: "p-4 sm:p-6",
        md: "p-6 sm:p-8",
        lg: "p-8 sm:p-12"
    },
    // Element spacing (Between elements, gaps)
    element: {
        xs: "gap-2 sm:gap-3",
        sm: "gap-3 sm:gap-4",
        md: "gap-4 sm:gap-6",
        lg: "gap-6 sm:gap-8",
        xl: "gap-8 sm:gap-12"
    },
    // Margin utilities
    margin: {
        xs: "m-2 sm:m-3",
        sm: "m-3 sm:m-4",
        md: "m-4 sm:m-6",
        lg: "m-6 sm:m-8"
    },
    // Stack spacing (Vertical rhythm)
    stack: {
        xs: "space-y-2 sm:space-y-3",
        sm: "space-y-3 sm:space-y-4",
        md: "space-y-4 sm:space-y-6",
        lg: "space-y-6 sm:space-y-8",
        xl: "space-y-8 sm:space-y-12"
    }
};
const interactive = {
    // Button sizes
    button: {
        sm: "px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm",
        md: "px-4 py-2 text-sm sm:px-6 sm:py-2.5 sm:text-base",
        lg: "px-6 py-3 text-base sm:px-8 sm:py-4 sm:text-lg"
    },
    // Touch targets (minimum 44px on mobile)
    touch: {
        sm: "min-h-[44px] min-w-[44px] sm:min-h-[36px] sm:min-w-[36px]",
        md: "min-h-[44px] min-w-[44px] sm:min-h-[40px] sm:min-w-[40px]",
        lg: "min-h-[48px] min-w-[48px] sm:min-h-[44px] sm:min-w-[44px]"
    },
    // Form elements
    input: {
        sm: "px-3 py-2 text-sm sm:px-4 sm:py-2 sm:text-base",
        md: "px-4 py-2.5 text-sm sm:px-4 sm:py-3 sm:text-base",
        lg: "px-4 py-3 text-base sm:px-6 sm:py-4 sm:text-lg"
    }
};
const grid = {
    // Auto-fit grids
    autoFit: {
        sm: "grid-cols-1 sm:grid-cols-2",
        md: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
        lg: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
        xl: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"
    },
    // Specific layouts
    stats: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    cards: "grid-cols-1 md:grid-cols-2 xl:grid-cols-3",
    list: "grid-cols-1"
};
const responsive = {
    /**
   * Get responsive class string from typography tokens
   */ text: (category, variant)=>{
        const categoryObj = typography[category];
        return categoryObj[variant] || "";
    },
    /**
   * Get responsive class string from spacing tokens
   */ space: (category, variant)=>{
        const categoryObj = spacing[category];
        return categoryObj[variant] || "";
    },
    /**
   * Get responsive class string from interactive tokens
   */ interact: (category, variant)=>{
        const categoryObj = interactive[category];
        return categoryObj[variant] || "";
    },
    /**
   * Combine multiple responsive utilities
   */ combine: function() {
        for(var _len = arguments.length, classes = new Array(_len), _key = 0; _key < _len; _key++){
            classes[_key] = arguments[_key];
        }
        return classes.filter(Boolean).join(" ");
    },
    /**
   * Conditional responsive classes
   */ conditional: function(condition, trueClass) {
        let falseClass = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "";
        return condition ? trueClass : falseClass;
    }
};
const breakpoints = {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    "2xl": 1536
};
const mediaQueries = {
    sm: "(min-width: ".concat(breakpoints.sm, "px)"),
    md: "(min-width: ".concat(breakpoints.md, "px)"),
    lg: "(min-width: ".concat(breakpoints.lg, "px)"),
    xl: "(min-width: ".concat(breakpoints.xl, "px)"),
    "2xl": "(min-width: ".concat(breakpoints["2xl"], "px)")
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/shared/components/Modal/Modal.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/x.js [client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/responsive.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
const Modal = (param)=>{
    let { isOpen, onClose, title, children, size = "md", showCloseButton = true, closeOnOverlayClick = true, closeOnEscape = true, className = "", headerActions } = param;
    _s();
    // Handle escape key
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Modal.useEffect": ()=>{
            if (!isOpen || !closeOnEscape) return;
            const handleEscape = {
                "Modal.useEffect.handleEscape": (e)=>{
                    if (e.key === "Escape") {
                        onClose();
                    }
                }
            }["Modal.useEffect.handleEscape"];
            document.addEventListener("keydown", handleEscape);
            return ({
                "Modal.useEffect": ()=>document.removeEventListener("keydown", handleEscape)
            })["Modal.useEffect"];
        }
    }["Modal.useEffect"], [
        isOpen,
        closeOnEscape,
        onClose
    ]);
    // Prevent body scroll when modal is open
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Modal.useEffect": ()=>{
            if (isOpen) {
                document.body.style.overflow = "hidden";
            } else {
                document.body.style.overflow = "unset";
            }
            return ({
                "Modal.useEffect": ()=>{
                    document.body.style.overflow = "unset";
                }
            })["Modal.useEffect"];
        }
    }["Modal.useEffect"], [
        isOpen
    ]);
    if (!isOpen) return null;
    const getSizeClasses = ()=>{
        const sizeMap = {
            sm: "max-w-sm",
            md: "max-w-md sm:max-w-lg",
            lg: "max-w-lg sm:max-w-xl lg:max-w-2xl",
            xl: "max-w-xl sm:max-w-2xl lg:max-w-4xl",
            full: "max-w-full"
        };
        const heightMap = {
            sm: "max-h-[80vh]",
            md: "max-h-[85vh]",
            lg: "max-h-[90vh]",
            xl: "max-h-[90vh]",
            full: "max-h-[95vh]"
        };
        return "".concat(sizeMap[size], " ").concat(heightMap[size]);
    };
    const handleOverlayClick = (e)=>{
        if (closeOnOverlayClick && e.target === e.currentTarget) {
            onClose();
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-50 overflow-y-auto",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-black bg-opacity-50 transition-opacity",
                onClick: handleOverlayClick
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/shared/components/Modal/Modal.tsx",
                lineNumber: 88,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex min-h-full items-center justify-center p-4 sm:p-6",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "\n            relative w-full ".concat(getSizeClasses(), "\n            bg-white rounded-lg shadow-xl\n            transform transition-all duration-200\n            ").concat(className, "\n          "),
                    children: [
                        (title || showCloseButton || headerActions) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-between ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["spacing"].component.sm, " border-b border-gray-200"),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-1 min-w-0",
                                    children: title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["typography"].heading[3], " text-gray-900 truncate"),
                                        children: title
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Modal/Modal.tsx",
                                        lineNumber: 110,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/shared/components/Modal/Modal.tsx",
                                    lineNumber: 108,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2 ml-4",
                                    children: [
                                        headerActions,
                                        showCloseButton && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: onClose,
                                            className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["interactive"].touch.sm, " flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors"),
                                            "aria-label": "Close modal",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                                size: 20
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/shared/components/Modal/Modal.tsx",
                                                lineNumber: 126,
                                                columnNumber: 21
                                            }, ("TURBOPACK compile-time value", void 0))
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Modal/Modal.tsx",
                                            lineNumber: 121,
                                            columnNumber: 19
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontent-next/src/shared/components/Modal/Modal.tsx",
                                    lineNumber: 118,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/shared/components/Modal/Modal.tsx",
                            lineNumber: 105,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "overflow-y-auto",
                            children: children
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/shared/components/Modal/Modal.tsx",
                            lineNumber: 134,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontent-next/src/shared/components/Modal/Modal.tsx",
                    lineNumber: 95,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/shared/components/Modal/Modal.tsx",
                lineNumber: 94,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/shared/components/Modal/Modal.tsx",
        lineNumber: 86,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(Modal, "3ubReDTFssvu4DHeldAg55cW/CI=");
_c = Modal;
const __TURBOPACK__default__export__ = Modal;
var _c;
__turbopack_context__.k.register(_c, "Modal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/shared/components/Modal/ConfirmDialog.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [client] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/check.js [client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/x.js [client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Modal$2f$Modal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/Modal/Modal.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/responsive.ts [client] (ecmascript)");
;
;
;
;
const ConfirmDialog = (param)=>{
    let { isOpen, onClose, onConfirm, title = "Confirm Action", message = "Are you sure you want to continue?", confirmText = "Confirm", cancelText = "Cancel", variant = "info", loading = false } = param;
    const getVariantConfig = ()=>{
        const configs = {
            danger: {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"],
                iconColor: "text-red-600",
                iconBg: "bg-red-100",
                confirmButton: "bg-red-600 hover:bg-red-700 focus:ring-red-500"
            },
            warning: {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"],
                iconColor: "text-yellow-600",
                iconBg: "bg-yellow-100",
                confirmButton: "bg-yellow-600 hover:bg-yellow-700 focus:ring-yellow-500"
            },
            info: {
                icon: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"],
                iconColor: "text-blue-600",
                iconBg: "bg-blue-100",
                confirmButton: "bg-blue-600 hover:bg-blue-700 focus:ring-blue-500"
            }
        };
        return configs[variant];
    };
    const config = getVariantConfig();
    const IconComponent = config.icon;
    const handleConfirm = ()=>{
        if (!loading) {
            onConfirm();
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Modal$2f$Modal$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
        isOpen: isOpen,
        onClose: onClose,
        size: "sm",
        showCloseButton: false,
        closeOnOverlayClick: !loading,
        closeOnEscape: !loading,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["spacing"].component.md,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-col sm:flex-row sm:items-start gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-shrink-0 mx-auto sm:mx-0 w-12 h-12 ".concat(config.iconBg, " rounded-full flex items-center justify-center"),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(IconComponent, {
                            className: "w-6 h-6 ".concat(config.iconColor)
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/shared/components/Modal/ConfirmDialog.tsx",
                            lineNumber: 79,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Modal/ConfirmDialog.tsx",
                        lineNumber: 76,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 text-center sm:text-left relative",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-start justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["typography"].heading[4], " text-gray-900 mb-2 pr-8"),
                                        children: title
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Modal/ConfirmDialog.tsx",
                                        lineNumber: 85,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: onClose,
                                        className: "p-1 -mr-1 -mt-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors",
                                        "aria-label": "Close dialog",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                            size: 18
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Modal/ConfirmDialog.tsx",
                                            lineNumber: 93,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Modal/ConfirmDialog.tsx",
                                        lineNumber: 88,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/shared/components/Modal/ConfirmDialog.tsx",
                                lineNumber: 84,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["typography"].body.regular, " text-gray-600 mb-6"),
                                children: message
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/shared/components/Modal/ConfirmDialog.tsx",
                                lineNumber: 96,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col-reverse sm:flex-row gap-3 sm:justify-end",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: onClose,
                                        disabled: loading,
                                        className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["interactive"].button.md, " border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"),
                                        children: cancelText
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Modal/ConfirmDialog.tsx",
                                        lineNumber: 102,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: handleConfirm,
                                        disabled: loading,
                                        className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["interactive"].button.md, " ").concat(config.confirmButton, " text-white rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"),
                                        children: [
                                            loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/shared/components/Modal/ConfirmDialog.tsx",
                                                lineNumber: 115,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            confirmText
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontent-next/src/shared/components/Modal/ConfirmDialog.tsx",
                                        lineNumber: 109,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontent-next/src/shared/components/Modal/ConfirmDialog.tsx",
                                lineNumber: 101,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/shared/components/Modal/ConfirmDialog.tsx",
                        lineNumber: 83,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/shared/components/Modal/ConfirmDialog.tsx",
                lineNumber: 74,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/shared/components/Modal/ConfirmDialog.tsx",
            lineNumber: 72,
            columnNumber: 7
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/components/Modal/ConfirmDialog.tsx",
        lineNumber: 64,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_c = ConfirmDialog;
const __TURBOPACK__default__export__ = ConfirmDialog;
var _c;
__turbopack_context__.k.register(_c, "ConfirmDialog");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/shared/contexts/ConfirmContext.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ConfirmProvider",
    ()=>ConfirmProvider,
    "useConfirm",
    ()=>useConfirm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Modal$2f$ConfirmDialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/Modal/ConfirmDialog.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
;
;
const ConfirmContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
const ConfirmProvider = (param)=>{
    let { children } = param;
    _s();
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [options, setOptions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [resolveRef, setResolveRef] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const confirm = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ConfirmProvider.useCallback[confirm]": (confirmOptions)=>{
            return new Promise({
                "ConfirmProvider.useCallback[confirm]": (resolve)=>{
                    setOptions(confirmOptions);
                    setIsOpen(true);
                    setResolveRef({
                        resolve
                    });
                }
            }["ConfirmProvider.useCallback[confirm]"]);
        }
    }["ConfirmProvider.useCallback[confirm]"], []);
    const handleClose = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ConfirmProvider.useCallback[handleClose]": ()=>{
            setIsOpen(false);
            if (resolveRef) {
                resolveRef.resolve(false);
                setResolveRef(null);
            }
        }
    }["ConfirmProvider.useCallback[handleClose]"], [
        resolveRef
    ]);
    const handleConfirm = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "ConfirmProvider.useCallback[handleConfirm]": ()=>{
            setIsOpen(false);
            if (resolveRef) {
                resolveRef.resolve(true);
                setResolveRef(null);
            }
        }
    }["ConfirmProvider.useCallback[handleConfirm]"], [
        resolveRef
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ConfirmContext.Provider, {
        value: {
            confirm
        },
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Modal$2f$ConfirmDialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                isOpen: isOpen,
                onClose: handleClose,
                onConfirm: handleConfirm,
                title: options.title,
                message: options.message,
                confirmText: options.confirmText,
                cancelText: options.cancelText,
                variant: options.variant
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/shared/contexts/ConfirmContext.tsx",
                lineNumber: 50,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/shared/contexts/ConfirmContext.tsx",
        lineNumber: 48,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(ConfirmProvider, "urqZFPQO2oqvSdJ7Bn0sRLhdLgA=");
_c = ConfirmProvider;
const useConfirm = ()=>{
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useContext"])(ConfirmContext);
    if (!context) {
        throw new Error('useConfirm must be used within a ConfirmProvider');
    }
    return context;
};
_s1(useConfirm, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "ConfirmProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/shared/ui/use-toast.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "reducer",
    ()=>reducer,
    "toast",
    ()=>toast,
    "useToast",
    ()=>useToast
]);
// Inspired by react-hot-toast library
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
'use client';
;
const TOAST_LIMIT = 1;
const TOAST_REMOVE_DELAY = 1000000;
const actionTypes = {
    ADD_TOAST: 'ADD_TOAST',
    UPDATE_TOAST: 'UPDATE_TOAST',
    DISMISS_TOAST: 'DISMISS_TOAST',
    REMOVE_TOAST: 'REMOVE_TOAST'
};
let count = 0;
function genId() {
    count = (count + 1) % Number.MAX_SAFE_INTEGER;
    return count.toString();
}
const toastTimeouts = new Map();
const addToRemoveQueue = (toastId)=>{
    if (toastTimeouts.has(toastId)) {
        return;
    }
    const timeout = setTimeout(()=>{
        toastTimeouts.delete(toastId);
        dispatch({
            type: 'REMOVE_TOAST',
            toastId: toastId
        });
    }, TOAST_REMOVE_DELAY);
    toastTimeouts.set(toastId, timeout);
};
const reducer = (state, action)=>{
    switch(action.type){
        case 'ADD_TOAST':
            return {
                ...state,
                toasts: [
                    action.toast,
                    ...state.toasts
                ].slice(0, TOAST_LIMIT)
            };
        case 'UPDATE_TOAST':
            return {
                ...state,
                toasts: state.toasts.map((t)=>t.id === action.toast.id ? {
                        ...t,
                        ...action.toast
                    } : t)
            };
        case 'DISMISS_TOAST':
            {
                const { toastId } = action;
                // ! Side effects ! - This could be extracted into a dismissToast() action,
                // but I'll keep it here for simplicity
                if (toastId) {
                    addToRemoveQueue(toastId);
                } else {
                    state.toasts.forEach((toast)=>{
                        addToRemoveQueue(toast.id);
                    });
                }
                return {
                    ...state,
                    toasts: state.toasts.map((t)=>t.id === toastId || toastId === undefined ? {
                            ...t,
                            open: false
                        } : t)
                };
            }
        case 'REMOVE_TOAST':
            if (action.toastId === undefined) {
                return {
                    ...state,
                    toasts: []
                };
            }
            return {
                ...state,
                toasts: state.toasts.filter((t)=>t.id !== action.toastId)
            };
    }
};
const listeners = [];
let memoryState = {
    toasts: []
};
function dispatch(action) {
    memoryState = reducer(memoryState, action);
    listeners.forEach((listener)=>{
        listener(memoryState);
    });
}
function toast(param) {
    let { ...props } = param;
    const id = genId();
    const update = (props)=>dispatch({
            type: 'UPDATE_TOAST',
            toast: {
                ...props,
                id
            }
        });
    const dismiss = ()=>dispatch({
            type: 'DISMISS_TOAST',
            toastId: id
        });
    dispatch({
        type: 'ADD_TOAST',
        toast: {
            ...props,
            id,
            open: true,
            onOpenChange: (open)=>{
                if (!open) dismiss();
            }
        }
    });
    return {
        id: id,
        dismiss,
        update
    };
}
function useToast() {
    _s();
    const [state, setState] = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"](memoryState);
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"]({
        "useToast.useEffect": ()=>{
            listeners.push(setState);
            return ({
                "useToast.useEffect": ()=>{
                    const index = listeners.indexOf(setState);
                    if (index > -1) {
                        listeners.splice(index, 1);
                    }
                }
            })["useToast.useEffect"];
        }
    }["useToast.useEffect"], [
        state
    ]);
    return {
        ...state,
        toast,
        dismiss: (toastId)=>dispatch({
                type: 'DISMISS_TOAST',
                toastId
            })
    };
}
_s(useToast, "SPWE98mLGnlsnNfIwu/IAKTSZtk=");
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/shared/utils/cn.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/clsx/dist/clsx.mjs [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/tailwind-merge/dist/bundle-mjs.mjs [client] (ecmascript)");
;
;
function cn() {
    for(var _len = arguments.length, inputs = new Array(_len), _key = 0; _key < _len; _key++){
        inputs[_key] = arguments[_key];
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/shared/ui/toast.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toast",
    ()=>Toast,
    "ToastAction",
    ()=>ToastAction,
    "ToastClose",
    ()=>ToastClose,
    "ToastDescription",
    ()=>ToastDescription,
    "ToastProvider",
    ()=>ToastProvider,
    "ToastTitle",
    ()=>ToastTitle,
    "ToastViewport",
    ()=>ToastViewport
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@radix-ui/react-toast/dist/index.mjs [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/class-variance-authority/dist/index.mjs [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/x.js [client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/cn.ts [client] (ecmascript)");
'use client';
;
;
;
;
;
;
const ToastProvider = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Provider"];
const ToastViewport = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["forwardRef"](_c = (param, ref)=>{
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Viewport"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])('fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/toast.tsx",
        lineNumber: 16,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c1 = ToastViewport;
ToastViewport.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Viewport"].displayName;
const toastVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["cva"])('group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full', {
    variants: {
        variant: {
            default: 'border bg-background text-foreground',
            destructive: 'destructive group border-destructive bg-destructive text-destructive-foreground'
        }
    },
    defaultVariants: {
        variant: 'default'
    }
});
const Toast = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["forwardRef"](_c2 = (param, ref)=>{
    let { className, variant, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Root"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])(toastVariants({
            variant
        }), className),
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/toast.tsx",
        lineNumber: 49,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
});
_c3 = Toast;
Toast.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Root"].displayName;
const ToastAction = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["forwardRef"](_c4 = (param, ref)=>{
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Action"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])('inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/toast.tsx",
        lineNumber: 62,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c5 = ToastAction;
ToastAction.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Action"].displayName;
const ToastClose = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["forwardRef"](_c6 = (param, ref)=>{
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Close"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])('absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600', className),
        "toast-close": "",
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
            className: "h-4 w-4"
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/shared/ui/toast.tsx",
            lineNumber: 86,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/toast.tsx",
        lineNumber: 77,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c7 = ToastClose;
ToastClose.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Close"].displayName;
const ToastTitle = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["forwardRef"](_c8 = (param, ref)=>{
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Title"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])('text-sm font-semibold', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/toast.tsx",
        lineNumber: 95,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c9 = ToastTitle;
ToastTitle.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Title"].displayName;
const ToastDescription = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["forwardRef"](_c10 = (param, ref)=>{
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Description"], {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])('text-sm opacity-90', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/toast.tsx",
        lineNumber: 107,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0));
});
_c11 = ToastDescription;
ToastDescription.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$toast$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Description"].displayName;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11;
__turbopack_context__.k.register(_c, "ToastViewport$React.forwardRef");
__turbopack_context__.k.register(_c1, "ToastViewport");
__turbopack_context__.k.register(_c2, "Toast$React.forwardRef");
__turbopack_context__.k.register(_c3, "Toast");
__turbopack_context__.k.register(_c4, "ToastAction$React.forwardRef");
__turbopack_context__.k.register(_c5, "ToastAction");
__turbopack_context__.k.register(_c6, "ToastClose$React.forwardRef");
__turbopack_context__.k.register(_c7, "ToastClose");
__turbopack_context__.k.register(_c8, "ToastTitle$React.forwardRef");
__turbopack_context__.k.register(_c9, "ToastTitle");
__turbopack_context__.k.register(_c10, "ToastDescription$React.forwardRef");
__turbopack_context__.k.register(_c11, "ToastDescription");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/shared/ui/toaster.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toaster",
    ()=>Toaster
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/use-toast.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$toast$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/toast.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function Toaster() {
    _s();
    const { toasts } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useToast"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$toast$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ToastProvider"], {
        children: [
            toasts.map(function(param) {
                let { id, title, description, action, ...props } = param;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$toast$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Toast"], {
                    ...props,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid gap-1",
                            children: [
                                title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$toast$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ToastTitle"], {
                                    children: title
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/shared/ui/toaster.tsx",
                                    lineNumber: 22,
                                    columnNumber: 25
                                }, this),
                                description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$toast$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ToastDescription"], {
                                    children: description
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/shared/ui/toaster.tsx",
                                    lineNumber: 24,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontent-next/src/shared/ui/toaster.tsx",
                            lineNumber: 21,
                            columnNumber: 13
                        }, this),
                        action,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$toast$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ToastClose"], {}, void 0, false, {
                            fileName: "[project]/frontent-next/src/shared/ui/toaster.tsx",
                            lineNumber: 28,
                            columnNumber: 13
                        }, this)
                    ]
                }, id, true, {
                    fileName: "[project]/frontent-next/src/shared/ui/toaster.tsx",
                    lineNumber: 20,
                    columnNumber: 11
                }, this);
            }),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$toast$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ToastViewport"], {}, void 0, false, {
                fileName: "[project]/frontent-next/src/shared/ui/toaster.tsx",
                lineNumber: 32,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/shared/ui/toaster.tsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
_s(Toaster, "1YTCnXrq2qRowe0H/LBWLjtXoYc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$use$2d$toast$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useToast"]
    ];
});
_c = Toaster;
var _c;
__turbopack_context__.k.register(_c, "Toaster");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/pages/_app.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>App
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LanguageContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/contexts/LanguageContext.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$UIConfigContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/contexts/UIConfigContext.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$ConfirmContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/contexts/ConfirmContext.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$toaster$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/toaster.tsx [client] (ecmascript)");
;
;
;
;
;
;
;
function App(param) {
    let { Component, pageProps } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$UIConfigContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["UIConfigProvider"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LanguageContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["LanguageProvider"], {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$ConfirmContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ConfirmProvider"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "medprep-site-root",
                        style: {
                            fontFamily: 'var(--font-sans-stack, "Source Sans 3", system-ui, sans-serif)',
                            fontSize: "var(--base-font-size, 16px)",
                            lineHeight: "var(--app-line-height, 1.5)",
                            minHeight: "100vh",
                            background: "var(--app-bg, #f4f4f5)",
                            color: "var(--app-text, #18181b)"
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Component, {
                            ...pageProps
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/pages/_app.tsx",
                            lineNumber: 25,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/pages/_app.tsx",
                        lineNumber: 14,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$toaster$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Toaster"], {}, void 0, false, {
                        fileName: "[project]/frontent-next/pages/_app.tsx",
                        lineNumber: 27,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/pages/_app.tsx",
                lineNumber: 13,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/frontent-next/pages/_app.tsx",
            lineNumber: 12,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/pages/_app.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_c = App;
var _c;
__turbopack_context__.k.register(_c, "App");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[next]/entry/page-loader.ts { PAGE => \"[project]/frontent-next/pages/_app.tsx [client] (ecmascript)\" } [client] (ecmascript)", ((__turbopack_context__, module, exports) => {

const PAGE_PATH = "/_app";
(window.__NEXT_P = window.__NEXT_P || []).push([
    PAGE_PATH,
    ()=>{
        return __turbopack_context__.r("[project]/frontent-next/pages/_app.tsx [client] (ecmascript)");
    }
]);
// @ts-expect-error module.hot exists
if (module.hot) {
    // @ts-expect-error module.hot exists
    module.hot.dispose(function() {
        window.__NEXT_P.push([
            PAGE_PATH
        ]);
    });
}
}),
"[hmr-entry]/hmr-entry.js { ENTRY => \"[project]/frontent-next/pages/_app\" }", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.r("[next]/entry/page-loader.ts { PAGE => \"[project]/frontent-next/pages/_app.tsx [client] (ecmascript)\" } [client] (ecmascript)");
}),
]);

//# sourceMappingURL=%5Broot-of-the-server%5D__f09cd34e._.js.map