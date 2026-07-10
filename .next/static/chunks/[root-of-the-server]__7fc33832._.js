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
"[project]/frontent-next/src/app/config/menu.config.ts [client] (ecmascript)", ((__turbopack_context__) => {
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/types/menu.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getAccessiblePaths",
    ()=>getAccessiblePaths,
    "getMenuItemsForRole",
    ()=>getMenuItemsForRole,
    "hasPermission",
    ()=>hasPermission
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$menu$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/config/menu.config.ts [client] (ecmascript)");
;
function getMenuItemsForRole(userRoles) {
    if (!userRoles || userRoles.length === 0) return [];
    // Normalize roles to string array
    const normalizedRoles = userRoles.map((role)=>{
        var _role_role;
        return typeof role === 'string' ? role : ((_role_role = role.role) === null || _role_role === void 0 ? void 0 : _role_role.name) || role.name || role;
    }).filter(Boolean);
    // SUPERADMIN has access to everything - return all menu items
    if (normalizedRoles.includes('SUPERADMIN')) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$menu$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MENU_CONFIG"].items.map((item)=>({
                ...item,
                submenu: item.submenu || null
            }));
    }
    // For other roles (including ADMIN), filter based on role permissions
    const filteredItems = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$menu$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MENU_CONFIG"].items.filter((item)=>{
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
        const rolePermissions = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$menu$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MENU_CONFIG"].permissions[role];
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
"[project]/frontent-next/src/shared/hooks/useResponsiveLayout.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "useResponsiveLayout",
    ()=>useResponsiveLayout
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/responsive.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
const useResponsiveLayout = function() {
    let preferredLayout = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "horizontal";
    _s();
    const [state, setState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        isMobile: false,
        isTablet: false,
        isDesktop: true,
        screenWidth: ("TURBOPACK compile-time truthy", 1) ? window.innerWidth : "TURBOPACK unreachable",
        shouldUseVerticalLayout: false
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useResponsiveLayout.useEffect": ()=>{
            const handleResize = {
                "useResponsiveLayout.useEffect.handleResize": ()=>{
                    const width = window.innerWidth;
                    const isMobile = width < __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["breakpoints"].md; // < 768px
                    const isTablet = width >= __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["breakpoints"].md && width < __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["breakpoints"].lg; // 768px - 1024px
                    const isDesktop = width >= __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["breakpoints"].lg; // >= 1024px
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
                }
            }["useResponsiveLayout.useEffect.handleResize"];
            // Set initial state
            handleResize();
            // Add event listener
            window.addEventListener("resize", handleResize);
            // Cleanup
            return ({
                "useResponsiveLayout.useEffect": ()=>window.removeEventListener("resize", handleResize)
            })["useResponsiveLayout.useEffect"];
        }
    }["useResponsiveLayout.useEffect"], [
        preferredLayout
    ]);
    return state;
};
_s(useResponsiveLayout, "NYFnGGYKSATTZfBzXpoeuCUXGzM=");
const __TURBOPACK__default__export__ = useResponsiveLayout;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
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
"[project]/frontent-next/src/shared/contexts/LayoutHeaderLeadingContext.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LayoutHeaderLeadingContext",
    ()=>LayoutHeaderLeadingContext,
    "useLayoutHeaderLeading",
    ()=>useLayoutHeaderLeading
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
const LayoutHeaderLeadingContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["createContext"])(null);
function useLayoutHeaderLeading() {
    _s();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useContext"])(LayoutHeaderLeadingContext);
}
_s(useLayoutHeaderLeading, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/shared/components/Common/IconMap.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "iconMap",
    ()=>iconMap
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$car$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Car$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/car.js [client] (ecmascript) <export default as Car>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/credit-card.js [client] (ecmascript) <export default as CreditCard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/message-square.js [client] (ecmascript) <export default as MessageSquare>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/map-pin.js [client] (ecmascript) <export default as MapPin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/truck.js [client] (ecmascript) <export default as Truck>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/settings.js [client] (ecmascript) <export default as Settings>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/file-text.js [client] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/activity.js [client] (ecmascript) <export default as Activity>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/bell.js [client] (ecmascript) <export default as Bell>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/triangle-alert.js [client] (ecmascript) <export default as AlertTriangle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/users.js [client] (ecmascript) <export default as Users>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/shield.js [client] (ecmascript) <export default as Shield>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/book-open.js [client] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-question-mark.js [client] (ecmascript) <export default as HelpCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/pencil.js [client] (ecmascript) <export default as Pencil>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$grid$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutGrid$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/layout-grid.js [client] (ecmascript) <export default as LayoutGrid>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/package.js [client] (ecmascript) <export default as Package>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$marked$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookMarked$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/book-marked.js [client] (ecmascript) <export default as BookMarked>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$tag$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Tag$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/tag.js [client] (ecmascript) <export default as Tag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$folder$2d$tree$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FolderTree$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/folder-tree.js [client] (ecmascript) <export default as FolderTree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/layers.js [client] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$dot$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleDot$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle-dot.js [client] (ecmascript) <export default as CircleDot>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wrench$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Wrench$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/wrench.js [client] (ecmascript) <export default as Wrench>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$palette$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Palette$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/palette.js [client] (ecmascript) <export default as Palette>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/database.js [client] (ecmascript) <export default as Database>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/zap.js [client] (ecmascript) <export default as Zap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/building-2.js [client] (ecmascript) <export default as Building2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/star.js [client] (ecmascript) <export default as Star>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/sparkles.js [client] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/target.js [client] (ecmascript) <export default as Target>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/trophy.js [client] (ecmascript) <export default as Trophy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/calendar-days.js [client] (ecmascript) <export default as CalendarDays>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$inbox$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Inbox$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/inbox.js [client] (ecmascript) <export default as Inbox>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flag$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Flag$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/flag.js [client] (ecmascript) <export default as Flag>");
;
const iconMap = {
    "🏠": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layout$2d$grid$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LayoutGrid$3e$__["LayoutGrid"],
    "🚗": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$car$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Car$3e$__["Car"],
    "💳": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__["CreditCard"],
    "💬": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$message$2d$square$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MessageSquare$3e$__["MessageSquare"],
    "📍": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"],
    "🚛": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$truck$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Truck$3e$__["Truck"],
    "⚙️": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"],
    "📋": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"],
    "📊": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"],
    "📱": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"],
    "💰": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__["CreditCard"],
    "🧾": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"],
    "🆘": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$triangle$2d$alert$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertTriangle$3e$__["AlertTriangle"],
    "🔔": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"],
    "🚏": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"],
    "🏁": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"],
    "⭐": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$star$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Star$3e$__["Star"],
    "👨‍💼": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
    "🗺️": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$map$2d$pin$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__MapPin$3e$__["MapPin"],
    "🔧": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"],
    "⛽": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$activity$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Activity$3e$__["Activity"],
    "👥": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$users$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Users$3e$__["Users"],
    "🔐": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"],
    "📝": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"],
    "📚": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"],
    "❓": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$question$2d$mark$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__HelpCircle$3e$__["HelpCircle"],
    "✏️": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$pencil$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Pencil$3e$__["Pencil"],
    "📄": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"],
    "🃏": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"],
    "🗂️": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$folder$2d$tree$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__FolderTree$3e$__["FolderTree"],
    "🛠️": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$wrench$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Wrench$3e$__["Wrench"],
    "📦": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$package$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Package$3e$__["Package"],
    "🏗️": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$building$2d$2$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Building2$3e$__["Building2"],
    "🏷️": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$tag$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Tag$3e$__["Tag"],
    "📖": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$marked$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__BookMarked$3e$__["BookMarked"],
    "⭕": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$dot$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleDot$3e$__["CircleDot"],
    "🎨": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$palette$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Palette$3e$__["Palette"],
    "🗄️": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"],
    "⚡": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"],
    "🛡️": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shield$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Shield$3e$__["Shield"],
    "✨": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"],
    "🎯": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$target$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Target$3e$__["Target"],
    "🏆": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__["Trophy"],
    "📅": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$calendar$2d$days$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CalendarDays$3e$__["CalendarDays"],
    "📨": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$inbox$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Inbox$3e$__["Inbox"],
    "🚩": __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$flag$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Flag$3e$__["Flag"]
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/config/navSections.config.ts [client] (ecmascript)", ((__turbopack_context__) => {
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/styled-jsx/style.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/chevron-right.js [client] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/chevron-left.js [client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cross$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Cross$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/cross.js [client] (ecmascript) <export default as Cross>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/house.js [client] (ecmascript) <export default as Home>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Common$2f$IconMap$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/Common/IconMap.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LanguageContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/contexts/LanguageContext.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$navSections$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/config/navSections.config.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
;
function normalizeRoles(user) {
    var _user_roles;
    const raw = (_user_roles = user === null || user === void 0 ? void 0 : user.roles) !== null && _user_roles !== void 0 ? _user_roles : [];
    return raw.map((role)=>{
        var _role_role;
        return typeof role === "string" ? role.toUpperCase() : String((role === null || role === void 0 ? void 0 : role.name) || (role === null || role === void 0 ? void 0 : (_role_role = role.role) === null || _role_role === void 0 ? void 0 : _role_role.name) || "").toUpperCase();
    }).filter(Boolean);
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
    if (!(name === null || name === void 0 ? void 0 : name.trim())) return "U";
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
const Sidebar = (param)=>{
    let { menuItems, activeMenu, expandedMenus, user, applicationTitle, onMenuChange, onToggleMenu, isCollapsed = false, onToggleCollapse } = param;
    _s();
    const { t, isRTL } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LanguageContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    const rtldir = isRTL ? "rtl" : "ltr";
    const roleStrs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Sidebar.useMemo[roleStrs]": ()=>normalizeRoles(user)
    }["Sidebar.useMemo[roleStrs]"], [
        user
    ]);
    const workspaceKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Sidebar.useMemo[workspaceKey]": ()=>workspaceSubtitleKey(roleStrs)
    }["Sidebar.useMemo[workspaceKey]"], [
        roleStrs
    ]);
    const primaryRoleLabel = roleStrs[0] ? roleStrs[0].replace(/_/g, " ").toLowerCase().replace(/\b\w/g, (c)=>c.toUpperCase()) : t("common.user");
    const sectionsWithItems = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Sidebar.useMemo[sectionsWithItems]": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$navSections$2e$config$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["NAV_SIDEBAR_SECTIONS"].map({
                "Sidebar.useMemo[sectionsWithItems]": (section)=>({
                        ...section,
                        items: menuItems.filter({
                            "Sidebar.useMemo[sectionsWithItems]": (m)=>section.menuItemIds.includes(m.id)
                        }["Sidebar.useMemo[sectionsWithItems]"])
                    })
            }["Sidebar.useMemo[sectionsWithItems]"]).filter({
                "Sidebar.useMemo[sectionsWithItems]": (s)=>s.items.length > 0
            }["Sidebar.useMemo[sectionsWithItems]"])
    }["Sidebar.useMemo[sectionsWithItems]"], [
        menuItems
    ]);
    const isItemOrChildActive = (item)=>{
        var _item_submenu;
        if (activeMenu === item.id) return true;
        var _item_submenu_some;
        return (_item_submenu_some = (_item_submenu = item.submenu) === null || _item_submenu === void 0 ? void 0 : _item_submenu.some((s)=>s.id === activeMenu)) !== null && _item_submenu_some !== void 0 ? _item_submenu_some : false;
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                id: "996f3600f4cb5529",
                children: ".sidebar-scroll.jsx-996f3600f4cb5529::-webkit-scrollbar{width:6px}.submenu-scroll.jsx-996f3600f4cb5529::-webkit-scrollbar{width:6px}.sidebar-scroll.jsx-996f3600f4cb5529::-webkit-scrollbar-track{background:var(--sidebar-scrollbar-track);border-radius:3px}.submenu-scroll.jsx-996f3600f4cb5529::-webkit-scrollbar-track{background:var(--sidebar-scrollbar-track);border-radius:3px}.sidebar-scroll.jsx-996f3600f4cb5529::-webkit-scrollbar-thumb{background:var(--sidebar-scrollbar-thumb);opacity:.45;border-radius:3px}.submenu-scroll.jsx-996f3600f4cb5529::-webkit-scrollbar-thumb{background:var(--sidebar-scrollbar-thumb);opacity:.45;border-radius:3px}.sidebar-scroll.jsx-996f3600f4cb5529.jsx-996f3600f4cb5529::-webkit-scrollbar-thumb:hover{opacity:.75}.submenu-scroll.jsx-996f3600f4cb5529.jsx-996f3600f4cb5529::-webkit-scrollbar-thumb:hover{opacity:.75}"
            }, void 0, false, void 0, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-996f3600f4cb5529" + " " + "h-full flex flex-col transition-all duration-300 ease-in-out relative border-r bg-[color:var(--sidebar-bg)] text-[color:var(--sidebar-fg)] border-[color:var(--sidebar-border)] ".concat(isCollapsed ? "w-16" : "w-56"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-996f3600f4cb5529" + " " + "p-4 border-b relative shrink-0 border-[color:var(--sidebar-border)]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-996f3600f4cb5529" + " " + "flex items-start gap-3 ".concat(isCollapsed ? "justify-center" : ""),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-996f3600f4cb5529" + " " + "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[color:var(--color-primary-500)] text-white shadow-sm ring-2 ring-[color:var(--color-primary-400)]/35",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cross$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Cross$3e$__["Cross"], {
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
                                !isCollapsed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-996f3600f4cb5529" + " " + "min-w-0 flex-1 pr-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            className: "jsx-996f3600f4cb5529" + " " + "text-lg font-bold leading-tight text-[color:var(--sidebar-fg)] truncate",
                                            children: applicationTitle
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                            lineNumber: 130,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                onToggleCollapse && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: onToggleCollapse,
                                    "aria-label": isCollapsed ? "Expand sidebar" : "Collapse sidebar",
                                    className: "jsx-996f3600f4cb5529" + " " + "p-1.5 rounded-md text-[color:var(--sidebar-muted)] hover:bg-[color:var(--sidebar-item-hover)] hover:text-[color:var(--sidebar-fg)] transition-colors absolute ".concat(!isCollapsed ? "top-3 right-3" : "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"),
                                    children: isCollapsed ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                        size: 22
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                        lineNumber: 150,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        dir: rtldir,
                        style: {
                            scrollbarWidth: "thin",
                            scrollbarColor: "var(--sidebar-scrollbar-thumb) var(--sidebar-scrollbar-track)"
                        },
                        className: "jsx-996f3600f4cb5529" + " " + "flex-1 py-2 pb-4 overflow-y-auto overflow-x-hidden sidebar-scroll min-h-0",
                        children: sectionsWithItems.map((section)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-996f3600f4cb5529" + " " + "mb-1",
                                children: [
                                    !isCollapsed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "jsx-996f3600f4cb5529" + " " + "text-[10px] font-semibold tracking-[0.12em] px-4 pt-4 pb-1.5 uppercase text-[color:var(--sidebar-muted)]",
                                        children: t(section.labelKey)
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                        lineNumber: 170,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-996f3600f4cb5529" + " " + "space-y-0.5",
                                        children: section.items.map((item)=>{
                                            var _item_submenu;
                                            const IconComponent = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Common$2f$IconMap$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["iconMap"][item.icon] || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"];
                                            const hasSubmenu = item.submenu && item.submenu.length > 0;
                                            const isSubmenuOpen = expandedMenus.includes(item.id);
                                            const rowActive = isItemOrChildActive(item);
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-996f3600f4cb5529" + " " + "group relative px-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>{
                                                            if (hasSubmenu) {
                                                                onToggleMenu(item.id);
                                                            } else {
                                                                onMenuChange(item.id);
                                                            }
                                                        },
                                                        title: isCollapsed ? t(item.label) : undefined,
                                                        className: "jsx-996f3600f4cb5529" + " " + "w-full flex items-center gap-2.5 text-left rounded-lg transition-colors ".concat(isCollapsed ? "justify-center px-2 py-2.5" : "px-3 py-2.5", " ").concat(rowActive && !hasSubmenu ? "bg-[color:var(--color-primary-600)] text-white shadow-sm" : rowActive && hasSubmenu ? "bg-[color:var(--sidebar-item-active)] text-[color:var(--sidebar-fg)]" : "text-[color:var(--sidebar-fg)]/95 hover:bg-[color:var(--sidebar-item-hover)]"),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "jsx-996f3600f4cb5529" + " " + "flex-shrink-0 opacity-95 [&_svg]:stroke-[1.75]",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(IconComponent, {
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
                                                            !isCollapsed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "jsx-996f3600f4cb5529" + " " + "text-sm font-medium truncate flex-1 min-w-0",
                                                                        children: t(item.label)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                                                        lineNumber: 208,
                                                                        columnNumber: 29
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    item.navBadge === "ai" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "jsx-996f3600f4cb5529" + " " + "shrink-0 rounded-full bg-[color:var(--color-primary-400)]/20 text-[10px] font-semibold px-2 py-0.5 text-[color:var(--sidebar-fg)] ring-1 ring-[color:var(--color-primary-400)]/40",
                                                                        children: t("nav.badgeAi")
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                                                        lineNumber: 212,
                                                                        columnNumber: 31
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    hasSubmenu && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "jsx-996f3600f4cb5529" + " " + "flex-shrink-0 text-[color:var(--sidebar-muted)]",
                                                                        children: isRTL ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                                                                            size: 18,
                                                                            className: "transition-transform duration-200 ".concat(isSubmenuOpen ? "-rotate-90" : "rotate-0")
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                                                            lineNumber: 219,
                                                                            columnNumber: 35
                                                                        }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                                            size: 18,
                                                                            className: "transition-transform duration-200 ".concat(isSubmenuOpen ? "rotate-90" : "rotate-0")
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
                                                    hasSubmenu && !isCollapsed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            scrollbarWidth: "thin",
                                                            scrollbarColor: "var(--sidebar-scrollbar-thumb) var(--sidebar-scrollbar-track)"
                                                        },
                                                        className: "jsx-996f3600f4cb5529" + " " + "ml-3 pl-3 border-l mt-0.5 space-y-0.5 submenu-scroll overflow-y-auto transition-all duration-300 border-[color:var(--sidebar-border)] ".concat(isSubmenuOpen ? "max-h-[480px] opacity-100 py-1" : "max-h-0 opacity-0 overflow-hidden py-0"),
                                                        children: (_item_submenu = item.submenu) === null || _item_submenu === void 0 ? void 0 : _item_submenu.map((subItem)=>{
                                                            const SubIcon = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Common$2f$IconMap$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["iconMap"][subItem.icon] || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"];
                                                            const subActive = activeMenu === subItem.id;
                                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: ()=>onMenuChange(subItem.id),
                                                                className: "jsx-996f3600f4cb5529" + " " + "w-full flex items-center gap-2 text-left text-sm rounded-md px-2 py-2 transition-colors ".concat(subActive ? "bg-[color:var(--color-primary-600)] text-white" : "text-[color:var(--sidebar-muted)] hover:bg-[color:var(--sidebar-item-hover)] hover:text-[color:var(--sidebar-fg)]"),
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SubIcon, {
                                                                        size: 16,
                                                                        className: "jsx-996f3600f4cb5529"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                                                        lineNumber: 266,
                                                                        columnNumber: 33
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                                                    isCollapsed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "jsx-996f3600f4cb5529" + " " + "absolute top-0 px-2 py-1.5 text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50 border bg-[color:var(--color-primary-900)] text-[color:var(--sidebar-fg)] border-[color:var(--sidebar-border)] ".concat(isRTL ? "right-full mr-2" : "left-full ml-2"),
                                                        children: [
                                                            t(item.label),
                                                            hasSubmenu && item.submenu && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "jsx-996f3600f4cb5529" + " " + "mt-1 space-y-0.5 border-t pt-1 border-[color:var(--sidebar-border)] text-[color:var(--sidebar-muted)]",
                                                                children: item.submenu.map((subItem)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "jsx-996f3600f4cb5529" + " " + "mt-auto border-t p-3 shrink-0 border-[color:var(--sidebar-border)] bg-[color:var(--sidebar-bg)]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-996f3600f4cb5529" + " " + "flex items-center gap-3 ".concat(isCollapsed ? "justify-center" : ""),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-996f3600f4cb5529" + " " + "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[color:var(--color-primary-800)] text-sm font-semibold text-[color:var(--sidebar-fg)] ring-1 ring-[color:var(--color-primary-600)]/50",
                                    children: userInitials(user === null || user === void 0 ? void 0 : user.name)
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                    lineNumber: 303,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                !isCollapsed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-996f3600f4cb5529" + " " + "min-w-0 flex-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "jsx-996f3600f4cb5529" + " " + "text-sm font-medium text-[color:var(--sidebar-fg)] truncate",
                                            children: (user === null || user === void 0 ? void 0 : user.name) || t("common.user")
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx",
                                            lineNumber: 308,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
_s(Sidebar, "syj/qI0SEVP6PEk0HzGmM7Zfchk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LanguageContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["useLanguage"]
    ];
});
_c = Sidebar;
const __TURBOPACK__default__export__ = Sidebar;
var _c;
__turbopack_context__.k.register(_c, "Sidebar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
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
"[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/styled-jsx/style.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Common$2f$IconMap$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/Common/IconMap.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useTheme$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/hooks/useTheme.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LanguageContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/contexts/LanguageContext.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/house.js [client] (ecmascript) <export default as Home>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/chevron-down.js [client] (ecmascript) <export default as ChevronDown>");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
;
const HorizontalMenu = (param)=>{
    let { menuItems, activeMenu, user, applicationTitle, onMenuChange, onLogout, className = "" } = param;
    var _user_roles;
    _s();
    const { config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useTheme$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useTheme"])();
    const { t, isRTL } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LanguageContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    const rtldir = isRTL ? "rtl" : "ltr";
    const [activeDropdown, setActiveDropdown] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [hoveredItem, setHoveredItem] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [dropdownPosition, setDropdownPosition] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])({
        top: 0,
        left: 0
    });
    const dropdownRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])({});
    const menuItemRefs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])({});
    // Close dropdown when clicking outside
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HorizontalMenu.useEffect": ()=>{
            const handleClickOutside = {
                "HorizontalMenu.useEffect.handleClickOutside": (event)=>{
                    const target = event.target;
                    const isInsideDropdown = Object.values(dropdownRefs.current).some({
                        "HorizontalMenu.useEffect.handleClickOutside.isInsideDropdown": (ref)=>ref && ref.contains(target)
                    }["HorizontalMenu.useEffect.handleClickOutside.isInsideDropdown"]);
                    const isInsideMenuItem = Object.values(menuItemRefs.current).some({
                        "HorizontalMenu.useEffect.handleClickOutside.isInsideMenuItem": (ref)=>ref && ref.contains(target)
                    }["HorizontalMenu.useEffect.handleClickOutside.isInsideMenuItem"]);
                    if (!isInsideDropdown && !isInsideMenuItem) {
                        setActiveDropdown(null);
                    }
                }
            }["HorizontalMenu.useEffect.handleClickOutside"];
            const handleResize = {
                "HorizontalMenu.useEffect.handleResize": ()=>{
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
                }
            }["HorizontalMenu.useEffect.handleResize"];
            document.addEventListener("mousedown", handleClickOutside);
            window.addEventListener("resize", handleResize);
            window.addEventListener("scroll", handleResize);
            return ({
                "HorizontalMenu.useEffect": ()=>{
                    document.removeEventListener("mousedown", handleClickOutside);
                    window.removeEventListener("resize", handleResize);
                    window.removeEventListener("scroll", handleResize);
                }
            })["HorizontalMenu.useEffect"];
        }
    }["HorizontalMenu.useEffect"], [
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                id: "fa1eb8964379e79d",
                children: ".horizontal-menu.jsx-fa1eb8964379e79d{background:linear-gradient(135deg,var(--color-primary-800)0%,var(--color-primary-900)100%);z-index:1000;position:relative;box-shadow:0 2px 10px rgba(0,0,0,.1)}.menu-item.jsx-fa1eb8964379e79d{z-index:1001;transition:all .2s;position:relative}.menu-item.jsx-fa1eb8964379e79d:hover{background:rgba(var(--color-primary-500-rgb,59,130,246),.1)}.menu-item.active.jsx-fa1eb8964379e79d{background:rgba(var(--color-primary-500-rgb,59,130,246),.2);border-bottom:2px solid var(--color-primary-500)}.menu-item.jsx-fa1eb8964379e79d:has(.dropdown.open){z-index:10001}.menu-item.dropdown-open.jsx-fa1eb8964379e79d{z-index:10001}.dropdown.jsx-fa1eb8964379e79d{background:var(--app-surface);min-width:200px;color:var(--app-text);border:1px solid var(--app-border);z-index:9999;opacity:0;pointer-events:none;border-radius:8px;flex-direction:column;transition:all .2s;display:flex;position:fixed;overflow:hidden;transform:translateY(-10px);box-shadow:0 10px 25px rgba(0,0,0,.15)}.dropdown.open.jsx-fa1eb8964379e79d{opacity:1;pointer-events:auto;z-index:10000;transform:translateY(0)}.dropdown-item.jsx-fa1eb8964379e79d{width:100%;color:var(--app-text);border-bottom:1px solid var(--app-border);text-align:left;cursor:pointer;background:0 0;border-top:none;border-left:none;border-right:none;padding:8px 16px;transition:all .2s;display:block}.dropdown-item.jsx-fa1eb8964379e79d:last-child{border-bottom:none}.dropdown-item.jsx-fa1eb8964379e79d:first-child{border-top-left-radius:8px;border-top-right-radius:8px}.dropdown-item.jsx-fa1eb8964379e79d:last-child{border-bottom-right-radius:8px;border-bottom-left-radius:8px}.dropdown-item.jsx-fa1eb8964379e79d:hover{background:var(--app-elevated);color:var(--app-text)}.dropdown-item.active.jsx-fa1eb8964379e79d{background:var(--color-primary-100);color:var(--color-primary-700)}.user-info.jsx-fa1eb8964379e79d{background:rgba(255,255,255,.1);border-radius:8px;margin-left:auto;padding:8px 12px}.app-title.jsx-fa1eb8964379e79d{color:#fff;font-size:1.25rem;font-weight:700}.user-name.jsx-fa1eb8964379e79d{color:#fff;font-size:.875rem;font-weight:500}.user-role.jsx-fa1eb8964379e79d{color:#d1d5db;font-size:.75rem}.flex-shrink-0.jsx-fa1eb8964379e79d{flex-shrink:0}.flex-1.jsx-fa1eb8964379e79d{flex:1}.min-w-max.jsx-fa1eb8964379e79d{min-width:max-content}.whitespace-nowrap.jsx-fa1eb8964379e79d{white-space:nowrap}.overflow-x-auto.jsx-fa1eb8964379e79d{overflow-x:auto}.bg-gradient-to-r.jsx-fa1eb8964379e79d{background-image:linear-gradient(to right,var(--tw-gradient-stops))}.bg-gradient-to-l.jsx-fa1eb8964379e79d{background-image:linear-gradient(to left,var(--tw-gradient-stops))}.from-gray-900.jsx-fa1eb8964379e79d{--tw-gradient-from:#111827;--tw-gradient-stops:var(--tw-gradient-from),var(--tw-gradient-to,rgba(17,24,39,0))}.to-transparent.jsx-fa1eb8964379e79d{--tw-gradient-to:transparent}.absolute.jsx-fa1eb8964379e79d{position:absolute}.left-0.jsx-fa1eb8964379e79d{left:0}.right-0.jsx-fa1eb8964379e79d{right:0}.top-0.jsx-fa1eb8964379e79d{top:0}.bottom-0.jsx-fa1eb8964379e79d{bottom:0}.w-4.jsx-fa1eb8964379e79d{width:1rem}.pointer-events-none.jsx-fa1eb8964379e79d{pointer-events:none}.z-10.jsx-fa1eb8964379e79d{z-index:10}.px-4.jsx-fa1eb8964379e79d{padding-left:1rem;padding-right:1rem}.flex.jsx-fa1eb8964379e79d{display:flex}.flex-direction-column.jsx-fa1eb8964379e79d{flex-direction:column}.block.jsx-fa1eb8964379e79d{display:block}.w-full.jsx-fa1eb8964379e79d{width:100%}.text-left.jsx-fa1eb8964379e79d{text-align:left}.logout-btn.jsx-fa1eb8964379e79d{color:#fca5a5;cursor:pointer;background:rgba(239,68,68,.1);border:1px solid rgba(239,68,68,.2);border-radius:6px;margin-left:8px;padding:6px 12px;font-size:.75rem;font-weight:500;transition:all .2s}.logout-btn.jsx-fa1eb8964379e79d:hover{color:#f87171;background:rgba(239,68,68,.2);border-color:rgba(239,68,68,.3)}.scrollbar-hide.jsx-fa1eb8964379e79d{-ms-overflow-style:none;scrollbar-width:none}.scrollbar-hide.jsx-fa1eb8964379e79d::-webkit-scrollbar{display:none}@media (max-width:1024px){.horizontal-menu.jsx-fa1eb8964379e79d{transition:all .3s ease-in-out}.app-title.jsx-fa1eb8964379e79d{font-size:1.1rem;transition:all .3s ease-in-out}.user-name.jsx-fa1eb8964379e79d{font-size:.8rem;transition:all .3s ease-in-out}.user-role.jsx-fa1eb8964379e79d{font-size:.7rem;transition:all .3s ease-in-out}}@media (max-width:768px){.horizontal-menu.jsx-fa1eb8964379e79d{background:linear-gradient(135deg,#1f2937 0%,#111827 100%);transition:all .3s ease-in-out}.horizontal-menu.jsx-fa1eb8964379e79d .flex.jsx-fa1eb8964379e79d{flex-direction:column;align-items:stretch;gap:1rem;transition:all .3s ease-in-out}.app-title.jsx-fa1eb8964379e79d{text-align:center;margin-bottom:.5rem;margin-right:0;font-size:1.2rem;transition:all .3s ease-in-out}.user-info.jsx-fa1eb8964379e79d{order:3;width:100%;margin-top:0;margin-left:0;transition:all .3s ease-in-out}.user-info.jsx-fa1eb8964379e79d .flex.jsx-fa1eb8964379e79d{flex-direction:column;align-items:center;gap:.5rem;transition:all .3s ease-in-out}.logout-btn.jsx-fa1eb8964379e79d{align-self:center;margin-left:0;transition:all .3s ease-in-out}.flex-1.jsx-fa1eb8964379e79d{order:2;width:100%;transition:all .3s ease-in-out}.menu-item.jsx-fa1eb8964379e79d{margin-bottom:.5rem;transition:all .3s ease-in-out}.dropdown.jsx-fa1eb8964379e79d{opacity:1;pointer-events:auto;box-shadow:none;background:rgba(0,0,0,.1);border-radius:4px;margin-top:.25rem;transition:all .3s ease-in-out;position:static;transform:none}.menu-item.jsx-fa1eb8964379e79d button.jsx-fa1eb8964379e79d{padding:12px 16px;transition:all .3s ease-in-out}}@media (max-width:1024px) and (min-width:769px){.app-title.jsx-fa1eb8964379e79d{font-size:1rem}.user-name.jsx-fa1eb8964379e79d{font-size:.8rem}.user-role.jsx-fa1eb8964379e79d{font-size:.7rem}.logout-btn.jsx-fa1eb8964379e79d{padding:4px 8px;font-size:.7rem}}"
            }, void 0, false, void 0, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                className: "jsx-fa1eb8964379e79d" + " " + "horizontal-menu ".concat(className),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "jsx-fa1eb8964379e79d" + " " + "flex items-center px-6 py-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-fa1eb8964379e79d" + " " + "app-title flex-shrink-0 mr-6",
                            children: applicationTitle
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                            lineNumber: 476,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            dir: rtldir,
                            className: "jsx-fa1eb8964379e79d" + " " + "flex-1 flex items-center overflow-x-auto scrollbar-hide relative",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-fa1eb8964379e79d" + " " + "absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-gray-900 to-transparent pointer-events-none z-10"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                    lineNumber: 484,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "jsx-fa1eb8964379e79d" + " " + "absolute right-0 top-0 bottom-0 w-4 bg-gradient-to-l from-gray-900 to-transparent pointer-events-none z-10"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                    lineNumber: 485,
                                    columnNumber: 13
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    dir: rtldir,
                                    className: "jsx-fa1eb8964379e79d" + " " + "flex items-center gap-0 min-w-max px-4",
                                    children: menuItems.map((item)=>{
                                        var _item_submenu;
                                        const IconComponent = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Common$2f$IconMap$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["iconMap"][item.icon] || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"];
                                        const hasSubmenu = item.submenu && item.submenu.length > 0;
                                        const isActive = activeMenu === item.id;
                                        const isDropdownOpen = activeDropdown === item.id;
                                        const isHovered = hoveredItem === item.id;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            ref: (el)=>{
                                                menuItemRefs.current[item.id] = el;
                                            },
                                            onMouseEnter: ()=>setHoveredItem(item.id),
                                            onMouseLeave: ()=>setHoveredItem(null),
                                            className: "jsx-fa1eb8964379e79d" + " " + "menu-item ".concat(isActive ? "active" : "", " ").concat(isDropdownOpen ? "dropdown-open" : ""),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>handleItemClick(item),
                                                    className: "jsx-fa1eb8964379e79d" + " " + "flex items-center gap-2 px-4 py-2 text-white hover:text-blue-300 transition-colors duration-200 whitespace-nowrap",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(IconComponent, {
                                                            size: 18,
                                                            className: "jsx-fa1eb8964379e79d"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                                            lineNumber: 514,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "jsx-fa1eb8964379e79d" + " " + "font-medium",
                                                            children: t(item.label)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                                            lineNumber: 515,
                                                            columnNumber: 23
                                                        }, ("TURBOPACK compile-time value", void 0)),
                                                        hasSubmenu && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                                                            size: 16,
                                                            className: "transition-transform duration-200 ".concat(isDropdownOpen ? "rotate-180" : "")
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
                                                hasSubmenu && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    ref: (el)=>{
                                                        dropdownRefs.current[item.id] = el;
                                                    },
                                                    style: {
                                                        top: isDropdownOpen ? "".concat(dropdownPosition.top, "px") : "auto",
                                                        left: isDropdownOpen ? "".concat(dropdownPosition.left, "px") : "auto"
                                                    },
                                                    className: "jsx-fa1eb8964379e79d" + " " + "dropdown ".concat(isDropdownOpen ? "open" : ""),
                                                    children: (_item_submenu = item.submenu) === null || _item_submenu === void 0 ? void 0 : _item_submenu.map((subItem)=>{
                                                        const SubIconComponent = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Common$2f$IconMap$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["iconMap"][subItem.icon] || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"];
                                                        const isSubActive = activeMenu === subItem.id;
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: ()=>handleSubmenuClick(subItem),
                                                            className: "jsx-fa1eb8964379e79d" + " " + "dropdown-item ".concat(isSubActive ? "active" : ""),
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "jsx-fa1eb8964379e79d" + " " + "flex items-center gap-3",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SubIconComponent, {
                                                                        size: 16,
                                                                        className: "jsx-fa1eb8964379e79d"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                                                        lineNumber: 556,
                                                                        columnNumber: 33
                                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "jsx-fa1eb8964379e79d" + " " + "user-info flex-shrink-0 ml-6",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "jsx-fa1eb8964379e79d" + " " + "flex items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "jsx-fa1eb8964379e79d",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-fa1eb8964379e79d" + " " + "user-name",
                                                children: (user === null || user === void 0 ? void 0 : user.name) || "User"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx",
                                                lineNumber: 576,
                                                columnNumber: 17
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "jsx-fa1eb8964379e79d" + " " + "user-role",
                                                children: (user === null || user === void 0 ? void 0 : (_user_roles = user.roles) === null || _user_roles === void 0 ? void 0 : _user_roles.join(", ")) || "No Role"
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
                                    onLogout && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
_s(HorizontalMenu, "UWv2YHvbdL9DVG1gL9tJ03z/RIA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$hooks$2f$useTheme$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useTheme"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LanguageContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["useLanguage"]
    ];
});
_c = HorizontalMenu;
const __TURBOPACK__default__export__ = HorizontalMenu;
var _c;
__turbopack_context__.k.register(_c, "HorizontalMenu");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/types.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Shared TypeScript types for the launch modules.
// Mirrors the backend Prisma models.
// ─── Notifications ──────────────────────────────────────────────────────────
__turbopack_context__.s([]);
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/notification-bus.ts [client] (ecmascript)", ((__turbopack_context__) => {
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
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    window.dispatchEvent(new CustomEvent(EVENT_NAME, {
        detail: n
    }));
}
function onNotification(handler) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const wrapped = (e)=>{
        const ce = e;
        if (ce === null || ce === void 0 ? void 0 : ce.detail) handler(ce.detail);
    };
    window.addEventListener(EVENT_NAME, wrapped);
    return ()=>window.removeEventListener(EVENT_NAME, wrapped);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/notifications.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LaunchNotificationsService",
    ()=>LaunchNotificationsService,
    "launchNotificationsService",
    ()=>launchNotificationsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
;
class LaunchNotificationsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    async listMine() {
        let opts = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
        return this.get("".concat(this.endpoint, "/me"), {
            unreadOnly: opts.unreadOnly ? "true" : undefined,
            take: opts.take
        });
    }
    async unreadCount() {
        return this.get("".concat(this.endpoint, "/me/unread-count"));
    }
    async markAsRead(id) {
        return this.patch("".concat(this.endpoint, "/").concat(id, "/read"), {});
    }
    async markAllRead() {
        return this.patch("".concat(this.endpoint, "/me/read-all"), {});
    }
    async remove(id) {
        return this.delete("".concat(this.endpoint, "/").concat(id));
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/notifications");
    }
}
const launchNotificationsService = new LaunchNotificationsService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/achievements.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AchievementsService",
    ()=>AchievementsService,
    "achievementsService",
    ()=>achievementsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
;
class AchievementsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    async list() {
        return this.get(this.endpoint);
    }
    async overview() {
        return this.get("".concat(this.endpoint, "/me"));
    }
    async leaderboard() {
        let limit = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 10;
        return this.get("".concat(this.endpoint, "/leaderboard"), {
            limit
        });
    }
    async record(metric, amount) {
        return this.post("".concat(this.endpoint, "/record"), {
            metric,
            amount
        });
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/achievements");
    }
}
const achievementsService = new AchievementsService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/discussions.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DiscussionsService",
    ()=>DiscussionsService,
    "discussionsService",
    ()=>discussionsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
;
class DiscussionsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    async list() {
        let params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
        return this.get(this.endpoint, params);
    }
    async findOne(id) {
        return this.get("".concat(this.endpoint, "/").concat(id));
    }
    async create(payload) {
        return this.post(this.endpoint, payload);
    }
    async update(id, payload) {
        return this.patch("".concat(this.endpoint, "/").concat(id), payload);
    }
    async remove(id) {
        return this.delete("".concat(this.endpoint, "/").concat(id));
    }
    async reply(id, body) {
        let isAnswer = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : false;
        return this.post("".concat(this.endpoint, "/").concat(id, "/replies"), {
            body,
            isAnswer
        });
    }
    async vote(id, vote) {
        return this.post("".concat(this.endpoint, "/").concat(id, "/vote"), {
            vote
        });
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/discussions");
    }
}
const discussionsService = new DiscussionsService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/ai-tutor.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AiTutorService",
    ()=>AiTutorService,
    "aiTutorService",
    ()=>aiTutorService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
;
class AiTutorService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    async listConversations() {
        return this.get("".concat(this.endpoint, "/conversations"));
    }
    async createConversation(payload) {
        return this.post("".concat(this.endpoint, "/conversations"), payload);
    }
    async getConversation(id) {
        return this.get("".concat(this.endpoint, "/conversations/").concat(id));
    }
    async updateConversation(id, payload) {
        return this.patch("".concat(this.endpoint, "/conversations/").concat(id), payload);
    }
    async deleteConversation(id) {
        return this.delete("".concat(this.endpoint, "/conversations/").concat(id));
    }
    async sendMessage(conversationId, content) {
        return this.post("".concat(this.endpoint, "/conversations/").concat(conversationId, "/messages"), {
            content
        });
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/ai-tutor");
    }
}
const aiTutorService = new AiTutorService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/mock-exams.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MockExamsService",
    ()=>MockExamsService,
    "mockExamsService",
    ()=>mockExamsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
;
class MockExamsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    async list() {
        let includeUnpublished = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : false;
        return this.get(this.endpoint, {
            includeUnpublished: includeUnpublished ? "true" : undefined
        });
    }
    async findOne(id) {
        return this.get("".concat(this.endpoint, "/").concat(id));
    }
    async create(payload) {
        return this.post(this.endpoint, payload);
    }
    async update(id, payload) {
        return this.patch("".concat(this.endpoint, "/").concat(id), payload);
    }
    async remove(id) {
        return this.delete("".concat(this.endpoint, "/").concat(id));
    }
    async start(id) {
        return this.post("".concat(this.endpoint, "/").concat(id, "/start"), {});
    }
    async submit(attemptId, payload) {
        return this.post("".concat(this.endpoint, "/attempts/").concat(attemptId, "/submit"), payload);
    }
    async myAttempts() {
        return this.get("".concat(this.endpoint, "/my-attempts"));
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/mock-exams");
    }
}
const mockExamsService = new MockExamsService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/study-groups.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StudyGroupsService",
    ()=>StudyGroupsService,
    "studyGroupsService",
    ()=>studyGroupsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
;
class StudyGroupsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    async list() {
        let opts = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
        return this.get(this.endpoint, {
            mine: opts.mineOnly ? "true" : undefined
        });
    }
    async findOne(id) {
        return this.get("".concat(this.endpoint, "/").concat(id));
    }
    async create(payload) {
        return this.post(this.endpoint, payload);
    }
    async update(id, payload) {
        return this.patch("".concat(this.endpoint, "/").concat(id), payload);
    }
    async remove(id) {
        return this.delete("".concat(this.endpoint, "/").concat(id));
    }
    async join(id) {
        return this.post("".concat(this.endpoint, "/").concat(id, "/join"), {});
    }
    async joinByCode(inviteCode) {
        return this.post("".concat(this.endpoint, "/join-code"), {
            inviteCode
        });
    }
    async leave(id) {
        return this.post("".concat(this.endpoint, "/").concat(id, "/leave"), {});
    }
    async transferOwnership(id, newOwnerUserId) {
        return this.post("".concat(this.endpoint, "/").concat(id, "/transfer-ownership"), {
            newOwnerUserId
        });
    }
    async listPosts(id) {
        return this.get("".concat(this.endpoint, "/").concat(id, "/posts"));
    }
    async createPost(id, payload) {
        return this.post("".concat(this.endpoint, "/").concat(id, "/posts"), payload);
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/study-groups");
    }
}
const studyGroupsService = new StudyGroupsService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/goals.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GoalsService",
    ()=>GoalsService,
    "goalsService",
    ()=>goalsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
;
class GoalsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    async list() {
        return this.get(this.endpoint);
    }
    async findOne(id) {
        return this.get("".concat(this.endpoint, "/").concat(id));
    }
    async create(payload) {
        return this.post(this.endpoint, payload);
    }
    async update(id, payload) {
        return this.patch("".concat(this.endpoint, "/").concat(id), payload);
    }
    async remove(id) {
        return this.delete("".concat(this.endpoint, "/").concat(id));
    }
    async record(metric) {
        let amount = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1;
        return this.post("".concat(this.endpoint, "/record"), {
            metric,
            amount
        });
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/goals");
    }
}
const goalsService = new GoalsService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/feedback.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FeedbackService",
    ()=>FeedbackService,
    "feedbackService",
    ()=>feedbackService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
;
class FeedbackService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    async listMine() {
        return this.get("".concat(this.endpoint, "/me"));
    }
    async listAll(status) {
        return this.get(this.endpoint, {
            status
        });
    }
    async findOne(id) {
        return this.get("".concat(this.endpoint, "/").concat(id));
    }
    async create(payload) {
        return this.post(this.endpoint, payload);
    }
    async update(id, payload) {
        return this.patch("".concat(this.endpoint, "/").concat(id), payload);
    }
    async reply(id, body, attachmentUrl) {
        return this.post("".concat(this.endpoint, "/").concat(id, "/replies"), {
            body,
            attachmentUrl
        });
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/feedback");
    }
}
const feedbackService = new FeedbackService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/question-reports.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "QuestionReportsService",
    ()=>QuestionReportsService,
    "questionReportsService",
    ()=>questionReportsService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/base/base-api.service.ts [client] (ecmascript)");
;
;
class QuestionReportsService extends __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$base$2f$base$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BaseApiService"] {
    async listMine() {
        return this.get("".concat(this.endpoint, "/me"));
    }
    async listAll() {
        let opts = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
        return this.get(this.endpoint, opts);
    }
    async findOne(id) {
        return this.get("".concat(this.endpoint, "/").concat(id));
    }
    async create(payload) {
        return this.post(this.endpoint, payload);
    }
    async update(id, payload) {
        return this.patch("".concat(this.endpoint, "/").concat(id), payload);
    }
    constructor(...args){
        super(...args), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "endpoint", "/question-reports");
    }
}
const questionReportsService = new QuestionReportsService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/services/launch/index.ts [client] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$types$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/types.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$notification$2d$bus$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/notification-bus.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$notifications$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/notifications.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$achievements$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/achievements.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$discussions$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/discussions.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$ai$2d$tutor$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/ai-tutor.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$mock$2d$exams$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/mock-exams.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$study$2d$groups$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/study-groups.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$goals$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/goals.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$feedback$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/feedback.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$question$2d$reports$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/question-reports.service.ts [client] (ecmascript)");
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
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
"[project]/frontent-next/src/app/services/realtime/socket.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "disconnectSocket",
    ()=>disconnectSocket,
    "getSocket",
    ()=>getSocket,
    "joinRoom",
    ()=>joinRoom
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/frontent-next/node_modules/next/dist/build/polyfills/process.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$socket$2e$io$2d$client$2f$build$2f$esm$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/socket.io-client/build/esm/index.js [client] (ecmascript) <locals>");
"use client";
;
const API_BASE_URL = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_API_URL || "http://localhost:43817";
let socket = null;
let lastToken = null;
function getSocket() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    const token = localStorage.getItem("authToken");
    if (!token) {
        if (socket) {
            socket.disconnect();
            socket = null;
            lastToken = null;
        }
        return null;
    }
    if (socket && lastToken === token && socket.connected) {
        return socket;
    }
    if (socket && lastToken !== token) {
        socket.disconnect();
        socket = null;
    }
    if (!socket) {
        socket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$socket$2e$io$2d$client$2f$build$2f$esm$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["io"])("".concat(API_BASE_URL, "/realtime"), {
            auth: {
                token
            },
            transports: [
                "websocket",
                "polling"
            ],
            reconnection: true,
            reconnectionAttempts: Infinity,
            reconnectionDelay: 1500,
            reconnectionDelayMax: 10_000,
            timeout: 10_000,
            autoConnect: true
        });
        lastToken = token;
    }
    return socket;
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
            } catch (e) {
            /* noop */ }
        }
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>NotificationBell
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/frontent-next/node_modules/next/dist/build/polyfills/process.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/bell.js [client] (ecmascript) <export default as Bell>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/check.js [client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/x.js [client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/router.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$index$2e$ts__$5b$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/index.ts [client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$notification$2d$bus$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/notification-bus.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$notifications$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/launch/notifications.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$notifications$2f$notification$2d$routes$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/notifications/notification-routes.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$realtime$2f$socket$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/realtime/socket.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
const POLL_MS = 30_000;
const API_BASE_URL = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_API_URL || "http://localhost:43817";
function timeAgo(iso) {
    const d = new Date(iso);
    const sec = Math.max(1, Math.round((Date.now() - d.getTime()) / 1000));
    if (sec < 60) return "".concat(sec, "s");
    const min = Math.round(sec / 60);
    if (min < 60) return "".concat(min, "m");
    const h = Math.round(min / 60);
    if (h < 24) return "".concat(h, "h");
    const day = Math.round(h / 24);
    return "".concat(day, "d");
}
function NotificationBell() {
    _s();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [items, setItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [unread, setUnread] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const wrapRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const fetchCount = async ()=>{
        try {
            const r = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$notifications$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["launchNotificationsService"].unreadCount();
            setUnread(r.count);
        } catch (e) {
        // swallow — auth may not be ready yet
        }
    };
    const fetchList = async ()=>{
        setLoading(true);
        try {
            const list = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$notifications$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["launchNotificationsService"].listMine({
                take: 20
            });
            setItems(Array.isArray(list) ? list : []);
        } catch (e) {
            setItems([]);
        } finally{
            setLoading(false);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NotificationBell.useEffect": ()=>{
            fetchCount();
            // Transport priority: WebSocket (socket.io) -> SSE -> polling
            let pollId;
            let es;
            const startPolling = {
                "NotificationBell.useEffect.startPolling": ()=>{
                    if (pollId !== undefined) return;
                    pollId = window.setInterval(fetchCount, POLL_MS);
                }
            }["NotificationBell.useEffect.startPolling"];
            const onIncoming = {
                "NotificationBell.useEffect.onIncoming": (n)=>{
                    if (!(n === null || n === void 0 ? void 0 : n.id)) return;
                    setItems({
                        "NotificationBell.useEffect.onIncoming": (prev)=>{
                            if (prev.some({
                                "NotificationBell.useEffect.onIncoming": (x)=>x.id === n.id
                            }["NotificationBell.useEffect.onIncoming"])) return prev;
                            return [
                                n,
                                ...prev
                            ].slice(0, 50);
                        }
                    }["NotificationBell.useEffect.onIncoming"]);
                    setUnread({
                        "NotificationBell.useEffect.onIncoming": (u)=>u + (n.isRead ? 0 : 1)
                    }["NotificationBell.useEffect.onIncoming"]);
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$notification$2d$bus$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["emitNotification"])(n);
                }
            }["NotificationBell.useEffect.onIncoming"];
            const token = ("TURBOPACK compile-time truthy", 1) ? localStorage.getItem("authToken") : "TURBOPACK unreachable";
            const socket = token ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$realtime$2f$socket$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getSocket"])() : null;
            let usingSocket = false;
            let sseStarted = false;
            const startSse = {
                "NotificationBell.useEffect.startSse": ()=>{
                    if (sseStarted || !token || "object" === "undefined") return;
                    if (!("EventSource" in window)) {
                        startPolling();
                        return;
                    }
                    sseStarted = true;
                    try {
                        es = new EventSource("".concat(API_BASE_URL, "/notifications/me/stream?token=").concat(encodeURIComponent(token)));
                        es.addEventListener("notification", {
                            "NotificationBell.useEffect.startSse": (evt)=>{
                                try {
                                    const payload = JSON.parse(evt.data);
                                    var _payload_data;
                                    onIncoming((_payload_data = payload === null || payload === void 0 ? void 0 : payload.data) !== null && _payload_data !== void 0 ? _payload_data : payload);
                                } catch (e) {
                                // ignore malformed payloads
                                }
                            }
                        }["NotificationBell.useEffect.startSse"]);
                        es.onerror = ({
                            "NotificationBell.useEffect.startSse": ()=>{
                                es === null || es === void 0 ? void 0 : es.close();
                                es = undefined;
                                startPolling();
                            }
                        })["NotificationBell.useEffect.startSse"];
                    } catch (e) {
                        startPolling();
                    }
                }
            }["NotificationBell.useEffect.startSse"];
            if (socket) {
                const onNotif = {
                    "NotificationBell.useEffect.onNotif": (n)=>onIncoming(n)
                }["NotificationBell.useEffect.onNotif"];
                const onConnect = {
                    "NotificationBell.useEffect.onConnect": ()=>{
                        usingSocket = true;
                        if (es) {
                            es.close();
                            es = undefined;
                        }
                        if (pollId !== undefined) {
                            clearInterval(pollId);
                            pollId = undefined;
                        }
                    }
                }["NotificationBell.useEffect.onConnect"];
                const onDisconnect = {
                    "NotificationBell.useEffect.onDisconnect": ()=>{
                        usingSocket = false;
                        // Fall back while disconnected; socket will reconnect automatically.
                        startSse();
                    }
                }["NotificationBell.useEffect.onDisconnect"];
                socket.on("notification", onNotif);
                socket.on("connect", onConnect);
                socket.on("disconnect", onDisconnect);
                if (socket.connected) onConnect();
                // If socket fails to connect within 4s, lean on SSE/polling.
                const fallbackTimer = window.setTimeout({
                    "NotificationBell.useEffect.fallbackTimer": ()=>{
                        if (!usingSocket) startSse();
                    }
                }["NotificationBell.useEffect.fallbackTimer"], 4000);
                return ({
                    "NotificationBell.useEffect": ()=>{
                        socket.off("notification", onNotif);
                        socket.off("connect", onConnect);
                        socket.off("disconnect", onDisconnect);
                        clearTimeout(fallbackTimer);
                        if (pollId !== undefined) clearInterval(pollId);
                        es === null || es === void 0 ? void 0 : es.close();
                    }
                })["NotificationBell.useEffect"];
            }
            // No auth or no socket support: SSE + polling fallback
            startSse();
            return ({
                "NotificationBell.useEffect": ()=>{
                    if (pollId !== undefined) clearInterval(pollId);
                    es === null || es === void 0 ? void 0 : es.close();
                }
            })["NotificationBell.useEffect"];
        }
    }["NotificationBell.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NotificationBell.useEffect": ()=>{
            if (open) fetchList();
        }
    }["NotificationBell.useEffect"], [
        open
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NotificationBell.useEffect": ()=>{
            function onClickOutside(e) {
                if (!wrapRef.current) return;
                if (!wrapRef.current.contains(e.target)) setOpen(false);
            }
            if (open) document.addEventListener("mousedown", onClickOutside);
            return ({
                "NotificationBell.useEffect": ()=>document.removeEventListener("mousedown", onClickOutside)
            })["NotificationBell.useEffect"];
        }
    }["NotificationBell.useEffect"], [
        open
    ]);
    const onMarkRead = async (id)=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$notifications$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["launchNotificationsService"].markAsRead(id);
            setItems((prev)=>prev.map((n)=>n.id === id ? {
                        ...n,
                        isRead: true
                    } : n));
            setUnread((u)=>Math.max(0, u - 1));
        } catch (e) {
        // ignore
        }
    };
    const onMarkAll = async ()=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$notifications$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["launchNotificationsService"].markAllRead();
            setItems((prev)=>prev.map((n)=>({
                        ...n,
                        isRead: true
                    })));
            setUnread(0);
        } catch (e) {
        // ignore
        }
    };
    const onDelete = async (id)=>{
        try {
            await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$launch$2f$notifications$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["launchNotificationsService"].remove(id);
            setItems((prev)=>prev.filter((n)=>n.id !== id));
        } catch (e) {
        // ignore
        }
    };
    const onItemClick = async (n)=>{
        if (!n.isRead) onMarkRead(n.id);
        const target = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$notifications$2f$notification$2d$routes$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getNotificationRoute"])(n);
        if (target) router.push(target);
        setOpen(false);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative",
        ref: wrapRef,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>setOpen((v)=>!v),
                className: "relative h-9 w-9 inline-flex items-center justify-center rounded-md text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-900 transition-colors",
                title: "Notifications",
                "aria-label": "Notifications",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"], {
                        size: 18,
                        className: "sm:w-5 sm:h-5"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                        lineNumber: 221,
                        columnNumber: 9
                    }, this),
                    unread > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute right-0 mt-2 w-[min(420px,calc(100vw-1rem))] bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800/80 rounded-xl shadow-xl z-50 overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm font-semibold text-slate-900 dark:text-white",
                                        children: "Notifications"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                        lineNumber: 232,
                                        columnNumber: 15
                                    }, this),
                                    unread > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-1",
                                children: [
                                    unread > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: onMarkAll,
                                        className: "text-xs font-medium text-teal-700 dark:text-teal-300 hover:underline px-2 py-1",
                                        children: "Mark all read"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                        lineNumber: 241,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setOpen(false),
                                        className: "p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500",
                                        "aria-label": "Close",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-h-[60vh] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800",
                        children: loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-6 text-sm text-muted-foreground text-center",
                            children: "Loading…"
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                            lineNumber: 260,
                            columnNumber: 15
                        }, this) : items.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-8 text-center text-sm text-muted-foreground",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$bell$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Bell$3e$__["Bell"], {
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
                        }, this) : items.map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "group px-4 py-3 cursor-pointer transition-colors ".concat(n.isRead ? "bg-white dark:bg-slate-950 hover:bg-slate-50 dark:hover:bg-slate-900/50" : "bg-teal-50/60 dark:bg-teal-900/15 hover:bg-teal-50 dark:hover:bg-teal-900/25"),
                                onClick: ()=>onItemClick(n),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-start gap-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-1 w-2 h-2 rounded-full bg-teal-500",
                                            style: {
                                                visibility: n.isRead ? "hidden" : "visible"
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                            lineNumber: 280,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1 min-w-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center justify-between gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm font-medium text-slate-900 dark:text-white truncate",
                                                            children: n.title
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx",
                                                            lineNumber: 286,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity",
                                            children: [
                                                !n.isRead && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: (e)=>{
                                                        e.stopPropagation();
                                                        onMarkRead(n.id);
                                                    },
                                                    className: "p-1 rounded-md text-slate-400 hover:text-teal-700 hover:bg-teal-50 dark:hover:bg-teal-950/40",
                                                    title: "Mark read",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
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
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: (e)=>{
                                                        e.stopPropagation();
                                                        onDelete(n.id);
                                                    },
                                                    className: "p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30",
                                                    title: "Delete",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
_s(NotificationBell, "G3DOKNRZ+dVZnZB0cI/0Z4wyf2I=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = NotificationBell;
var _c;
__turbopack_context__.k.register(_c, "NotificationBell");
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
"[project]/frontent-next/src/shared/ui/dropdown-menu.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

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
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@radix-ui/react-dropdown-menu/dist/index.mjs [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckIcon$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/check.js [client] (ecmascript) <export default as CheckIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRightIcon$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/chevron-right.js [client] (ecmascript) <export default as ChevronRightIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleIcon$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/circle.js [client] (ecmascript) <export default as CircleIcon>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/cn.ts [client] (ecmascript)");
'use client';
;
;
;
;
function DropdownMenu(param) {
    let { ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Root"], {
        "data-slot": "dropdown-menu",
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 12,
        columnNumber: 10
    }, this);
}
_c = DropdownMenu;
function DropdownMenuPortal(param) {
    let { ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Portal"], {
        "data-slot": "dropdown-menu-portal",
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
_c1 = DropdownMenuPortal;
function DropdownMenuTrigger(param) {
    let { ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Trigger"], {
        "data-slot": "dropdown-menu-trigger",
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
_c2 = DropdownMenuTrigger;
function DropdownMenuContent(param) {
    let { className, sideOffset = 4, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Portal"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Content"], {
            "data-slot": "dropdown-menu-content",
            sideOffset: sideOffset,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])('bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[8rem] origin-[var(--radix-dropdown-menu-content-transform-origin)] overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md', className),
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
_c3 = DropdownMenuContent;
function DropdownMenuGroup(param) {
    let { ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Group"], {
        "data-slot": "dropdown-menu-group",
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 58,
        columnNumber: 5
    }, this);
}
_c4 = DropdownMenuGroup;
function DropdownMenuItem(param) {
    let { className, inset, variant = 'default', ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Item"], {
        "data-slot": "dropdown-menu-item",
        "data-inset": inset,
        "data-variant": variant,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])("relative flex cursor-pointer select-none items-center gap-2 rounded-md px-2 py-2 text-sm outline-none transition-colors", "data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8", "data-[highlighted]:bg-slate-100 data-[highlighted]:text-slate-900", "focus-visible:bg-slate-100 focus-visible:text-slate-900", "dark:data-[highlighted]:!bg-slate-800 dark:data-[highlighted]:!text-slate-100", "dark:focus-visible:!bg-slate-800 dark:focus-visible:!text-slate-100", "data-[variant=destructive]:text-destructive", "data-[variant=destructive]:data-[highlighted]:bg-destructive/10 data-[variant=destructive]:data-[highlighted]:text-destructive", "data-[variant=destructive]:focus-visible:bg-destructive/10 data-[variant=destructive]:focus-visible:text-destructive", "dark:data-[variant=destructive]:data-[highlighted]:!bg-red-950/60 dark:data-[variant=destructive]:data-[highlighted]:!text-red-300", "dark:data-[variant=destructive]:focus-visible:!bg-red-950/60 dark:data-[variant=destructive]:focus-visible:!text-red-300", "data-[variant=destructive]:*:[svg]:!text-destructive", "[&_svg:not([class*='text-'])]:text-muted-foreground", "dark:data-[highlighted]:[&_svg:not([class*='text-'])]:!text-slate-200", "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 72,
        columnNumber: 5
    }, this);
}
_c5 = DropdownMenuItem;
function DropdownMenuCheckboxItem(param) {
    let { className, children, checked, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["CheckboxItem"], {
        "data-slot": "dropdown-menu-checkbox-item",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])("relative flex cursor-pointer select-none items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground focus:bg-accent focus:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
        checked: checked,
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["ItemIndicator"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckIcon$3e$__["CheckIcon"], {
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
_c6 = DropdownMenuCheckboxItem;
function DropdownMenuRadioGroup(param) {
    let { ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["RadioGroup"], {
        "data-slot": "dropdown-menu-radio-group",
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 129,
        columnNumber: 5
    }, this);
}
_c7 = DropdownMenuRadioGroup;
function DropdownMenuRadioItem(param) {
    let { className, children, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["RadioItem"], {
        "data-slot": "dropdown-menu-radio-item",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])("relative flex cursor-pointer select-none items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground focus:bg-accent focus:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
        ...props,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["ItemIndicator"], {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CircleIcon$3e$__["CircleIcon"], {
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
_c8 = DropdownMenuRadioItem;
function DropdownMenuLabel(param) {
    let { className, inset, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Label"], {
        "data-slot": "dropdown-menu-label",
        "data-inset": inset,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])('px-2 py-1.5 text-sm font-medium data-[inset]:pl-8', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 168,
        columnNumber: 5
    }, this);
}
_c9 = DropdownMenuLabel;
function DropdownMenuSeparator(param) {
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Separator"], {
        "data-slot": "dropdown-menu-separator",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])('bg-border -mx-1 my-1 h-px', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 185,
        columnNumber: 5
    }, this);
}
_c10 = DropdownMenuSeparator;
function DropdownMenuShortcut(param) {
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        "data-slot": "dropdown-menu-shortcut",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])('text-muted-foreground ml-auto text-xs tracking-widest', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 198,
        columnNumber: 5
    }, this);
}
_c11 = DropdownMenuShortcut;
function DropdownMenuSub(param) {
    let { ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["Sub"], {
        "data-slot": "dropdown-menu-sub",
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 212,
        columnNumber: 10
    }, this);
}
_c12 = DropdownMenuSub;
function DropdownMenuSubTrigger(param) {
    let { className, inset, children, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["SubTrigger"], {
        "data-slot": "dropdown-menu-sub-trigger",
        "data-inset": inset,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])("flex cursor-pointer select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden data-[inset]:pl-8 data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground focus:bg-accent focus:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", className),
        ...props,
        children: [
            children,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRightIcon$3e$__["ChevronRightIcon"], {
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
_c13 = DropdownMenuSubTrigger;
function DropdownMenuSubContent(param) {
    let { className, ...props } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$radix$2d$ui$2f$react$2d$dropdown$2d$menu$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["SubContent"], {
        "data-slot": "dropdown-menu-sub-content",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])('bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[8rem] origin-[var(--radix-dropdown-menu-content-transform-origin)] overflow-hidden rounded-md border p-1 shadow-lg', className),
        ...props
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/shared/ui/dropdown-menu.tsx",
        lineNumber: 244,
        columnNumber: 5
    }, this);
}
_c14 = DropdownMenuSubContent;
;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11, _c12, _c13, _c14;
__turbopack_context__.k.register(_c, "DropdownMenu");
__turbopack_context__.k.register(_c1, "DropdownMenuPortal");
__turbopack_context__.k.register(_c2, "DropdownMenuTrigger");
__turbopack_context__.k.register(_c3, "DropdownMenuContent");
__turbopack_context__.k.register(_c4, "DropdownMenuGroup");
__turbopack_context__.k.register(_c5, "DropdownMenuItem");
__turbopack_context__.k.register(_c6, "DropdownMenuCheckboxItem");
__turbopack_context__.k.register(_c7, "DropdownMenuRadioGroup");
__turbopack_context__.k.register(_c8, "DropdownMenuRadioItem");
__turbopack_context__.k.register(_c9, "DropdownMenuLabel");
__turbopack_context__.k.register(_c10, "DropdownMenuSeparator");
__turbopack_context__.k.register(_c11, "DropdownMenuShortcut");
__turbopack_context__.k.register(_c12, "DropdownMenuSub");
__turbopack_context__.k.register(_c13, "DropdownMenuSubTrigger");
__turbopack_context__.k.register(_c14, "DropdownMenuSubContent");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/shared/components/Layout/Header.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/credit-card.js [client] (ecmascript) <export default as CreditCard>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/log-out.js [client] (ecmascript) <export default as LogOut>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/menu.js [client] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/settings.js [client] (ecmascript) <export default as Settings>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/user.js [client] (ecmascript) <export default as User>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/responsive.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Layout$2f$NotificationBell$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/Layout/NotificationBell.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/dropdown-menu.tsx [client] (ecmascript)");
;
;
;
;
;
function formatPrimaryRole(roles) {
    var _first_role;
    const raw = Array.isArray(roles) ? roles : [];
    const first = raw[0];
    const str = typeof first === "string" ? first : String((first === null || first === void 0 ? void 0 : first.name) || (first === null || first === void 0 ? void 0 : (_first_role = first.role) === null || _first_role === void 0 ? void 0 : _first_role.name) || "");
    const cleaned = str.trim().toUpperCase();
    if (!cleaned) return "USER";
    return cleaned.replace(/_/g, " ");
}
const Header = (param)=>{
    let { user, onLogout, leadingContent, customActions, onMobileMenuToggle } = param;
    var _user_name_trim_slice, _user_name_trim, _user_name, _user_email_trim_slice, _user_email_trim, _user_email;
    const roleLabel = formatPrimaryRole(user === null || user === void 0 ? void 0 : user.roles);
    const initials = (user === null || user === void 0 ? void 0 : (_user_name = user.name) === null || _user_name === void 0 ? void 0 : (_user_name_trim = _user_name.trim()) === null || _user_name_trim === void 0 ? void 0 : (_user_name_trim_slice = _user_name_trim.slice(0, 1)) === null || _user_name_trim_slice === void 0 ? void 0 : _user_name_trim_slice.toUpperCase()) || (user === null || user === void 0 ? void 0 : (_user_email = user.email) === null || _user_email === void 0 ? void 0 : (_user_email_trim = _user_email.trim()) === null || _user_email_trim === void 0 ? void 0 : (_user_email_trim_slice = _user_email_trim.slice(0, 1)) === null || _user_email_trim_slice === void 0 ? void 0 : _user_email_trim_slice.toUpperCase()) || "U";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "bg-[color:var(--app-surface)] shadow-sm border-b border-[color:var(--app-border)] text-[color:var(--app-text)] ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["spacing"].container.xs),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center justify-between gap-4 w-full min-w-0",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["spacing"].element.sm, " flex-1 min-w-0 gap-2 sm:gap-3"),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onMobileMenuToggle,
                            className: "lg:hidden shrink-0 ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["interactive"].touch.md, " flex items-center justify-center text-[color:var(--app-muted)] hover:text-[color:var(--app-text)] hover:bg-[color:var(--app-elevated)] rounded-md transition-colors"),
                            title: "Open menu",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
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
                        leadingContent ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-3 sm:gap-4 shrink-0",
                    children: [
                        customActions,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Layout$2f$NotificationBell$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                            fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                            lineNumber: 67,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DropdownMenu"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DropdownMenuTrigger"], {
                                    asChild: true,
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "\n                  ".concat(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["interactive"].touch.sm, "\n                  inline-flex cursor-pointer items-center gap-2 rounded-full\n                  border border-slate-200 bg-white/70 px-2 py-1\n                  shadow-sm transition-colors hover:bg-white\n                  dark:border-slate-800 dark:bg-slate-950/60 dark:hover:bg-slate-900\n                "),
                                        "aria-label": "Open user menu",
                                        title: (user === null || user === void 0 ? void 0 : user.name) || "User",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "hidden md:block text-right leading-tight",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$responsive$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["typography"].ui.regular, " block text-slate-900 dark:text-slate-50"),
                                                        children: (user === null || user === void 0 ? void 0 : user.name) || "User"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                                        lineNumber: 84,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "\n                    flex h-9 w-9 shrink-0 items-center justify-center rounded-full\n                    bg-gradient-to-br from-primary-500 to-primary-700\n                    font-semibold text-white shadow-sm ring-2 ring-white/70\n                    dark:ring-slate-800/80\n                  ",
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
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DropdownMenuContent"], {
                                    align: "end",
                                    className: "\n                w-64 rounded-xl p-1.5\n                bg-white text-slate-900 border border-slate-200/80 shadow-xl\n                dark:bg-slate-950 dark:text-slate-50 dark:border-slate-800/80\n              ",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DropdownMenuLabel"], {
                                            className: "px-2 py-2",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "min-w-0",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "truncate text-sm font-semibold text-slate-900 dark:text-white",
                                                        children: (user === null || user === void 0 ? void 0 : user.name) || "User"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                                        lineNumber: 113,
                                                        columnNumber: 19
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "truncate text-xs text-slate-500 dark:text-slate-400",
                                                        children: (user === null || user === void 0 ? void 0 : user.email) || roleLabel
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DropdownMenuSeparator"], {}, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                            lineNumber: 121,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DropdownMenuItem"], {
                                            onClick: ()=>{
                                                try {
                                                    window.location.href = "/profile";
                                                } catch (e) {
                                                /* noop */ }
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__User$3e$__["User"], {}, void 0, false, {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DropdownMenuItem"], {
                                            onClick: ()=>{
                                                try {
                                                    window.location.href = "/billing";
                                                } catch (e) {
                                                /* noop */ }
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$credit$2d$card$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CreditCard$3e$__["CreditCard"], {}, void 0, false, {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DropdownMenuItem"], {
                                            onClick: ()=>{
                                                try {
                                                    window.location.href = "/settings";
                                                } catch (e) {
                                                /* noop */ }
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$settings$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Settings$3e$__["Settings"], {}, void 0, false, {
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
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DropdownMenuSeparator"], {}, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Layout/Header.tsx",
                                            lineNumber: 160,
                                            columnNumber: 15
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dropdown$2d$menu$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DropdownMenuItem"], {
                                            variant: "destructive",
                                            onClick: onLogout,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$out$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogOut$3e$__["LogOut"], {}, void 0, false, {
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
_c = Header;
const __TURBOPACK__default__export__ = Header;
var _c;
__turbopack_context__.k.register(_c, "Header");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$UIConfigContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/contexts/UIConfigContext.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$hooks$2f$useResponsiveLayout$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/hooks/useResponsiveLayout.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LanguageContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/contexts/LanguageContext.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LayoutHeaderLeadingContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/contexts/LayoutHeaderLeadingContext.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Navigation$2f$Sidebar$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/Navigation/Sidebar.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Navigation$2f$HorizontalMenu$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/Navigation/HorizontalMenu.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Layout$2f$Header$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/Layout/Header.tsx [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
;
;
;
const AdaptiveLayout = (param)=>{
    let { children, menuItems, activeMenu, expandedMenus, user, applicationTitle, onMenuChange, onToggleMenu, isSidebarCollapsed = false, onToggleCollapse, onLogout } = param;
    _s();
    const { config } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$UIConfigContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["useUIConfigContext"])();
    const { isRTL } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LanguageContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showLayoutSwitchNotification, setShowLayoutSwitchNotification] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [headerLeadingContent, setHeaderLeadingContent] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const setLeadingContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AdaptiveLayout.useCallback[setLeadingContent]": (node)=>{
            // Functional update so a stored render function is not mistaken for a React state updater.
            setHeaderLeadingContent({
                "AdaptiveLayout.useCallback[setLeadingContent]": ()=>node
            }["AdaptiveLayout.useCallback[setLeadingContent]"]);
        }
    }["AdaptiveLayout.useCallback[setLeadingContent]"], []);
    const headerLeadingContextValue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "AdaptiveLayout.useMemo[headerLeadingContextValue]": ()=>({
                setLeadingContent
            })
    }["AdaptiveLayout.useMemo[headerLeadingContextValue]"], [
        setLeadingContent
    ]);
    // Use responsive layout hook to determine if we should switch to vertical mode
    const { shouldUseVerticalLayout, isMobile, isTablet } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$hooks$2f$useResponsiveLayout$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useResponsiveLayout"])(config.menuLayout);
    // Determine the actual layout to use
    // If user prefers horizontal but screen is too small, switch to vertical
    const isHorizontalLayout = config.menuLayout === "horizontal" && !shouldUseVerticalLayout;
    // Show notification when layout switches automatically
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdaptiveLayout.useEffect": ()=>{
            if (config.menuLayout === "horizontal" && shouldUseVerticalLayout) {
                setShowLayoutSwitchNotification(true);
                const timer = setTimeout({
                    "AdaptiveLayout.useEffect.timer": ()=>{
                        setShowLayoutSwitchNotification(false);
                    }
                }["AdaptiveLayout.useEffect.timer"], 3000);
                return ({
                    "AdaptiveLayout.useEffect": ()=>clearTimeout(timer)
                })["AdaptiveLayout.useEffect"];
            }
        }
    }["AdaptiveLayout.useEffect"], [
        shouldUseVerticalLayout,
        config.menuLayout
    ]);
    // Close mobile menu when switching layouts or when responsive layout changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AdaptiveLayout.useEffect": ()=>{
            setIsMobileMenuOpen(false);
        }
    }["AdaptiveLayout.useEffect"], [
        config.menuLayout,
        shouldUseVerticalLayout
    ]);
    const handleMobileMenuToggle = ()=>{
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };
    if (isHorizontalLayout) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LayoutHeaderLeadingContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["LayoutHeaderLeadingContext"].Provider, {
            value: headerLeadingContextValue,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "medprep-app-shell medprep-app-ui flex flex-col h-screen bg-[color:var(--app-bg)] text-[color:var(--app-text)]",
                children: [
                    showLayoutSwitchNotification && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "fixed top-4 right-4 z-50 bg-primary-600 text-white px-4 py-2 rounded-lg shadow-lg transition-all duration-300 ease-in-out",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center space-x-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-sm font-medium",
                                    children: "Layout switched to vertical for better mobile experience"
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                                    lineNumber: 98,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Navigation$2f$HorizontalMenu$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1",
                        children: [
                            config.menuStyle === "topbar" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Layout$2f$Header$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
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
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LayoutHeaderLeadingContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["LayoutHeaderLeadingContext"].Provider, {
        value: headerLeadingContextValue,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "medprep-app-shell medprep-app-ui flex h-screen bg-[color:var(--app-bg)] text-[color:var(--app-text)] ".concat(isRTL ? "flex-row-reverse" : ""),
            children: [
                showLayoutSwitchNotification && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "fixed top-4 right-4 z-50 bg-primary-600 text-white px-4 py-2 rounded-lg shadow-lg transition-all duration-300 ease-in-out",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center space-x-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-sm font-medium",
                                children: "Layout switched to vertical for better mobile experience"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                                lineNumber: 157,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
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
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "".concat(isMobile ? "hidden" : "block"),
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Navigation$2f$Sidebar$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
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
                isMobileMenuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "fixed inset-0 z-50",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "fixed inset-0 bg-black bg-opacity-50",
                            onClick: handleMobileMenuToggle
                        }, void 0, false, {
                            fileName: "[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx",
                            lineNumber: 188,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "fixed top-0 h-full w-64 z-50 ".concat(isRTL ? "right-0" : "left-0"),
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Navigation$2f$Sidebar$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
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
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex-1 flex flex-col overflow-hidden",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Layout$2f$Header$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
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
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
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
_s(AdaptiveLayout, "PEL/q6ynhujlOShd3eOvLpxaiJc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$UIConfigContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["useUIConfigContext"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$contexts$2f$LanguageContext$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["useLanguage"],
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$hooks$2f$useResponsiveLayout$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useResponsiveLayout"]
    ];
});
_c = AdaptiveLayout;
const __TURBOPACK__default__export__ = AdaptiveLayout;
var _c;
__turbopack_context__.k.register(_c, "AdaptiveLayout");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
;
const DashboardRenderer = (param)=>{
    let { config, className = "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" } = param;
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: className,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-3xl font-bold text-gray-900 dark:text-white",
                        children: config.title
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                        lineNumber: 29,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
            config.stats && config.stats.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-4 gap-6 mb-8",
                children: config.stats.map((stat, index)=>{
                    const colorClasses = getColorClasses(stat.color);
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white dark:bg-gray-800 rounded-lg shadow-sm dark:shadow-gray-900/20 border border-gray-200 dark:border-gray-700 p-6",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-shrink-0",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-8 h-8 ".concat(colorClasses.bg, " rounded-lg flex items-center justify-center"),
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "".concat(colorClasses.text, " text-lg"),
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
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "ml-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm font-medium text-gray-600 dark:text-gray-300",
                                            children: stat.label
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                                            lineNumber: 58,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
            config.quickActions && config.quickActions.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8",
                children: config.quickActions.map((action, index)=>{
                    const colorClasses = getColorClasses(action.color);
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white dark:bg-gray-800 rounded-lg shadow-sm dark:shadow-gray-900/20 border border-gray-200 dark:border-gray-700 p-6 hover:shadow-md dark:hover:shadow-gray-900/30 transition-shadow cursor-pointer",
                        onClick: action.onClick,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-shrink-0",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-12 h-12 ".concat(colorClasses.bg, " rounded-lg flex items-center justify-center"),
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "".concat(colorClasses.text, " text-xl"),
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
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "ml-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-lg font-semibold text-gray-900 dark:text-white",
                                            children: action.title
                                        }, void 0, false, {
                                            fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                                            lineNumber: 94,
                                            columnNumber: 21
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
            config.recentActivity && config.recentActivity.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-white dark:bg-gray-800 rounded-lg shadow-sm dark:shadow-gray-900/20 border border-gray-200 dark:border-gray-700 p-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-lg font-semibold text-gray-900 dark:text-white mb-4",
                        children: "Recent Activity"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                        lineNumber: 111,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-3",
                        children: config.recentActivity.map((activity, index)=>{
                            const dotColor = {
                                success: "bg-green-500",
                                info: "bg-blue-500",
                                warning: "bg-yellow-500",
                                error: "bg-red-500"
                            }[activity.type] || "bg-gray-500";
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center text-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-2 h-2 ".concat(dotColor, " rounded-full mr-3")
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                                        lineNumber: 126,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-gray-600 dark:text-gray-300",
                                        children: activity.message
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx",
                                        lineNumber: 129,
                                        columnNumber: 19
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
_c = DashboardRenderer;
const __TURBOPACK__default__export__ = DashboardRenderer;
var _c;
__turbopack_context__.k.register(_c, "DashboardRenderer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Dashboard$2f$DashboardRenderer$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/Dashboard/DashboardRenderer.tsx [client] (ecmascript)");
;
;
;
const normalizePath = (p)=>{
    var _p_split_;
    return ((_p_split_ = p.split("?")[0]) === null || _p_split_ === void 0 ? void 0 : _p_split_.split("#")[0]) || "/";
};
const ContentRenderer = (param)=>{
    let { path, contentConfig, dashboards = {}, customContent = {}, defaultContent, children } = param;
    const cleanPath = normalizePath(path);
    // Check for custom content first
    if (customContent[cleanPath]) {
        const CustomComponent = customContent[cleanPath];
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CustomComponent, {}, void 0, false, {
            fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
            lineNumber: 30,
            columnNumber: 12
        }, ("TURBOPACK compile-time value", void 0));
    }
    // Check for dashboard content
    if (dashboards[cleanPath]) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Dashboard$2f$DashboardRenderer$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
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
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DefaultComponent, {}, void 0, false, {
                    fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
                    lineNumber: 56,
                    columnNumber: 16
                }, ("TURBOPACK compile-time value", void 0));
            }
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-white rounded-lg shadow border p-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-2xl font-bold text-gray-900 mb-4",
                        children: "Content Not Found"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
                        lineNumber: 61,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Component, {}, void 0, false, {
                fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
                lineNumber: 75,
                columnNumber: 14
            }, ("TURBOPACK compile-time value", void 0));
        }
        // If content is a nested config object
        if (typeof content === "object" && !/*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].isValidElement(content)) {
            const nestedConfig = content;
            // For nested configs, we might want to render a sub-navigation or different layout
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-white rounded-lg shadow border p-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-gray-600",
                        children: "This section contains multiple sub-sections. Please configure specific content for each sub-path."
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
                        lineNumber: 87,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-lg font-semibold text-gray-900 mb-2",
                                children: "Available sub-sections:"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
                                lineNumber: 92,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "list-disc list-inside text-gray-600",
                                children: Object.keys(nestedConfig).map((key)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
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
        if (/*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].isValidElement(content)) {
            return content;
        }
        // Fallback
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white rounded-lg shadow border p-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-2xl font-bold text-gray-900 mb-4",
                    children: "Invalid Content Configuration"
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx",
                    lineNumber: 116,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: getContentForPath(cleanPath)
    }, void 0, false);
};
_c = ContentRenderer;
const __TURBOPACK__default__export__ = ContentRenderer;
var _c;
__turbopack_context__.k.register(_c, "ContentRenderer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/app/config/brand.ts [client] (ecmascript)", ((__turbopack_context__) => {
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
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/frontent-next/node_modules/next/dist/build/polyfills/process.js [client] (ecmascript)");
var _process_env_NEXT_PUBLIC_APP_NAME;
const APP_DISPLAY_NAME = ((_process_env_NEXT_PUBLIC_APP_NAME = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_APP_NAME) === null || _process_env_NEXT_PUBLIC_APP_NAME === void 0 ? void 0 : _process_env_NEXT_PUBLIC_APP_NAME.trim()) || "MedPrepAI";
function appPageTitle(page) {
    return "".concat(page, " - ").concat(APP_DISPLAY_NAME);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/shared/components/MenuSystem.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/router.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$types$2f$menu$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/types/menu.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Layout$2f$AdaptiveLayout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/Layout/AdaptiveLayout.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Content$2f$ContentRenderer$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/Content/ContentRenderer.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$brand$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/config/brand.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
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
const MenuSystem = (param)=>{
    let { children, customDashboard, customMenuItems, onMenuChange, applicationTitle = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$config$2f$brand$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["APP_DISPLAY_NAME"], customContent = {}, contentRegistry } = param;
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [activeMenu, setActiveMenu] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("dashboard");
    const [expandedMenus, setExpandedMenus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [menuItems, setMenuItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isSidebarCollapsed, setIsSidebarCollapsed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    // Initialize currentPath from router or window location
    const [currentPath, setCurrentPath] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(("TURBOPACK compile-time truthy", 1) ? window.location.pathname : "TURBOPACK unreachable");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MenuSystem.useEffect": ()=>{
            const currentUser = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getCurrentUser();
            if (currentUser) {
                setUser(currentUser);
                // Extract roles - handle both string array and object array formats
                let userRoles = [];
                if (currentUser.roles) {
                    if (Array.isArray(currentUser.roles)) {
                        userRoles = currentUser.roles.map({
                            "MenuSystem.useEffect": (role)=>{
                                var _role_role;
                                return typeof role === 'string' ? role : ((_role_role = role.role) === null || _role_role === void 0 ? void 0 : _role_role.name) || role.name || role;
                            }
                        }["MenuSystem.useEffect"]).filter(Boolean);
                    }
                }
                const filteredMenuItems = customMenuItems || (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$types$2f$menu$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getMenuItemsForRole"])(userRoles);
                setMenuItems(filteredMenuItems);
            }
        }
    }["MenuSystem.useEffect"], [
        customMenuItems
    ]);
    // Sync activeMenu with current route
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MenuSystem.useEffect": ()=>{
            // Only run if we have menu items
            if (menuItems.length === 0) return;
            const findMenuIdByPath = {
                "MenuSystem.useEffect.findMenuIdByPath": (items, path)=>{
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
                }
            }["MenuSystem.useEffect.findMenuIdByPath"];
            const syncMenuWithPath = {
                "MenuSystem.useEffect.syncMenuWithPath": (path)=>{
                    const raw = path || window.location.pathname;
                    const currentPathValue = pathWithoutQueryAndHash(raw);
                    setCurrentPath(currentPathValue);
                    const menuId = findMenuIdByPath(menuItems, currentPathValue);
                    if (menuId && menuId !== activeMenu) {
                        setActiveMenu(menuId);
                        // Auto-expand parent menu if it's a submenu item
                        const parentItem = menuItems.find({
                            "MenuSystem.useEffect.syncMenuWithPath.parentItem": (item)=>{
                                var _item_submenu;
                                return (_item_submenu = item.submenu) === null || _item_submenu === void 0 ? void 0 : _item_submenu.some({
                                    "MenuSystem.useEffect.syncMenuWithPath.parentItem": (sub)=>sub.id === menuId
                                }["MenuSystem.useEffect.syncMenuWithPath.parentItem"]);
                            }
                        }["MenuSystem.useEffect.syncMenuWithPath.parentItem"]);
                        if (parentItem && !expandedMenus.includes(parentItem.id)) {
                            setExpandedMenus({
                                "MenuSystem.useEffect.syncMenuWithPath": (prev)=>[
                                        ...prev,
                                        parentItem.id
                                    ]
                            }["MenuSystem.useEffect.syncMenuWithPath"]);
                        }
                    } else if (!menuId && currentPathValue === "/") {
                        // Default to dashboard for root path
                        setActiveMenu("dashboard");
                    }
                }
            }["MenuSystem.useEffect.syncMenuWithPath"];
            // Initial sync
            syncMenuWithPath();
            // Listen for Next.js router route changes
            const handleRouteChange = {
                "MenuSystem.useEffect.handleRouteChange": (url)=>{
                    syncMenuWithPath(url);
                }
            }["MenuSystem.useEffect.handleRouteChange"];
            // Listen for browser back/forward navigation
            const handlePopState = {
                "MenuSystem.useEffect.handlePopState": ()=>{
                    syncMenuWithPath();
                }
            }["MenuSystem.useEffect.handlePopState"];
            // Subscribe to Next.js router events
            router.events.on("routeChangeComplete", handleRouteChange);
            window.addEventListener("popstate", handlePopState);
            return ({
                "MenuSystem.useEffect": ()=>{
                    router.events.off("routeChangeComplete", handleRouteChange);
                    window.removeEventListener("popstate", handlePopState);
                }
            })["MenuSystem.useEffect"];
        }
    }["MenuSystem.useEffect"], [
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
        if ((menuItem === null || menuItem === void 0 ? void 0 : menuItem.action) === "open-subscription-modal") {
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
        const menuPath = menuItem === null || menuItem === void 0 ? void 0 : menuItem.path;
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
            await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].logout();
            router.replace("/landing-page");
        } catch (error) {
            console.error("Logout failed:", error);
            router.replace("/landing-page");
        }
    };
    // Get the content registry to use
    const registry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "MenuSystem.useMemo[registry]": ()=>{
            return contentRegistry;
        }
    }["MenuSystem.useMemo[registry]"], [
        contentRegistry
    ]);
    // Function to get the appropriate page content based on current path
    const getPageContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "MenuSystem.useCallback[getPageContent]": ()=>{
            // Determine the effective path (use router pathname as fallback; never include ?query)
            const effectivePath = pathWithoutQueryAndHash(currentPath || (("TURBOPACK compile-time truthy", 1) ? window.location.pathname : "TURBOPACK unreachable"));
            // Handle dashboard routes specially
            if (effectivePath === "/" || effectivePath === "/dashboard") {
                if (customDashboard) {
                    const CustomDashboard = customDashboard;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CustomDashboard, {}, void 0, false, {
                        fileName: "[project]/frontent-next/src/shared/components/MenuSystem.tsx",
                        lineNumber: 217,
                        columnNumber: 16
                    }, ("TURBOPACK compile-time value", void 0));
                }
                // Use ContentRenderer which handles both content and dashboards properly
                // It checks content first, then dashboards, then defaultContent
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Content$2f$ContentRenderer$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                    path: effectivePath === "/dashboard" ? "/" : effectivePath,
                    contentConfig: (registry === null || registry === void 0 ? void 0 : registry.content) || {},
                    dashboards: (registry === null || registry === void 0 ? void 0 : registry.dashboards) || {},
                    customContent: customContent,
                    defaultContent: registry === null || registry === void 0 ? void 0 : registry.defaultContent,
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
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CustomComponent, {}, void 0, false, {
                    fileName: "[project]/frontent-next/src/shared/components/MenuSystem.tsx",
                    lineNumber: 238,
                    columnNumber: 14
                }, ("TURBOPACK compile-time value", void 0));
            }
            // Use the ContentRenderer for all other paths
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Content$2f$ContentRenderer$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                path: effectivePath,
                contentConfig: (registry === null || registry === void 0 ? void 0 : registry.content) || {},
                dashboards: (registry === null || registry === void 0 ? void 0 : registry.dashboards) || {},
                customContent: customContent,
                defaultContent: registry === null || registry === void 0 ? void 0 : registry.defaultContent,
                children: children
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/shared/components/MenuSystem.tsx",
                lineNumber: 243,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0));
        }
    }["MenuSystem.useCallback[getPageContent]"], [
        currentPath,
        customDashboard,
        customContent,
        registry,
        children,
        activeMenu
    ]);
    const renderContent = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "MenuSystem.useCallback[renderContent]": ()=>{
            return getPageContent();
        }
    }["MenuSystem.useCallback[renderContent]"], [
        getPageContent
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$Layout$2f$AdaptiveLayout$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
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
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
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
_s(MenuSystem, "gLgp3Ksac3Nud2V6i6ZZp7UteV0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = MenuSystem;
const __TURBOPACK__default__export__ = MenuSystem;
var _c;
__turbopack_context__.k.register(_c, "MenuSystem");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/pages/[...slug].tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CatchAllPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/router.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$head$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/next/head.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$construction$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Construction$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/construction.js [client] (ecmascript) <export default as Construction>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/arrow-left.js [client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/lucide-react/dist/esm/icons/house.js [client] (ecmascript) <export default as Home>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$MenuSystem$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/components/MenuSystem.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$types$2f$menu$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/types/menu.ts [client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
;
;
;
;
function CatchAllPage() {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [contentRegistry, setContentRegistry] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [bootstrapped, setBootstrapped] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [menuItem, setMenuItem] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const { slug } = router.query;
    const findMenuItemByPath = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "CatchAllPage.useCallback[findMenuItemByPath]": (items, path)=>{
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
        }
    }["CatchAllPage.useCallback[findMenuItemByPath]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CatchAllPage.useEffect": ()=>{
            if (!__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].isAuthenticated()) {
                void router.replace("/");
                return;
            }
            let cancelled = false;
            void __turbopack_context__.A("[project]/frontent-next/src/app/config/content.registry.tsx [client] (ecmascript, async loader)").then({
                "CatchAllPage.useEffect": (m)=>{
                    if (!cancelled) {
                        setContentRegistry(m.transportationContentRegistry);
                        setBootstrapped(true);
                    }
                }
            }["CatchAllPage.useEffect"]);
            return ({
                "CatchAllPage.useEffect": ()=>{
                    cancelled = true;
                }
            })["CatchAllPage.useEffect"];
        }
    }["CatchAllPage.useEffect"], [
        router
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CatchAllPage.useEffect": ()=>{
            if (!slug || !contentRegistry) return;
            const currentPath = "/".concat(Array.isArray(slug) ? slug.join("/") : slug);
            const currentUser = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getCurrentUser();
            if (!currentUser) return;
            const menuItems = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$types$2f$menu$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getMenuItemsForRole"])(currentUser.roles || []);
            setMenuItem(findMenuItemByPath(menuItems, currentPath));
        }
    }["CatchAllPage.useEffect"], [
        slug,
        contentRegistry,
        findMenuItemByPath
    ]);
    if (!bootstrapped || !contentRegistry) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-screen bg-gray-100 flex items-center justify-center",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                        lineNumber: 67,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
    const currentPath = slug ? "/".concat(Array.isArray(slug) ? slug.join("/") : slug) : "/";
    const hasContentRegistry = !!contentRegistry.content[currentPath];
    const pageTitle = (menuItem === null || menuItem === void 0 ? void 0 : menuItem.label) || (hasContentRegistry ? "Content Available" : "Page Under Construction");
    const menuId = (menuItem === null || menuItem === void 0 ? void 0 : menuItem.id) || (hasContentRegistry ? currentPath : "under-construction");
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$head$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("title", {
                        children: [
                            pageTitle,
                            " - MedPrepAI"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                        lineNumber: 90,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meta", {
                        name: "description",
                        content: "".concat(pageTitle, " page is under construction")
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$components$2f$MenuSystem$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["default"], {
                contentRegistry: contentRegistry,
                applicationTitle: "MedPrepAI",
                customContent: menuId === "under-construction" ? {
                    [menuId]: ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mx-auto flex items-center justify-center w-24 h-24 bg-yellow-100 rounded-full mb-8",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$construction$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Construction$3e$__["Construction"], {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "text-4xl font-bold text-gray-900 mb-4",
                                        children: pageTitle
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                        lineNumber: 110,
                                        columnNumber: 23
                                    }, void 0),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xl text-gray-600 mb-8",
                                        children: "This page is currently under construction"
                                    }, void 0, false, {
                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                        lineNumber: 113,
                                        columnNumber: 23
                                    }, void 0),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-blue-50 rounded-lg p-6 mb-8 text-left max-w-2xl mx-auto",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-lg font-semibold text-blue-900 mb-3",
                                                children: "Page Information"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                lineNumber: 118,
                                                columnNumber: 25
                                            }, void 0),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-2 text-sm text-blue-800",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex justify-between",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "font-medium",
                                                                children: "Route:"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                                lineNumber: 123,
                                                                columnNumber: 29
                                                            }, void 0),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                                                    menuItem && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-medium",
                                                                        children: "Menu Item:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                                        lineNumber: 131,
                                                                        columnNumber: 33
                                                                    }, void 0),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-medium",
                                                                        children: "Icon:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                                        lineNumber: 135,
                                                                        columnNumber: 33
                                                                    }, void 0),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "flex justify-between",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "font-medium",
                                                                        children: "Roles:"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                                        lineNumber: 139,
                                                                        columnNumber: 33
                                                                    }, void 0),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-white rounded-lg shadow-sm border p-6 mb-8 text-left max-w-2xl mx-auto",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-lg font-semibold text-gray-900 mb-3",
                                                children: "Coming Soon"
                                            }, void 0, false, {
                                                fileName: "[project]/frontent-next/pages/[...slug].tsx",
                                                lineNumber: 148,
                                                columnNumber: 25
                                            }, void 0),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "space-y-2 text-sm text-gray-600",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "flex items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col sm:flex-row gap-4 justify-center",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>router.back(),
                                                className: "inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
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
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>void router.push("/dashboard"),
                                                className: "inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$house$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Home$3e$__["Home"], {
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
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-12 text-sm text-gray-500",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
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
_s(CatchAllPage, "U3A4tjXwBp5a4vaMAzS185Alfbs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$router$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = CatchAllPage;
var _c;
__turbopack_context__.k.register(_c, "CatchAllPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[next]/entry/page-loader.ts { PAGE => \"[project]/frontent-next/pages/[...slug].tsx [client] (ecmascript)\" } [client] (ecmascript)", ((__turbopack_context__, module, exports) => {

const PAGE_PATH = "/[...slug]";
(window.__NEXT_P = window.__NEXT_P || []).push([
    PAGE_PATH,
    ()=>{
        return __turbopack_context__.r("[project]/frontent-next/pages/[...slug].tsx [client] (ecmascript)");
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
"[hmr-entry]/hmr-entry.js { ENTRY => \"[project]/frontent-next/pages/[...slug]\" }", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.r("[next]/entry/page-loader.ts { PAGE => \"[project]/frontent-next/pages/[...slug].tsx [client] (ecmascript)\" } [client] (ecmascript)");
}),
]);

//# sourceMappingURL=%5Broot-of-the-server%5D__7fc33832._.js.map