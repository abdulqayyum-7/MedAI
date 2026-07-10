(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/frontent-next/src/lib/fyp/medprep-entitlements.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Route ids from `modes.ts` — must match backend `medprep-mode-map` slugs. */ __turbopack_context__.s([
    "MEDPREP_KNOWN_SLUGS",
    ()=>MEDPREP_KNOWN_SLUGS,
    "isMedprepSlugAllowed",
    ()=>isMedprepSlugAllowed,
    "medprepSessionModeToSlug",
    ()=>medprepSessionModeToSlug,
    "parseMedprepModesPolicy",
    ()=>parseMedprepModesPolicy
]);
const MEDPREP_KNOWN_SLUGS = new Set([
    "let-me-drive",
    "qa",
    "ai-evaluation",
    "shadow-mode"
]);
function parseMedprepModesPolicy(entitlements) {
    const raw = entitlements["medprepai.modes"];
    if (raw === undefined || raw === null) {
        return {
            restrictModes: false,
            allowedSlugs: new Set()
        };
    }
    if (typeof raw !== "object" || Array.isArray(raw)) {
        return {
            restrictModes: false,
            allowedSlugs: new Set()
        };
    }
    const itemsRaw = raw.items;
    const items = Array.isArray(itemsRaw) ? itemsRaw.filter((x)=>typeof x === "string") : [];
    return {
        restrictModes: true,
        allowedSlugs: new Set(items.filter((s)=>MEDPREP_KNOWN_SLUGS.has(s)))
    };
}
function medprepSessionModeToSlug(mode) {
    if (mode === "LEARNING") return "qa";
    if (mode === "EVALUATION") return "ai-evaluation";
    if (mode === "SHADOW") return "shadow-mode";
    return "let-me-drive";
}
function isMedprepSlugAllowed(entitlements, slug, hasModuleAccess) {
    if (!hasModuleAccess) return false;
    const { restrictModes, allowedSlugs } = parseMedprepModesPolicy(entitlements);
    if (!restrictModes) return true;
    return allowedSlugs.size > 0 && allowedSlugs.has(slug);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/fyp/medprep-session-service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "medprepSessionService",
    ()=>medprepSessionService
]);
function normalizeSession(raw) {
    const caseIdRaw = raw.caseId;
    const inst = raw.caseInstanceId;
    const caseId = caseIdRaw != null && String(caseIdRaw).trim() !== "" ? String(caseIdRaw) : inst != null && String(inst).trim() !== "" ? String(inst) : undefined;
    var _raw_id, _raw_userId, _raw_mode, _raw_status;
    return {
        id: String((_raw_id = raw.id) !== null && _raw_id !== void 0 ? _raw_id : ""),
        userId: String((_raw_userId = raw.userId) !== null && _raw_userId !== void 0 ? _raw_userId : ""),
        mode: String((_raw_mode = raw.mode) !== null && _raw_mode !== void 0 ? _raw_mode : "PRACTICE").toUpperCase(),
        status: String((_raw_status = raw.status) !== null && _raw_status !== void 0 ? _raw_status : "ACTIVE").toUpperCase(),
        caseId,
        title: raw.title != null ? String(raw.title) : undefined,
        updatedAt: raw.updatedAt != null ? String(raw.updatedAt) : undefined
    };
}
class MedprepSessionService {
    async listSessions(userId, opts) {
        if (!userId || userId === "anonymous") return [];
        const q = new URLSearchParams({
            userId
        });
        if ((opts === null || opts === void 0 ? void 0 : opts.summary) !== false) q.set("summary", "1");
        if ((opts === null || opts === void 0 ? void 0 : opts.status) !== null) {
            var _opts_status;
            q.set("status", (_opts_status = opts === null || opts === void 0 ? void 0 : opts.status) !== null && _opts_status !== void 0 ? _opts_status : "ACTIVE");
        }
        const response = await fetch("/api/conversations?".concat(q.toString()));
        const data = await response.json();
        if (!data.success) return [];
        const rows = Array.isArray(data.conversations) ? data.conversations : [];
        return rows.map((c)=>normalizeSession(c));
    }
    getContinueUrl(session) {
        const caseId = session.caseId || "unknown";
        if (session.mode === "LEARNING") return "/medprep-ai/learn/".concat(encodeURIComponent(caseId), "?conversationId=").concat(encodeURIComponent(session.id));
        if (session.mode === "EVALUATION") return "/medprep-ai/evaluation?conversationId=".concat(encodeURIComponent(session.id), "&caseId=").concat(encodeURIComponent(caseId));
        if (session.mode === "SHADOW") return "/medprep-ai/shadow-play?conversationId=".concat(encodeURIComponent(session.id), "&caseId=").concat(encodeURIComponent(caseId));
        return "/medprep-ai/case/".concat(encodeURIComponent(caseId), "?conversationId=").concat(encodeURIComponent(session.id));
    }
}
const medprepSessionService = new MedprepSessionService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/fyp/medprep-user.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * FYP MedPrep CaseChat expects this User shape. Map from clinical auth when needed.
 */ __turbopack_context__.s([
    "getClinicalUserId",
    ()=>getClinicalUserId,
    "toMedPrepUser",
    ()=>toMedPrepUser,
    "waitForClinicalUserId",
    ()=>waitForClinicalUserId
]);
function getClinicalUserId(clinicalUser) {
    if (!clinicalUser || typeof clinicalUser !== "object") return null;
    const u = clinicalUser;
    var _u_id, _ref;
    const raw = (_ref = (_u_id = u.id) !== null && _u_id !== void 0 ? _u_id : u.userId) !== null && _ref !== void 0 ? _ref : u.sub;
    if (raw == null || raw === "") return null;
    return String(raw);
}
async function waitForClinicalUserId(getUser, opts) {
    var _opts_maxMs;
    const maxMs = (_opts_maxMs = opts === null || opts === void 0 ? void 0 : opts.maxMs) !== null && _opts_maxMs !== void 0 ? _opts_maxMs : 10_000;
    var _opts_stepMs;
    const stepMs = (_opts_stepMs = opts === null || opts === void 0 ? void 0 : opts.stepMs) !== null && _opts_stepMs !== void 0 ? _opts_stepMs : 50;
    for(let t = 0; t < maxMs; t += stepMs){
        const uid = getClinicalUserId(getUser());
        if (uid && uid !== "anonymous") return uid;
        await new Promise((r)=>setTimeout(r, stepMs));
    }
    return getClinicalUserId(getUser());
}
function toMedPrepUser(clinicalUser) {
    var _clinicalUser_roles;
    const cid = getClinicalUserId(clinicalUser);
    if (!cid || !clinicalUser) return null;
    const isAdmin = (_clinicalUser_roles = clinicalUser.roles) === null || _clinicalUser_roles === void 0 ? void 0 : _clinicalUser_roles.some((r)=>/admin/i.test(String(r)));
    const role = isAdmin ? "ADMIN" : "STUDENT";
    const now = new Date();
    return {
        id: cid,
        email: clinicalUser.email || "user@local",
        name: clinicalUser.name || "Student",
        role,
        createdAt: now,
        totalPoints: 0,
        level: 1,
        streak: 0,
        lastLogin: now
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/fyp/data-models.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "commonDiseases",
    ()=>commonDiseases,
    "rareDiseases",
    ()=>rareDiseases,
    "sampleCases",
    ()=>sampleCases
]);
const rareDiseases = [
    "Marfan Syndrome",
    "Addison's Disease",
    "Cushing's Syndrome",
    "Ehlers-Danlos Syndrome",
    "Huntington's Disease",
    "Wilson's Disease",
    "Gaucher Disease",
    "Fabry Disease",
    "Pompe Disease",
    "Niemann-Pick Disease",
    "Tay-Sachs Disease",
    "Cystic Fibrosis",
    "Sickle Cell Disease",
    "Thalassemia",
    "Hemophilia",
    "Von Willebrand Disease",
    "Factor V Leiden",
    "Protein C Deficiency",
    "Antithrombin III Deficiency",
    "Systemic Lupus Erythematosus",
    "Sjögren's Syndrome",
    "Scleroderma",
    "Mixed Connective Tissue Disease",
    "Polymyositis",
    "Dermatomyositis",
    "Vasculitis",
    "Behçet's Disease",
    "Sarcoidosis",
    "Amyloidosis",
    "Hemochromatosis"
];
const commonDiseases = [
    "Myocardial Infarction",
    "Appendicitis",
    "Pneumonia",
    "Diabetes Mellitus Type 2",
    "Hypertension",
    "Asthma",
    "COPD",
    "Gastroesophageal Reflux Disease",
    "Peptic Ulcer Disease",
    "Cholecystitis",
    "Diverticulitis",
    "Urinary Tract Infection",
    "Migraine",
    "Depression",
    "Anxiety Disorder",
    "Osteoarthritis",
    "Rheumatoid Arthritis",
    "Hypothyroidism",
    "Hyperthyroidism",
    "Anemia",
    "Atrial Fibrillation",
    "Heart Failure",
    "Stroke",
    "Chronic Kidney Disease",
    "Liver Cirrhosis",
    "Breast Cancer",
    "Lung Cancer",
    "Colon Cancer",
    "Prostate Cancer",
    "Melanoma",
    "Pancreatic Cancer",
    "Leukemia",
    "Lymphoma",
    "Psoriasis",
    "Eczema",
    "Kidney Stones",
    "Benign Prostatic Hyperplasia",
    "Schizophrenia",
    "Bipolar Disorder",
    "Crohn's Disease",
    "Ulcerative Colitis",
    "Epilepsy",
    "Multiple Sclerosis",
    "Parkinson's Disease"
];
const sampleCases = [
    {
        id: "1",
        title: "Chest Pain Case",
        description: "A 45-year-old patient presents with acute chest pain",
        difficulty: "intermediate",
        disease: "Myocardial Infarction",
        diseaseName: "Myocardial Infarction",
        specialty: "Cardiology",
        isRare: false,
        symptoms: [
            "chest pain",
            "shortness of breath",
            "sweating",
            "nausea"
        ],
        history: [
            "hypertension",
            "smoking history",
            "family history of heart disease"
        ],
        labs: {
            "Troponin I": "elevated",
            "CK-MB": "elevated",
            "ECG": "ST elevation in leads II, III, aVF",
            "Chest X-ray": "normal"
        },
        expectedQuestions: [
            "When did the pain start?",
            "Can you describe the pain?",
            "Do you have any medical history?",
            "Are you taking any medications?",
            "Do you smoke or drink alcohol?"
        ],
        patientProfile: {
            name: "John Smith",
            age: 45,
            gender: "Male",
            occupation: "Office worker"
        },
        createdAt: new Date().toISOString()
    },
    {
        id: "2",
        title: "Abdominal Pain Case",
        description: "A 28-year-old patient with severe abdominal pain",
        difficulty: "beginner",
        disease: "Appendicitis",
        diseaseName: "Appendicitis",
        specialty: "General Surgery",
        isRare: false,
        symptoms: [
            "abdominal pain",
            "fever",
            "nausea",
            "vomiting"
        ],
        history: [
            "no previous surgeries",
            "no known allergies"
        ],
        labs: {
            "WBC": "elevated",
            "CRP": "elevated",
            "CT Abdomen": "appendix wall thickening with periappendiceal fat stranding"
        },
        expectedQuestions: [
            "Where exactly is the pain?",
            "When did it start?",
            "Have you had fever?",
            "Any nausea or vomiting?",
            "Any previous surgeries?"
        ],
        patientProfile: {
            name: "Sarah Johnson",
            age: 28,
            gender: "Female",
            occupation: "Teacher"
        },
        createdAt: new Date().toISOString()
    },
    {
        id: "3",
        title: "Respiratory Symptoms",
        description: "A 65-year-old patient with breathing difficulties",
        difficulty: "advanced",
        disease: "Pneumonia",
        diseaseName: "Pneumonia",
        specialty: "Pulmonology",
        isRare: false,
        symptoms: [
            "cough",
            "fever",
            "shortness of breath",
            "chest pain"
        ],
        history: [
            "COPD",
            "smoking history",
            "diabetes"
        ],
        labs: {
            "Chest X-ray": "consolidation in right lower lobe",
            "WBC": "elevated",
            "Blood cultures": "pending",
            "Sputum culture": "pending"
        },
        expectedQuestions: [
            "How long have you had the cough?",
            "Any sputum production?",
            "Do you have fever?",
            "Any recent travel?",
            "Do you smoke?"
        ],
        patientProfile: {
            name: "Robert Wilson",
            age: 65,
            gender: "Male",
            occupation: "Retired"
        },
        createdAt: new Date().toISOString()
    },
    {
        id: "4",
        title: "Rare Disease Case - Marfan Syndrome",
        description: "A 25-year-old patient with unusual physical features and cardiovascular concerns",
        difficulty: "advanced",
        disease: "Marfan Syndrome",
        diseaseName: "Marfan Syndrome",
        specialty: "Cardiology/Genetics",
        isRare: true,
        symptoms: [
            "chest pain",
            "shortness of breath",
            "joint pain",
            "vision problems"
        ],
        history: [
            "family history of sudden cardiac death",
            "tall stature",
            "flexible joints"
        ],
        labs: {
            "Echocardiogram": "aortic root dilatation",
            "Slit-lamp exam": "lens dislocation",
            "Genetic testing": "FBN1 mutation positive"
        },
        expectedQuestions: [
            "Do you have any family history of heart problems?",
            "Have you noticed any changes in your vision?",
            "Are you unusually tall or flexible?",
            "Any joint problems?",
            "Any chest pain or palpitations?"
        ],
        patientProfile: {
            name: "Alex Chen",
            age: 25,
            gender: "Male",
            occupation: "Graduate student"
        },
        createdAt: new Date().toISOString()
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/fyp/medprep-session-merge.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Shared MedPrep session helpers (Practice / Learning / Evaluation / Shadow).
 * Keeps `conversationId` stable when child components merge partial session updates.
 */ __turbopack_context__.s([
    "mergeSessionConversationId",
    ()=>mergeSessionConversationId,
    "trimMedprepConversationIdQuery",
    ()=>trimMedprepConversationIdQuery
]);
function trimMedprepConversationIdQuery(q) {
    return typeof q === "string" ? q.trim() : "";
}
function mergeSessionConversationId(incoming, prev, conversationIdFromQuery) {
    const cid = incoming.conversationId && String(incoming.conversationId).trim() || (prev === null || prev === void 0 ? void 0 : prev.conversationId) && String(prev.conversationId).trim() || trimMedprepConversationIdQuery(conversationIdFromQuery);
    return cid ? {
        ...incoming,
        conversationId: cid
    } : {
        ...incoming
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/api/parse-fetch-json.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Safely parse a fetch Response as JSON. Returns null when the body is HTML/text
 * (e.g. missing API route returning a Next.js document).
 */ __turbopack_context__.s([
    "parseFetchJson",
    ()=>parseFetchJson
]);
async function parseFetchJson(response) {
    var _response_headers_get;
    const contentType = (_response_headers_get = response.headers.get("content-type")) !== null && _response_headers_get !== void 0 ? _response_headers_get : "";
    const text = await response.text();
    if (!text.trim()) return null;
    if (!contentType.includes("application/json") && text.trimStart().startsWith("<")) {
        return null;
    }
    try {
        return JSON.parse(text);
    } catch (e) {
        return null;
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/fyp/medprep-persistence-service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * MedPrepAI — database-backed persistence (via Nest `/medprep-ai/*` through Next API proxies).
 * All modes share `medprep_conversations`, messages, SOAP notes, diagnosis, and hint sessions.
 */ __turbopack_context__.s([
    "caseSnapshotFromSession",
    ()=>caseSnapshotFromSession,
    "ensureCaseSnapshotOnSession",
    ()=>ensureCaseSnapshotOnSession,
    "fetchMedprepSession",
    ()=>fetchMedprepSession,
    "fetchResumeSession",
    ()=>fetchResumeSession,
    "fetchSoapDraft",
    ()=>fetchSoapDraft,
    "patchMedprepSession",
    ()=>patchMedprepSession,
    "resolveMedprepUserId",
    ()=>resolveMedprepUserId,
    "saveSoapDraft",
    ()=>saveSoapDraft,
    "soapFromSessionRecord",
    ()=>soapFromSessionRecord,
    "startMedprepSession",
    ()=>startMedprepSession,
    "upsertHintSession",
    ()=>upsertHintSession
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$parse$2d$fetch$2d$json$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/api/parse-fetch-json.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-user.ts [client] (ecmascript)");
;
;
;
function apiBase() {
    if ("TURBOPACK compile-time truthy", 1) return window.location.origin;
    //TURBOPACK unreachable
    ;
}
function resolveMedprepUserId() {
    const id = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$user$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["getClinicalUserId"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getCurrentUser());
    if (!id || id === "anonymous") return null;
    return id;
}
async function fetchMedprepSession(conversationId, userId) {
    const response = await fetch("".concat(apiBase(), "/api/conversations/").concat(encodeURIComponent(conversationId), "?userId=").concat(encodeURIComponent(userId)));
    const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$parse$2d$fetch$2d$json$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["parseFetchJson"])(response);
    if (!response.ok || !(data === null || data === void 0 ? void 0 : data.success) || !data.conversation) return null;
    return data.conversation;
}
async function fetchResumeSession(userId, mode, caseId) {
    const q = new URLSearchParams({
        userId,
        mode
    });
    if (caseId) q.set("caseId", caseId);
    const response = await fetch("".concat(apiBase(), "/api/conversations/resume?").concat(q));
    const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$parse$2d$fetch$2d$json$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["parseFetchJson"])(response);
    if (!response.ok || !(data === null || data === void 0 ? void 0 : data.success)) return null;
    var _data_session;
    return (_data_session = data.session) !== null && _data_session !== void 0 ? _data_session : null;
}
async function startMedprepSession(input) {
    const response = await fetch("".concat(apiBase(), "/api/conversations"), {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            userId: input.userId,
            mode: input.mode,
            caseId: input.caseId,
            caseInstanceId: input.caseInstanceId,
            caseTitle: input.title,
            isGeneratedCase: input.isGeneratedCase,
            caseSnapshot: input.caseSnapshot,
            metadata: input.metadata
        })
    });
    const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$parse$2d$fetch$2d$json$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["parseFetchJson"])(response);
    if (!response.ok || !(data === null || data === void 0 ? void 0 : data.success) || !data.conversation) return null;
    return data.conversation;
}
async function patchMedprepSession(conversationId, userId, patch) {
    const response = await fetch("".concat(apiBase(), "/api/conversations/").concat(encodeURIComponent(conversationId), "?userId=").concat(encodeURIComponent(userId)), {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(patch)
    });
    const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$parse$2d$fetch$2d$json$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["parseFetchJson"])(response);
    return Boolean(response.ok && (data === null || data === void 0 ? void 0 : data.success));
}
function soapFromSessionRecord(session) {
    var _session_soapNotes;
    const row = (_session_soapNotes = session.soapNotes) === null || _session_soapNotes === void 0 ? void 0 : _session_soapNotes[0];
    if (!row) return null;
    var _row_subjective, _row_objective, _row_assessment, _row_plan, _row_aiSubjective, _row_aiObjective, _row_aiAssessment, _row_aiPlan;
    return {
        id: typeof row.id === "string" ? row.id : undefined,
        conversationId: typeof row.conversationId === "string" ? row.conversationId : session.id,
        userId: typeof row.userId === "string" ? row.userId : session.userId,
        subjective: String((_row_subjective = row.subjective) !== null && _row_subjective !== void 0 ? _row_subjective : ""),
        objective: String((_row_objective = row.objective) !== null && _row_objective !== void 0 ? _row_objective : ""),
        assessment: String((_row_assessment = row.assessment) !== null && _row_assessment !== void 0 ? _row_assessment : ""),
        plan: String((_row_plan = row.plan) !== null && _row_plan !== void 0 ? _row_plan : ""),
        grade: typeof row.grade === "number" ? row.grade : null,
        feedback: typeof row.feedback === "string" ? row.feedback : null,
        submittedAt: typeof row.submittedAt === "string" ? row.submittedAt : typeof row.lastSavedAt === "string" ? row.lastSavedAt : null,
        aiGeneratedSOAP: {
            subjective: String((_row_aiSubjective = row.aiSubjective) !== null && _row_aiSubjective !== void 0 ? _row_aiSubjective : ""),
            objective: String((_row_aiObjective = row.aiObjective) !== null && _row_aiObjective !== void 0 ? _row_aiObjective : ""),
            assessment: String((_row_aiAssessment = row.aiAssessment) !== null && _row_aiAssessment !== void 0 ? _row_aiAssessment : ""),
            plan: String((_row_aiPlan = row.aiPlan) !== null && _row_aiPlan !== void 0 ? _row_aiPlan : "")
        }
    };
}
async function fetchSoapDraft(conversationId, userId) {
    const response = await fetch("".concat(apiBase(), "/api/soap/get?conversationId=").concat(encodeURIComponent(conversationId), "&userId=").concat(encodeURIComponent(userId)));
    const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$parse$2d$fetch$2d$json$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["parseFetchJson"])(response);
    if (!response.ok || !(data === null || data === void 0 ? void 0 : data.success) || !data.soapNote) return null;
    const n = data.soapNote;
    var _n_subjective, _n_objective, _n_assessment, _n_plan, _n_feedback, _n_submittedAt;
    return {
        id: n.id,
        conversationId: n.conversationId || conversationId,
        userId: n.studentId || userId,
        subjective: String((_n_subjective = n.subjective) !== null && _n_subjective !== void 0 ? _n_subjective : ""),
        objective: String((_n_objective = n.objective) !== null && _n_objective !== void 0 ? _n_objective : ""),
        assessment: String((_n_assessment = n.assessment) !== null && _n_assessment !== void 0 ? _n_assessment : ""),
        plan: String((_n_plan = n.plan) !== null && _n_plan !== void 0 ? _n_plan : ""),
        grade: typeof n.grade === "number" ? n.grade : null,
        feedback: (_n_feedback = n.feedback) !== null && _n_feedback !== void 0 ? _n_feedback : null,
        submittedAt: (_n_submittedAt = n.submittedAt) !== null && _n_submittedAt !== void 0 ? _n_submittedAt : null,
        aiGeneratedSOAP: n.aiGeneratedSOAP
    };
}
async function saveSoapDraft(draft, opts) {
    const userId = draft.userId;
    if (!userId || userId === "anonymous") {
        return {
            ok: false,
            error: "Sign in to save your SOAP note to your account."
        };
    }
    const response = await fetch("".concat(apiBase(), "/api/soap/save"), {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            id: draft.id,
            conversationId: draft.conversationId,
            studentId: userId,
            subjective: draft.subjective,
            objective: draft.objective,
            assessment: draft.assessment,
            plan: draft.plan,
            aiGeneratedSOAP: draft.aiGeneratedSOAP,
            grade: (opts === null || opts === void 0 ? void 0 : opts.submit) ? draft.grade : undefined,
            feedback: (opts === null || opts === void 0 ? void 0 : opts.submit) ? draft.feedback : undefined
        })
    });
    var _ref;
    const data = (_ref = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$parse$2d$fetch$2d$json$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["parseFetchJson"])(response)) !== null && _ref !== void 0 ? _ref : {};
    if (!response.ok) {
        var _response_headers_get;
        const isHtml = !((_response_headers_get = response.headers.get("content-type")) === null || _response_headers_get === void 0 ? void 0 : _response_headers_get.includes("json"));
        return {
            ok: false,
            error: typeof data.details === "string" && data.details || typeof data.error === "string" && data.error || (isHtml ? "Save failed — server returned HTML (".concat(response.status, "). Check API route / backend.") : "Save failed (".concat(response.status, ")"))
        };
    }
    return {
        ok: true
    };
}
function caseSnapshotFromSession(session) {
    const meta = session.metadata;
    if (!meta || typeof meta !== "object") return null;
    const snap = meta.caseSnapshot;
    if (!snap || typeof snap !== "object") return null;
    const c = snap;
    if (!c.id) return null;
    return c;
}
async function ensureCaseSnapshotOnSession(conversationId, userId, medicalCase) {
    const session = await fetchMedprepSession(conversationId, userId);
    if (!session) return;
    const existing = caseSnapshotFromSession(session);
    if ((existing === null || existing === void 0 ? void 0 : existing.id) === medicalCase.id) return;
    await patchMedprepSession(conversationId, userId, {
        metadata: {
            ...session.metadata && typeof session.metadata === "object" ? session.metadata : {},
            caseSnapshot: medicalCase
        }
    });
}
async function upsertHintSession(conversationId, userId, payload) {
    const response = await fetch("".concat(apiBase(), "/api/medprep/hints"), {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            conversationId,
            userId,
            ...payload
        })
    });
    const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$parse$2d$fetch$2d$json$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["parseFetchJson"])(response);
    return Boolean(response.ok && (data === null || data === void 0 ? void 0 : data.success));
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/fyp/institution-case.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "assignmentStartMetadata",
    ()=>assignmentStartMetadata,
    "casePurposeToMedprepMode",
    ()=>casePurposeToMedprepMode,
    "fetchInstitutionCase",
    ()=>fetchInstitutionCase,
    "institutionCaseToMedicalCase",
    ()=>institutionCaseToMedicalCase,
    "medprepRouteForAssignmentItem",
    ()=>medprepRouteForAssignmentItem,
    "resolveMedicalCase",
    ()=>resolveMedicalCase
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/data-models.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$persistence$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-persistence-service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$faculty$2f$student$2d$institution$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/app/services/faculty/student-institution-api.service.ts [client] (ecmascript)");
;
;
;
function institutionCaseToMedicalCase(row) {
    var _row_learningObjectives;
    var _row_difficulty;
    const diffRaw = String((_row_difficulty = row.difficulty) !== null && _row_difficulty !== void 0 ? _row_difficulty : "medium").toLowerCase();
    const difficulty = diffRaw === "beginner" || diffRaw === "advanced" ? diffRaw : "intermediate";
    const profile = row.patientProfile && typeof row.patientProfile === "object" ? row.patientProfile : {};
    const symptoms = Array.isArray(row.symptoms) ? row.symptoms.map(String) : [];
    const history = Array.isArray(row.history) ? row.history.map(String) : [];
    const labs = row.labs && typeof row.labs === "object" ? row.labs : {};
    var _row_diseaseName, _row_specialty, _profile_name, _profile_age, _profile_gender, _profile_occupation;
    return {
        id: row.id,
        title: row.title,
        description: ((_row_learningObjectives = row.learningObjectives) === null || _row_learningObjectives === void 0 ? void 0 : _row_learningObjectives.trim()) || "Institution case — ".concat(row.disease),
        difficulty,
        disease: row.disease,
        diseaseName: (_row_diseaseName = row.diseaseName) !== null && _row_diseaseName !== void 0 ? _row_diseaseName : row.disease,
        specialty: (_row_specialty = row.specialty) !== null && _row_specialty !== void 0 ? _row_specialty : "General Medicine",
        isRare: false,
        symptoms,
        history,
        labs,
        expectedQuestions: [],
        patientProfile: {
            name: String((_profile_name = profile.name) !== null && _profile_name !== void 0 ? _profile_name : "Patient"),
            age: Number((_profile_age = profile.age) !== null && _profile_age !== void 0 ? _profile_age : 40),
            gender: String((_profile_gender = profile.gender) !== null && _profile_gender !== void 0 ? _profile_gender : "Unknown"),
            occupation: String((_profile_occupation = profile.occupation) !== null && _profile_occupation !== void 0 ? _profile_occupation : "Unknown")
        },
        createdAt: new Date().toISOString()
    };
}
function casePurposeToMedprepMode(purpose) {
    if (purpose === "learning") return "LEARNING";
    if (purpose === "evaluation") return "EVALUATION";
    if (purpose === "shadow") return "SHADOW";
    return "PRACTICE";
}
async function fetchInstitutionCase(caseId) {
    try {
        const row = await __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$app$2f$services$2f$faculty$2f$student$2d$institution$2d$api$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["studentInstitutionApiService"].getCase(caseId);
        return institutionCaseToMedicalCase(row);
    } catch (e) {
        return null;
    }
}
async function resolveMedicalCase(caseId, opts) {
    const fromLibrary = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$data$2d$models$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["sampleCases"].find((c)=>c.id === caseId);
    if (fromLibrary) return fromLibrary;
    if ((opts === null || opts === void 0 ? void 0 : opts.userId) && opts.userId !== "anonymous") {
        var _opts_mode;
        const dbSession = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$persistence$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["fetchResumeSession"])(opts.userId, (_opts_mode = opts.mode) !== null && _opts_mode !== void 0 ? _opts_mode : "PRACTICE", caseId);
        const snap = dbSession ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$persistence$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["caseSnapshotFromSession"])(dbSession) : null;
        if (snap) return snap;
    }
    return fetchInstitutionCase(caseId);
}
function assignmentStartMetadata(input) {
    const meta = {
        institutionCaseId: input.institutionCaseId
    };
    if (input.assignmentId) meta.assignmentId = input.assignmentId;
    return meta;
}
function medprepRouteForAssignmentItem(mode, caseId, assignmentId) {
    const q = new URLSearchParams({
        assignmentId
    });
    switch(mode){
        case "LEARNING":
            return "/medprep-ai/learning-nurse-report?caseId=".concat(encodeURIComponent(caseId), "&").concat(q);
        case "EVALUATION":
            return "/medprep-ai/evaluation-nurse-report?caseId=".concat(encodeURIComponent(caseId), "&").concat(q);
        case "SHADOW":
            return "/medprep-ai/shadow-cases?".concat(q, "&highlightCase=").concat(encodeURIComponent(caseId));
        default:
            return "/medprep-ai/practice-nurse-report?caseId=".concat(encodeURIComponent(caseId), "&").concat(q);
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/fyp/medprep-conversation-errors.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Typed failure from POST /api/conversations (and similar) so UI can show modals instead of raw HTTP errors.
 */ __turbopack_context__.s([
    "MedPrepConversationRequestError",
    ()=>MedPrepConversationRequestError,
    "mapConversationFailureToModal",
    ()=>mapConversationFailureToModal,
    "safeMapConversationFailureToModal",
    ()=>safeMapConversationFailureToModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
;
class MedPrepConversationRequestError extends Error {
    static is(e) {
        if (e instanceof MedPrepConversationRequestError) return true;
        if (typeof e !== "object" || e === null) return false;
        const o = e;
        return o.name === "MedPrepConversationRequestError" && typeof o.message === "string" && typeof o.status === "number";
    }
    constructor(message, status, options){
        super(message), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "status", void 0), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "code", void 0), (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "payload", void 0);
        this.name = "MedPrepConversationRequestError";
        this.status = status;
        this.code = options === null || options === void 0 ? void 0 : options.code;
        var _options_payload;
        this.payload = (_options_payload = options === null || options === void 0 ? void 0 : options.payload) !== null && _options_payload !== void 0 ? _options_payload : null;
    }
}
function tryParseLegacyHttpError(message) {
    const m = message.match(RegExp("^HTTP (\\d+): (.+)$", "s"));
    if (!m) return null;
    const status = Number.parseInt(m[1], 10);
    const rawBody = m[2];
    try {
        const j = JSON.parse(rawBody);
        const inner = typeof j.message === "string" ? j.message : typeof j.error === "string" ? j.error : rawBody;
        return {
            status: Number.isFinite(status) ? status : 500,
            message: inner,
            code: typeof j.error === "string" ? j.error : undefined,
            payload: j
        };
    } catch (e) {
        return {
            status,
            message: rawBody,
            payload: null
        };
    }
}
function mapConversationFailureToModal(error) {
    if (MedPrepConversationRequestError.is(error)) {
        const msg = error.message.trim();
        const status = error.status;
        if (status === 403 && /case limit|limit reached|distinct cases/i.test(msg)) {
            return {
                variant: "case_limit",
                title: "Case limit reached",
                description: msg || "Your plan allows a limited number of new cases in this mode for the current period. The limit resets at the start of the next billing period or cycle shown in your subscription."
            };
        }
        if (status === 403 || error.code === "FORBIDDEN") {
            return {
                variant: "subscription",
                title: "Session not available",
                description: msg || "This session can’t be started with your current plan. You may need a different package or an upgrade."
            };
        }
        if (status === 401) {
            return {
                variant: "subscription",
                title: "Sign-in required",
                description: "Please sign in again to continue using MedPrep."
            };
        }
        return {
            variant: "generic",
            title: "Couldn’t start the session",
            description: msg || "Please try again in a moment."
        };
    }
    if (error instanceof Error) {
        const legacy = tryParseLegacyHttpError(error.message);
        if (legacy) {
            return mapConversationFailureToModal(new MedPrepConversationRequestError(legacy.message, legacy.status, {
                code: legacy.code,
                payload: legacy.payload
            }));
        }
        return {
            variant: "generic",
            title: "Couldn’t start the session",
            description: error.message || "Please try again."
        };
    }
    return {
        variant: "generic",
        title: "Couldn’t start the session",
        description: "Something went wrong. Please try again."
    };
}
function safeMapConversationFailureToModal(error) {
    try {
        return mapConversationFailureToModal(error);
    } catch (e) {
        return {
            variant: "generic",
            title: "Couldn't start the session",
            description: error instanceof Error ? error.message : "Something went wrong. Please try again."
        };
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/fyp/database-conversation-service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "databaseConversationService",
    ()=>databaseConversationService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$parse$2d$fetch$2d$json$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/api/parse-fetch-json.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$conversation$2d$errors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-conversation-errors.ts [client] (ecmascript)");
;
;
class DatabaseConversationService {
    getBaseUrl() {
        if ("TURBOPACK compile-time truthy", 1) {
            // Client-side: use current origin
            return window.location.origin;
        } else //TURBOPACK unreachable
        ;
    }
    // Create a new conversation
    async createConversation(userId, caseId, patientName, caseTitle, opts) {
        try {
            var _opts_mode;
            const requestBody = {
                userId,
                caseId,
                mode: (_opts_mode = opts === null || opts === void 0 ? void 0 : opts.mode) !== null && _opts_mode !== void 0 ? _opts_mode : "PRACTICE"
            };
            if (patientName) {
                requestBody.patientName = patientName;
            }
            if (caseTitle) {
                requestBody.caseTitle = caseTitle;
            }
            if (opts === null || opts === void 0 ? void 0 : opts.caseSnapshot) {
                requestBody.caseSnapshot = opts.caseSnapshot;
            }
            if ((opts === null || opts === void 0 ? void 0 : opts.isGeneratedCase) !== undefined) {
                requestBody.isGeneratedCase = opts.isGeneratedCase;
            }
            if (opts === null || opts === void 0 ? void 0 : opts.caseInstanceId) {
                requestBody.caseInstanceId = opts.caseInstanceId;
            }
            const baseUrl = this.getBaseUrl();
            const response = await fetch("".concat(baseUrl, "/api/conversations"), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(requestBody)
            });
            const responseText = await response.text();
            let data = null;
            try {
                data = (responseText === null || responseText === void 0 ? void 0 : responseText.trim()) ? JSON.parse(responseText) : null;
            } catch (e) {
                if (!response.ok) {
                    throw new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$conversation$2d$errors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MedPrepConversationRequestError"](responseText || "Request failed (".concat(response.status, ")"), response.status);
                }
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$conversation$2d$errors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MedPrepConversationRequestError"]('Invalid JSON response from server', response.status);
            }
            if (!response.ok) {
                const msg = typeof (data === null || data === void 0 ? void 0 : data.message) === 'string' && data.message || typeof (data === null || data === void 0 ? void 0 : data.error) === 'string' && data.error || responseText || "Request failed (".concat(response.status, ")");
                const payload = data && typeof data === 'object' ? data : null;
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$conversation$2d$errors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MedPrepConversationRequestError"](msg, response.status, {
                    code: typeof (data === null || data === void 0 ? void 0 : data.error) === 'string' ? data.error : undefined,
                    payload
                });
            }
            if (!(responseText === null || responseText === void 0 ? void 0 : responseText.trim())) {
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$conversation$2d$errors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MedPrepConversationRequestError"]('Empty response from server', response.status);
            }
            if (!(data === null || data === void 0 ? void 0 : data.success) || !data.conversation) {
                const msg = typeof (data === null || data === void 0 ? void 0 : data.message) === 'string' && data.message || typeof (data === null || data === void 0 ? void 0 : data.error) === 'string' && data.error || 'Failed to create conversation';
                throw new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$conversation$2d$errors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MedPrepConversationRequestError"](msg, response.status, {
                    code: typeof (data === null || data === void 0 ? void 0 : data.error) === 'string' ? data.error : undefined,
                    payload: data ? {
                        ...data
                    } : null
                });
            }
            return this.convertDatabaseConversation(data.conversation);
        } catch (error) {
            if (__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$conversation$2d$errors$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["MedPrepConversationRequestError"].is(error)) {
                console.warn('[databaseConversationService.createConversation]', error.status, error.message);
                throw error;
            }
            console.error('Error creating conversation:', error);
            throw error;
        }
    }
    // Add a message to the conversation
    async addMessage(conversationId, message, userId) {
        try {
            const resolvedUserId = userId || "anonymous";
            const baseUrl = this.getBaseUrl();
            const response = await fetch("".concat(baseUrl, "/api/conversations/").concat(conversationId, "/messages?userId=").concat(encodeURIComponent(resolvedUserId)), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    role: message.role.toUpperCase(),
                    content: message.content,
                    isIntervention: message.isIntervention || false,
                    relevanceScore: message.relevanceScore
                })
            });
            const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$parse$2d$fetch$2d$json$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["parseFetchJson"])(response);
            if (!(data === null || data === void 0 ? void 0 : data.success) || !data.message) {
                throw new Error((data === null || data === void 0 ? void 0 : data.error) || "Failed to add message");
            }
            return {
                id: data.message.id,
                role: message.role,
                content: message.content,
                timestamp: data.message.createdAt,
                isIntervention: message.isIntervention,
                relevanceScore: message.relevanceScore
            };
        } catch (error) {
            console.error('Error adding message:', error);
            throw error;
        }
    }
    // Get conversation by ID
    async getConversation(conversationId, userId) {
        try {
            const resolvedUserId = userId || "anonymous";
            const baseUrl = this.getBaseUrl();
            const response = await fetch("".concat(baseUrl, "/api/conversations/").concat(conversationId, "?userId=").concat(encodeURIComponent(resolvedUserId)));
            const data = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$parse$2d$fetch$2d$json$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["parseFetchJson"])(response);
            if (!data) return null;
            if (!data.success || !data.conversation) {
                // 401/403/404: subscription, ownership, or missing session — resume without throwing (Next dev overlay surfaces thrown Errors).
                if ([
                    401,
                    403,
                    404
                ].includes(response.status)) {
                    return null;
                }
                console.warn("[databaseConversationService.getConversation] unavailable:", response.status, data.error);
                return null;
            }
            try {
                return this.convertDatabaseConversation(data.conversation);
            } catch (parseErr) {
                console.warn("[databaseConversationService.getConversation] invalid payload:", parseErr);
                return null;
            }
        } catch (error) {
            const msg = error instanceof Error ? error.message : String(error);
            const isNetwork = msg.includes("Failed to fetch") || msg.includes("NetworkError") || msg.includes("Load failed");
            if (isNetwork) {
                console.warn("[databaseConversationService.getConversation] network:", msg);
            } else {
                console.warn("[databaseConversationService.getConversation]", msg);
            }
            return null;
        }
    }
    // Complete a conversation
    async completeConversation(conversationId, userId) {
        try {
            const resolvedUserId = userId || "anonymous";
            const baseUrl = this.getBaseUrl();
            const response = await fetch("".concat(baseUrl, "/api/conversations/").concat(conversationId, "?userId=").concat(encodeURIComponent(resolvedUserId)), {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    userId: resolvedUserId,
                    status: 'COMPLETED',
                    completedAt: new Date().toISOString()
                })
            });
            const data = await response.json();
            if (!data.success) {
                throw new Error(data.error || 'Failed to complete conversation');
            }
        } catch (error) {
            console.error('Error completing conversation:', error);
            throw error;
        }
    }
    // Get all conversations for a student
    async getStudentConversations(studentId) {
        try {
            const baseUrl = this.getBaseUrl();
            const response = await fetch("".concat(baseUrl, "/api/conversations?userId=").concat(studentId));
            const data = await response.json();
            if (!data.success) {
                throw new Error(data.error || 'Failed to get student conversations');
            }
            return data.conversations.map((conv)=>this.convertDatabaseConversation(conv));
        } catch (error) {
            console.error('Error getting student conversations:', error);
            return [];
        }
    }
    // Get conversations by case
    async getConversationsByCase(caseId) {
        try {
            const baseUrl = this.getBaseUrl();
            const response = await fetch("".concat(baseUrl, "/api/conversations?caseId=").concat(caseId));
            const data = await response.json();
            if (!data.success) {
                throw new Error(data.error || 'Failed to get conversations by case');
            }
            return data.conversations.map((conv)=>this.convertDatabaseConversation(conv));
        } catch (error) {
            console.error('Error getting conversations by case:', error);
            return [];
        }
    }
    // Convert database conversation to app conversation format
    convertDatabaseConversation(dbConv) {
        const resolvedCaseId = dbConv.caseId || dbConv.caseInstanceId || '';
        const rows = Array.isArray(dbConv.messages) ? dbConv.messages : [];
        var _dbConv_status;
        return {
            id: dbConv.id,
            studentId: dbConv.userId,
            caseId: resolvedCaseId,
            messages: rows.map((msg)=>{
                var _msg_role, _msg_content, _msg_createdAt;
                return {
                    id: msg.id,
                    role: ((_msg_role = msg.role) !== null && _msg_role !== void 0 ? _msg_role : "STUDENT").toLowerCase(),
                    content: (_msg_content = msg.content) !== null && _msg_content !== void 0 ? _msg_content : "",
                    timestamp: (_msg_createdAt = msg.createdAt) !== null && _msg_createdAt !== void 0 ? _msg_createdAt : new Date().toISOString(),
                    isIntervention: msg.isIntervention,
                    relevanceScore: msg.relevanceScore
                };
            }),
            status: ((_dbConv_status = dbConv.status) !== null && _dbConv_status !== void 0 ? _dbConv_status : "ACTIVE").toLowerCase(),
            startedAt: dbConv.startedAt,
            completedAt: dbConv.completedAt,
            interventionCount: dbConv.interventionCount
        };
    }
    // Debug method to get all conversations
    async getAllConversations() {
        try {
            // This would need a separate API endpoint for admin use
            // For now, return empty array
            return [];
        } catch (error) {
            console.error('Error getting all conversations:', error);
            return [];
        }
    }
    // Debug method to clear all conversations (admin only)
    async clearAllConversations() {
        try {
            // This would need a separate API endpoint for admin use
            console.log('Clear all conversations not implemented for database service');
        } catch (error) {
            console.error('Error clearing conversations:', error);
        }
    }
}
const databaseConversationService = new DatabaseConversationService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/fyp/ai-hint-tracking-service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "aiHintTrackingService",
    ()=>aiHintTrackingService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$persistence$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-persistence-service.ts [client] (ecmascript)");
"use client";
;
;
class AIHintTrackingService {
    static getInstance() {
        if (!AIHintTrackingService.instance) {
            AIHintTrackingService.instance = new AIHintTrackingService();
        }
        return AIHintTrackingService.instance;
    }
    bindConversation(sessionKey, conversationId, userId) {
        if (!conversationId || !userId || userId === "anonymous") return;
        this.conversationIdBySessionKey.set(sessionKey, conversationId);
        this.userIdBySessionKey.set(sessionKey, userId);
        void this.persistSessionToDatabase(sessionKey);
    }
    // Start a new hint tracking session
    startSession(caseId, sessionId, opts) {
        const session = {
            caseId,
            sessionId,
            totalHintsUsed: 0,
            hintsByCategory: {},
            hintsByImportance: {
                high: 0,
                medium: 0,
                low: 0
            },
            hintTimestamps: [],
            gradePenalty: 0,
            sessionStartTime: new Date().toISOString()
        };
        this.hintUsages.set(sessionId, session);
        if ((opts === null || opts === void 0 ? void 0 : opts.conversationId) && (opts === null || opts === void 0 ? void 0 : opts.userId)) {
            this.bindConversation(sessionId, opts.conversationId, opts.userId);
        }
        return session;
    }
    // Track when a hint is used
    trackHintUsage(sessionId, category, importance) {
        const session = this.hintUsages.get(sessionId);
        if (!session) {
            console.warn("No session found for ID: ".concat(sessionId));
            return null;
        }
        // Update counters
        session.totalHintsUsed += 1;
        session.hintsByCategory[category] = (session.hintsByCategory[category] || 0) + 1;
        session.hintsByImportance[importance] += 1;
        session.hintTimestamps.push(new Date().toISOString());
        // Calculate grade penalty
        session.gradePenalty = this.calculateGradePenalty(session);
        this.hintUsages.set(sessionId, session);
        void this.persistSessionToDatabase(sessionId);
        console.log("Hint tracked: ".concat(category, " (").concat(importance, ") - Total hints: ").concat(session.totalHintsUsed));
        return session;
    }
    // End the session
    endSession(sessionId) {
        const session = this.hintUsages.get(sessionId);
        if (!session) {
            return null;
        }
        session.sessionEndTime = new Date().toISOString();
        this.hintUsages.set(sessionId, session);
        void this.persistSessionToDatabase(sessionId);
        return session;
    }
    // Get current session data
    getSession(sessionId) {
        return this.hintUsages.get(sessionId) || null;
    }
    // Calculate grade penalty based on hint usage
    calculateGradePenalty(session) {
        let penalty = 0;
        // Base penalty per hint
        const basePenaltyPerHint = 2 // 2 points per hint
        ;
        // Importance-based penalties
        const highImportancePenalty = session.hintsByImportance.high * 3 // 3 points for high importance hints
        ;
        const mediumImportancePenalty = session.hintsByImportance.medium * 2 // 2 points for medium importance hints
        ;
        const lowImportancePenalty = session.hintsByImportance.low * 1 // 1 point for low importance hints
        ;
        // Excessive usage penalty (if more than 10 hints total)
        const excessiveUsagePenalty = session.totalHintsUsed > 10 ? (session.totalHintsUsed - 10) * 2 : 0;
        // Rapid usage penalty (if multiple hints used within 2 minutes)
        const rapidUsagePenalty = this.calculateRapidUsagePenalty(session.hintTimestamps);
        penalty = highImportancePenalty + mediumImportancePenalty + lowImportancePenalty + excessiveUsagePenalty + rapidUsagePenalty;
        return Math.min(penalty, 50) // Cap penalty at 50 points
        ;
    }
    // Calculate penalty for rapid hint usage
    calculateRapidUsagePenalty(timestamps) {
        if (timestamps.length < 2) return 0;
        let rapidUsageCount = 0;
        const twoMinutes = 2 * 60 * 1000 // 2 minutes in milliseconds
        ;
        for(let i = 1; i < timestamps.length; i++){
            const prevTime = new Date(timestamps[i - 1]).getTime();
            const currentTime = new Date(timestamps[i]).getTime();
            if (currentTime - prevTime < twoMinutes) {
                rapidUsageCount++;
            }
        }
        return rapidUsageCount * 1.5 // 1.5 points per rapid usage
        ;
    }
    // Calculate final grade with hint penalties
    calculateFinalGrade(baseGrade, sessionId) {
        const session = this.getSession(sessionId);
        if (!session) {
            return {
                baseGrade,
                hintPenalty: 0,
                finalGrade: baseGrade,
                gradeLetter: this.getGradeLetter(baseGrade),
                penaltyBreakdown: {
                    totalHints: 0,
                    highImportancePenalty: 0,
                    mediumImportancePenalty: 0,
                    lowImportancePenalty: 0,
                    excessiveUsagePenalty: 0
                },
                recommendations: []
            };
        }
        const hintPenalty = session.gradePenalty;
        const finalGrade = Math.max(0, baseGrade - hintPenalty);
        const gradeLetter = this.getGradeLetter(finalGrade);
        const penaltyBreakdown = {
            totalHints: session.totalHintsUsed,
            highImportancePenalty: session.hintsByImportance.high * 3,
            mediumImportancePenalty: session.hintsByImportance.medium * 2,
            lowImportancePenalty: session.hintsByImportance.low * 1,
            excessiveUsagePenalty: session.totalHintsUsed > 10 ? (session.totalHintsUsed - 10) * 2 : 0
        };
        const recommendations = this.generateRecommendations(session);
        return {
            baseGrade,
            hintPenalty,
            finalGrade,
            gradeLetter,
            penaltyBreakdown,
            recommendations
        };
    }
    // Convert numeric grade to letter grade
    getGradeLetter(grade) {
        if (grade >= 90) return "A";
        if (grade >= 80) return "B";
        if (grade >= 70) return "C";
        if (grade >= 60) return "D";
        return "F";
    }
    // Generate recommendations based on hint usage
    generateRecommendations(session) {
        const recommendations = [];
        if (session.totalHintsUsed === 0) {
            recommendations.push("Excellent! You completed the case without using any AI hints.");
            recommendations.push("This demonstrates strong independent clinical reasoning skills.");
        } else if (session.totalHintsUsed <= 3) {
            recommendations.push("Good job! Minimal hint usage shows strong clinical reasoning.");
            recommendations.push("Consider practicing more cases to build confidence.");
        } else if (session.totalHintsUsed <= 7) {
            recommendations.push("Moderate hint usage. Focus on developing systematic questioning approaches.");
            recommendations.push("Practice with simpler cases to build foundational skills.");
        } else {
            recommendations.push("High hint usage indicates need for more clinical reasoning practice.");
            recommendations.push("Consider reviewing basic medical concepts before attempting complex cases.");
            recommendations.push("Try breaking down complex cases into smaller, manageable parts.");
        }
        if (session.hintsByImportance.high > 5) {
            recommendations.push("High usage of critical hints suggests reviewing fundamental concepts.");
        }
        if (session.hintsByImportance.medium > 8) {
            recommendations.push("Consider developing a more systematic approach to patient interviews.");
        }
        return recommendations;
    }
    async persistSessionToDatabase(sessionKey) {
        const session = this.hintUsages.get(sessionKey);
        const conversationId = this.conversationIdBySessionKey.get(sessionKey);
        const userId = this.userIdBySessionKey.get(sessionKey);
        if (!session || !conversationId || !userId) return;
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$persistence$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["upsertHintSession"])(conversationId, userId, {
                sessionKey,
                caseId: session.caseId,
                totalHintsUsed: session.totalHintsUsed,
                highImportanceHints: session.hintsByImportance.high,
                mediumImportanceHints: session.hintsByImportance.medium,
                lowImportanceHints: session.hintsByImportance.low,
                gradePenalty: session.gradePenalty,
                hintTimestamps: session.hintTimestamps,
                hintsByCategory: session.hintsByCategory
            });
        } catch (error) {
            console.warn("[hints] database persist failed", error);
        }
    }
    // Get all sessions for analytics
    getAllSessions() {
        return Array.from(this.hintUsages.values());
    }
    // Clear all data (for testing or reset)
    clearAllData() {
        this.hintUsages.clear();
        this.conversationIdBySessionKey.clear();
        this.userIdBySessionKey.clear();
    }
    constructor(){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "hintUsages", new Map());
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "conversationIdBySessionKey", new Map());
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "userIdBySessionKey", new Map());
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(AIHintTrackingService, "instance", void 0);
const aiHintTrackingService = AIHintTrackingService.getInstance();
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/fyp/llm-gemini.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BEST_GEMINI_MODEL",
    ()=>BEST_GEMINI_MODEL,
    "GEMINI_TURN_MODEL",
    ()=>GEMINI_TURN_MODEL,
    "getGemini",
    ()=>getGemini,
    "hasGeminiApiKey",
    ()=>hasGeminiApiKey,
    "isGeminiPermissionOrAuthError",
    ()=>isGeminiPermissionOrAuthError,
    "runGemini",
    ()=>runGemini,
    "runGeminiWithImage",
    ()=>runGeminiWithImage,
    "runNewGemini",
    ()=>runNewGemini,
    "runNewGeminiStreaming",
    ()=>runNewGeminiStreaming
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/frontent-next/node_modules/next/dist/build/polyfills/process.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@google/generative-ai/dist/index.mjs [client] (ecmascript)");
var _process_env_MEDPREP_GEMINI_TURN_MODEL, _process_env_GEMINI_TURN_MODEL;
;
const BEST_GEMINI_MODEL = "gemini-2.5-flash";
const GEMINI_TURN_MODEL = ((_process_env_MEDPREP_GEMINI_TURN_MODEL = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].env.MEDPREP_GEMINI_TURN_MODEL) === null || _process_env_MEDPREP_GEMINI_TURN_MODEL === void 0 ? void 0 : _process_env_MEDPREP_GEMINI_TURN_MODEL.trim()) || ((_process_env_GEMINI_TURN_MODEL = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].env.GEMINI_TURN_MODEL) === null || _process_env_GEMINI_TURN_MODEL === void 0 ? void 0 : _process_env_GEMINI_TURN_MODEL.trim()) || "gemini-2.5-flash-lite";
function normalizeApiKey(raw) {
    if (!raw) return undefined;
    const trimmed = raw.trim();
    if (!trimmed) return undefined;
    return trimmed.replace(/^["']+|["']+$/g, "");
}
function resolveGeminiApiKey() {
    return normalizeApiKey(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].env.GOOGLE_API_KEY || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].env.GEMINI_API_KEY || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_GOOGLE_API_KEY || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_GEMINI_API_KEY);
}
function hasGeminiApiKey() {
    return Boolean(resolveGeminiApiKey());
}
function getGemini() {
    const apiKey = resolveGeminiApiKey();
    if (!apiKey) {
        throw new Error("Gemini API key is missing. Set GOOGLE_API_KEY or GEMINI_API_KEY (server-side preferred).");
    }
    const vendor = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["GoogleGenerativeAI"](apiKey);
    const models = [
        "gemini-2.5-flash",
        "gemini-2.5-flash-lite",
        "gemini-2.0-flash",
        "gemini-2.0-flash-lite",
        "gemini-1.5-pro",
        "gemini-1.5-flash"
    ];
    return {
        vendor,
        models
    };
}
async function runGemini(genAI, modelNo, instructions, prompt) {
    const modelName = genAI.models[modelNo];
    if (!modelName) {
        throw new Error("Invalid Gemini model index: ".concat(modelNo));
    }
    return runNewGemini(modelName, instructions, prompt, false, 0, true);
}
function isGeminiRetryableError(err) {
    var _this;
    const msg = err instanceof Error ? err.message : String(err);
    const status = (_this = err) === null || _this === void 0 ? void 0 : _this.status;
    if (status === 403 || status === 404 || status === 429 || status === 500 || status === 502 || status === 503 || status === 504) {
        return true;
    }
    return /403|404|forbidden|not found|permission|503|429|500|502|504|unavailable|high demand|overloaded|resource exhausted|rate limit/i.test(msg);
}
function sleep(ms) {
    return new Promise((resolve)=>setTimeout(resolve, ms));
}
function geminiModelFallbackChain(primary) {
    const chain = [
        primary,
        GEMINI_TURN_MODEL,
        "gemini-2.5-flash-lite",
        "gemini-2.0-flash",
        "gemini-2.0-flash-lite",
        "gemini-1.5-flash",
        "gemini-1.5-flash-8b"
    ];
    return chain.filter((m, i)=>chain.indexOf(m) === i);
}
function isGeminiPermissionOrAuthError(err) {
    var _this;
    const msg = err instanceof Error ? err.message : String(err);
    const status = (_this = err) === null || _this === void 0 ? void 0 : _this.status;
    return status === 403 || status === 401 || /403|401|forbidden|permission|api key|invalid.*key|API_KEY_INVALID/i.test(msg);
}
async function runNewGeminiOnce(modelName, instructions, prompt, thinkingMode, thinkingBudget, isFromChatbot, temperature, maxOutputTokens) {
    const apiKey = resolveGeminiApiKey();
    if (!apiKey) {
        throw new Error("Gemini API key is missing. Set GOOGLE_API_KEY or GEMINI_API_KEY (server-side preferred).");
    }
    const genAI = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["GoogleGenerativeAI"](apiKey);
    const generationConfig = {};
    if (typeof temperature === "number" && !Number.isNaN(temperature)) {
        generationConfig.temperature = temperature;
    }
    if (!thinkingMode) {
        generationConfig.topP = 0.9;
        generationConfig.topK = 40;
        generationConfig.thinkingConfig = {
            thinkingBudget
        };
        generationConfig.responseMimeType = isFromChatbot ? "text/plain" : "application/json";
        if (typeof maxOutputTokens === "number" && maxOutputTokens > 0) {
            generationConfig.maxOutputTokens = maxOutputTokens;
        }
    }
    const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig
    });
    const chat = model.startChat({
        history: [
            {
                role: "user",
                parts: [
                    {
                        text: instructions
                    }
                ]
            },
            {
                role: "model",
                parts: [
                    {
                        text: "Understood. Awaiting your input."
                    }
                ]
            }
        ]
    });
    const result = await chat.sendMessage(prompt);
    const text = result.response.text();
    if (!text) {
        throw new Error("Gemini returned an empty response.");
    }
    return text;
}
async function runNewGemini(modelName, instructions, prompt) {
    let thinkingMode = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : true, thinkingBudget = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : 0, isFromChatbot = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : false, temperature = arguments.length > 6 ? arguments[6] : void 0, maxOutputTokens = arguments.length > 7 ? arguments[7] : void 0;
    const models = geminiModelFallbackChain(modelName);
    let lastError;
    for (const model of models){
        for(let attempt = 0; attempt < 2; attempt++){
            try {
                return await runNewGeminiOnce(model, instructions, prompt, thinkingMode, thinkingBudget, isFromChatbot, temperature, maxOutputTokens);
            } catch (err) {
                lastError = err;
                if (!isGeminiRetryableError(err)) throw err;
                await sleep(350 * (attempt + 1));
            }
        }
    }
    throw lastError instanceof Error ? lastError : new Error("Gemini request failed after retries");
}
async function* runNewGeminiStreaming(modelName, instructions, prompt) {
    let thinkingMode = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : true, thinkingBudget = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : 0, isFromChatbot = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : false, temperature = arguments.length > 6 ? arguments[6] : void 0;
    const apiKey = resolveGeminiApiKey();
    if (!apiKey) {
        throw new Error("Gemini API key is missing. Set GOOGLE_API_KEY or GEMINI_API_KEY (server-side preferred).");
    }
    const genAI = new __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$google$2f$generative$2d$ai$2f$dist$2f$index$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["GoogleGenerativeAI"](apiKey);
    const generationConfig = {};
    if (typeof temperature === "number" && !Number.isNaN(temperature)) {
        generationConfig.temperature = temperature;
    }
    if (!thinkingMode) {
        generationConfig.topP = 0.9;
        generationConfig.topK = 40;
        generationConfig.thinkingConfig = {
            thinkingBudget
        };
        generationConfig.responseMimeType = isFromChatbot ? "text/plain" : "application/json";
    }
    const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig
    });
    const chat = model.startChat({
        history: [
            {
                role: "user",
                parts: [
                    {
                        text: instructions
                    }
                ]
            },
            {
                role: "model",
                parts: [
                    {
                        text: "Understood. Awaiting your input."
                    }
                ]
            }
        ]
    });
    const result = await chat.sendMessageStream(prompt);
    for await (const chunk of result.stream){
        const text = chunk.text();
        if (text) {
            yield text;
        }
    }
}
async function runGeminiWithImage(genAI, modelNo, base64Image, mimeType, prompt, instructions) {
    const modelName = genAI.models[modelNo];
    if (!modelName) {
        throw new Error("Invalid Gemini model index: ".concat(modelNo));
    }
    const model = genAI.vendor.getGenerativeModel({
        model: modelName
    });
    const imagePart = {
        inlineData: {
            data: base64Image,
            mimeType
        }
    };
    const parts = [
        {
            text: prompt
        },
        imagePart
    ];
    if (instructions) {
        const chat = model.startChat({
            history: [
                {
                    role: "user",
                    parts: [
                        {
                            text: instructions
                        }
                    ]
                },
                {
                    role: "model",
                    parts: [
                        {
                            text: "Understood. I can analyze images and text."
                        }
                    ]
                }
            ]
        });
        const result = await chat.sendMessage(parts);
        return result.response.text();
    }
    const result = await model.generateContent(parts);
    return result.response.text();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/format-clinical-text.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Append to dialogue LLM system prompts so UI renders cleanly. */ __turbopack_context__.s([
    "CLINICAL_PLAIN_TEXT_RULES",
    ()=>CLINICAL_PLAIN_TEXT_RULES,
    "formatClinicalText",
    ()=>formatClinicalText
]);
const CLINICAL_PLAIN_TEXT_RULES = '\nOUTPUT FORMAT (dialogue only):\n- Plain spoken text only — no HTML, no markdown, no JSON, no code fences.\n- Do not wrap the entire reply in quotation marks.\n- Use straight apostrophes; avoid HTML entities (&quot;, &amp;, etc.).\n- No role prefixes like "Patient:" or "Doctor:" in the reply body.';
function formatClinicalText(raw) {
    if (raw == null) return "";
    let text = String(raw).trim();
    if (!text) return "";
    // Strip wrapping quotes from patient lines like `"Oh, doctor..."`
    if (text.startsWith('"') && text.endsWith('"') || text.startsWith("'") && text.endsWith("'") || text.startsWith("“") && text.endsWith("”")) {
        text = text.slice(1, -1).trim();
    }
    text = text.replace(/^```(?:json|markdown)?\s*/i, "").replace(/\s*```$/i, "").replace(/\\n/g, "\n").replace(/\\t/g, " ").replace(/\\"/g, '"').replace(/\\'/g, "'").replace(/\u201c|\u201d/g, '"').replace(/\u2018|\u2019/g, "'").replace(/\u00a0/g, " ").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\u0000/g, "");
    return text.trim();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/fyp/learning-service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "learningService",
    ()=>learningService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/frontent-next/node_modules/next/dist/build/polyfills/process.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$persistence$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/medprep-persistence-service.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$llm$2d$gemini$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/fyp/llm-gemini.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/format-clinical-text.ts [client] (ecmascript)");
;
;
;
;
async function generateText(param) {
    let { model, system, prompt, jsonMode = false, maxOutputTokens } = param;
    const modelName = model && model.trim() || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$llm$2d$gemini$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["GEMINI_TURN_MODEL"];
    const text = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$llm$2d$gemini$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["runNewGemini"])(modelName, system || "", prompt, false, 0, !jsonMode, undefined, maxOutputTokens);
    return {
        text
    };
}
const LEARN_PREFIX = "learn_";
function isLikelyCuid(id) {
    return /^c[a-z0-9]{20,32}$/i.test(id);
}
/** Collapse adjacent duplicate message rows issued by concurrent client saves against the old API (same role/content/timestamp). */ function collapseLegacyDuplicateAdjacentMessages(messages) {
    if (!Array.isArray(messages) || messages.length === 0) return messages;
    const out = [
        messages[0]
    ];
    for(let i = 1; i < messages.length; i++){
        const cur = messages[i];
        const prev = out[out.length - 1];
        var _prev_role, _cur_role;
        const sameRole = String((_prev_role = prev === null || prev === void 0 ? void 0 : prev.role) !== null && _prev_role !== void 0 ? _prev_role : "") === String((_cur_role = cur === null || cur === void 0 ? void 0 : cur.role) !== null && _cur_role !== void 0 ? _cur_role : "");
        var _prev_content, _cur_content;
        const sameContent = String((_prev_content = prev === null || prev === void 0 ? void 0 : prev.content) !== null && _prev_content !== void 0 ? _prev_content : "") === String((_cur_content = cur === null || cur === void 0 ? void 0 : cur.content) !== null && _cur_content !== void 0 ? _cur_content : "");
        const t1 = new Date(prev === null || prev === void 0 ? void 0 : prev.createdAt).getTime();
        const t2 = new Date(cur === null || cur === void 0 ? void 0 : cur.createdAt).getTime();
        const sameInstant = Number.isFinite(t1) && Number.isFinite(t2) && t1 === t2;
        if (sameRole && sameContent && sameInstant) continue;
        out.push(cur);
    }
    return out;
}
class LearningService {
    /** Returns undefined for anonymous / missing — DB sync is skipped in that case. */ normalizeStudentId(userId) {
        const u = typeof userId === "string" ? userId.trim() : "";
        if (!u || u === "anonymous") return undefined;
        return u;
    }
    checkAPIKey() {
        const apiKey = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].env.GOOGLE_API_KEY || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].env.GEMINI_API_KEY || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_GOOGLE_API_KEY || __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_GEMINI_API_KEY;
        if (!apiKey) {
            throw new Error("Gemini API key is missing (GOOGLE_API_KEY or GEMINI_API_KEY).");
        }
    }
    async testAPIConnection() {
        try {
            this.checkAPIKey();
            const { text } = await generateText({
                model: __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$llm$2d$gemini$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["BEST_GEMINI_MODEL"],
                prompt: "Say 'API connection successful'",
                maxOutputTokens: 64
            });
            console.log("API Test Response:", text);
            return text.includes("successful");
        } catch (error) {
            console.error("API Test Failed:", error);
            return false;
        }
    }
    async generateDoctorQuestion(context, conversationHistory) {
        this.checkAPIKey();
        const { symptoms, patientProfile } = context;
        const conversationContext = conversationHistory.map((msg)=>"".concat(msg.role, ": ").concat(msg.content)).join("\n");
        try {
            const { text } = await generateText({
                maxOutputTokens: 512,
                system: "You are an experienced doctor conducting a patient interview for educational purposes. You do NOT know the patient's diagnosis - you must investigate and deduce it through questioning.\n\nPatient Profile:\n- Name: ".concat(patientProfile.name, "\n- Age: ").concat(patientProfile.age, "\n- Gender: ").concat(patientProfile.gender, "\n- Occupation: ").concat(patientProfile.occupation, "\n- Known symptoms: ").concat(symptoms.join(", "), "\n\nIMPORTANT: You are investigating an unknown condition. Ask questions that help narrow down differential diagnoses and gather diagnostic information. Do not assume you know the diagnosis.\n\nYour task is to ask the next logical question to gather information for diagnosis. After each question, provide an educational explanation for students about why you asked that specific question.\nKeep the dialogue fast and focused:\n- Ask exactly one concise question.\n- Keep the question to one sentence (about 8-18 words).\n- No preamble, no multi-question bundles, no long paragraphs.\n\nFormat your response as:\nQUESTION: [Your question to the patient]\nEXPLANATION: [1 short sentence explaining why this question matters]\n\nPrevious conversation:\n").concat(conversationContext, "\n").concat(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["CLINICAL_PLAIN_TEXT_RULES"]),
                prompt: "Based on the conversation so far, what is the next most important question to ask this patient to help narrow down the differential diagnosis? Include your educational explanation."
            });
            const lines = text.split("\n");
            const questionLine = lines.find((line)=>line.startsWith("QUESTION:"));
            const explanationLine = lines.find((line)=>line.startsWith("EXPLANATION:"));
            const question = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatClinicalText"])((questionLine === null || questionLine === void 0 ? void 0 : questionLine.replace("QUESTION:", "").trim()) || text.split("EXPLANATION:")[0].trim());
            const explanation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatClinicalText"])((explanationLine === null || explanationLine === void 0 ? void 0 : explanationLine.replace("EXPLANATION:", "").trim()) || "This question helps gather key diagnostic information efficiently.");
            return {
                question,
                explanation
            };
        } catch (error) {
            console.error("Error generating doctor question:", error);
            return {
                question: "Can you tell me more about when your symptoms started?",
                explanation: "Understanding the timeline of symptoms is crucial for differential diagnosis."
            };
        }
    }
    /** Closing statement when the case has gathered enough information (not a new question). */ async generateDoctorConclusion(context, conversationHistory, instruction) {
        this.checkAPIKey();
        const { symptoms, patientProfile } = context;
        const conversationContext = conversationHistory.map((msg)=>"".concat(msg.role, ": ").concat(msg.content)).join("\n");
        const defaultInstruction = "You have gathered enough information. Deliver a brief, empathetic closing statement (2–3 sentences). Thank the patient, acknowledge what was discussed, and state that you will now formulate your assessment. Do NOT ask any new questions.";
        try {
            const { text } = await generateText({
                maxOutputTokens: 512,
                system: "You are an experienced physician ending a simulated patient interview for medical education.\n\nPatient: ".concat(patientProfile.name, ", ").concat(patientProfile.age, "y, ").concat(patientProfile.gender, "\nSymptoms on file: ").concat(symptoms.join(", "), "\n\nTranscript:\n").concat(conversationContext || "(empty)", "\n\nOutput ONLY the doctor's closing statement to the patient. No QUESTION:/EXPLANATION: labels. No interview questions.\n").concat(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["CLINICAL_PLAIN_TEXT_RULES"]),
                prompt: (instruction === null || instruction === void 0 ? void 0 : instruction.trim()) || defaultInstruction
            });
            const statement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatClinicalText"])(text.replace(/^QUESTION:\s*/i, "").replace(/^EXPLANATION:.*$/gim, "").trim());
            return {
                question: statement || "Thank you for sharing all of this with me. I have enough information to formulate my assessment now.",
                explanation: ""
            };
        } catch (error) {
            console.error("Error generating doctor conclusion:", error);
            return {
                question: "Thank you for providing this information. I have sufficient clinical data to conclude our consultation and formulate my assessment.",
                explanation: ""
            };
        }
    }
    async generatePatientResponse(doctorQuestion, context) {
        this.checkAPIKey();
        const { disease, symptoms, patientProfile } = context;
        try {
            const { text } = await generateText({
                maxOutputTokens: 384,
                system: "You are a patient with ".concat(disease, ". You are the TRUTH SOURCE - you know your exact condition and all associated symptoms, history, and lab results.\n\nYour profile:\n- Name: ").concat(patientProfile.name, "\n- Age: ").concat(patientProfile.age, "\n- Gender: ").concat(patientProfile.gender, "\n- Occupation: ").concat(patientProfile.occupation, "\n- Current symptoms: ").concat(symptoms.join(", "), "\n\nIMPORTANT PATIENT AGENT RULES:\n1. You have FULL KNOWLEDGE of your disease: ").concat(disease, '\n2. You know ALL your symptoms, medical history, and lab results\n3. Answer CONSISTENTLY with your condition - never contradict yourself\n4. If asked directly "what do you have?" → reply naturally (e.g., "I don\'t know, doctor, that\'s why I\'m here")\n5. Provide information that a patient with ').concat(disease, " would realistically know\n6. Keep responses concise and conversational\n7. Share relevant medical history when asked\n8. If asked about something unrelated to your condition, gently redirect to your symptoms\n9. NEVER reveal the exact diagnosis name unless specifically asked in a way a patient would know it\n10. Answer in 1-2 short sentences, usually under 35 words total\n11. Respond directly to the latest question first, then add one key detail\n12. Do not output role labels, bullets, or long paragraphs\n\nRespond to the doctor's questions naturally and realistically.\n").concat(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["CLINICAL_PLAIN_TEXT_RULES"]),
                prompt: 'The doctor asks: "'.concat(doctorQuestion, '"\n\nRespond as the patient with ').concat(disease, ". Keep it short, clear, and natural.")
            });
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatClinicalText"])(text);
        } catch (error) {
            console.error("Error generating patient response:", error);
            return "I'm not feeling well, doctor. Could you please be more specific about what you'd like to know?";
        }
    }
    async shouldEndConversation(conversationHistory, disease) {
        this.checkAPIKey();
        const conversationContext = conversationHistory.map((msg)=>"".concat(msg.role, ": ").concat(msg.content)).join("\n");
        try {
            const { text } = await generateText({
                maxOutputTokens: 256,
                system: "You are an experienced doctor evaluating whether you have gathered enough information to diagnose ".concat(disease, '.\n\nReview the conversation and determine if you have sufficient information for:\n1. Patient\'s chief complaint and history of present illness\n2. Relevant past medical history\n3. Key symptoms and their characteristics\n4. Any necessary review of systems\n\nRespond with either:\n- "CONTINUE: [reason to continue]" if more information is needed\n- "END: [reason to end]" if sufficient information has been gathered'),
                prompt: "Review this conversation about a patient with ".concat(disease, ":\n\n").concat(conversationContext, "\n\nDo you have enough information to proceed with diagnosis and treatment planning?")
            });
            const shouldEnd = text.startsWith("END:");
            const reason = text.replace(/^(CONTINUE:|END:)\s*/, "");
            return {
                shouldEnd,
                reason
            };
        } catch (error) {
            console.error("Error evaluating conversation completion:", error);
            // Default to continuing if there are fewer than 6 exchanges
            const doctorQuestions = conversationHistory.filter((msg)=>msg.role === "doctor").length;
            return {
                shouldEnd: doctorQuestions >= 6,
                reason: doctorQuestions >= 6 ? "Sufficient information gathered" : "Continue gathering information"
            };
        }
    }
    async generatePatientInformation(disease, specialty, patientProfile, symptoms) {
        this.checkAPIKey();
        console.log("Generating patient info with params:", {
            disease,
            specialty,
            patientProfile,
            symptoms
        });
        const { text } = await generateText({
            maxOutputTokens: 2048,
            system: "You are a medical AI assistant generating realistic patient information for a medical education case. Create authentic, medically accurate patient data based on the case details. Always respond in the exact format requested.",
            prompt: "Generate realistic patient information for this medical case:\n\nPatient: ".concat(patientProfile.name, ", ").concat(patientProfile.age, "-year-old ").concat(patientProfile.gender, ", ").concat(patientProfile.occupation, "\nDisease: ").concat(disease, "\nSpecialty: ").concat(specialty, "\nSymptoms: ").concat(symptoms.join(", "), "\n\nIMPORTANT: Respond in this EXACT format (no extra text, no explanations):\n\nDEMOGRAPHICS:\nMarital Status: [realistic status]\nInsurance: [realistic insurance]\n\nMEDICAL_HISTORY:\n[item 1]\n[item 2]\n[item 3]\n\nSOCIAL_HISTORY:\nSmoking: [realistic smoking history]\nAlcohol: [realistic alcohol use]\nExercise: [realistic exercise habits]\n\nFAMILY_HISTORY:\nMother: [realistic family history]\nFather: [realistic family history]")
        });
        console.log("LLM Response:", text);
        // Parse the response with improved error handling
        const parseSection = (label)=>{
            const regex = new RegExp("".concat(label, "[\\s\\*]*:?\\s*([\\s\\S]*?)(?=\\n[A-Z_]+:|$)"), "i");
            const match = text.match(regex);
            const result = match ? match[1].trim() : "";
            console.log("Parsed ".concat(label, ":"), result);
            return result;
        };
        const parseListSection = (label)=>{
            const content = parseSection(label);
            const items = content.split('\n').filter((line)=>line.trim()).map((line)=>line.replace(/^[-•*]\s*/, '').trim()).filter((item)=>item.length > 0);
            console.log("Parsed ".concat(label, " list:"), items);
            return items;
        };
        const parseKeyValue = (label, key)=>{
            const content = parseSection(label);
            const regex = new RegExp("".concat(key, "[\\s\\*]*:?\\s*([^\\n]+)"), "i");
            const match = content.match(regex);
            const result = match ? match[1].trim() : "";
            console.log("Parsed ".concat(label, " ").concat(key, ":"), result);
            return result;
        };
        const result = {
            demographics: {
                maritalStatus: parseKeyValue("DEMOGRAPHICS", "Marital Status") || "Single",
                insurance: parseKeyValue("DEMOGRAPHICS", "Insurance") || "Private Insurance"
            },
            medicalHistory: parseListSection("MEDICAL_HISTORY").length > 0 ? parseListSection("MEDICAL_HISTORY") : [
                "No significant medical history"
            ],
            socialHistory: {
                smoking: parseKeyValue("SOCIAL_HISTORY", "Smoking") || "Never smoked",
                alcohol: parseKeyValue("SOCIAL_HISTORY", "Alcohol") || "Social drinking",
                exercise: parseKeyValue("SOCIAL_HISTORY", "Exercise") || "Regular exercise"
            },
            familyHistory: {
                mother: parseKeyValue("FAMILY_HISTORY", "Mother") || "No significant family history",
                father: parseKeyValue("FAMILY_HISTORY", "Father") || "No significant family history"
            }
        };
        console.log("Final parsed result:", result);
        return result;
    }
    async generateEducationalSOAPNote(conversationHistory, context) {
        this.checkAPIKey();
        const { disease, patientProfile, symptoms } = context;
        const conversationContext = conversationHistory.map((msg)=>"".concat(msg.role, ": ").concat(msg.content)).join("\n");
        // If no conversation, generate SOAP note based on case data only
        const isCaseOnly = conversationHistory.length === 0;
        try {
            const { text } = await generateText({
                maxOutputTokens: 8192,
                system: isCaseOnly ? 'You are an experienced doctor writing an educational SOAP note for a medical student based only on the following case information (no conversation yet).\n\nOUTPUT RULES — PLAIN TEXT ONLY:\n- Write normal prose only. Do not use Markdown or any Markdown-like formatting.\n- Do not use # headings, **bold**, *italic*, bullet lines starting with "-", "*" or "•", numbered lists like "1.", code fences (```), tables, or blockquotes.\n- The ONLY structure allowed is the labeled lines below (SUBJECTIVE:, etc.), each followed by plain sentences.' : "You are an experienced doctor writing an educational SOAP note for ".concat(disease, '. Based on the patient conversation, create a comprehensive SOAP note with detailed explanations for each section to help medical students learn.\n\nOUTPUT RULES — PLAIN TEXT ONLY:\n- Write normal prose only. Do not use Markdown or any Markdown-like formatting.\n- Do not use # headings, **bold**, *italic*, bullet lines starting with "-", "*" or "•", numbered lists like "1.", code fences (```), tables, or blockquotes.\n- The ONLY structure allowed is the labeled lines below (SUBJECTIVE:, etc.), each followed by plain sentences.'),
                prompt: isCaseOnly ? "Patient: ".concat(patientProfile.name, ", ").concat(patientProfile.age, "-year-old ").concat(patientProfile.gender, "\nDisease: ").concat(disease, "\nSymptoms: ").concat(symptoms.join(", "), "\nWrite an educational SOAP note for this case, including explanations for each section. \nIMPORTANT: Do NOT leave any section blank. Each section must have a detailed, relevant answer. \n\nUse EXACTLY this plain-text template (no Markdown anywhere — only plain sentences after each label line):\n\nSUBJECTIVE: [detailed subjective findings]\nSUBJECTIVE_EXPLANATION: [explanation for subjective]\nOBJECTIVE: [detailed objective findings]\nOBJECTIVE_EXPLANATION: [explanation for objective]\nASSESSMENT: [detailed assessment]\nASSESSMENT_EXPLANATION: [explanation for assessment]\nPLAN: [detailed plan]\nPLAN_EXPLANATION: [explanation for plan]") : "Patient: ".concat(patientProfile.name, ", ").concat(patientProfile.age, "-year-old ").concat(patientProfile.gender, "\nConversation:\n").concat(conversationContext, "\nCreate an educational SOAP note with explanations for this ").concat(disease, " case.\nIMPORTANT: Do NOT leave any section blank. Each section must have a detailed, relevant answer.\n\nUse EXACTLY this plain-text template (no Markdown anywhere — only plain sentences after each label line):\n\nSUBJECTIVE: [detailed subjective findings]\nSUBJECTIVE_EXPLANATION: [explanation for subjective]\nOBJECTIVE: [detailed objective findings]\nOBJECTIVE_EXPLANATION: [explanation for objective]\nASSESSMENT: [detailed assessment]\nASSESSMENT_EXPLANATION: [explanation for assessment]\nPLAN: [detailed plan]\nPLAN_EXPLANATION: [explanation for plan]")
            });
            // Robust section parsing (case-insensitive, allow headings, allow Markdown)
            const parseSection = (label)=>{
                const regex = new RegExp("(?:^|\\n)(?:\\*\\*|##)?\\s*".concat(label.replace("_", "[ _]"), "[\\s\\*]*:?\\s*([\\s\\S]*?)(?=\\n(?:\\*\\*|##)?\\s*[A-Z][A-Z _]+[\\s\\*]*:?|$)"), "i");
                const match = text.match(regex);
                return match ? match[1].trim().replace(/^\*\*|\*\*$/g, "") : "";
            };
            return {
                subjective: parseSection("SUBJECTIVE"),
                subjectiveExplanation: parseSection("SUBJECTIVE_EXPLANATION"),
                objective: parseSection("OBJECTIVE"),
                objectiveExplanation: parseSection("OBJECTIVE_EXPLANATION"),
                assessment: parseSection("ASSESSMENT"),
                assessmentExplanation: parseSection("ASSESSMENT_EXPLANATION"),
                plan: parseSection("PLAN"),
                planExplanation: parseSection("PLAN_EXPLANATION")
            };
        } catch (error) {
            console.error("Error generating educational SOAP note:", error);
            throw error instanceof Error ? error : new Error("Failed to generate educational SOAP note");
        }
    }
    async generateVitalSigns(disease, specialty, patientProfile, symptoms) {
        this.checkAPIKey();
        try {
            const { text } = await generateText({
                jsonMode: true,
                maxOutputTokens: 512,
                system: "You are an experienced physician generating realistic vital signs for a patient with ".concat(disease, ". \n\nPatient Profile:\n- Age: ").concat(patientProfile.age, "\n- Gender: ").concat(patientProfile.gender, "\n- Occupation: ").concat(patientProfile.occupation, "\n- Disease: ").concat(disease, "\n- Specialty: ").concat(specialty, "\n- Symptoms: ").concat(symptoms.join(", "), '\n\nGenerate realistic vital signs that would be appropriate for this patient\'s condition. Consider:\n1. Age-appropriate normal ranges (elderly patients typically have higher BP, younger patients lower)\n2. Disease-specific abnormalities (infections cause fever, cardiac conditions affect BP/HR, etc.)\n3. Severity of the condition (acute vs chronic presentations)\n4. Clinical realism and medical accuracy\n\nIMPORTANT: Generate medically appropriate vital signs that reflect the patient\'s condition. Do NOT use generic normal values.\n\nRespond with ONLY a JSON object in this exact format:\n{\n  "bloodPressure": "systolic/diastolic",\n  "heartRate": number,\n  "temperature": "temp°F",\n  "respiratoryRate": number\n}'),
                prompt: "Generate realistic vital signs for a ".concat(patientProfile.age, "-year-old ").concat(patientProfile.gender, " with ").concat(disease, ". The patient presents with symptoms: ").concat(symptoms.join(", "), ".")
            });
            // Parse the JSON response with better error handling
            let cleanedText = text.trim();
            // Remove markdown code blocks if present
            cleanedText = cleanedText.replace(/```json|```/g, '').trim();
            // Extract JSON from the response if it's embedded in other text
            const jsonMatch = cleanedText.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                cleanedText = jsonMatch[0];
            }
            const vitalSigns = JSON.parse(cleanedText);
            // Validate the response
            if (!vitalSigns.bloodPressure || !vitalSigns.heartRate || !vitalSigns.temperature || !vitalSigns.respiratoryRate) {
                throw new Error("Incomplete vital signs data received from LLM");
            }
            return {
                bloodPressure: vitalSigns.bloodPressure,
                heartRate: vitalSigns.heartRate,
                temperature: vitalSigns.temperature,
                respiratoryRate: vitalSigns.respiratoryRate
            };
        } catch (error) {
            console.error("Error generating vital signs with LLM:", error);
            // Retry once with a different approach
            try {
                console.log("Retrying vital signs generation...");
                const { text: retryText } = await generateText({
                    jsonMode: true,
                    maxOutputTokens: 512,
                    system: "Generate vital signs for a patient with ".concat(disease, ". Age: ").concat(patientProfile.age, ", Gender: ").concat(patientProfile.gender, ". Return only JSON."),
                    prompt: "Patient has ".concat(disease, '. Generate realistic vital signs as JSON: {"bloodPressure": "systolic/diastolic", "heartRate": number, "temperature": "temp°F", "respiratoryRate": number}')
                });
                const retryCleanedText = retryText.trim().replace(/```json|```/g, '').trim();
                const jsonMatch = retryCleanedText.match(/\{[\s\S]*\}/);
                const finalText = jsonMatch ? jsonMatch[0] : retryCleanedText;
                const retryVitalSigns = JSON.parse(finalText);
                return {
                    bloodPressure: retryVitalSigns.bloodPressure || "120/80",
                    heartRate: retryVitalSigns.heartRate || 72,
                    temperature: retryVitalSigns.temperature || "98.6°F",
                    respiratoryRate: retryVitalSigns.respiratoryRate || 16
                };
            } catch (retryError) {
                console.error("LLM vital signs generation failed on retry:", retryError);
                throw new Error("Failed to generate vital signs with LLM after retry");
            }
        }
    }
    async answerStudentQuestion(studentQuestion, context, conversationHistory) {
        this.checkAPIKey();
        const { disease } = context;
        const conversationContext = conversationHistory.map((msg)=>"".concat(msg.role, ": ").concat(msg.content)).join("\n");
        try {
            const { text } = await generateText({
                maxOutputTokens: 1536,
                system: "You are an experienced medical educator and doctor. A medical student is observing a patient consultation for ".concat(disease, " and has asked you a question.\n\nProvide a clear, educational response that helps the student understand:\n1. The medical concepts involved\n2. The clinical reasoning\n3. How this relates to the diagnosis and treatment of ").concat(disease, "\n\nBe encouraging and educational in your response.\n\nCurrent conversation context:\n").concat(conversationContext),
                prompt: 'The student asks: "'.concat(studentQuestion, '"\n\nProvide an educational response about this ').concat(disease, " case.")
            });
            return text;
        } catch (error) {
            console.error("Error answering student question:", error);
            return "That's a great question! In clinical practice, we always consider multiple factors when making diagnostic and treatment decisions. Keep observing and asking questions - that's how you learn!";
        }
    }
    normalizeLocalKey(session) {
        const localKey = "".concat(LEARN_PREFIX).concat(session.caseId);
        if (session.id === localKey) return session;
        if (isLikelyCuid(session.id) && !session.conversationId) {
            session.conversationId = session.id;
        }
        session.id = localKey;
        return session;
    }
    /** @deprecated Learning sessions persist to MedPrep DB only — no browser storage. */ persistLocal(_session) {
    // Intentionally empty: all learning state is stored in medprep_conversations (+ soap_notes).
    }
    /**
   * Mark an active backend session abandoned so "Start fresh" can open a new ACTIVE session for the same case.
   */ async abandonBackendSession(userId, conversationId) {
        if (!userId || userId === "anonymous" || !conversationId) return;
        try {
            const res = await fetch("/api/conversations/".concat(encodeURIComponent(conversationId), "?userId=").concat(encodeURIComponent(userId)), {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    status: "ABANDONED"
                })
            });
            if (!res.ok) {
                const t = await res.text().catch(()=>"");
                console.warn("[learning] abandon session failed", res.status, t.slice(0, 200));
            }
        } catch (e) {
            console.warn("[learning] abandon session error", e);
        }
    }
    /**
   * Maps a Medprep session payload (from GET /medprep-ai/sessions/:id) into a LearningSession.
   */ hydrateLearningSessionFromBackend(conv, opts) {
        var _opts_medicalCase, _opts_medicalCase1, _opts_medicalCase2;
        const caseId = conv.caseId || ((_opts_medicalCase = opts.medicalCase) === null || _opts_medicalCase === void 0 ? void 0 : _opts_medicalCase.id) || "";
        const localKey = "".concat(LEARN_PREFIX).concat(caseId);
        const meta = conv.metadata || {};
        const learningState = meta.learningState || {};
        const snap = meta.caseSnapshot || {};
        const profile = ((_opts_medicalCase1 = opts.medicalCase) === null || _opts_medicalCase1 === void 0 ? void 0 : _opts_medicalCase1.patientProfile) || snap.patientProfile;
        const safeProfile = profile && typeof profile === "object" && "name" in profile ? profile : {
            name: "Patient",
            age: 40,
            gender: "Unknown",
            occupation: "Unknown"
        };
        const disease = ((_opts_medicalCase2 = opts.medicalCase) === null || _opts_medicalCase2 === void 0 ? void 0 : _opts_medicalCase2.disease) || typeof conv.title === "string" && conv.title || "Learning case";
        const rawMessages = Array.isArray(conv.messages) ? conv.messages : [];
        const messages = collapseLegacyDuplicateAdjacentMessages(rawMessages);
        const conversation = messages.map((msg, idx)=>({
                id: typeof msg.id === "string" && msg.id ? msg.id : typeof msg.cuid === "string" && msg.cuid ? msg.cuid : "m-".concat(idx, "-").concat(String(msg.createdAt || "")),
                role: String(msg.role || "").toLowerCase().trim(),
                content: String(msg.content || ""),
                explanation: msg.metadata && typeof msg.metadata === "object" && "explanation" in msg.metadata ? String(msg.metadata.explanation || "") : undefined,
                timestamp: typeof msg.createdAt === "string" ? msg.createdAt : msg.createdAt instanceof Date ? msg.createdAt.toISOString() : new Date().toISOString()
            }));
        const patientInfo = learningState.patientInfo && typeof learningState.patientInfo === "object" ? learningState.patientInfo : undefined;
        const vitalSigns = learningState.vitalSigns && typeof learningState.vitalSigns === "object" ? learningState.vitalSigns : undefined;
        const uiState = learningState.uiState && typeof learningState.uiState === "object" ? learningState.uiState : undefined;
        let soapNote = learningState.soapNote && typeof learningState.soapNote === "object" ? learningState.soapNote : undefined;
        const latestSoap = Array.isArray(conv.soapNotes) ? conv.soapNotes[0] : null;
        if (latestSoap && typeof latestSoap === "object") {
            const row = latestSoap;
            var _row_subjective, _row_objective, _row_assessment, _row_plan;
            const base = {
                subjective: String((_row_subjective = row.subjective) !== null && _row_subjective !== void 0 ? _row_subjective : ""),
                objective: String((_row_objective = row.objective) !== null && _row_objective !== void 0 ? _row_objective : ""),
                assessment: String((_row_assessment = row.assessment) !== null && _row_assessment !== void 0 ? _row_assessment : ""),
                plan: String((_row_plan = row.plan) !== null && _row_plan !== void 0 ? _row_plan : "")
            };
            var _soapNote_subjectiveExplanation, _soapNote_objectiveExplanation, _soapNote_assessmentExplanation, _soapNote_planExplanation;
            soapNote = {
                subjective: base.subjective,
                subjectiveExplanation: (_soapNote_subjectiveExplanation = soapNote === null || soapNote === void 0 ? void 0 : soapNote.subjectiveExplanation) !== null && _soapNote_subjectiveExplanation !== void 0 ? _soapNote_subjectiveExplanation : "",
                objective: base.objective,
                objectiveExplanation: (_soapNote_objectiveExplanation = soapNote === null || soapNote === void 0 ? void 0 : soapNote.objectiveExplanation) !== null && _soapNote_objectiveExplanation !== void 0 ? _soapNote_objectiveExplanation : "",
                assessment: base.assessment,
                assessmentExplanation: (_soapNote_assessmentExplanation = soapNote === null || soapNote === void 0 ? void 0 : soapNote.assessmentExplanation) !== null && _soapNote_assessmentExplanation !== void 0 ? _soapNote_assessmentExplanation : "",
                plan: base.plan,
                planExplanation: (_soapNote_planExplanation = soapNote === null || soapNote === void 0 ? void 0 : soapNote.planExplanation) !== null && _soapNote_planExplanation !== void 0 ? _soapNote_planExplanation : ""
            };
        }
        const isComplete = conv.status === "COMPLETED" || Boolean(learningState.isComplete);
        return {
            id: localKey,
            caseId,
            disease,
            studentId: opts.userId,
            conversationId: conv.id,
            lastSyncedMessageCount: conversation.length,
            patientProfile: safeProfile,
            conversation,
            soapNote: soapNote || undefined,
            isComplete,
            createdAt: typeof conv.startedAt === "string" ? conv.startedAt : new Date().toISOString(),
            patientInfo,
            vitalSigns,
            uiState
        };
    }
    // Database-based session management (idempotent message sync + metadata learningState)
    async saveLearningSession(session) {
        this.normalizeLocalKey(session);
        const queueKey = session.conversationId || session.id;
        const previous = this.saveQueues.get(queueKey) || Promise.resolve();
        const current = previous.then(()=>this.saveLearningSessionInternal(session));
        this.saveQueues.set(queueKey, current.catch(()=>undefined));
        return current;
    }
    async saveLearningSessionInternal(session) {
        var _session_studentId;
        const n = session.conversation.length;
        var _session_lastSyncedMessageCount;
        if (((_session_lastSyncedMessageCount = session.lastSyncedMessageCount) !== null && _session_lastSyncedMessageCount !== void 0 ? _session_lastSyncedMessageCount : 0) > n) {
            session.lastSyncedMessageCount = n;
        }
        const userId = (_session_studentId = session.studentId) === null || _session_studentId === void 0 ? void 0 : _session_studentId.trim();
        if (!userId || userId === "anonymous") {
            this.persistLocal(session);
            return;
        }
        try {
            let conversationId = session.conversationId;
            if (!conversationId) {
                var _conversationData_conversation;
                const conversationResponse = await fetch("/api/conversations", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        userId,
                        caseId: session.caseId,
                        mode: "LEARNING",
                        caseTitle: session.disease,
                        metadata: {
                            learningState: {
                                patientInfo: session.patientInfo,
                                vitalSigns: session.vitalSigns,
                                uiState: session.uiState
                            }
                        }
                    })
                });
                const conversationData = await conversationResponse.json().catch(()=>null);
                if (conversationResponse.ok && (conversationData === null || conversationData === void 0 ? void 0 : conversationData.success) && ((_conversationData_conversation = conversationData.conversation) === null || _conversationData_conversation === void 0 ? void 0 : _conversationData_conversation.id)) {
                    conversationId = conversationData.conversation.id;
                    session.conversationId = conversationId;
                }
            }
            if (!conversationId) {
                this.persistLocal(session);
                return;
            }
            var _this_persistedMessageCounts_get;
            const persistedCount = (_this_persistedMessageCounts_get = this.persistedMessageCounts.get(conversationId)) !== null && _this_persistedMessageCounts_get !== void 0 ? _this_persistedMessageCounts_get : 0;
            var _session_lastSyncedMessageCount1;
            const already = Math.max(0, (_session_lastSyncedMessageCount1 = session.lastSyncedMessageCount) !== null && _session_lastSyncedMessageCount1 !== void 0 ? _session_lastSyncedMessageCount1 : 0, persistedCount);
            let syncedThrough = already;
            for(let i = already; i < session.conversation.length; i++){
                const message = session.conversation[i];
                const role = String(message.role).toUpperCase();
                const body = {
                    role,
                    content: message.content,
                    isIntervention: false
                };
                if (message.explanation) {
                    body.metadata = {
                        explanation: message.explanation
                    };
                }
                const msgRes = await fetch("/api/conversations/".concat(encodeURIComponent(conversationId), "/messages?userId=").concat(encodeURIComponent(userId)), {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(body)
                });
                if (!msgRes.ok) {
                    const errText = await msgRes.text().catch(()=>"");
                    console.error("[learning] add message failed", msgRes.status, errText.slice(0, 300));
                    break;
                }
                syncedThrough = i + 1;
            }
            session.lastSyncedMessageCount = syncedThrough;
            this.persistedMessageCounts.set(conversationId, session.lastSyncedMessageCount);
            const learningState = {
                patientInfo: session.patientInfo,
                vitalSigns: session.vitalSigns,
                uiState: session.uiState,
                soapNote: session.soapNote,
                isComplete: session.isComplete
            };
            const patchBody = {
                metadata: {
                    learningState
                }
            };
            if (session.isComplete) {
                patchBody.status = "COMPLETED";
            }
            var _patchBody_status;
            const metadataFingerprint = "".concat(session.lastSyncedMessageCount, ":").concat(JSON.stringify(patchBody.metadata), ":").concat(String((_patchBody_status = patchBody.status) !== null && _patchBody_status !== void 0 ? _patchBody_status : ""));
            if (this.lastSyncedMetadataFingerprintByConversation.get(conversationId) === metadataFingerprint) {
                return;
            }
            const patchRes = await fetch("/api/conversations/".concat(encodeURIComponent(conversationId), "?userId=").concat(encodeURIComponent(userId)), {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(patchBody)
            });
            if (!patchRes.ok) {
                const errText = await patchRes.text().catch(()=>"");
                console.error("[learning] PATCH session failed", patchRes.status, errText.slice(0, 300));
            } else {
                this.lastSyncedMetadataFingerprintByConversation.set(conversationId, metadataFingerprint);
            }
            if (session.soapNote) {
                var _sn_subjective, _sn_objective, _sn_assessment, _sn_plan;
                const sn = session.soapNote;
                const hasSoap = ((_sn_subjective = sn.subjective) === null || _sn_subjective === void 0 ? void 0 : _sn_subjective.trim()) || ((_sn_objective = sn.objective) === null || _sn_objective === void 0 ? void 0 : _sn_objective.trim()) || ((_sn_assessment = sn.assessment) === null || _sn_assessment === void 0 ? void 0 : _sn_assessment.trim()) || ((_sn_plan = sn.plan) === null || _sn_plan === void 0 ? void 0 : _sn_plan.trim());
                if (hasSoap) {
                    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$fyp$2f$medprep$2d$persistence$2d$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["saveSoapDraft"])({
                        conversationId,
                        userId,
                        subjective: sn.subjective || "",
                        objective: sn.objective || "",
                        assessment: sn.assessment || "",
                        plan: sn.plan || ""
                    });
                }
            }
        } catch (error) {
            console.error("Error saving session to database:", error);
        }
    }
    getLearningSessionsForUser() {
        return [];
    }
    /** Browser cache removed — load via `getLearningSessionFromDatabase` or active session props. */ getLearningSession(_sessionId) {
        return null;
    }
    async resolveLearningSessionFromDatabase(caseId, userId, conversationId, medicalCase) {
        if (!userId || userId === "anonymous") return null;
        if (conversationId) {
            return this.getLearningSessionFromDatabase(conversationId, userId, medicalCase);
        }
        try {
            var _data_conversations_;
            const q = new URLSearchParams({
                userId,
                mode: "LEARNING"
            });
            q.set("status", "ACTIVE");
            q.set("caseId", caseId);
            const res = await fetch("/api/conversations?".concat(q));
            const data = await res.json().catch(()=>null);
            if (res.ok && (data === null || data === void 0 ? void 0 : data.success) && Array.isArray(data.conversations) && ((_data_conversations_ = data.conversations[0]) === null || _data_conversations_ === void 0 ? void 0 : _data_conversations_.id)) {
                return this.getLearningSessionFromDatabase(data.conversations[0].id, userId, medicalCase);
            }
        } catch (e) {
            console.warn("[learning] resolve session failed", e);
        }
        return null;
    }
    async getLearningSessionFromDatabase(conversationId, userId, medicalCase) {
        if (!conversationId || !userId || userId === "anonymous") return null;
        try {
            const response = await fetch("/api/conversations/".concat(encodeURIComponent(conversationId), "?userId=").concat(encodeURIComponent(userId)));
            const data = await response.json().catch(()=>null);
            if (response.ok && (data === null || data === void 0 ? void 0 : data.success) && data.conversation) {
                const conv = data.conversation;
                if (conv.mode && conv.mode !== "LEARNING") {
                    console.warn("[learning] conversation mode mismatch", conv.mode);
                }
                return this.hydrateLearningSessionFromBackend(conv, {
                    userId,
                    medicalCase
                });
            }
        } catch (error) {
            console.error("Error getting session from database:", error);
        }
        return null;
    }
    constructor(){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "saveQueues", new Map());
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "persistedMessageCounts", new Map());
        /** Skips redundant session PATCH calls when queued saves replay the same snapshot. */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "lastSyncedMetadataFingerprintByConversation", new Map());
    }
}
const learningService = new LearningService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/fyp/case-validation.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CaseValidationService",
    ()=>CaseValidationService,
    "caseValidationService",
    ()=>caseValidationService
]);
class CaseValidationService {
    /**
   * Validates if a case has consistent data between title, specialty, and symptoms
   */ static validateCaseConsistency(caseData) {
        const issues = [];
        // Check if required fields exist
        if (!caseData.title) issues.push('Missing case title');
        if (!caseData.specialty) issues.push('Missing specialty');
        if (!caseData.symptoms || caseData.symptoms.length === 0) issues.push('Missing symptoms');
        if (!caseData.disease) issues.push('Missing disease information');
        // Check for consistency between title and specialty
        if (caseData.title && caseData.specialty) {
            const titleLower = caseData.title.toLowerCase();
            const specialtyLower = caseData.specialty.toLowerCase();
            // Common inconsistencies
            if (titleLower.includes('abdominal') && !specialtyLower.includes('surgery') && !specialtyLower.includes('gastro')) {
                issues.push('Title suggests abdominal condition but specialty is not GI/Surgery');
            }
            if (titleLower.includes('chest') && !specialtyLower.includes('cardio')) {
                issues.push('Title suggests chest condition but specialty is not Cardiology');
            }
            if (titleLower.includes('headache') && !specialtyLower.includes('neuro')) {
                issues.push('Title suggests neurological condition but specialty is not Neurology');
            }
            if (titleLower.includes('respiratory') && !specialtyLower.includes('pulmo')) {
                issues.push('Title suggests respiratory condition but specialty is not Pulmonology');
            }
        }
        // Check for consistency between specialty and symptoms
        if (caseData.specialty && caseData.symptoms) {
            const specialtyLower = caseData.specialty.toLowerCase();
            const symptomsText = caseData.symptoms.join(' ').toLowerCase();
            if (specialtyLower.includes('neuro')) {
                const neuroSymptoms = [
                    'headache',
                    'seizure',
                    'weakness',
                    'numbness',
                    'vision',
                    'dizziness',
                    'confusion'
                ];
                const hasNeuroSymptoms = neuroSymptoms.some((symptom)=>symptomsText.includes(symptom));
                if (!hasNeuroSymptoms) {
                    issues.push('Neurology specialty but no neurological symptoms found');
                }
            }
            if (specialtyLower.includes('cardio')) {
                const cardioSymptoms = [
                    'chest pain',
                    'shortness of breath',
                    'palpitations',
                    'syncope',
                    'edema'
                ];
                const hasCardioSymptoms = cardioSymptoms.some((symptom)=>symptomsText.includes(symptom));
                if (!hasCardioSymptoms) {
                    issues.push('Cardiology specialty but no cardiovascular symptoms found');
                }
            }
            if (specialtyLower.includes('gastro') || specialtyLower.includes('surgery')) {
                const gastroSymptoms = [
                    'abdominal pain',
                    'nausea',
                    'vomiting',
                    'diarrhea',
                    'constipation'
                ];
                const hasGastroSymptoms = gastroSymptoms.some((symptom)=>symptomsText.includes(symptom));
                if (!hasGastroSymptoms) {
                    issues.push('GI/Surgery specialty but no gastrointestinal symptoms found');
                }
            }
        }
        const isValid = issues.length === 0;
        // If there are issues, try to fix them
        let fixedCase;
        if (!isValid) {
            fixedCase = this.attemptFix(caseData, issues);
        }
        return {
            isValid,
            issues,
            fixedCase
        };
    }
    /**
   * Attempts to fix common case data inconsistencies
   */ static attemptFix(caseData, issues) {
        const fixedCase = {
            ...caseData
        };
        // Fix specialty based on symptoms if it's clearly wrong
        if (caseData.symptoms && caseData.symptoms.length > 0) {
            const symptomsText = caseData.symptoms.join(' ').toLowerCase();
            // If symptoms are clearly neurological but specialty is wrong
            if (symptomsText.includes('headache') && !caseData.specialty.toLowerCase().includes('neuro')) {
                fixedCase.specialty = 'Neurology';
                console.warn('Fixed case: Changed specialty to Neurology based on headache symptoms');
            }
            // If symptoms are clearly cardiac but specialty is wrong
            if (symptomsText.includes('chest pain') && !caseData.specialty.toLowerCase().includes('cardio')) {
                fixedCase.specialty = 'Cardiology';
                console.warn('Fixed case: Changed specialty to Cardiology based on chest pain symptoms');
            }
            // If symptoms are clearly GI but specialty is wrong
            if ((symptomsText.includes('abdominal pain') || symptomsText.includes('nausea')) && !caseData.specialty.toLowerCase().includes('gastro') && !caseData.specialty.toLowerCase().includes('surgery')) {
                fixedCase.specialty = 'Gastroenterology';
                console.warn('Fixed case: Changed specialty to Gastroenterology based on GI symptoms');
            }
        }
        // Fix title based on specialty and symptoms
        if (fixedCase.specialty && fixedCase.symptoms) {
            const specialtyLower = fixedCase.specialty.toLowerCase();
            const symptomsText = fixedCase.symptoms.join(' ').toLowerCase();
            if (specialtyLower.includes('neuro') && !fixedCase.title.toLowerCase().includes('headache') && !fixedCase.title.toLowerCase().includes('neuro')) {
                fixedCase.title = symptomsText.includes('headache') ? 'Headache Case' : 'Neurological Case';
                console.warn('Fixed case: Updated title to match neurological specialty');
            }
            if (specialtyLower.includes('cardio') && !fixedCase.title.toLowerCase().includes('chest') && !fixedCase.title.toLowerCase().includes('cardio')) {
                fixedCase.title = symptomsText.includes('chest pain') ? 'Chest Pain Case' : 'Cardiovascular Case';
                console.warn('Fixed case: Updated title to match cardiac specialty');
            }
            if ((specialtyLower.includes('gastro') || specialtyLower.includes('surgery')) && !fixedCase.title.toLowerCase().includes('abdominal') && !fixedCase.title.toLowerCase().includes('gi')) {
                fixedCase.title = symptomsText.includes('abdominal pain') ? 'Abdominal Pain Case' : 'Gastroenterology Case';
                console.warn('Fixed case: Updated title to match GI specialty');
            }
        }
        return fixedCase;
    }
    /**
   * Validates and fixes case data, logging any issues found
   */ static validateAndFixCase(caseData) {
        const validation = this.validateCaseConsistency(caseData);
        if (!validation.isValid) {
            console.warn('Case data consistency issues found:', validation.issues);
            console.warn('Original case data:', caseData);
            if (validation.fixedCase) {
                console.warn('Fixed case data:', validation.fixedCase);
                return validation.fixedCase;
            }
        }
        return caseData;
    }
}
const caseValidationService = new CaseValidationService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/medprep-shadow/shadow-learning-client.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "learningService",
    ()=>learningService
]);
/**
 * Client for shadow-mode case listing (Next `/api/learning/cases`).
 * Mirrors the edu `learningService` surface used by shadow UI.
 */ class ShadowLearningClient {
    async getAllCases() {
        const res = await fetch("/api/learning/cases", {
            cache: "no-store"
        });
        if (!res.ok) {
            const t = await res.text().catch(()=>"");
            throw new Error("Failed to load cases: ".concat(res.status, " ").concat(t));
        }
        const data = await res.json();
        return Array.isArray(data) ? data : [];
    }
    async getCaseById(caseId) {
        const all = await this.getAllCases();
        var _all_find;
        return (_all_find = all.find((c)=>c.id === caseId)) !== null && _all_find !== void 0 ? _all_find : null;
    }
}
const learningService = new ShadowLearningClient();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/shadow-modal-shell.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ShadowModalShell",
    ()=>ShadowModalShell
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/ui/dialog.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/utils/cn.ts [client] (ecmascript)");
"use client";
;
;
;
function ShadowModalShell(param) {
    let { open, onOpenChange, title, icon, badge, children, className, maxWidth = "max-w-4xl" } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["Dialog"], {
        open: open,
        onOpenChange: onOpenChange,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DialogContent"], {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$utils$2f$cn$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["cn"])(maxWidth, "max-h-[90vh] overflow-y-auto border-slate-200 bg-white text-slate-900 shadow-xl dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50", className),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DialogHeader"], {
                    className: "border-b border-slate-100 pb-4 dark:border-slate-800",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$ui$2f$dialog$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["DialogTitle"], {
                        className: "flex flex-wrap items-center gap-2 text-lg font-semibold",
                        children: [
                            icon,
                            title,
                            badge
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/shadow-modal-shell.tsx",
                        lineNumber: 35,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/shadow-modal-shell.tsx",
                    lineNumber: 34,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "pt-2",
                    children: children
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/shadow-modal-shell.tsx",
                    lineNumber: 41,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/shadow-modal-shell.tsx",
            lineNumber: 27,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/shadow-modal-shell.tsx",
        lineNumber: 26,
        columnNumber: 5
    }, this);
}
_c = ShadowModalShell;
var _c;
__turbopack_context__.k.register(_c, "ShadowModalShell");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ClinicalMarkdown",
    ()=>ClinicalMarkdown
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react-markdown/lib/index.js [client] (ecmascript) <export Markdown as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/format-clinical-text.ts [client] (ecmascript)");
"use client";
;
;
;
const mdComponents = {
    h1: (param)=>{
        let { children } = param;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
            className: "text-lg font-semibold mb-2 text-slate-900 dark:text-slate-50",
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 8,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0));
    },
    h2: (param)=>{
        let { children } = param;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
            className: "text-base font-semibold mb-2 text-slate-800 dark:text-slate-100",
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 11,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0));
    },
    h3: (param)=>{
        let { children } = param;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
            className: "text-sm font-semibold mb-1 text-slate-700 dark:text-slate-200",
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 14,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0));
    },
    p: (param)=>{
        let { children } = param;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
            className: "mb-2 last:mb-0 leading-relaxed",
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 17,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0));
    },
    ul: (param)=>{
        let { children } = param;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
            className: "list-disc list-inside mb-2 space-y-1",
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 20,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0));
    },
    ol: (param)=>{
        let { children } = param;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
            className: "list-decimal list-inside mb-2 space-y-1",
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 23,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0));
    },
    li: (param)=>{
        let { children } = param;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
            className: "text-sm leading-relaxed",
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 26,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0));
    },
    strong: (param)=>{
        let { children } = param;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
            className: "font-semibold text-slate-900 dark:text-white",
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 29,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0));
    },
    em: (param)=>{
        let { children } = param;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
            className: "italic",
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 31,
            columnNumber: 57
        }, ("TURBOPACK compile-time value", void 0));
    },
    code: (param)=>{
        let { children } = param;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
            className: "rounded bg-slate-100 px-1 py-0.5 font-mono text-xs dark:bg-slate-800",
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 33,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0));
    },
    blockquote: (param)=>{
        let { children } = param;
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("blockquote", {
            className: "border-l-4 border-sky-500 pl-3 italic text-slate-600 dark:text-slate-400",
            children: children
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 38,
            columnNumber: 5
        }, ("TURBOPACK compile-time value", void 0));
    }
};
function ClinicalMarkdown(param) {
    let { children, className = "" } = param;
    const body = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$format$2d$clinical$2d$text$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["formatClinicalText"])(children);
    if (!body) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "prose prose-sm max-w-none dark:prose-invert ".concat(className),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2d$markdown$2f$lib$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__$3c$export__Markdown__as__default$3e$__["default"], {
            components: mdComponents,
            children: body
        }, void 0, false, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
            lineNumber: 55,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx",
        lineNumber: 54,
        columnNumber: 5
    }, this);
}
_c = ClinicalMarkdown;
var _c;
__turbopack_context__.k.register(_c, "ClinicalMarkdown");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/medprep-shadow/shadow-test-report.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/** Structured medical test report — fields come from the generate-report API only. */ __turbopack_context__.s([
    "buildReportMarkdown",
    ()=>buildReportMarkdown,
    "humanizeKey",
    ()=>humanizeKey,
    "normalizeLabRows",
    ()=>normalizeLabRows,
    "normalizeStructuredTestReport",
    ()=>normalizeStructuredTestReport,
    "structuredFromApiPayload",
    ()=>structuredFromApiPayload
]);
const VALID_CATEGORIES = new Set([
    "laboratory",
    "imaging",
    "ecg",
    "procedure",
    "other"
]);
function parseCategory(raw) {
    const c = String(raw !== null && raw !== void 0 ? raw : "").toLowerCase().trim();
    return VALID_CATEGORIES.has(c) ? c : "other";
}
function normalizeFlag(raw) {
    const f = String(raw !== null && raw !== void 0 ? raw : "").trim().toUpperCase();
    if (f === "H" || f === "L" || f === "N" || f === "CRIT") return f;
    return "";
}
function normalizeLabRows(rows) {
    if (!Array.isArray(rows)) return [];
    return rows.map((row)=>{
        if (!row || typeof row !== "object") return null;
        const r = row;
        var _r_analyte, _ref, _ref1;
        const analyte = String((_ref1 = (_ref = (_r_analyte = r.analyte) !== null && _r_analyte !== void 0 ? _r_analyte : r.test) !== null && _ref !== void 0 ? _ref : r.name) !== null && _ref1 !== void 0 ? _ref1 : "").trim();
        var _r_result, _ref2;
        const result = String((_ref2 = (_r_result = r.result) !== null && _r_result !== void 0 ? _r_result : r.value) !== null && _ref2 !== void 0 ? _ref2 : "").trim();
        if (!analyte || !result) return null;
        var _r_unit, _r_referenceRange, _ref3, _ref4, _r_flag;
        return {
            analyte,
            result,
            unit: String((_r_unit = r.unit) !== null && _r_unit !== void 0 ? _r_unit : "").trim() || undefined,
            referenceRange: String((_ref4 = (_ref3 = (_r_referenceRange = r.referenceRange) !== null && _r_referenceRange !== void 0 ? _r_referenceRange : r.reference) !== null && _ref3 !== void 0 ? _ref3 : r.ref) !== null && _ref4 !== void 0 ? _ref4 : "").trim() || undefined,
            flag: normalizeFlag((_r_flag = r.flag) !== null && _r_flag !== void 0 ? _r_flag : r.abnormalFlag)
        };
    }).filter((x)=>x !== null);
}
function normalizeHeader(raw) {
    if (!raw || typeof raw !== "object") return {};
    const out = {};
    for (const [key, value] of Object.entries(raw)){
        if (value == null) continue;
        const s = String(value).trim();
        if (s) out[key] = s;
    }
    return out;
}
function normalizeSections(raw) {
    if (!Array.isArray(raw)) return undefined;
    const sections = raw.map((item)=>{
        if (!item || typeof item !== "object") return null;
        const s = item;
        var _s_title, _ref;
        const title = String((_ref = (_s_title = s.title) !== null && _s_title !== void 0 ? _s_title : s.name) !== null && _ref !== void 0 ? _ref : "").trim();
        var _s_content, _ref1, _ref2;
        const content = String((_ref2 = (_ref1 = (_s_content = s.content) !== null && _s_content !== void 0 ? _s_content : s.body) !== null && _ref1 !== void 0 ? _ref1 : s.text) !== null && _ref2 !== void 0 ? _ref2 : "").trim();
        if (!title || !content) return null;
        return {
            title,
            content
        };
    }).filter((x)=>x !== null);
    return sections.length ? sections : undefined;
}
function formatHeaderBlock(header) {
    return Object.entries(header).map((param)=>{
        let [key, value] = param;
        return "**".concat(humanizeKey(key), ":** ").concat(value);
    }).join("\n");
}
function humanizeKey(key) {
    return key.replace(/([A-Z])/g, " $1").replace(/[_-]+/g, " ").trim().replace(/^\w/, (c)=>c.toUpperCase());
}
function labTableMarkdown(rows) {
    if (!rows.length) return "";
    const header = "| Analyte | Result | Unit | Reference range | Flag |\n| --- | --- | --- | --- | --- |";
    const body = rows.map((r)=>{
        const flag = r.flag || "";
        var _r_unit, _r_referenceRange;
        return "| ".concat(r.analyte, " | ").concat(r.result, " | ").concat((_r_unit = r.unit) !== null && _r_unit !== void 0 ? _r_unit : "", " | ").concat((_r_referenceRange = r.referenceRange) !== null && _r_referenceRange !== void 0 ? _r_referenceRange : "", " | ").concat(flag, " |");
    }).join("\n");
    return "".concat(header, "\n").concat(body);
}
function buildReportMarkdown(report) {
    var _report_summary, _report_labResults, _report_findings, _report_impression, _report_recommendations;
    const parts = [
        "## ".concat(report.type),
        ""
    ];
    const headerMd = formatHeaderBlock(report.header);
    if (headerMd) parts.push(headerMd, "");
    if ((_report_summary = report.summary) === null || _report_summary === void 0 ? void 0 : _report_summary.trim()) {
        parts.push("**Summary:** ".concat(report.summary.trim()), "");
    }
    if ((_report_labResults = report.labResults) === null || _report_labResults === void 0 ? void 0 : _report_labResults.length) {
        parts.push("### Results", "", labTableMarkdown(report.labResults), "");
    }
    var _report_sections;
    for (const section of (_report_sections = report.sections) !== null && _report_sections !== void 0 ? _report_sections : []){
        parts.push("### ".concat(section.title), "", section.content.trim(), "");
    }
    if ((_report_findings = report.findings) === null || _report_findings === void 0 ? void 0 : _report_findings.trim()) {
        parts.push("### Findings", "", report.findings.trim(), "");
    }
    if ((_report_impression = report.impression) === null || _report_impression === void 0 ? void 0 : _report_impression.trim()) {
        parts.push("### Impression", "", report.impression.trim(), "");
    }
    if ((_report_recommendations = report.recommendations) === null || _report_recommendations === void 0 ? void 0 : _report_recommendations.trim()) {
        parts.push("### Recommendations", "", report.recommendations.trim(), "");
    }
    return parts.join("\n").trim();
}
function normalizeStructuredTestReport(raw, testType) {
    var _raw_type;
    const type = String((_raw_type = raw.type) !== null && _raw_type !== void 0 ? _raw_type : testType).trim() || testType;
    var _raw_reportCategory;
    const category = parseCategory((_raw_reportCategory = raw.reportCategory) !== null && _raw_reportCategory !== void 0 ? _raw_reportCategory : raw.category);
    var _raw_labResults, _ref;
    const labResults = normalizeLabRows((_ref = (_raw_labResults = raw.labResults) !== null && _raw_labResults !== void 0 ? _raw_labResults : raw.results) !== null && _ref !== void 0 ? _ref : raw.labRows);
    var _raw_summary, _raw_findings, _raw_impression, _raw_recommendations, _ref1;
    const structured = {
        type,
        category,
        header: normalizeHeader(raw.header),
        summary: String((_raw_summary = raw.summary) !== null && _raw_summary !== void 0 ? _raw_summary : "").trim() || undefined,
        labResults: labResults.length ? labResults : undefined,
        findings: String((_raw_findings = raw.findings) !== null && _raw_findings !== void 0 ? _raw_findings : "").trim() || undefined,
        impression: String((_raw_impression = raw.impression) !== null && _raw_impression !== void 0 ? _raw_impression : "").trim() || undefined,
        recommendations: String((_ref1 = (_raw_recommendations = raw.recommendations) !== null && _raw_recommendations !== void 0 ? _raw_recommendations : raw.recommendation) !== null && _ref1 !== void 0 ? _ref1 : "").trim() || undefined,
        sections: normalizeSections(raw.sections),
        fullReportMarkdown: ""
    };
    var _raw_fullReportMarkdown, _ref2, _ref3;
    const explicitMarkdown = String((_ref3 = (_ref2 = (_raw_fullReportMarkdown = raw.fullReportMarkdown) !== null && _raw_fullReportMarkdown !== void 0 ? _raw_fullReportMarkdown : raw.fullReport) !== null && _ref2 !== void 0 ? _ref2 : raw.reportContent) !== null && _ref3 !== void 0 ? _ref3 : "").trim();
    structured.fullReportMarkdown = explicitMarkdown || buildReportMarkdown(structured);
    return structured;
}
function structuredFromApiPayload(raw, testType) {
    if (raw.structured && typeof raw.structured === "object") {
        return normalizeStructuredTestReport(raw.structured, testType);
    }
    return normalizeStructuredTestReport(raw, testType);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ClinicalTestReportView",
    ()=>ClinicalTestReportView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/jsx-dev-runtime.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$clinical$2d$markdown$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-markdown.tsx [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$test$2d$report$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-test-report.ts [client] (ecmascript)");
"use client";
;
;
;
function HeaderGrid(param) {
    let { header } = param;
    const items = Object.entries(header).filter((param)=>{
        let [, v] = param;
        return v != null && String(v).trim();
    });
    if (!items.length) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mb-4 grid gap-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm dark:border-slate-600 dark:bg-slate-900/60 sm:grid-cols-2",
        children: items.map((param)=>{
            let [key, value] = param;
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-semibold text-slate-600 dark:text-slate-400",
                        children: [
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$test$2d$report$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["humanizeKey"])(key),
                            ":",
                            " "
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                        lineNumber: 23,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-slate-900 dark:text-slate-100",
                        children: value
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                        lineNumber: 26,
                        columnNumber: 11
                    }, this)
                ]
            }, key, true, {
                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                lineNumber: 22,
                columnNumber: 9
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
        lineNumber: 20,
        columnNumber: 5
    }, this);
}
_c = HeaderGrid;
function flagClass(flag) {
    switch(flag){
        case "H":
        case "L":
            return "font-semibold text-amber-700 dark:text-amber-400";
        case "CRIT":
            return "font-bold text-red-700 dark:text-red-400";
        case "N":
            return "text-emerald-700 dark:text-emerald-400";
        default:
            return "text-slate-500";
    }
}
function LabResultsTable(param) {
    let { rows } = param;
    if (!rows.length) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mb-4 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-600",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
            className: "w-full min-w-[520px] border-collapse text-left text-sm",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                        className: "border-b border-slate-200 bg-slate-100 dark:border-slate-600 dark:bg-slate-800",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                className: "px-3 py-2 font-semibold text-slate-700 dark:text-slate-200",
                                children: "Analyte"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                                lineNumber: 55,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                className: "px-3 py-2 font-semibold text-slate-700 dark:text-slate-200",
                                children: "Result"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                                lineNumber: 58,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                className: "px-3 py-2 font-semibold text-slate-700 dark:text-slate-200",
                                children: "Unit"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                                lineNumber: 61,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                className: "px-3 py-2 font-semibold text-slate-700 dark:text-slate-200",
                                children: "Reference"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                                lineNumber: 64,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                className: "px-3 py-2 font-semibold text-slate-700 dark:text-slate-200",
                                children: "Flag"
                            }, void 0, false, {
                                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                                lineNumber: 67,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                        lineNumber: 54,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                    lineNumber: 53,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                    children: rows.map((row, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            className: "border-b border-slate-100 last:border-0 dark:border-slate-700",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "px-3 py-2 font-medium text-slate-900 dark:text-slate-100",
                                    children: row.analyte
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                                    lineNumber: 78,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "px-3 py-2 text-slate-800 dark:text-slate-200",
                                    children: row.result
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                                    lineNumber: 81,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "px-3 py-2 text-slate-600 dark:text-slate-400",
                                    children: row.unit
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                                    lineNumber: 84,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "px-3 py-2 text-slate-600 dark:text-slate-400",
                                    children: row.referenceRange
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                                    lineNumber: 87,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    className: "px-3 py-2 ".concat(flagClass(row.flag)),
                                    children: row.flag
                                }, void 0, false, {
                                    fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                                    lineNumber: 90,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, "".concat(row.analyte, "-").concat(i), true, {
                            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                            lineNumber: 74,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                    lineNumber: 72,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
            lineNumber: 52,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
        lineNumber: 51,
        columnNumber: 5
    }, this);
}
_c1 = LabResultsTable;
function NarrativeSection(param) {
    let { title, body } = param;
    if (!(body === null || body === void 0 ? void 0 : body.trim())) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "mb-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                className: "mb-2 border-b border-slate-200 pb-1 text-sm font-bold uppercase tracking-wide text-slate-800 dark:border-slate-600 dark:text-slate-100",
                children: title
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                lineNumber: 111,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$clinical$2d$markdown$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ClinicalMarkdown"], {
                className: "text-slate-800 dark:text-slate-200",
                children: body
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                lineNumber: 114,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
        lineNumber: 110,
        columnNumber: 5
    }, this);
}
_c2 = NarrativeSection;
function CustomSections(param) {
    let { sections } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: sections.map((section)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NarrativeSection, {
                title: section.title,
                body: section.content
            }, section.title, false, {
                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                lineNumber: 125,
                columnNumber: 9
            }, this))
    }, void 0, false);
}
_c3 = CustomSections;
function ClinicalTestReportView(param) {
    let { report } = param;
    var _report_labResults, _report_sections, _report_labResults1, _report_sections1;
    const hasNarrative = report.summary || ((_report_labResults = report.labResults) === null || _report_labResults === void 0 ? void 0 : _report_labResults.length) || ((_report_sections = report.sections) === null || _report_sections === void 0 ? void 0 : _report_sections.length) || report.findings || report.impression || report.recommendations;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "clinical-test-report",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(HeaderGrid, {
                header: report.header
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                lineNumber: 150,
                columnNumber: 7
            }, this),
            report.summary ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "mb-4 rounded-md border-l-4 border-indigo-500 bg-indigo-50/80 px-3 py-2 text-sm text-slate-800 dark:bg-indigo-950/40 dark:text-slate-200",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "font-semibold",
                        children: "Summary: "
                    }, void 0, false, {
                        fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                        lineNumber: 153,
                        columnNumber: 11
                    }, this),
                    report.summary
                ]
            }, void 0, true, {
                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                lineNumber: 152,
                columnNumber: 9
            }, this) : null,
            ((_report_labResults1 = report.labResults) === null || _report_labResults1 === void 0 ? void 0 : _report_labResults1.length) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LabResultsTable, {
                rows: report.labResults
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                lineNumber: 159,
                columnNumber: 9
            }, this) : null,
            ((_report_sections1 = report.sections) === null || _report_sections1 === void 0 ? void 0 : _report_sections1.length) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CustomSections, {
                sections: report.sections
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                lineNumber: 163,
                columnNumber: 9
            }, this) : null,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NarrativeSection, {
                title: "Findings",
                body: report.findings
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                lineNumber: 166,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NarrativeSection, {
                title: "Impression",
                body: report.impression
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                lineNumber: 167,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NarrativeSection, {
                title: "Recommendations",
                body: report.recommendations
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                lineNumber: 168,
                columnNumber: 7
            }, this),
            !hasNarrative && report.fullReportMarkdown ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$ui$2f$clinical$2d$markdown$2e$tsx__$5b$client$5d$__$28$ecmascript$29$__["ClinicalMarkdown"], {
                children: report.fullReportMarkdown
            }, void 0, false, {
                fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
                lineNumber: 171,
                columnNumber: 9
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/frontent-next/src/lib/medprep-shadow/shadow-ui/clinical-test-report-view.tsx",
        lineNumber: 149,
        columnNumber: 5
    }, this);
}
_c4 = ClinicalTestReportView;
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "HeaderGrid");
__turbopack_context__.k.register(_c1, "LabResultsTable");
__turbopack_context__.k.register(_c2, "NarrativeSection");
__turbopack_context__.k.register(_c3, "CustomSections");
__turbopack_context__.k.register(_c4, "ClinicalTestReportView");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/medprep-shadow/shadowModeStore.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useShadowModeStore",
    ()=>useShadowModeStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/zustand/esm/react.mjs [client] (ecmascript)");
;
const useShadowModeStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$client$5d$__$28$ecmascript$29$__["create"])()((set, get)=>({
        // Initial state
        currentStep: 0,
        states: [],
        liveMode: true,
        isAdvancing: false,
        pendingRecommendedTests: null,
        pendingFrame: null,
        reportCache: [],
        // Replay mode initial state
        replayMode: false,
        replayStates: [],
        currentReplayStep: 0,
        isReplayMode: false,
        // Session phase initial state
        sessionPhase: 'initial',
        initialSessionData: null,
        followUpSessionData: null,
        // Actions
        addState: (frame)=>{
            set((state)=>({
                    states: [
                        ...state.states,
                        frame
                    ],
                    currentStep: state.states.length
                }));
        },
        addReportState: (reports, sourceThoughtId)=>{
            const reportFrame = {
                id: "report-".concat(Date.now(), "-").concat(Math.random().toString(36).slice(2, 8)),
                type: "report",
                timestamp: new Date().toISOString(),
                reports,
                sourceThoughtId
            };
            // Add to states array (this will be used for timeline)
            set((state)=>({
                    states: [
                        ...state.states,
                        {
                            cycleId: reportFrame.id,
                            timestamp: reportFrame.timestamp,
                            doctorQuestion: "",
                            doctorThought: "",
                            doctorDifferentialDiagnosis: [],
                            patientResponse: "",
                            postResponseDifferentialDiagnosis: [],
                            reports: reports
                        }
                    ],
                    currentStep: state.states.length
                }));
        },
        next: ()=>{
            set((state)=>({
                    currentStep: Math.min(state.currentStep + 1, state.states.length)
                }));
        },
        prev: ()=>{
            set((state)=>({
                    currentStep: Math.max(state.currentStep - 1, 0)
                }));
        },
        reset: ()=>{
            set({
                currentStep: 0,
                states: [],
                liveMode: true,
                isAdvancing: false,
                pendingRecommendedTests: null,
                pendingFrame: null,
                reportCache: [],
                // Also reset replay mode state
                replayMode: false,
                replayStates: [],
                currentReplayStep: 0,
                isReplayMode: false,
                // Reset session phase data
                sessionPhase: 'initial',
                initialSessionData: null,
                followUpSessionData: null
            });
        },
        setLiveMode: (mode)=>{
            set({
                liveMode: mode
            });
        },
        setIsAdvancing: (advancing)=>{
            set({
                isAdvancing: advancing
            });
        },
        setPendingRecommendedTests: (tests, frame)=>{
            set({
                pendingRecommendedTests: tests,
                pendingFrame: frame
            });
        },
        setPendingFrame: (frame)=>{
            set({
                pendingFrame: frame
            });
        },
        addReportToCache: (report)=>{
            set((state)=>({
                    reportCache: [
                        ...state.reportCache,
                        report
                    ]
                }));
        },
        getReportFromCache: (type)=>{
            // Find the most recent report of this type
            const reports = get().reportCache;
            const matchingReports = reports.filter((r)=>r.type === type);
            return matchingReports.length > 0 ? matchingReports[matchingReports.length - 1] : null;
        },
        setReportInCache: (report)=>{
            set((state)=>({
                    reportCache: [
                        ...state.reportCache,
                        report
                    ]
                }));
        },
        getAllReports: ()=>{
            const state = get();
            const cached = state.reportCache || [];
            if (state.sessionPhase === 'follow-up' && cached.length === 0) {
                var _state_initialSessionData;
                const initialReports = ((_state_initialSessionData = state.initialSessionData) === null || _state_initialSessionData === void 0 ? void 0 : _state_initialSessionData.reports) || [];
                return initialReports;
            }
            return cached;
        },
        clearPending: ()=>{
            set({
                pendingRecommendedTests: null,
                pendingFrame: null
            });
        },
        // Replay mode actions
        startReplayMode: (mode)=>{
            set({
                isReplayMode: true,
                replayMode: true,
                currentReplayStep: 0,
                currentReplayMode: mode || 'normal'
            });
        },
        exitReplayMode: ()=>{
            set({
                isReplayMode: false,
                replayMode: false,
                currentReplayStep: 0,
                replayStates: [],
                currentReplayMode: undefined
            });
        },
        addReplayState: (state, options)=>{
            set((currentState)=>{
                const newStates = [
                    ...currentState.replayStates,
                    state
                ];
                const advance = (options === null || options === void 0 ? void 0 : options.advanceStep) !== false;
                return {
                    replayStates: newStates,
                    currentReplayStep: advance ? newStates.length - 1 : currentState.currentReplayStep
                };
            });
        },
        nextReplayState: ()=>{
            set((state)=>({
                    currentReplayStep: Math.min(state.currentReplayStep + 1, state.replayStates.length - 1)
                }));
        },
        prevReplayState: ()=>{
            set((state)=>({
                    currentReplayStep: Math.max(state.currentReplayStep - 1, 0)
                }));
        },
        getCurrentReplayState: ()=>{
            const state = get();
            const filteredStates = state.currentReplayMode ? state.replayStates.filter((s)=>(s.mode || 'normal') === state.currentReplayMode) : state.replayStates;
            return filteredStates[state.currentReplayStep] || null;
        },
        getFilteredReplayStates: ()=>{
            const state = get();
            return state.currentReplayMode ? state.replayStates.filter((s)=>(s.mode || 'normal') === state.currentReplayMode) : state.replayStates;
        },
        getCurrentStateReports: ()=>{
            const state = get();
            const filteredStates = state.currentReplayMode ? state.replayStates.filter((s)=>(s.mode || 'normal') === state.currentReplayMode) : state.replayStates;
            const currentState = filteredStates[state.currentReplayStep];
            return currentState ? currentState.reports : [];
        },
        // Session phase actions implementation
        moveToFollowUp: (initialData)=>{
            set((state)=>{
                const seededReports = (initialData === null || initialData === void 0 ? void 0 : initialData.reports) || [];
                return {
                    sessionPhase: 'follow-up',
                    initialSessionData: initialData,
                    // seed cache so getAllReports() is non-empty in follow-up
                    reportCache: Array.isArray(state.reportCache) ? [
                        ...state.reportCache,
                        ...seededReports
                    ] : [
                        ...seededReports
                    ]
                };
            });
        },
        saveFollowUpSession: (followUpData)=>{
            set({
                followUpSessionData: followUpData
            });
        },
        resetToInitialPhase: ()=>{
            set({
                sessionPhase: 'initial',
                initialSessionData: null,
                followUpSessionData: null
            });
        },
        getSessionPhase: ()=>{
            return get().sessionPhase || 'initial';
        },
        getInitialSessionData: ()=>{
            return get().initialSessionData || null;
        },
        getFollowUpSessionData: ()=>{
            return get().followUpSessionData || null;
        }
    }));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/medprep-shadow/services/report-detection.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "reportDetectionService",
    ()=>reportDetectionService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
"use client";
;
class ReportDetectionService {
    analyzeDoctorThought(thoughtText) {
        let _debug = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
        if (!thoughtText || thoughtText.trim().length === 0) {
            return {
                detectedTests: [],
                hasRecommendations: false,
                triggerText: ""
            };
        }
        const detectedTests = [];
        const hasRecommendationLanguage = this.recommendationTriggers.some((trigger)=>trigger.test(thoughtText));
        if (!hasRecommendationLanguage) {
            return {
                detectedTests: [],
                hasRecommendations: false,
                triggerText: ""
            };
        }
        Object.entries(this.testPatterns).forEach((param)=>{
            let [category, patterns] = param;
            patterns.forEach((param)=>{
                let { pattern, type } = param;
                const match = thoughtText.match(pattern);
                if (match) {
                    detectedTests.push({
                        type,
                        category: category,
                        confidence: 0.85,
                        originalText: match[0]
                    });
                }
            });
        });
        const unique = this.deduplicateTests(detectedTests);
        return {
            detectedTests: unique,
            hasRecommendations: unique.length > 0,
            triggerText: thoughtText.slice(0, 200)
        };
    }
    deduplicateTests(tests) {
        const unique = [];
        tests.forEach((test)=>{
            const existingIndex = unique.findIndex((t)=>t.type === test.type);
            if (existingIndex === -1) {
                unique.push(test);
            } else if (test.confidence > unique[existingIndex].confidence) {
                unique[existingIndex] = test;
            }
        });
        return unique;
    }
    getTestCategoryIcon(category) {
        const icons = {
            imaging: "🩻",
            lab: "🧪",
            special: "🔬",
            other: "📋"
        };
        return icons[category] || "📋";
    }
    getTestCategoryColor(category) {
        const colors = {
            imaging: "text-blue-600",
            lab: "text-green-600",
            special: "text-purple-600",
            other: "text-gray-600"
        };
        return colors[category] || "text-gray-600";
    }
    constructor(){
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "testPatterns", {
            imaging: [
                {
                    pattern: /\b(?:CT|CAT)\s+scan\b/i,
                    type: "CT Scan"
                },
                {
                    pattern: /\bMRI\s+(?:scan|imaging)\b/i,
                    type: "MRI"
                },
                {
                    pattern: /\bX-?ray\b/i,
                    type: "X-Ray"
                },
                {
                    pattern: /\bchest\s+X-?ray\b/i,
                    type: "Chest X-Ray"
                },
                {
                    pattern: /\bultrasound\b/i,
                    type: "Ultrasound"
                },
                {
                    pattern: /\bradiology\s+(?:report|study|exam)\b/i,
                    type: "Radiology Report"
                },
                {
                    pattern: /\bimaging\s+(?:studies|tests)\b/i,
                    type: "Imaging Studies"
                },
                {
                    pattern: /\bPET\s+scan\b/i,
                    type: "PET Scan"
                },
                {
                    pattern: /\bMammogram\b/i,
                    type: "Mammogram"
                },
                {
                    pattern: /\bBone\s+scan\b/i,
                    type: "Bone Scan"
                }
            ],
            lab: [
                {
                    pattern: /\b(?:blood\s+)?test\b/i,
                    type: "Blood Test"
                },
                {
                    pattern: /\bCBC\b/i,
                    type: "Complete Blood Count (CBC)"
                },
                {
                    pattern: /\bcomplete\s+blood\s+count\b/i,
                    type: "Complete Blood Count (CBC)"
                },
                {
                    pattern: /\bBMP\b/i,
                    type: "Basic Metabolic Panel"
                },
                {
                    pattern: /\bCMP\b/i,
                    type: "Comprehensive Metabolic Panel"
                },
                {
                    pattern: /\bmetabolic\s+panel\b/i,
                    type: "Metabolic Panel"
                },
                {
                    pattern: /\bthorough\s+workup\b/i,
                    type: "Comprehensive Lab Workup"
                },
                {
                    pattern: /\blab\s+(?:tests|workup)\b/i,
                    type: "Laboratory Tests"
                },
                {
                    pattern: /\burinalysis\b/i,
                    type: "Urinalysis"
                },
                {
                    pattern: /\b(?:liver|hepatic)\s+function\s+test\b/i,
                    type: "Liver Function Test"
                },
                {
                    pattern: /\b(?:kidney|renal)\s+function\s+test\b/i,
                    type: "Kidney Function Test"
                },
                {
                    pattern: /\bthyroid\s+(?:function\s+)?test\b/i,
                    type: "Thyroid Function Test"
                },
                {
                    pattern: /\bglucose\s+(?:test|level)\b/i,
                    type: "Glucose Test"
                },
                {
                    pattern: /\bcholesterol\s+(?:test|panel)\b/i,
                    type: "Cholesterol Panel"
                },
                {
                    pattern: /\bcoagulation\s+(?:test|panel)\b/i,
                    type: "Coagulation Panel"
                },
                {
                    pattern: /\bsputum\s+culture\b/i,
                    type: "Sputum Culture"
                }
            ],
            special: [
                {
                    pattern: /\b(?:neurological|neuro)\s+(?:exam|assessment|evaluation)\b/i,
                    type: "Neurological Exam"
                },
                {
                    pattern: /\bECG\b/i,
                    type: "Electrocardiogram (ECG)"
                },
                {
                    pattern: /\bEKG\b/i,
                    type: "Electrocardiogram (EKG)"
                },
                {
                    pattern: /\bEEG\b/i,
                    type: "Electroencephalogram (EEG)"
                },
                {
                    pattern: /\bpathology\s+(?:report|study)\b/i,
                    type: "Pathology Report"
                },
                {
                    pattern: /\bendoscopy\b/i,
                    type: "Endoscopy"
                },
                {
                    pattern: /\bcolonoscopy\b/i,
                    type: "Colonoscopy"
                },
                {
                    pattern: /\b(?:pulmonary|lung)\s+function\s+test\b/i,
                    type: "Pulmonary Function Test"
                },
                {
                    pattern: /\bpulmonary\s+function\s+tests\b/i,
                    type: "Pulmonary Function Tests"
                },
                {
                    pattern: /\b(?:cardiac|stress)\s+test\b/i,
                    type: "Cardiac Stress Test"
                },
                {
                    pattern: /\b(?:cardiac\s+)?troponin\b/i,
                    type: "Cardiac Troponin"
                },
                {
                    pattern: /\bcardiac\s+biomarkers\b/i,
                    type: "Cardiac Biomarkers"
                },
                {
                    pattern: /\bcardiac\s+enzymes\b/i,
                    type: "Cardiac Enzymes"
                },
                {
                    pattern: /\b(?:allergy|skin)\s+test\b/i,
                    type: "Allergy Test"
                }
            ],
            other: [
                {
                    pattern: /\b(?:biopsy|tissue\s+sample)\b/i,
                    type: "Biopsy"
                },
                {
                    pattern: /\b(?:culture|microbiology)\s+(?:test|study)\b/i,
                    type: "Microbiology Culture"
                },
                {
                    pattern: /\b(?:genetic|DNA)\s+test\b/i,
                    type: "Genetic Test"
                },
                {
                    pattern: /\b(?:drug|medication)\s+level\b/i,
                    type: "Drug Level Test"
                }
            ]
        });
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(this, "recommendationTriggers", [
            /\b(?:recommend|suggest|order|request|need|require|indicate|warrant)\b/i,
            /\b(?:should|must|ought\s+to|would\s+benefit\s+from)\b/i,
            /\b(?:consider|evaluate|assess|investigate)\b/i,
            /\b(?:rule\s+out|exclude|confirm|diagnose)\b/i,
            /\b(?:will\s+consider|will\s+order|will\s+request)\b/i,
            /\b(?:important\s+to|essential\s+to|necessary\s+to)\b/i,
            /\b(?:guide\s+further|further\s+evaluation)\b/i,
            /\b(?:thorough\s+workup|comprehensive\s+workup)\b/i,
            /suggestedtests?:/i
        ]);
    }
}
const reportDetectionService = new ReportDetectionService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/medprep-shadow/services/parallel-report-generation.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Service to generate multiple medical test reports in parallel
 */ __turbopack_context__.s([
    "ParallelReportGenerationService",
    ()=>ParallelReportGenerationService,
    "parallelReportGenerationService",
    ()=>parallelReportGenerationService
]);
class ParallelReportGenerationService {
    /**
   * Generate multiple reports in parallel using the existing generate-report API
   */ async generateReportsFromTests(testNames, patientInfo, conversation, doctorThoughts, differentialDiagnosis, soapNote, currentCase, onProgress) {
        try {
            if (testNames.length === 0) {
                return [];
            }
            const total = testNames.length;
            let completed = 0;
            // Generate all reports in parallel
            const reportPromises = testNames.map(async (testType)=>{
                try {
                    var _doctorThoughts_;
                    const response = await fetch('/api/learning/generate-report', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            requestedReports: [
                                testType
                            ],
                            currentCase: currentCase,
                            patientInfo: patientInfo,
                            doctorThought: (doctorThoughts === null || doctorThoughts === void 0 ? void 0 : (_doctorThoughts_ = doctorThoughts[doctorThoughts.length - 1]) === null || _doctorThoughts_ === void 0 ? void 0 : _doctorThoughts_.thought) || '',
                            conversationContext: conversation,
                            soapNote: soapNote,
                            differentialDiagnosis: differentialDiagnosis
                        })
                    });
                    completed++;
                    if (onProgress) {
                        onProgress({
                            total,
                            completed,
                            current: testType,
                            percentage: completed / total * 100
                        });
                    }
                    if (!response.ok) {
                        throw new Error("Failed to generate ".concat(testType, " report"));
                    }
                    const data = await response.json();
                    if (data.success && data.reports && data.reports.length > 0) {
                        return {
                            success: true,
                            testType: testType,
                            report: data.reports[0]
                        };
                    } else {
                        throw new Error("No report data received for ".concat(testType));
                    }
                } catch (error) {
                    console.error("❌ [PARALLEL REPORTS] Error generating ".concat(testType, ":"), error);
                    completed++;
                    if (onProgress) {
                        onProgress({
                            total,
                            completed,
                            current: testType,
                            percentage: completed / total * 100
                        });
                    }
                    return {
                        success: false,
                        testType: testType,
                        error: error instanceof Error ? error.message : 'Unknown error'
                    };
                }
            });
            // Wait for all reports to complete
            const results = await Promise.all(reportPromises);
            return results;
        } catch (error) {
            console.error('❌ [PARALLEL REPORTS] Fatal error in parallel generation:', error);
            return [];
        }
    }
    /**
   * Legacy method for backward compatibility with existing code
   */ async generateReports(detectedTests, patientInfo, conversation, currentDoctorThought, caseId, onProgress) {
        const testNames = detectedTests.map((test)=>test.type);
        return this.generateReportsFromTests(testNames, patientInfo, conversation, [
            {
                thought: currentDoctorThought
            }
        ], [], '', {
            id: caseId
        }, onProgress);
    }
}
const parallelReportGenerationService = new ParallelReportGenerationService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/medprep-shadow/services/duplicate-test-prevention.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "duplicateTestPreventionService",
    ()=>duplicateTestPreventionService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/@swc/helpers/esm/_define_property.js [client] (ecmascript)");
;
class DuplicateTestPreventionService {
    static getInstance() {
        if (!DuplicateTestPreventionService.instance) {
            DuplicateTestPreventionService.instance = new DuplicateTestPreventionService();
        }
        return DuplicateTestPreventionService.instance;
    }
    async checkForDuplicate(_request) {
        return {
            isDuplicate: false,
            shouldProceed: true
        };
    }
    generateDuplicateTestNote(testType, existingReport) {
        const when = existingReport.timestamp ? new Date(existingReport.timestamp).toLocaleDateString() : "prior visit";
        return "[SYSTEM NOTE: ".concat(testType, " report already available from ").concat(when, ".]");
    }
}
(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f40$swc$2f$helpers$2f$esm$2f$_define_property$2e$js__$5b$client$5d$__$28$ecmascript$29$__["_"])(DuplicateTestPreventionService, "instance", void 0);
const duplicateTestPreventionService = DuplicateTestPreventionService.getInstance();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/api/safe-client-fetch.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "safeClientFetch",
    ()=>safeClientFetch
]);
async function safeClientFetch(input, init) {
    var _init_timeoutMs;
    const timeoutMs = (_init_timeoutMs = init === null || init === void 0 ? void 0 : init.timeoutMs) !== null && _init_timeoutMs !== void 0 ? _init_timeoutMs : 25_000;
    const controller = new AbortController();
    const timer = setTimeout(()=>controller.abort(), timeoutMs);
    const parentSignal = init === null || init === void 0 ? void 0 : init.signal;
    const onParentAbort = ()=>controller.abort();
    parentSignal === null || parentSignal === void 0 ? void 0 : parentSignal.addEventListener("abort", onParentAbort);
    try {
        const response = await fetch(input, {
            ...init,
            signal: controller.signal
        });
        return {
            ok: true,
            response
        };
    } catch (e) {
        if (e instanceof Error && e.name === "AbortError") {
            return {
                ok: false,
                error: (parentSignal === null || parentSignal === void 0 ? void 0 : parentSignal.aborted) ? "aborted" : "timeout"
            };
        }
        return {
            ok: false,
            error: "network"
        };
    } finally{
        clearTimeout(timer);
        parentSignal === null || parentSignal === void 0 ? void 0 : parentSignal.removeEventListener("abort", onParentAbort);
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/medprep-shadow/services/conversation-termination.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ConversationTerminationService",
    ()=>ConversationTerminationService,
    "conversationTerminationService",
    ()=>conversationTerminationService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$safe$2d$client$2d$fetch$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/api/safe-client-fetch.ts [client] (ecmascript)");
;
function trimHistoryForTerminationCheck(history) {
    let maxMessages = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 14;
    if (!Array.isArray(history)) return [];
    return history.slice(-maxMessages);
}
class ConversationTerminationService {
    async shouldTerminateConversation(context) {
        try {
            const fetched = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$safe$2d$client$2d$fetch$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["safeClientFetch"])("/api/learning/check-termination", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    caseId: context.caseId,
                    disease: context.disease,
                    symptoms: context.symptoms,
                    patientProfile: context.patientProfile,
                    conversationHistory: trimHistoryForTerminationCheck(context.conversationHistory),
                    mode: context.mode,
                    isFollowUp: context.isFollowUp
                }),
                timeoutMs: 12_000
            });
            if (!fetched.ok) {
                throw new Error("Termination check unavailable (".concat(fetched.error, ")"));
            }
            const response = fetched.response;
            if (!response.ok) {
                throw new Error("Failed to check conversation termination");
            }
            const data = await response.json();
            if (data.success) {
                return {
                    shouldTerminate: data.shouldTerminate,
                    diagnosticClarity: data.diagnosticClarity,
                    reasoning: data.reasoning,
                    confidence: data.confidence
                };
            } else {
                throw new Error('API returned unsuccessful response');
            }
        } catch (e) {
            var _context_conversationHistory;
            // Fallback to conservative estimate - don't terminate prematurely
            const conversationLength = ((_context_conversationHistory = context.conversationHistory) === null || _context_conversationHistory === void 0 ? void 0 : _context_conversationHistory.length) || 0;
            return {
                shouldTerminate: false,
                diagnosticClarity: "insufficient",
                reasoning: "AI evaluation failed - continuing conversation (".concat(conversationLength, " exchanges so far)"),
                confidence: 0.5
            };
        }
    }
}
const conversationTerminationService = new ConversationTerminationService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/medprep-shadow/shadow-medprep-db-sync.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "appendShadowMedprepConversationMessages",
    ()=>appendShadowMedprepConversationMessages,
    "applyFollowUpConversationResume",
    ()=>applyFollowUpConversationResume,
    "buildManualConversationStatesFromSession",
    ()=>buildManualConversationStatesFromSession,
    "buildShadowProgressPayload",
    ()=>buildShadowProgressPayload,
    "buildShadowTurnSnapshotUpToIndex",
    ()=>buildShadowTurnSnapshotUpToIndex,
    "buildShadowTurnsByDoctorIndex",
    ()=>buildShadowTurnsByDoctorIndex,
    "clampSupervisorInterventions",
    ()=>clampSupervisorInterventions,
    "createShadowMedprepSession",
    ()=>createShadowMedprepSession,
    "dedupeShadowConversationMessages",
    ()=>dedupeShadowConversationMessages,
    "formatSessionDoctorThoughts",
    ()=>formatSessionDoctorThoughts,
    "hydrateShadowSessionFromMedprepMetadata",
    ()=>hydrateShadowSessionFromMedprepMetadata,
    "mapMedprepApiMessagesToShadowConversation",
    ()=>mapMedprepApiMessagesToShadowConversation,
    "mergeShadowSessionFields",
    ()=>mergeShadowSessionFields,
    "mergeShadowSupervisorInterventions",
    ()=>mergeShadowSupervisorInterventions,
    "normalizeShadowSessionPhase",
    ()=>normalizeShadowSessionPhase,
    "parseShadowProgressFromMetadata",
    ()=>parseShadowProgressFromMetadata,
    "parseShadowSupervisorInterventionsFromMetadata",
    ()=>parseShadowSupervisorInterventionsFromMetadata,
    "patchShadowMedprepConversationProgress",
    ()=>patchShadowMedprepConversationProgress,
    "splitFollowUpMessagesFromAll",
    ()=>splitFollowUpMessagesFromAll,
    "syncSupervisorInterventionsToMedprepMessages",
    ()=>syncSupervisorInterventionsToMedprepMessages,
    "unionSupervisorInterventions",
    ()=>unionSupervisorInterventions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/frontent-next/node_modules/next/dist/build/polyfills/process.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$safe$2d$client$2d$fetch$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/api/safe-client-fetch.ts [client] (ecmascript)");
;
async function createShadowMedprepSession(opts) {
    var _data_conversation;
    const caseId = String(opts.caseId).trim();
    if (!caseId) {
        return {
            ok: false,
            status: 400,
            message: "caseId is required"
        };
    }
    const mc = opts.medicalCase;
    var _mc_disease;
    const titleSource = mc.title != null && String(mc.title).trim() !== "" ? String(mc.title) : String((_mc_disease = mc.disease) !== null && _mc_disease !== void 0 ? _mc_disease : caseId);
    const caseTitle = titleSource.slice(0, 255);
    const res = await fetch("/api/conversations", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            userId: opts.userId,
            caseId,
            mode: "SHADOW",
            caseTitle,
            ...opts.isGeneratedCase === true ? {
                isGeneratedCase: true
            } : {},
            caseSnapshot: {
                id: mc.id,
                disease: mc.disease,
                specialty: mc.specialty
            }
        })
    });
    const raw = await res.text().catch(()=>"");
    let data = null;
    try {
        data = (raw === null || raw === void 0 ? void 0 : raw.trim()) ? JSON.parse(raw) : null;
    } catch (e) {
        data = null;
    }
    if (!res.ok) {
        const message = data && (data.message || data.error) || raw.slice(0, 400) || "Request failed (".concat(res.status, ")");
        return {
            ok: false,
            status: res.status,
            message: String(message)
        };
    }
    var _data_conversation_id;
    const id = data && typeof data === "object" ? (_data_conversation_id = (_data_conversation = data.conversation) === null || _data_conversation === void 0 ? void 0 : _data_conversation.id) !== null && _data_conversation_id !== void 0 ? _data_conversation_id : data.id : undefined;
    if (!id) {
        return {
            ok: false,
            status: 502,
            message: "Missing conversation id in API response"
        };
    }
    return {
        ok: true,
        conversationId: String(id)
    };
}
const MAX_SHADOW_THOUGHT_CHARS = 24_000;
const MAX_SHADOW_DD_ITEMS = 24;
const MAX_SHADOW_INTERVENTIONS = 48;
const MAX_SHADOW_INTERVENTION_FIELD = 4000;
function normalizeInterventionRole(raw) {
    const r = String(raw !== null && raw !== void 0 ? raw : "").toLowerCase();
    if (r === "student") return "student";
    if (r === "patient") return "patient";
    return "doctor";
}
function clampSupervisorInterventions(raw) {
    if (!Array.isArray(raw)) return [];
    const out = [];
    for(let i = 0; i < raw.length && out.length < MAX_SHADOW_INTERVENTIONS; i++){
        const item = raw[i];
        if (!item || typeof item !== "object" || Array.isArray(item)) continue;
        const o = item;
        var _o_question;
        const question = String((_o_question = o.question) !== null && _o_question !== void 0 ? _o_question : "").slice(0, MAX_SHADOW_INTERVENTION_FIELD);
        var _o_reason;
        const reason = String((_o_reason = o.reason) !== null && _o_reason !== void 0 ? _o_reason : "").slice(0, MAX_SHADOW_INTERVENTION_FIELD);
        var _o_content;
        const content = String((_o_content = o.content) !== null && _o_content !== void 0 ? _o_content : "").slice(0, MAX_SHADOW_INTERVENTION_FIELD);
        if (!reason.trim() && !content.trim()) continue;
        const timestamp = typeof o.timestamp === "string" && o.timestamp ? o.timestamp : new Date().toISOString();
        out.push({
            id: typeof o.id === "string" && o.id ? o.id.slice(0, 120) : "intervention-restored-".concat(i),
            timestamp,
            role: normalizeInterventionRole(o.role),
            question,
            ...typeof o.messageId === "string" && o.messageId ? {
                messageId: o.messageId.slice(0, 120)
            } : {},
            reason: reason || "Supervisor flag",
            content: content || "Continue with clinically relevant questions."
        });
    }
    return out;
}
function parseShadowSupervisorInterventionsFromMetadata(convMetadata) {
    const meta = convMetadata && typeof convMetadata === "object" && !Array.isArray(convMetadata) ? convMetadata : {};
    return clampSupervisorInterventions(meta.shadowSupervisorInterventions);
}
function parseSupervisorInterventionFromMessageMetadata(raw, fallback) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
    const o = raw;
    var _o_reason;
    const reason = String((_o_reason = o.reason) !== null && _o_reason !== void 0 ? _o_reason : "").trim();
    var _o_content;
    const content = String((_o_content = o.content) !== null && _o_content !== void 0 ? _o_content : "").trim();
    if (!reason && !content) return undefined;
    return {
        id: typeof o.id === "string" && o.id ? o.id : "intervention-msg-".concat(Date.now()),
        timestamp: typeof o.timestamp === "string" && o.timestamp ? o.timestamp : new Date().toISOString(),
        role: "student",
        question: fallback.question,
        ...fallback.messageId ? {
            messageId: fallback.messageId
        } : {},
        reason: reason || "Supervisor flag",
        content: content || "Continue with clinically relevant questions."
    };
}
function findSupervisorInterventionForStudentMessage(session, message) {
    const list = clampSupervisorInterventions(session.supervisorInterventions);
    var _message_content;
    const q = String((_message_content = message.content) !== null && _message_content !== void 0 ? _message_content : "").trim();
    return list.find((iv)=>{
        var _iv_question;
        return message.id && iv.messageId === message.id || String((_iv_question = iv.question) !== null && _iv_question !== void 0 ? _iv_question : "").trim() === q;
    });
}
function supervisorInterventionToMessageMetadata(iv) {
    return {
        supervisorIntervention: {
            id: iv.id,
            timestamp: iv.timestamp,
            reason: iv.reason,
            content: iv.content
        }
    };
}
function mergeShadowSupervisorInterventions(existing, added) {
    const prev = clampSupervisorInterventions(existing);
    if (prev.some((p)=>p.id === added.id)) return prev;
    const next = [
        ...prev,
        added
    ];
    if (next.length > MAX_SHADOW_INTERVENTIONS) {
        return next.slice(next.length - MAX_SHADOW_INTERVENTIONS);
    }
    return next;
}
function unionSupervisorInterventions() {
    for(var _len = arguments.length, lists = new Array(_len), _key = 0; _key < _len; _key++){
        lists[_key] = arguments[_key];
    }
    const byId = new Map();
    for (const list of lists){
        for (const item of clampSupervisorInterventions(list)){
            byId.set(item.id, item);
        }
    }
    return Array.from(byId.values()).sort((a, b)=>new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
}
function dedupeShadowConversationMessages(messages) {
    if (!messages.length) return messages;
    const out = [
        messages[0]
    ];
    for(let i = 1; i < messages.length; i++){
        const cur = messages[i];
        const prev = out[out.length - 1];
        const sameRole = prev.role === cur.role;
        var _prev_content, _cur_content;
        const sameContent = String((_prev_content = prev.content) !== null && _prev_content !== void 0 ? _prev_content : "").trim() === String((_cur_content = cur.content) !== null && _cur_content !== void 0 ? _cur_content : "").trim();
        if (sameRole && sameContent) continue;
        out.push(cur);
    }
    return out;
}
function formatSessionDoctorThoughts(raw) {
    if (!Array.isArray(raw)) return [];
    return raw.map((item)=>{
        const t = item;
        var _t_content, _ref;
        const thought = String((_ref = (_t_content = t.content) !== null && _t_content !== void 0 ? _t_content : t.thought) !== null && _ref !== void 0 ? _ref : "").trim();
        if (!thought) return null;
        var _t_timestamp, _ref1;
        return {
            time: String((_ref1 = (_t_timestamp = t.timestamp) !== null && _t_timestamp !== void 0 ? _t_timestamp : t.time) !== null && _ref1 !== void 0 ? _ref1 : new Date().toISOString()),
            thought,
            ...typeof t.apiTime === "number" ? {
                apiTime: t.apiTime
            } : {}
        };
    }).filter((x)=>x != null);
}
function buildShadowTurnSnapshotUpToIndex(conv, endIdx, turnMap) {
    let fallbackThoughts = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : [], fallbackDiagnosis = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : [];
    const thoughts = [];
    let diagnosis = [
        ...fallbackDiagnosis
    ];
    let doctorIdx = 0;
    for(let j = 0; j <= endIdx && j < conv.length; j++){
        var _fromMsg_doctorThought;
        const msg = conv[j];
        var _msg_role;
        if (String((_msg_role = msg.role) !== null && _msg_role !== void 0 ? _msg_role : "").toLowerCase() !== "doctor") continue;
        const fromMsg = msg.shadowTurn;
        const fromMap = turnMap === null || turnMap === void 0 ? void 0 : turnMap[String(doctorIdx)];
        var _ref;
        const thoughtText = (_ref = (fromMsg === null || fromMsg === void 0 ? void 0 : (_fromMsg_doctorThought = fromMsg.doctorThought) === null || _fromMsg_doctorThought === void 0 ? void 0 : _fromMsg_doctorThought.trim()) || (typeof (fromMap === null || fromMap === void 0 ? void 0 : fromMap.doctorThought) === "string" ? fromMap.doctorThought.trim() : "")) !== null && _ref !== void 0 ? _ref : "";
        if (thoughtText) {
            thoughts.push({
                time: new Date(msg.timestamp).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: false
                }),
                thought: thoughtText
            });
        }
        var _fromMsg_differentialDiagnosis;
        const ddRaw = (_fromMsg_differentialDiagnosis = fromMsg === null || fromMsg === void 0 ? void 0 : fromMsg.differentialDiagnosis) !== null && _fromMsg_differentialDiagnosis !== void 0 ? _fromMsg_differentialDiagnosis : Array.isArray(fromMap === null || fromMap === void 0 ? void 0 : fromMap.differentialDiagnosis) ? fromMap.differentialDiagnosis : undefined;
        if (ddRaw === null || ddRaw === void 0 ? void 0 : ddRaw.length) {
            const clamped = clampDifferentialDiagnosisRaw(ddRaw);
            if (clamped.length) diagnosis = recordsToDdItems(clamped);
        }
        doctorIdx++;
    }
    if (!thoughts.length && fallbackThoughts.length) {
        let doctorsSeen = 0;
        for(let j = 0; j <= endIdx && j < conv.length; j++){
            var _conv_j;
            var _conv_j_role;
            if (String((_conv_j_role = (_conv_j = conv[j]) === null || _conv_j === void 0 ? void 0 : _conv_j.role) !== null && _conv_j_role !== void 0 ? _conv_j_role : "").toLowerCase() === "doctor") doctorsSeen++;
        }
        return {
            thoughts: fallbackThoughts.slice(0, Math.max(doctorsSeen, 1)),
            diagnosis
        };
    }
    return {
        thoughts,
        diagnosis
    };
}
function buildManualConversationStatesFromSession(session, opts) {
    var _session_conversation;
    const conv = (_session_conversation = session.conversation) !== null && _session_conversation !== void 0 ? _session_conversation : [];
    const turnMap = session.shadowTurnsByDoctorIndex;
    const fallbackThoughts = formatSessionDoctorThoughts(session.doctorThoughts);
    var _session_differentialDiagnosis;
    const fallbackDiagnosis = (_session_differentialDiagnosis = session.differentialDiagnosis) !== null && _session_differentialDiagnosis !== void 0 ? _session_differentialDiagnosis : [];
    const states = [];
    if (!(opts === null || opts === void 0 ? void 0 : opts.skipEmptyInitialState)) {
        var _conv_;
        var _conv__timestamp;
        states.push({
            messages: [],
            thoughts: [],
            diagnosis: fallbackDiagnosis,
            timestamp: (_conv__timestamp = (_conv_ = conv[0]) === null || _conv_ === void 0 ? void 0 : _conv_.timestamp) !== null && _conv__timestamp !== void 0 ? _conv__timestamp : new Date().toISOString()
        });
    }
    for(let i = 0; i < conv.length; i++){
        var _conv_i;
        const { thoughts, diagnosis } = buildShadowTurnSnapshotUpToIndex(conv, i, turnMap, fallbackThoughts, fallbackDiagnosis);
        var _conv_i_timestamp;
        states.push({
            messages: conv.slice(0, i + 1),
            thoughts,
            diagnosis,
            timestamp: (_conv_i_timestamp = (_conv_i = conv[i]) === null || _conv_i === void 0 ? void 0 : _conv_i.timestamp) !== null && _conv_i_timestamp !== void 0 ? _conv_i_timestamp : new Date().toISOString()
        });
    }
    return states;
}
function normalizeShadowSessionPhase(raw) {
    const p = String(raw !== null && raw !== void 0 ? raw : "").trim().toLowerCase().replace(/_/g, "-");
    if (p === "follow-up" || p === "followup") return "follow-up";
    if (p === "initial") return "initial";
    return undefined;
}
function splitFollowUpMessagesFromAll(allMessages, hints) {
    var _hints_initialSessionSnapshot;
    var _normalizeShadowSessionPhase;
    const phase = (_normalizeShadowSessionPhase = normalizeShadowSessionPhase(hints.sessionPhase)) !== null && _normalizeShadowSessionPhase !== void 0 ? _normalizeShadowSessionPhase : hints.initialSessionSnapshot && typeof hints.initialMessageCount === "number" && hints.initialMessageCount > 0 ? "follow-up" : undefined;
    if (phase !== "follow-up") return dedupeShadowConversationMessages(allMessages);
    const greetingIdx = allMessages.findIndex((m)=>{
        var _m_id;
        const id = String((_m_id = m.id) !== null && _m_id !== void 0 ? _m_id : "");
        const tagged = m.isFollowUp;
        return id.startsWith("follow-up-greeting") || tagged === true;
    });
    if (greetingIdx >= 0) {
        return dedupeShadowConversationMessages(allMessages.slice(greetingIdx));
    }
    const metaCount = typeof hints.initialMessageCount === "number" && hints.initialMessageCount > 0 ? Math.floor(hints.initialMessageCount) : undefined;
    if (metaCount != null && allMessages.length > metaCount) {
        return dedupeShadowConversationMessages(allMessages.slice(metaCount));
    }
    const snapConv = (_hints_initialSessionSnapshot = hints.initialSessionSnapshot) === null || _hints_initialSessionSnapshot === void 0 ? void 0 : _hints_initialSessionSnapshot.conversation;
    const snapLen = Array.isArray(snapConv) ? snapConv.length : 0;
    if (snapLen > 0 && allMessages.length > snapLen) {
        return dedupeShadowConversationMessages(allMessages.slice(snapLen));
    }
    return dedupeShadowConversationMessages(allMessages);
}
function parseShadowProgressFromMetadata(convMetadata) {
    const meta = convMetadata && typeof convMetadata === "object" && !Array.isArray(convMetadata) ? convMetadata : {};
    const shadowProgress = meta.shadowProgress;
    if (!shadowProgress || typeof shadowProgress !== "object" || Array.isArray(shadowProgress)) {
        return null;
    }
    const sp = shadowProgress;
    const sessionPhase = normalizeShadowSessionPhase(sp.sessionPhase);
    const initialMessageCount = typeof sp.initialMessageCount === "number" && Number.isFinite(sp.initialMessageCount) ? Math.max(0, Math.floor(sp.initialMessageCount)) : undefined;
    const snap = sp.initialSessionSnapshot;
    const initialSessionSnapshot = snap && typeof snap === "object" && !Array.isArray(snap) ? snap : undefined;
    return {
        caseId: sp.caseId != null ? String(sp.caseId) : undefined,
        disease: sp.disease != null ? String(sp.disease) : undefined,
        conversationLength: typeof sp.conversationLength === "number" ? sp.conversationLength : undefined,
        isComplete: sp.isComplete === true,
        diagnosisReady: sp.diagnosisReady === true,
        sessionPhase,
        initialMessageCount,
        initialSessionSnapshot,
        soapNote: typeof sp.soapNote === "string" ? sp.soapNote : undefined,
        prescription: typeof sp.prescription === "string" ? sp.prescription : undefined,
        updatedAt: typeof sp.updatedAt === "string" ? sp.updatedAt : undefined
    };
}
function buildShadowProgressPayload(session, extras) {
    var _session_conversation;
    var _session_conversation_length, _session_shadowPhase, _ref, _session_shadowInitialMessageCount, _session_shadowInitialSnapshot, _session_shadowSoapNote, _session_shadowPrescription;
    return {
        caseId: session.caseId,
        disease: session.disease,
        conversationLength: (_session_conversation_length = (_session_conversation = session.conversation) === null || _session_conversation === void 0 ? void 0 : _session_conversation.length) !== null && _session_conversation_length !== void 0 ? _session_conversation_length : 0,
        isComplete: Boolean(session.isComplete),
        diagnosisReady: Boolean(session.diagnosisReady),
        sessionPhase: (_ref = (_session_shadowPhase = session.shadowPhase) !== null && _session_shadowPhase !== void 0 ? _session_shadowPhase : extras === null || extras === void 0 ? void 0 : extras.sessionPhase) !== null && _ref !== void 0 ? _ref : "initial",
        initialMessageCount: (_session_shadowInitialMessageCount = session.shadowInitialMessageCount) !== null && _session_shadowInitialMessageCount !== void 0 ? _session_shadowInitialMessageCount : extras === null || extras === void 0 ? void 0 : extras.initialMessageCount,
        initialSessionSnapshot: (_session_shadowInitialSnapshot = session.shadowInitialSnapshot) !== null && _session_shadowInitialSnapshot !== void 0 ? _session_shadowInitialSnapshot : extras === null || extras === void 0 ? void 0 : extras.initialSessionSnapshot,
        soapNote: (_session_shadowSoapNote = session.shadowSoapNote) !== null && _session_shadowSoapNote !== void 0 ? _session_shadowSoapNote : extras === null || extras === void 0 ? void 0 : extras.soapNote,
        prescription: (_session_shadowPrescription = session.shadowPrescription) !== null && _session_shadowPrescription !== void 0 ? _session_shadowPrescription : extras === null || extras === void 0 ? void 0 : extras.prescription,
        updatedAt: new Date().toISOString(),
        ...extras
    };
}
function applyFollowUpConversationResume(session, allMessages, convMetadata) {
    const sp = parseShadowProgressFromMetadata(convMetadata);
    var _sp_sessionPhase, _ref;
    const phase = (_ref = (_sp_sessionPhase = sp === null || sp === void 0 ? void 0 : sp.sessionPhase) !== null && _sp_sessionPhase !== void 0 ? _sp_sessionPhase : normalizeShadowSessionPhase(session.shadowPhase)) !== null && _ref !== void 0 ? _ref : (sp === null || sp === void 0 ? void 0 : sp.initialSessionSnapshot) && sp.initialMessageCount != null ? "follow-up" : undefined;
    if (phase !== "follow-up") {
        return allMessages;
    }
    session.shadowPhase = "follow-up";
    var _sp_initialMessageCount;
    session.shadowInitialMessageCount = (_sp_initialMessageCount = sp === null || sp === void 0 ? void 0 : sp.initialMessageCount) !== null && _sp_initialMessageCount !== void 0 ? _sp_initialMessageCount : session.shadowInitialMessageCount;
    var _sp_initialSessionSnapshot;
    session.shadowInitialSnapshot = (_sp_initialSessionSnapshot = sp === null || sp === void 0 ? void 0 : sp.initialSessionSnapshot) !== null && _sp_initialSessionSnapshot !== void 0 ? _sp_initialSessionSnapshot : session.shadowInitialSnapshot;
    var _sp_soapNote;
    session.shadowSoapNote = (_sp_soapNote = sp === null || sp === void 0 ? void 0 : sp.soapNote) !== null && _sp_soapNote !== void 0 ? _sp_soapNote : session.shadowSoapNote;
    var _sp_prescription;
    session.shadowPrescription = (_sp_prescription = sp === null || sp === void 0 ? void 0 : sp.prescription) !== null && _sp_prescription !== void 0 ? _sp_prescription : session.shadowPrescription;
    session.diagnosisReady = (sp === null || sp === void 0 ? void 0 : sp.diagnosisReady) === true;
    var _session_shadowInitialMessageCount, _session_shadowInitialSnapshot;
    const followUpMessages = splitFollowUpMessagesFromAll(allMessages, {
        sessionPhase: "follow-up",
        initialMessageCount: (_session_shadowInitialMessageCount = session.shadowInitialMessageCount) !== null && _session_shadowInitialMessageCount !== void 0 ? _session_shadowInitialMessageCount : sp === null || sp === void 0 ? void 0 : sp.initialMessageCount,
        initialSessionSnapshot: (_session_shadowInitialSnapshot = session.shadowInitialSnapshot) !== null && _session_shadowInitialSnapshot !== void 0 ? _session_shadowInitialSnapshot : sp === null || sp === void 0 ? void 0 : sp.initialSessionSnapshot
    });
    session.conversation = followUpMessages;
    session.lastSyncedMessageCount = session.conversation.length;
    return session.conversation;
}
function mergeShadowSessionFields(incoming, prev) {
    const supervisorInterventions = unionSupervisorInterventions(prev === null || prev === void 0 ? void 0 : prev.supervisorInterventions, incoming.supervisorInterventions);
    var _incoming_conversation;
    const conversation = dedupeShadowConversationMessages((_incoming_conversation = incoming.conversation) !== null && _incoming_conversation !== void 0 ? _incoming_conversation : []);
    var _incoming_shadowPhase, _incoming_shadowInitialMessageCount, _incoming_shadowInitialSnapshot, _incoming_shadowSoapNote, _incoming_shadowPrescription;
    return {
        ...incoming,
        conversation,
        shadowPhase: (_incoming_shadowPhase = incoming.shadowPhase) !== null && _incoming_shadowPhase !== void 0 ? _incoming_shadowPhase : prev === null || prev === void 0 ? void 0 : prev.shadowPhase,
        shadowInitialMessageCount: (_incoming_shadowInitialMessageCount = incoming.shadowInitialMessageCount) !== null && _incoming_shadowInitialMessageCount !== void 0 ? _incoming_shadowInitialMessageCount : prev === null || prev === void 0 ? void 0 : prev.shadowInitialMessageCount,
        shadowInitialSnapshot: (_incoming_shadowInitialSnapshot = incoming.shadowInitialSnapshot) !== null && _incoming_shadowInitialSnapshot !== void 0 ? _incoming_shadowInitialSnapshot : prev === null || prev === void 0 ? void 0 : prev.shadowInitialSnapshot,
        shadowSoapNote: (_incoming_shadowSoapNote = incoming.shadowSoapNote) !== null && _incoming_shadowSoapNote !== void 0 ? _incoming_shadowSoapNote : prev === null || prev === void 0 ? void 0 : prev.shadowSoapNote,
        shadowPrescription: (_incoming_shadowPrescription = incoming.shadowPrescription) !== null && _incoming_shadowPrescription !== void 0 ? _incoming_shadowPrescription : prev === null || prev === void 0 ? void 0 : prev.shadowPrescription,
        ...supervisorInterventions.length ? {
            supervisorInterventions
        } : {}
    };
}
function clampDifferentialDiagnosisRaw(arr) {
    const out = [];
    if (!Array.isArray(arr)) return out;
    for(let i = 0; i < arr.length && out.length < MAX_SHADOW_DD_ITEMS; i++){
        const item = arr[i];
        if (!item || typeof item !== "object" || Array.isArray(item)) continue;
        const o = item;
        const condition = typeof o.condition === "string" ? o.condition.slice(0, 500) : "";
        if (!condition.trim()) continue;
        const record = {
            condition
        };
        if (typeof o.probability === "number" && Number.isFinite(o.probability)) {
            record.probability = o.probability;
        }
        if (typeof o.reason === "string") record.reason = o.reason.slice(0, 2000);
        if (typeof o.category === "string") record.category = o.category;
        if (typeof o.timestamp === "string") record.timestamp = o.timestamp;
        if (typeof o.createdAt === "string") record.createdAt = o.createdAt;
        if (typeof o.apiTime === "number" && Number.isFinite(o.apiTime)) record.apiTime = o.apiTime;
        out.push(record);
    }
    return out;
}
function recordsToDdItems(records) {
    return records.map((r)=>{
        var _r_category;
        const cat = String((_r_category = r.category) !== null && _r_category !== void 0 ? _r_category : "secondary").toLowerCase();
        const allowed = [
            "primary",
            "secondary",
            "rare",
            "rule-out",
            "loading"
        ];
        const category = allowed.includes(cat) ? cat : "secondary";
        var _r_condition;
        return {
            condition: String((_r_condition = r.condition) !== null && _r_condition !== void 0 ? _r_condition : ""),
            probability: typeof r.probability === "number" ? r.probability : 0,
            reason: typeof r.reason === "string" ? r.reason : "",
            category,
            ...typeof r.apiTime === "number" ? {
                apiTime: r.apiTime
            } : {},
            ...typeof r.timestamp === "string" ? {
                timestamp: r.timestamp
            } : {},
            ...typeof r.createdAt === "string" ? {
                createdAt: r.createdAt
            } : {}
        };
    });
}
function parseShadowTurnFromMetadata(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
    const o = raw;
    const doctorThought = typeof o.doctorThought === "string" && o.doctorThought.trim() ? o.doctorThought : undefined;
    let differentialDiagnosis;
    if (Array.isArray(o.differentialDiagnosis)) {
        const clamped = clampDifferentialDiagnosisRaw(o.differentialDiagnosis);
        if (clamped.length) differentialDiagnosis = clamped;
    }
    if (!doctorThought && !(differentialDiagnosis === null || differentialDiagnosis === void 0 ? void 0 : differentialDiagnosis.length)) return undefined;
    return {
        ...doctorThought ? {
            doctorThought
        } : {},
        ...differentialDiagnosis ? {
            differentialDiagnosis
        } : {}
    };
}
function extractDoctorThoughtContent(session, doctorIndex) {
    const arr = session.doctorThoughts;
    if (!Array.isArray(arr) || doctorIndex < 0 || doctorIndex >= arr.length) return "";
    const raw = arr[doctorIndex];
    if (!raw || typeof raw !== "object") return "";
    if ("content" in raw && typeof raw.content === "string") {
        return String(raw.content);
    }
    if ("thought" in raw && typeof raw.thought === "string") {
        return String(raw.thought);
    }
    return "";
}
function countDoctorMessagesBefore(messages, index) {
    let c = 0;
    for(let j = 0; j < index; j++){
        var _messages_j;
        var _messages_j_role;
        if (String((_messages_j_role = (_messages_j = messages[j]) === null || _messages_j === void 0 ? void 0 : _messages_j.role) !== null && _messages_j_role !== void 0 ? _messages_j_role : "").toLowerCase() === "doctor") c++;
    }
    return c;
}
function buildShadowTurnsByDoctorIndex(session) {
    var _session_conversation;
    const msgs = (_session_conversation = session.conversation) !== null && _session_conversation !== void 0 ? _session_conversation : [];
    var _session_differentialDiagnosis;
    const dd = clampDifferentialDiagnosisRaw((_session_differentialDiagnosis = session.differentialDiagnosis) !== null && _session_differentialDiagnosis !== void 0 ? _session_differentialDiagnosis : []);
    const out = {};
    let d = 0;
    for(let i = 0; i < msgs.length; i++){
        var _msgs_i_role;
        if (String((_msgs_i_role = msgs[i].role) !== null && _msgs_i_role !== void 0 ? _msgs_i_role : "").toLowerCase() !== "doctor") continue;
        const thought = extractDoctorThoughtContent(session, d);
        const entry = {};
        if (thought) entry.doctorThought = thought.slice(0, MAX_SHADOW_THOUGHT_CHARS);
        if (dd.length) entry.differentialDiagnosis = dd;
        if (Object.keys(entry).length) out[String(d)] = entry;
        d++;
    }
    if (d === 0 && dd.length) out["0"] = {
        differentialDiagnosis: dd
    };
    return out;
}
function hydrateShadowSessionFromMedprepMetadata(session, conversation, convMetadata) {
    const meta = convMetadata && typeof convMetadata === "object" && !Array.isArray(convMetadata) ? convMetadata : {};
    // Always restore supervisor flags first — doctor-turn hydration can return early below.
    let interventions = parseShadowSupervisorInterventionsFromMetadata(convMetadata);
    for (const msg of conversation){
        var _msg_role;
        if (String((_msg_role = msg.role) !== null && _msg_role !== void 0 ? _msg_role : "").toLowerCase() !== "student") continue;
        const embedded = msg.supervisorIntervention;
        if (embedded) {
            interventions = unionSupervisorInterventions(interventions, embedded);
        }
    }
    if (interventions.length) {
        session.supervisorInterventions = interventions;
    }
    const sp = parseShadowProgressFromMetadata(convMetadata);
    var _sp_sessionPhase;
    const hydratedPhase = (_sp_sessionPhase = sp === null || sp === void 0 ? void 0 : sp.sessionPhase) !== null && _sp_sessionPhase !== void 0 ? _sp_sessionPhase : (sp === null || sp === void 0 ? void 0 : sp.initialSessionSnapshot) && sp.initialMessageCount != null ? "follow-up" : undefined;
    if (hydratedPhase === "follow-up") {
        session.shadowPhase = "follow-up";
        session.shadowInitialMessageCount = sp.initialMessageCount;
        session.shadowInitialSnapshot = sp.initialSessionSnapshot;
        session.shadowSoapNote = sp.soapNote;
        session.shadowPrescription = sp.prescription;
        if (sp.diagnosisReady === true) {
            session.diagnosisReady = true;
        }
    } else if (sp) {
        if (sp.diagnosisReady === true) {
            session.diagnosisReady = true;
        } else if (sp.isComplete === true && session.isComplete !== true) {
            session.diagnosisReady = true;
        }
    }
    const fromMap = meta.shadowTurnsByDoctorIndex;
    if (fromMap && typeof fromMap === "object" && !Array.isArray(fromMap)) {
        const keys = Object.keys(fromMap).map((k)=>Number(k)).filter((n)=>Number.isFinite(n)).sort((a, b)=>a - b);
        if (keys.length > 0) {
            const thoughts = [];
            let lastDd = [];
            for (const k of keys){
                const turn = fromMap[String(k)];
                if (!turn || typeof turn !== "object" || Array.isArray(turn)) continue;
                const t = turn;
                const thought = typeof t.doctorThought === "string" && t.doctorThought.trim() ? t.doctorThought : undefined;
                if (thought) {
                    thoughts.push({
                        id: "shadow-restore-".concat(k, "-").concat(session.id),
                        content: thought,
                        timestamp: new Date().toISOString(),
                        context: "Restored"
                    });
                }
                if (Array.isArray(t.differentialDiagnosis) && t.differentialDiagnosis.length) {
                    lastDd = clampDifferentialDiagnosisRaw(t.differentialDiagnosis);
                }
            }
            if (thoughts.length) session.doctorThoughts = thoughts;
            if (lastDd.length) session.differentialDiagnosis = recordsToDdItems(lastDd);
            session.shadowTurnsByDoctorIndex = fromMap;
            if (thoughts.length || lastDd.length) return;
        }
    }
    const thoughts = [];
    let lastDd = [];
    for (const msg of conversation){
        var _st_doctorThought, _st_differentialDiagnosis;
        var _msg_role1;
        if (String((_msg_role1 = msg.role) !== null && _msg_role1 !== void 0 ? _msg_role1 : "").toLowerCase() !== "doctor") continue;
        const st = msg.shadowTurn;
        const thought = st === null || st === void 0 ? void 0 : (_st_doctorThought = st.doctorThought) === null || _st_doctorThought === void 0 ? void 0 : _st_doctorThought.trim();
        if (thought) {
            thoughts.push({
                id: "shadow-msg-restore-".concat(thoughts.length, "-").concat(session.id),
                content: thought,
                timestamp: msg.timestamp,
                context: "Restored"
            });
        }
        if (st === null || st === void 0 ? void 0 : (_st_differentialDiagnosis = st.differentialDiagnosis) === null || _st_differentialDiagnosis === void 0 ? void 0 : _st_differentialDiagnosis.length) {
            lastDd = clampDifferentialDiagnosisRaw(st.differentialDiagnosis);
        }
    }
    if (thoughts.length) session.doctorThoughts = thoughts;
    if (lastDd.length) session.differentialDiagnosis = recordsToDdItems(lastDd);
    const turnMapFromMsgs = {};
    let doctorIdx = 0;
    for (const msg of conversation){
        var _st_differentialDiagnosis1;
        var _msg_role2;
        if (String((_msg_role2 = msg.role) !== null && _msg_role2 !== void 0 ? _msg_role2 : "").toLowerCase() !== "doctor") continue;
        const st = msg.shadowTurn;
        if ((st === null || st === void 0 ? void 0 : st.doctorThought) || (st === null || st === void 0 ? void 0 : (_st_differentialDiagnosis1 = st.differentialDiagnosis) === null || _st_differentialDiagnosis1 === void 0 ? void 0 : _st_differentialDiagnosis1.length)) {
            var _st_differentialDiagnosis2;
            turnMapFromMsgs[String(doctorIdx)] = {
                ...st.doctorThought ? {
                    doctorThought: st.doctorThought
                } : {},
                ...((_st_differentialDiagnosis2 = st.differentialDiagnosis) === null || _st_differentialDiagnosis2 === void 0 ? void 0 : _st_differentialDiagnosis2.length) ? {
                    differentialDiagnosis: st.differentialDiagnosis
                } : {}
            };
        }
        doctorIdx++;
    }
    if (Object.keys(turnMapFromMsgs).length) {
        var _session_shadowTurnsByDoctorIndex;
        session.shadowTurnsByDoctorIndex = {
            ...(_session_shadowTurnsByDoctorIndex = session.shadowTurnsByDoctorIndex) !== null && _session_shadowTurnsByDoctorIndex !== void 0 ? _session_shadowTurnsByDoctorIndex : {},
            ...turnMapFromMsgs
        };
    }
}
/** Drop adjacent duplicate API rows (double-save / double-submit). */ function collapseAdjacentDuplicateMessages(messages) {
    if (!Array.isArray(messages) || messages.length === 0) return messages;
    const out = [
        messages[0]
    ];
    for(let i = 1; i < messages.length; i++){
        const cur = messages[i];
        const prev = out[out.length - 1];
        var _prev_role;
        const prevRole = String((_prev_role = prev === null || prev === void 0 ? void 0 : prev.role) !== null && _prev_role !== void 0 ? _prev_role : "").toUpperCase();
        var _cur_role;
        const curRole = String((_cur_role = cur === null || cur === void 0 ? void 0 : cur.role) !== null && _cur_role !== void 0 ? _cur_role : "").toUpperCase();
        const sameRole = prevRole === curRole;
        var _prev_content, _cur_content;
        const sameContent = String((_prev_content = prev === null || prev === void 0 ? void 0 : prev.content) !== null && _prev_content !== void 0 ? _prev_content : "").trim() === String((_cur_content = cur === null || cur === void 0 ? void 0 : cur.content) !== null && _cur_content !== void 0 ? _cur_content : "").trim();
        if (sameRole && sameContent) continue;
        out.push(cur);
    }
    return out;
}
function mapMedprepApiMessagesToShadowConversation(rawMessages) {
    const messages = collapseAdjacentDuplicateMessages(Array.isArray(rawMessages) ? rawMessages : []);
    const mapped = messages.map((msg, idx)=>{
        const m = msg;
        var _m_role;
        const roleLower = String((_m_role = m.role) !== null && _m_role !== void 0 ? _m_role : "").toLowerCase().trim();
        const role = roleLower === "patient" ? "patient" : roleLower === "student" ? "student" : "doctor";
        const meta = m.metadata && typeof m.metadata === "object" && !Array.isArray(m.metadata) ? m.metadata : undefined;
        const shadowTurn = (meta === null || meta === void 0 ? void 0 : meta.shadowTurn) != null ? parseShadowTurnFromMetadata(meta.shadowTurn) : undefined;
        const dbId = typeof m.id === "string" && m.id ? m.id : undefined;
        var _m_content;
        const supervisorFromMeta = (meta === null || meta === void 0 ? void 0 : meta.supervisorIntervention) != null ? parseSupervisorInterventionFromMessageMetadata(meta.supervisorIntervention, {
            question: String((_m_content = m.content) !== null && _m_content !== void 0 ? _m_content : ""),
            messageId: dbId
        }) : undefined;
        var _m_createdAt, _m_content1;
        return {
            id: dbId !== null && dbId !== void 0 ? dbId : "m-".concat(idx, "-").concat(String((_m_createdAt = m.createdAt) !== null && _m_createdAt !== void 0 ? _m_createdAt : "")),
            ...dbId ? {
                medprepMessageId: dbId
            } : {},
            role,
            content: String((_m_content1 = m.content) !== null && _m_content1 !== void 0 ? _m_content1 : ""),
            ...(meta === null || meta === void 0 ? void 0 : meta.explanation) != null ? {
                explanation: String(meta.explanation)
            } : {},
            ...shadowTurn ? {
                shadowTurn
            } : {},
            ...supervisorFromMeta ? {
                supervisorIntervention: supervisorFromMeta
            } : {},
            timestamp: typeof m.createdAt === "string" ? m.createdAt : m.createdAt instanceof Date ? m.createdAt.toISOString() : new Date().toISOString()
        };
    });
    return dedupeShadowConversationMessages(mapped);
}
async function appendShadowMedprepConversationMessages(opts) {
    const { userId, conversationId, session } = opts;
    var _session_conversation;
    const msgs = (_session_conversation = session.conversation) !== null && _session_conversation !== void 0 ? _session_conversation : [];
    const n = msgs.length;
    var _session_lastSyncedMessageCount;
    let already = Math.max(0, (_session_lastSyncedMessageCount = session.lastSyncedMessageCount) !== null && _session_lastSyncedMessageCount !== void 0 ? _session_lastSyncedMessageCount : 0);
    if (already > n) {
        session.lastSyncedMessageCount = n;
        already = n;
    }
    let syncedThrough = already;
    for(let i = already; i < n; i++){
        var _payload_message;
        const message = msgs[i];
        const prevMsg = i > 0 ? msgs[i - 1] : undefined;
        var _prevMsg_role, _message_role, _prevMsg_content, _message_content;
        if (prevMsg && String((_prevMsg_role = prevMsg.role) !== null && _prevMsg_role !== void 0 ? _prevMsg_role : "").toLowerCase() === String((_message_role = message.role) !== null && _message_role !== void 0 ? _message_role : "").toLowerCase() && String((_prevMsg_content = prevMsg.content) !== null && _prevMsg_content !== void 0 ? _prevMsg_content : "").trim() === String((_message_content = message.content) !== null && _message_content !== void 0 ? _message_content : "").trim()) {
            syncedThrough = i + 1;
            continue;
        }
        const r = String(message.role || "").toLowerCase();
        const role = r === "patient" ? "PATIENT" : r === "student" ? "STUDENT" : "DOCTOR";
        var _message_content1;
        const body = {
            role,
            content: String((_message_content1 = message.content) !== null && _message_content1 !== void 0 ? _message_content1 : ""),
            isIntervention: false
        };
        const meta = {};
        if (message.explanation) meta.explanation = message.explanation;
        if (role === "DOCTOR") {
            const doctorIdx = countDoctorMessagesBefore(msgs, i);
            const thought = extractDoctorThoughtContent(session, doctorIdx);
            var _session_differentialDiagnosis;
            const dd = clampDifferentialDiagnosisRaw((_session_differentialDiagnosis = session.differentialDiagnosis) !== null && _session_differentialDiagnosis !== void 0 ? _session_differentialDiagnosis : []);
            const shadowTurn = {};
            if (thought) shadowTurn.doctorThought = thought.slice(0, MAX_SHADOW_THOUGHT_CHARS);
            if (dd.length) shadowTurn.differentialDiagnosis = dd;
            if (Object.keys(shadowTurn).length) meta.shadowTurn = shadowTurn;
        }
        if (role === "STUDENT") {
            const iv = findSupervisorInterventionForStudentMessage(session, message);
            if (iv) {
                Object.assign(meta, supervisorInterventionToMessageMetadata(iv));
                body.isIntervention = true;
            }
        }
        if (Object.keys(meta).length) body.metadata = meta;
        const msgFetch = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$safe$2d$client$2d$fetch$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["safeClientFetch"])("/api/conversations/".concat(encodeURIComponent(conversationId), "/messages?userId=").concat(encodeURIComponent(userId)), {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body),
            timeoutMs: 35_000
        });
        if (!msgFetch.ok) break;
        const msgRes = msgFetch.response;
        if (!msgRes.ok) {
            const errText = await msgRes.text().catch(()=>"");
            if ("TURBOPACK compile-time truthy", 1) {
                console.warn("[Shadow] MedPrep message append failed:", msgRes.status, errText.slice(0, 240));
            }
            break;
        }
        const payload = await msgRes.json().catch(()=>null);
        const dbId = payload === null || payload === void 0 ? void 0 : (_payload_message = payload.message) === null || _payload_message === void 0 ? void 0 : _payload_message.id;
        if (dbId) message.medprepMessageId = dbId;
        syncedThrough = i + 1;
    }
    session.lastSyncedMessageCount = syncedThrough;
}
/** Per-conversation message ids already PATCHed with supervisor metadata (avoids duplicate writes). */ const supervisorMessagePatchDone = new Map();
async function syncSupervisorInterventionsToMedprepMessages(opts) {
    const { conversationId, userId, session } = opts;
    const interventions = clampSupervisorInterventions(session.supervisorInterventions);
    if (!interventions.length) return;
    var _supervisorMessagePatchDone_get;
    const patched = (_supervisorMessagePatchDone_get = supervisorMessagePatchDone.get(conversationId)) !== null && _supervisorMessagePatchDone_get !== void 0 ? _supervisorMessagePatchDone_get : new Set();
    var _session_conversation;
    const msgs = (_session_conversation = session.conversation) !== null && _session_conversation !== void 0 ? _session_conversation : [];
    for (const iv of interventions){
        const local = msgs.find((m)=>{
            var _m_role, _m_content, _iv_question;
            return String((_m_role = m.role) !== null && _m_role !== void 0 ? _m_role : "").toLowerCase() === "student" && (iv.messageId && m.id === iv.messageId || String((_m_content = m.content) !== null && _m_content !== void 0 ? _m_content : "").trim() === String((_iv_question = iv.question) !== null && _iv_question !== void 0 ? _iv_question : "").trim());
        });
        const dbId = local === null || local === void 0 ? void 0 : local.medprepMessageId;
        if (!dbId || patched.has(dbId)) continue;
        const patchFetch = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$safe$2d$client$2d$fetch$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["safeClientFetch"])("/api/conversations/".concat(encodeURIComponent(conversationId), "/messages/").concat(encodeURIComponent(dbId), "?userId=").concat(encodeURIComponent(userId)), {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                isIntervention: true,
                metadata: supervisorInterventionToMessageMetadata(iv)
            }),
            timeoutMs: 20_000
        });
        if (patchFetch.ok && patchFetch.response.ok) {
            patched.add(dbId);
        }
    }
    if (patched.size) supervisorMessagePatchDone.set(conversationId, patched);
}
async function patchShadowMedprepConversationProgress(opts) {
    const { conversationId, userId, session, shadowProgressExtras } = opts;
    const titleRaw = session.disease || session.caseId;
    const title = titleRaw ? String(titleRaw).slice(0, 255) : undefined;
    const turnMap = buildShadowTurnsByDoctorIndex(session);
    var _session_supervisorInterventions;
    const supervisorInterventions = clampSupervisorInterventions((_session_supervisorInterventions = session.supervisorInterventions) !== null && _session_supervisorInterventions !== void 0 ? _session_supervisorInterventions : []);
    const shadowProgress = buildShadowProgressPayload(session, shadowProgressExtras);
    const patchFetch = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$api$2f$safe$2d$client$2d$fetch$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["safeClientFetch"])("/api/conversations/".concat(encodeURIComponent(conversationId), "?userId=").concat(encodeURIComponent(userId)), {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            userId,
            status: session.isComplete ? "COMPLETED" : "ACTIVE",
            ...title ? {
                title
            } : {},
            metadata: {
                shadowProgress,
                shadowTurnsByDoctorIndex: turnMap,
                ...supervisorInterventions.length > 0 ? {
                    shadowSupervisorInterventions: supervisorInterventions
                } : {}
            }
        }),
        timeoutMs: 35_000
    });
    if (!patchFetch.ok) return;
    const res = patchFetch.response;
    if (!res.ok) {
        const err = await res.text().catch(()=>"");
        if ("TURBOPACK compile-time truthy", 1) {
            console.warn("[Shadow] MedPrep session sync failed:", res.status, err);
        }
        return;
    }
    await syncSupervisorInterventionsToMedprepMessages({
        conversationId,
        userId,
        session
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/medprep-shadow/shadow-consultation-end.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Detects doctor lines that close the interview (not a new question).
 * Used when the regular doctor-question API wraps up without running termination.
 */ __turbopack_context__.s([
    "isDoctorClosingStatement",
    ()=>isDoctorClosingStatement
]);
function isDoctorClosingStatement(content) {
    const text = String(content !== null && content !== void 0 ? content : "").trim();
    if (!text || text.endsWith("?")) return false;
    return /enough information|sufficient (clinical )?data|formulate (my )?assessment|forming my assessment|conclude our consultation|move forward with forming|gathered enough|ready to (conclude|wrap up)|wrap up our (visit|consultation)|no (further|more) questions|end our consultation|assessment of your condition/i.test(text);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/medprep-shadow/services/soap-plan-parser.service.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Service to parse the Plan section of a SOAP note and extract test names
 */ __turbopack_context__.s([
    "SoapPlanParserService",
    ()=>SoapPlanParserService,
    "soapPlanParserService",
    ()=>soapPlanParserService
]);
class SoapPlanParserService {
    /**
   * Extract test names from the Plan section of a SOAP note
   */ parseTestsFromPlan(soapNote) {
        try {
            // Extract the Plan section
            const planSection = this.extractPlanSection(soapNote);
            if (!planSection) {
                return [];
            }
            // Extract test names from the plan section
            const tests = this.extractTestNames(planSection);
            return tests;
        } catch (error) {
            console.error('❌ [PLAN PARSER] Error parsing SOAP note:', error);
            return [];
        }
    }
    /**
   * Parse the full Plan section into categories
   */ parseFullPlan(soapNote) {
        const planSection = this.extractPlanSection(soapNote);
        if (!planSection) {
            return {
                allTests: [],
                diagnosticTests: [],
                treatments: [],
                followUp: []
            };
        }
        return {
            allTests: this.extractTestNames(planSection),
            diagnosticTests: this.extractDiagnosticTests(planSection),
            treatments: this.extractTreatments(planSection),
            followUp: this.extractFollowUp(planSection)
        };
    }
    extractPlanSection(soapNote) {
        // Try multiple patterns to find the Plan section
        const patterns = [
            /\*\*PLAN:\*\*([\s\S]*?)(?=\*\*[A-Z]+:|$)/i,
            /\*\*Plan:\*\*([\s\S]*?)(?=\*\*[A-Z]+:|$)/i,
            /PLAN:([\s\S]*?)(?=\n\n[A-Z]+:|$)/i,
            /Plan:([\s\S]*?)(?=\n\n[A-Z]+:|$)/i
        ];
        for (const pattern of patterns){
            const match = soapNote.match(pattern);
            if (match && match[1]) {
                return match[1].trim();
            }
        }
        return null;
    }
    extractTestNames(planText) {
        const tests = [];
        // Common medical test patterns
        const testPatterns = [
            // Specific test names (case-insensitive)
            /\b(ECG|EKG|Electrocardiogram)\b/gi,
            /\b(Chest X-?Ray|CXR)\b/gi,
            /\b(CT Scan|Computed Tomography|CAT Scan)\b/gi,
            /\b(MRI|Magnetic Resonance Imaging)\b/gi,
            /\b(Ultrasound|Sonography|Echo)\b/gi,
            /\b(Complete Blood Count|CBC)\b/gi,
            /\b(Comprehensive Metabolic Panel|CMP|Basic Metabolic Panel|BMP)\b/gi,
            /\b(Lipid Profile|Lipid Panel|Cholesterol Panel)\b/gi,
            /\b(Liver Function Test|LFT|Hepatic Panel)\b/gi,
            /\b(Renal Function Test|RFT|Kidney Function)\b/gi,
            /\b(Thyroid Function Test|TFT|Thyroid Panel)\b/gi,
            /\b(Urinalysis|UA|Urine Analysis)\b/gi,
            /\b(Blood Glucose|Fasting Glucose|Random Glucose)\b/gi,
            /\b(HbA1c|Hemoglobin A1c|Glycated Hemoglobin)\b/gi,
            /\b(Troponin|Cardiac Enzymes|Cardiac Markers)\b/gi,
            /\b(D-Dimer)\b/gi,
            /\b(Prothrombin Time|PT|INR)\b/gi,
            /\b(Partial Thromboplastin Time|PTT|aPTT)\b/gi,
            /\b(Stool Analysis|Stool Test|Fecal Test)\b/gi,
            /\b(Blood Culture|Culture and Sensitivity)\b/gi,
            /\b(Sputum Culture|Sputum Test)\b/gi,
            /\b(Arterial Blood Gas|ABG)\b/gi,
            /\b(Pulmonary Function Test|PFT|Spirometry)\b/gi,
            /\b(Stress Test|Exercise Tolerance Test|ETT)\b/gi,
            /\b(Echocardiogram|2D Echo)\b/gi,
            /\b(Colonoscopy|Endoscopy|Gastroscopy)\b/gi,
            /\b(Mammography|Mammogram)\b/gi,
            /\b(Bone Density|DEXA Scan)\b/gi,
            /\b(PSA|Prostate-Specific Antigen)\b/gi,
            /\b(Pregnancy Test|hCG|Beta-hCG)\b/gi,
            /\b(HIV Test|HIV Screening)\b/gi,
            /\b(Hepatitis Panel|Hepatitis Screening)\b/gi,
            /\b(Vitamin [BD]|Vitamin B12)\b/gi,
            /\b(Serum Electrolytes|Electrolyte Panel)\b/gi,
            /\b(Coagulation Profile|Clotting Profile)\b/gi,
            /\b(C-Reactive Protein|CRP)\b/gi,
            /\b(Erythrocyte Sedimentation Rate|ESR)\b/gi
        ];
        // Normalize test names
        const testNormalizations = {
            'ekg': 'ECG',
            'electrocardiogram': 'ECG',
            'chest x-ray': 'Chest X-Ray',
            'cxr': 'Chest X-Ray',
            'ct scan': 'CT Scan',
            'cat scan': 'CT Scan',
            'computed tomography': 'CT Scan',
            'mri': 'MRI',
            'magnetic resonance imaging': 'MRI',
            'ultrasound': 'Ultrasound',
            'sonography': 'Ultrasound',
            'echo': 'Echocardiogram',
            'cbc': 'Complete Blood Count',
            'complete blood count': 'Complete Blood Count',
            'cmp': 'Comprehensive Metabolic Panel',
            'bmp': 'Basic Metabolic Panel',
            'comprehensive metabolic panel': 'Comprehensive Metabolic Panel',
            'basic metabolic panel': 'Basic Metabolic Panel',
            'lipid profile': 'Lipid Profile',
            'lipid panel': 'Lipid Profile',
            'cholesterol panel': 'Lipid Profile',
            'lft': 'Liver Function Test',
            'liver function test': 'Liver Function Test',
            'hepatic panel': 'Liver Function Test',
            'rft': 'Renal Function Test',
            'renal function test': 'Renal Function Test',
            'kidney function': 'Renal Function Test',
            'tft': 'Thyroid Function Test',
            'thyroid function test': 'Thyroid Function Test',
            'thyroid panel': 'Thyroid Function Test',
            'ua': 'Urinalysis',
            'urinalysis': 'Urinalysis',
            'urine analysis': 'Urinalysis',
            'hba1c': 'HbA1c',
            'hemoglobin a1c': 'HbA1c',
            'glycated hemoglobin': 'HbA1c',
            'troponin': 'Troponin',
            'cardiac enzymes': 'Troponin',
            'cardiac markers': 'Troponin',
            'd-dimer': 'D-Dimer',
            'abg': 'Arterial Blood Gas',
            'arterial blood gas': 'Arterial Blood Gas',
            'pft': 'Pulmonary Function Test',
            'pulmonary function test': 'Pulmonary Function Test',
            'spirometry': 'Pulmonary Function Test',
            '2d echo': 'Echocardiogram',
            'echocardiogram': 'Echocardiogram',
            'crp': 'C-Reactive Protein',
            'c-reactive protein': 'C-Reactive Protein',
            'esr': 'Erythrocyte Sedimentation Rate',
            'erythrocyte sedimentation rate': 'Erythrocyte Sedimentation Rate'
        };
        // Extract tests using patterns
        const foundTests = new Set();
        for (const pattern of testPatterns){
            const matches = planText.matchAll(pattern);
            for (const match of matches){
                const testName = match[0].toLowerCase().trim();
                const normalized = testNormalizations[testName] || this.capitalizeTestName(match[0]);
                foundTests.add(normalized);
            }
        }
        return Array.from(foundTests);
    }
    extractDiagnosticTests(planText) {
        // Extract lines that mention diagnostic tests
        const lines = planText.split('\n');
        const diagnosticLines = lines.filter((line)=>/test|scan|x-ray|imaging|lab|blood|urine|screen/i.test(line));
        return diagnosticLines.map((line)=>line.replace(/^[-*\s]+/, '').trim());
    }
    extractTreatments(planText) {
        const lines = planText.split('\n');
        const treatmentLines = lines.filter((line)=>/medication|prescribe|treatment|therapy|drug|dose/i.test(line) && !/test|scan|x-ray|imaging|lab/i.test(line));
        return treatmentLines.map((line)=>line.replace(/^[-*\s]+/, '').trim());
    }
    extractFollowUp(planText) {
        const lines = planText.split('\n');
        const followUpLines = lines.filter((line)=>/follow.?up|return|revisit|appointment|monitor/i.test(line));
        return followUpLines.map((line)=>line.replace(/^[-*\s]+/, '').trim());
    }
    capitalizeTestName(testName) {
        // Simple capitalization for test names
        return testName.split(' ').map((word)=>word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ');
    }
}
const soapPlanParserService = new SoapPlanParserService();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/medprep-shadow/useShadowMedprepAuth.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useShadowMedprepAuth",
    ()=>useShadowMedprepAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/shared/services/auth.service.ts [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function useShadowMedprepAuth() {
    _s();
    const [isAuthenticated, setIsAuthenticated] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useShadowMedprepAuth.useEffect": ()=>{
            const sync = {
                "useShadowMedprepAuth.useEffect.sync": ()=>{
                    const raw = __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$shared$2f$services$2f$auth$2e$service$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["authService"].getCurrentUser();
                    if (!raw) {
                        setIsAuthenticated(false);
                        setUser(null);
                        return;
                    }
                    var _raw_id, _ref;
                    const id = String((_ref = (_raw_id = raw.id) !== null && _raw_id !== void 0 ? _raw_id : raw.userId) !== null && _ref !== void 0 ? _ref : "");
                    if (!id) {
                        setIsAuthenticated(false);
                        setUser(null);
                        return;
                    }
                    setIsAuthenticated(true);
                    setUser({
                        id,
                        email: typeof raw.email === "string" ? raw.email : undefined,
                        name: typeof raw.name === "string" ? raw.name : undefined
                    });
                }
            }["useShadowMedprepAuth.useEffect.sync"];
            sync();
            const t = window.setInterval(sync, 4000);
            return ({
                "useShadowMedprepAuth.useEffect": ()=>window.clearInterval(t)
            })["useShadowMedprepAuth.useEffect"];
        }
    }["useShadowMedprepAuth.useEffect"], []);
    return {
        isAuthenticated,
        user
    };
}
_s(useShadowMedprepAuth, "Cix+uXOU60jwVTrRl9ss+REDA3M=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/medprep-shadow/useShadowModeState.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useShadowModeState",
    ()=>useShadowModeState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/node_modules/react/index.js [client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function useShadowModeState() {
    _s();
    const [viewMode, setViewModeState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])("landing");
    const [selectedCase, setSelectedCaseState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [currentSession, setCurrentSessionState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [completedCaseIds, setCompletedCaseIds] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [allowAutoRestore, setAllowAutoRestore] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const setViewMode = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useShadowModeState.useCallback[setViewMode]": (mode)=>{
            setViewModeState(mode);
        }
    }["useShadowModeState.useCallback[setViewMode]"], []);
    const setSelectedCase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useShadowModeState.useCallback[setSelectedCase]": (medicalCase)=>{
            setSelectedCaseState(medicalCase);
        }
    }["useShadowModeState.useCallback[setSelectedCase]"], []);
    const setCurrentSession = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useShadowModeState.useCallback[setCurrentSession]": (session)=>{
            setCurrentSessionState(session);
        }
    }["useShadowModeState.useCallback[setCurrentSession]"], []);
    const clearState = ()=>{
        setViewModeState("landing");
        setSelectedCaseState(null);
        setCurrentSessionState(null);
        setAllowAutoRestore(false);
    };
    const setInitializationFlag = ()=>{
        setAllowAutoRestore(true);
    };
    const resetToLanding = ()=>{
        setViewModeState("landing");
    };
    const clearCompletedSessions = ()=>{
        if (currentSession === null || currentSession === void 0 ? void 0 : currentSession.isComplete) {
            setCurrentSessionState(null);
            setSelectedCaseState(null);
        }
    };
    const isCaseCompleted = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useShadowModeState.useCallback[isCaseCompleted]": (caseId)=>completedCaseIds.includes(caseId)
    }["useShadowModeState.useCallback[isCaseCompleted]"], [
        completedCaseIds
    ]);
    const markCaseAsCompleted = (caseId)=>{
        setCompletedCaseIds((prev)=>prev.includes(caseId) ? prev : [
                ...prev,
                caseId
            ]);
    };
    const hasIncompleteCase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useShadowModeState.useCallback[hasIncompleteCase]": ()=>{
            if (!allowAutoRestore) return false;
            if (!selectedCase || !currentSession) return false;
            return !isCaseCompleted(selectedCase.id) && !currentSession.isComplete;
        }
    }["useShadowModeState.useCallback[hasIncompleteCase]"], [
        allowAutoRestore,
        selectedCase,
        currentSession,
        isCaseCompleted
    ]);
    const getIncompleteCase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$node_modules$2f$react$2f$index$2e$js__$5b$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useShadowModeState.useCallback[getIncompleteCase]": ()=>{
            if (hasIncompleteCase()) {
                return {
                    case: selectedCase,
                    session: currentSession
                };
            }
            return {
                case: null,
                session: null
            };
        }
    }["useShadowModeState.useCallback[getIncompleteCase]"], [
        hasIncompleteCase,
        selectedCase,
        currentSession
    ]);
    return {
        viewMode,
        selectedCase,
        currentSession,
        setViewMode,
        setSelectedCase,
        setCurrentSession,
        clearState,
        resetToLanding,
        clearCompletedSessions,
        isCaseCompleted,
        markCaseAsCompleted,
        hasIncompleteCase,
        getIncompleteCase,
        setInitializationFlag
    };
}
_s(useShadowModeState, "KLli1/KsZIbSm1efbu34xkVhOH8=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontent-next/src/lib/medprep-shadow/shadow-play-resume.ts [client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "applyShadowZustandPhaseFromMetadata",
    ()=>applyShadowZustandPhaseFromMetadata,
    "tryResumeShadowPlayFromUrl",
    ()=>tryResumeShadowPlayFromUrl
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadow-medprep-db-sync.ts [client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontent-next/src/lib/medprep-shadow/shadowModeStore.ts [client] (ecmascript)");
;
;
function applyShadowZustandPhaseFromMetadata(convMetadata) {
    const sp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["parseShadowProgressFromMetadata"])(convMetadata);
    if ((sp === null || sp === void 0 ? void 0 : sp.sessionPhase) !== "follow-up" || !sp.initialSessionSnapshot) return;
    const snapshot = sp.initialSessionSnapshot;
    const seededReports = snapshot.reports || [];
    __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadowModeStore$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["useShadowModeStore"].setState((state)=>({
            sessionPhase: "follow-up",
            initialSessionData: snapshot,
            reportCache: Array.isArray(state.reportCache) ? [
                ...state.reportCache,
                ...seededReports
            ] : [
                ...seededReports
            ]
        }));
}
async function tryResumeShadowPlayFromUrl(opts) {
    const { userId, caseId, resumeConversationId, resolveMedicalCase } = opts;
    try {
        const res = await fetch("/api/conversations/".concat(encodeURIComponent(resumeConversationId), "?userId=").concat(encodeURIComponent(userId)));
        const data = await res.json().catch(()=>null);
        const conv = data === null || data === void 0 ? void 0 : data.conversation;
        const convCaseId = (conv === null || conv === void 0 ? void 0 : conv.caseId) != null ? String(conv.caseId) : "";
        var _conv_mode;
        const modeOk = String((_conv_mode = conv === null || conv === void 0 ? void 0 : conv.mode) !== null && _conv_mode !== void 0 ? _conv_mode : "").toUpperCase() === "SHADOW";
        if (!res.ok || !conv || !modeOk || convCaseId !== String(caseId)) return null;
        const medicalCase = await resolveMedicalCase(caseId);
        var _conv_status;
        const completed = String((_conv_status = conv === null || conv === void 0 ? void 0 : conv.status) !== null && _conv_status !== void 0 ? _conv_status : "").toUpperCase() === "COMPLETED";
        const allMessages = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["mapMedprepApiMessagesToShadowConversation"])(Array.isArray(conv.messages) ? conv.messages : []);
        const session = {
            id: "session-".concat(Date.now()),
            caseId: String(caseId),
            disease: medicalCase.disease,
            patientProfile: medicalCase.patientProfile,
            conversation: allMessages,
            isComplete: completed,
            conversationId: resumeConversationId,
            lastSyncedMessageCount: allMessages.length,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["hydrateShadowSessionFromMedprepMetadata"])(session, allMessages, conv === null || conv === void 0 ? void 0 : conv.metadata);
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["applyFollowUpConversationResume"])(session, allMessages, conv === null || conv === void 0 ? void 0 : conv.metadata);
        applyShadowZustandPhaseFromMetadata(conv === null || conv === void 0 ? void 0 : conv.metadata);
        return {
            medicalCase,
            session: (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontent$2d$next$2f$src$2f$lib$2f$medprep$2d$shadow$2f$shadow$2d$medprep$2d$db$2d$sync$2e$ts__$5b$client$5d$__$28$ecmascript$29$__["mergeShadowSessionFields"])(session, null)
        };
    } catch (e) {
        return null;
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=frontent-next_src_lib_f10164a3._.js.map